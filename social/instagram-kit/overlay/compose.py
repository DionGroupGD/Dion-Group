# Replace the flat device frames in the kit slides with the 3D renders.
# 1) rebuild the soft background where each old device and its shadow were (push-pull fill)
# 2) place each render so it covers the old device's position, with a soft drop shadow
import json, sys, cv2, numpy as np
from pathlib import Path
from PIL import Image, ImageFilter

SRC = Path(sys.argv[1]) if len(sys.argv) > 3 else None; REN = Path(sys.argv[2]) if len(sys.argv) > 3 else None
OUT = Path(sys.argv[3]) if len(sys.argv) > 3 else None
if OUT: OUT.mkdir(parents=True, exist_ok=True)
only = sys.argv[4].split(',') if len(sys.argv) > 4 else None
dev = json.load(open(Path(__file__).with_name('devices.json')))
FRAMES_DIR = Path(__file__).resolve().parent.parent / 'frames'
sys.path.insert(0, str(FRAMES_DIR))
import devframe
_jobs = json.loads((Path(__file__).resolve().parent.parent / 'devices3d' / 'jobs-fix.js').read_text().replace('module.exports = ', '').rstrip().rstrip(';'))
SCREENS = {j['name']: j['cfg']['devices'][0]['screen'] for j in _jobs}
TEX = Path(__file__).resolve().parent.parent / 'devices3d'

def pushpull(img, known):
    H, W = known.shape
    lv = []; I = img * known[..., None]; Wt = known.astype(np.float32)
    while min(I.shape[:2]) > 4:
        lv.append((I, Wt))
        h, w = I.shape[:2]; nh, nw = (h + 1) // 2, (w + 1) // 2
        I = cv2.resize(cv2.copyMakeBorder(I, 0, nh * 2 - h, 0, nw * 2 - w, cv2.BORDER_REPLICATE), (nw, nh), interpolation=cv2.INTER_AREA)
        Wt = cv2.resize(cv2.copyMakeBorder(Wt, 0, nh * 2 - h, 0, nw * 2 - w, cv2.BORDER_REPLICATE), (nw, nh), interpolation=cv2.INTER_AREA)
    C = I / np.maximum(Wt, 1e-6)[..., None]
    if (Wt < 1e-4).any():
        m = (Wt.sum() > 0) and (I.reshape(-1, 3).sum(0) / max(Wt.sum(), 1e-6))
        C[Wt < 1e-4] = m
    for I, Wt in reversed(lv):
        h, w = I.shape[:2]
        up = cv2.resize(C, (w, h), interpolation=cv2.INTER_LINEAR)
        est = I / np.maximum(Wt, 1e-6)[..., None]
        a = np.clip(Wt * 1.0, 0, 1)[..., None]
        C = a * est + (1 - a) * up
    return np.where(known[..., None], img, C)

def shadow(alpha, blur, dy, op):
    a = alpha.filter(ImageFilter.GaussianBlur(blur))
    a = a.point(lambda v: int(v * op))
    return a, dy

def plate(name, items):
    src = Image.open(SRC / f'{name}.jpg').convert('RGB'); W, H = src.size
    img = np.asarray(src).astype(np.float32)
    known = np.ones((H, W), bool)
    for d in items:
        x0, y0, x1, y1 = d['frame']
        if d['type'] == 'mac':
            boxes = [(x0 - 4, y0 - 1, x1 + 4, y1 + 8), (x0 - 70, y0 + int((y1 - y0) * .3), x1 + 70, y1 + 8), (x0 - 130, y1 - 8, x1 + 130, y1 + 100)]
        else:  # the frame itself, plus its shadow only along the bottom (keeps big background words intact)
            boxes = [(x0 - 4, y0 - 2, x1 + 4, y1 + 4), (x0 - 50, y0 + int((y1 - y0) * .35), x1 + 50, y1 + 84)]
        for bx0, by0, bx1, by1 in boxes:
            known[max(0, by0):min(H, by1), max(0, bx0):min(W, bx1)] = False
    # soft blend ring around the rebuilt area, only below each device's top third (big background words sit above)
    unk = (~known).astype(np.uint8)
    lower = np.zeros((H, W), np.uint8)
    for d in items:
        x0, y0, x1, y1 = d['frame']; lower[y0 + int((y1 - y0) * .3):, max(0, x0 - 140):min(W, x1 + 140)] = 1
    R = 26
    dist = cv2.distanceTransform(1 - unk, cv2.DIST_L2, 5)
    ring = (dist > 0) & (dist <= R) & (lower > 0)
    known2 = known & ~ring
    filled2 = pushpull(img, known2)
    alpha = np.where(ring, 1 - dist / R, 0)[..., None]
    filled = np.where(known2[..., None], img, filled2)
    filled = np.where(ring[..., None], img * (1 - alpha) + filled2 * alpha, filled)
    # a little grain so the rebuilt area matches the JPEG texture around it
    rng = np.random.default_rng(7); filled = np.where(known2[..., None], filled, filled + rng.normal(0, .9, filled.shape))
    return np.clip(filled, 0, 255)

