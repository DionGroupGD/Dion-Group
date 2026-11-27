# Reel frames in the kit's light look, with the realistic devices.
import json, sys, numpy as np
from pathlib import Path
from PIL import Image
sys.argv = [sys.argv[0], sys.argv[1], sys.argv[2], sys.argv[3]]  # SRC REN OUT for compose's globals
import compose as C
from pp import pushpull

OUT = Path(sys.argv[3]); R = OUT / 'reel'; R.mkdir(exist_ok=True)
dev = C.dev

def extend(img, top):  # put a 1080x1350 slide on a 1080x1920 canvas and grow the soft ground above and below
    can = np.zeros((1920, 1080, 3), np.float32); can[top:top + 1350] = img
    k = np.zeros((1920, 1080), bool); k[top:top + 1350] = True
    return pushpull(can, k)

def no_counter(img):
    k = np.ones(img.shape[:2], bool); k[55:125, 880:1010] = False
    return pushpull(img.astype(np.float32), k)

TOP = 250
for i in range(1, 8):
    name = f'axon-0{i}'
    if name in dev:
        pl = np.load(OUT / f'{name}.plate.npy').astype(np.float32)
        can = extend(no_counter(pl), TOP)
        base = C.place(Image.fromarray(np.clip(can, 0, 255).astype(np.uint8)).convert('RGBA'), name, dev[name], dy=TOP, Hlim=1920 - 330)
    else:
        img = np.asarray(Image.open(C.SRC / f'{name}.jpg').convert('RGB')).astype(np.float32)
        base = Image.fromarray(np.clip(extend(no_counter(img), TOP), 0, 255).astype(np.uint8))
    base.convert('RGB').save(R / f's{i}.png')
# film frame: the Reel cover with its laptop removed; the film sits where the laptop was
pl = np.load(OUT / 'reel-cover.plate.npy')
Image.fromarray(pl).save(R / 'film-frame.png')
print('film y', dev['reel-cover'][0]['frame'][1])
