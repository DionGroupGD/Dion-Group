# Builds true-proportion device frames from the MIT-licensed Device Mockup Studio artwork:
#   mbp14.png        MacBook Pro 14": screen opening stretched to the real 3024x1964 (1.54) shape
#   ipadpro129.png   iPad Pro 12.9" (2018-2022), landscape: 4:3 screen, front camera on the short edge
# Straight sections are stretched or trimmed; corners are never scaled. Writes frames.json with the geometry.
import json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

def hole_bbox(a, seed):
    lab, _ = ndimage.label(a < 128); h = lab == lab[seed]; ys, xs = np.where(h)
    return [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]

def stretch_rows(img, y, add):   # repeat the row band at y to make the image `add` px taller
    a = np.array(img); band = np.repeat(a[y:y + 1], add, axis=0)
    return Image.fromarray(np.concatenate([a[:y], band, a[y:]], axis=0))

def trim_cols(img, x, cut):      # remove `cut` columns starting at x (a straight section)
    a = np.array(img); return Image.fromarray(np.concatenate([a[:, :x], a[:, x + cut:]], axis=1))

out = {}
# MacBook Pro 14
m = Image.open('macbook-pro-14-m5.png').convert('RGBA'); a = np.array(m)[..., 3]
hb = hole_bbox(a, (500, 768)); hw, hh = hb[2] - hb[0], hb[3] - hb[1]
add = round(hw / (3024 / 1964)) - hh
m = stretch_rows(m, 480, add); a = np.array(m)[..., 3]
hb = hole_bbox(a, (500, 768))
mid = np.where(a[500] > 128)[0]; ys = np.where(a[:, hb[0] + 40] > 128)[0]
lid = [int(mid.min()), int(ys.min()), int(mid.max()) + 1, hb[3] + (hb[1] - int(ys.min()))]
ob = np.where(a > 20); out['mac'] = dict(file='mbp14.png', size=m.size, hole=hb, lid=lid, bottom=int(ob[0].max()) + 1)
m.save('mbp14.png')
# iPad Pro 12.9 from the 11" artwork
p = Image.open('ipad-pro-11-m5.png').convert('RGBA').rotate(90, expand=True)  # camera side to the top
a = np.array(p)[..., 3]; H, W = a.shape
hb = hole_bbox(a, (H // 2, W // 2)); hw, hh = hb[2] - hb[0], hb[3] - hb[1]
cut = hw - round(hh * 4 / 3)
p = trim_cols(p, W // 2 - cut // 2 - 160, cut)   # trim a straight stretch left of the top-centre camera
arr = np.array(p); a = arr[..., 3]; H, W = a.shape
hb = hole_bbox(a, (H // 2, W // 2))
# move the camera: paint the long-edge camera out with bezel black, add one on the left short edge
top_band = arr[hb[1] - 40:hb[1] - 4, W // 2 - 60:W // 2 + 60, :3].astype(int)
bezel = np.median(arr[hb[1] - 30:hb[1] - 10, hb[0] + 200:hb[0] + 400, :3].reshape(-1, 3), axis=0).astype(np.uint8)
d = ImageDraw.Draw(p)
cy = (hb[1] - 4 + (hb[1] - int(np.where(a[:, W // 2] > 128)[0].min()))) // 2
outer_top = int(np.where(a[:, W // 2] > 128)[0].min())
# only the camera's own pixels: anything in the top bezel band near the centre that is lighter than the bezel
y0b, y1b = outer_top, hb[1]
reg = arr[y0b:y1b, W // 2 - 90:W // 2 + 90].copy()
lum = reg[..., :3].astype(int).mean(axis=2)
# bezel rows are the dark rows between the rim and the screen
rows = np.where(np.median(lum, axis=1) < 40)[0]
cam = np.zeros(lum.shape, bool); cam[rows.min():rows.max() + 1] = lum[rows.min():rows.max() + 1] > np.median(lum[rows]) + 6
cam = ndimage.binary_dilation(cam, iterations=2) & (np.arange(lum.shape[0])[:, None] >= rows.min()) & (np.arange(lum.shape[0])[:, None] <= rows.max())
reg[cam, :3] = bezel; arr[y0b:y1b, W // 2 - 90:W // 2 + 90] = reg
p = Image.fromarray(arr); d = ImageDraw.Draw(p)
outer_left = int(np.where(a[H // 2] > 128)[0].min()); cx = (outer_left + hb[0]) // 2 + 2
r = 7; d.ellipse([cx - r, H // 2 - r, cx + r, H // 2 + r], fill=(22, 24, 30, 255))
d.ellipse([cx - 3, H // 2 - 4, cx + 1, H // 2], fill=(52, 64, 92, 255))
a = np.array(p)[..., 3]; ys, xs = np.where(a > 20)
out['ipad'] = dict(file='ipadpro129.png', size=p.size, hole=hb, outer=[int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1])
p.save('ipadpro129.png')
json.dump(out, open('frames.json', 'w'), indent=1)
print(json.dumps(out, indent=1))
for k in ('mac', 'ipad'):
    h = out[k]['hole']; print(k, 'screen aspect', round((h[2] - h[0]) / (h[3] - h[1]), 3))