def place(base, name, items, dy=0, Hlim=None):
    W, H = base.size; Hlim = Hlim or H
    order = sorted(range(len(items)), key=lambda i: 0 if items[i]['type'] in ('mac', 'ipad') else 1)
    for i in order:
        d = items[i]; x0, y0, x1, y1 = d['frame']; y0 += dy; y1 += dy
        if d['type'] in ('mac', 'ipad'):  # photographic frame, front view
            sc = SCREENS[f'{name}--{i}']; kw = {}
            if d['type'] == 'mac' and sc.get('app'): kw['app'] = sc['app']
            ren, f = devframe.device(d['type'], TEX / sc['img'], **kw)
            fx0, fy0, fx1, fy1 = f['lid'] if d['type'] == 'mac' else f['outer']
            s = (x1 - x0) / (fx1 - fx0); ox, oy = x0 - fx0 * s, y0 - fy0 * s
            info = {'lid': [fx0, fy0, fx1, fy1], 'box': [0, 0, ren.width, f.get('bottom', fy1)]}
        else:
            ren = Image.open(REN / f'{name}--{i}.png'); info = json.load(open(REN / f'{name}--{i}.json'))[0]
        if d['type'] in ('mac', 'ipad'):
            pass
        elif d['type'] == 'mac':
            lx0, ly0, lx1, ly1 = info['lid']; s = (x1 - x0) / (lx1 - lx0)
            room = Hlim + 40 - y0; need = (info['box'][3] - ly0)
            if need * s > room: s = room / need  # keep the whole laptop on the slide
            ox, oy = (x0 + x1) / 2 - (lx0 + lx1) / 2 * s, y0 - ly0 * s
        else:
            bx0, by0, bx1, by1 = info['box']; s = (x1 - x0) / (bx1 - bx0); ox = (x0 + x1) / 2 - (bx0 + bx1) / 2 * s; oy = y0 - by0 * s
        rw, rh = round(ren.width * s), round(ren.height * s)
        r = ren.resize((rw, rh), Image.LANCZOS)
        a = r.getchannel('A')
        dw = (x1 - x0) if d['type'] != 'mac' else (info['lid'][2] - info['lid'][0]) * s
        # soft drop shadow, warm dark to sit on the cream ground
        sa, sdy = shadow(a, max(8, dw * .035), dw * .03, .30)
        sh = Image.new('RGBA', r.size, (28, 20, 34, 0)); sh.putalpha(sa)
        base.alpha_composite(sh, (round(ox), round(oy + sdy)))
        if d['type'] == 'mac':  # contact shadow under the base
            by1 = oy + info['box'][3] * s
            cw, ch = int(dw * 1.08), max(16, int(dw * .03))
            e = Image.new('L', (cw + 120, ch + 120), 0)
            from PIL import ImageDraw
            ImageDraw.Draw(e).ellipse((60, 60, 60 + cw, 60 + ch), fill=150)
            e = e.filter(ImageFilter.GaussianBlur(16))
            es = Image.new('RGBA', e.size, (28, 20, 34, 0)); es.putalpha(e)
            base.alpha_composite(es, (round((x0 + x1) / 2 - e.width / 2), round(by1 - e.height / 2 - 4)))
        base.alpha_composite(r, (round(ox), round(oy)))
    return base

if __name__ == '__main__':
    for name, items in dev.items():
        if only and name not in only: continue
        pl = plate(name, items)
        np.save(OUT / f'{name}.plate.npy', pl.astype(np.uint8))
        base = place(Image.fromarray(pl.astype(np.uint8)).convert('RGBA'), name, items)
        base.convert('RGB').save(OUT / f'{name}.jpg', quality=93, subsampling=0, optimize=True)
        print(name, 'ok')
