# Split laptop + phone groups and classify every old device; writes devices.json and overlays in vis/.
import os, json, cv2, numpy as np, sys
from pathlib import Path
os.makedirs("vis", exist_ok=True)
SRC = Path(sys.argv[1])
det = json.load(open('det.json'))
# what the kit shows on each slide (from looking at it)
KIND = {'intro-03': 'mac+phone', 'intro-04': 'mac+phone', 'axon-01': 'mac+phone', 'axon-06': 'mac+phone',
        'axon-02': 'mac', 'axon-04': 'mac', 'axon-05': 'mac', 'sound-familiar-02': 'mac', 'sound-familiar-06': 'mac', 'story-1': 'mac', 'reel-cover': 'mac',
        'axon-03': 'phone', 'sound-familiar-03': 'phone', 'sound-familiar-04': 'phone', 'sound-familiar-05': 'phone',
        'amphora-01': 'ipad', 'amphora-03': 'ipad', 'amphora-04': 'ipad', 'amphora-05': 'ipad', 'amphora-06': 'ipad', 'sound-familiar-07': 'ipad'}

def runs(v):
    out, s = [], None
    for i, x in enumerate(v):
        if x and s is None: s = i
        if not x and s is not None: out.append((s, i)); s = None
    if s is not None: out.append((s, len(v)))
    return out

res = {}
for n, devs in det.items():
    im = cv2.imread(str(SRC / f'{n}.jpg')); dark = im.max(axis=2) < 48
    kind = KIND[n]; items = []
    for d in devs:
        x0, y0, x1, y1 = d['bbox']
        if kind in ('phone', 'ipad'):
            items.append(dict(type=kind, frame=d['bbox'], screen=d['screen'], bezel=d['bezel'])); continue
        # laptop lid: top bezel run on a row just inside the top edge
        row = dark[y0 + 10, x0:x1 + 1]; r = max(runs(row), key=lambda t: t[1] - t[0]); lx0, lx1 = x0 + r[0], x0 + r[1]
        mid = dark[y0 + (y1 - y0) // 3, x0:x1 + 1]; true_left = x0 + int(np.argmax(mid)); corner = lx0 - true_left  # what the rounded corner hides
        lx0, lx1 = true_left, lx1 + corner
        col = dark[y0:y1 + 1, x0 + 4]; c = max(runs(col), key=lambda t: t[1] - t[0]); ly1 = y0 + c[1]
        b = d['bezel']
        items.append(dict(type='mac', frame=[lx0, y0, lx1, ly1], screen=[lx0 + b[0], y0 + b[1], lx1 - b[0], ly1 - b[3]], bezel=b))
        if kind == 'mac+phone':
            colp = dark[y0:y1 + 1, x1 - 6]; rp = max(runs(colp), key=lambda t: t[1] - t[0]); py0, py1 = y0 + rp[0], y0 + rp[1]
            rowp = dark[(py0 + py1) // 2, :x1 + 1][::-1]; rr = runs(rowp)  # from the right edge leftwards
            px0 = x1 - rr[1][1] + 1 if len(rr) > 1 else x1 - 230
            t = rr[0][1] - rr[0][0]
            cx0 = max(px0, lx1 + 2); sub = dark[y0:y1 + 1, cx0:x1 - t]; full = np.where(sub.sum(axis=1) > .8 * (x1 - t - cx0))[0]
            if len(full): py0, py1 = y0 + int(full.min()), y0 + int(full.max()) + 1
            span = dark[y0:y1 + 1, (cx0 + x1) // 2 - 10:(cx0 + x1) // 2 + 10].any(axis=1); anyr = np.where(span)[0]
            if len(anyr): py0 = min(py0, y0 + int(anyr.min()))  # true top above the rounded corners
            items.append(dict(type='phone', frame=[px0, py0, x1, py1], screen=[px0 + t, py0 + t, x1 - t, py1 - t], bezel=[t] * 4))
    res[n] = items
    vis = im.copy()
    for it in items:
        cv2.rectangle(vis, tuple(it['frame'][:2]), tuple(it['frame'][2:]), (0, 0, 255), 3)
        cv2.rectangle(vis, tuple(it['screen'][:2]), tuple(it['screen'][2:]), (0, 200, 0), 2)
    cv2.imwrite(f'vis/{n}.jpg', cv2.resize(vis, (360, 450)))
json.dump(res, open('devices.json', 'w'), indent=1)
for n, it in res.items(): print(n, [(i['type'], i['frame']) for i in it])
