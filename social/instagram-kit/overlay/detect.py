# Find the flat device frames (dark bezels) in the kit slides: bbox, bezel thickness, screen rect.
import os, sys, json, cv2, numpy as np
from pathlib import Path

os.makedirs("vis", exist_ok=True)
SRC = Path(sys.argv[1])
names = sys.argv[2:]
out = {}
for n in names:
    im = cv2.imread(str(SRC / f'{n}.jpg'))
    H, W = im.shape[:2]
    dark = (im.max(axis=2) < 48).astype(np.uint8)
    num, lab, st, _ = cv2.connectedComponentsWithStats(dark, 8)
    devs = []
    for i in range(1, num):
        x, y, w, h, a = st[i]
        if w < 150 or h < 150 or a < 4000: continue
        fill = a / (w * h)
        if fill > .6: continue  # solid shapes (logos, dark panels) are not bezel rings
        comp = (lab[y:y + h, x:x + w] == i)
        def run(line):
            r = 0
            for v in line:
                if v: r += 1
                elif r: break
            return r
        tl = run(comp[h // 2, :]); tr = run(comp[h // 2, ::-1]); tt = run(comp[:, w // 4]); tb = run(comp[::-1, w // 4])
        devs.append(dict(bbox=[int(x), int(y), int(x + w), int(y + h)], bezel=[int(tl), int(tt), int(tr), int(tb)], fill=round(float(fill), 3),
                         screen=[int(x + tl), int(y + tt), int(x + w - tr), int(y + h - tb)]))
    devs.sort(key=lambda d: d['bbox'][0])
    out[n] = devs
    vis = im.copy()
    for d in devs:
        cv2.rectangle(vis, tuple(d['bbox'][:2]), tuple(d['bbox'][2:]), (0, 0, 255), 3)
        cv2.rectangle(vis, tuple(d['screen'][:2]), tuple(d['screen'][2:]), (0, 200, 0), 2)
    cv2.imwrite(f'vis/{n}.jpg', cv2.resize(vis, (W // 3, H // 3)))
print(json.dumps(out, indent=1))
