# python3 sfx.py video.mp4 -> writes video-final.mp4 with a soft UI sound track (clicks, keys, pops, whooshes)
import json, sys, subprocess, wave
import numpy as np
SR = 48000
rng = np.random.default_rng(7)
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def lp(x, k):  # simple one-pole low-pass, k in (0,1]
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc += k * (v - acc); y[i] = acc
    return y
def click(v=1):
    n = int(.09 * SR); x = np.zeros(n)
    for off, g in ((0, 1.0), (int(.055 * SR), .55)):
        m = int(.012 * SR); nz = rng.standard_normal(m); nz = nz - lp(nz, .35)
        t = np.arange(m) / SR; blip = np.sin(2 * np.pi * 3100 * t) * .5
        x[off:off + m] += (nz * .6 + blip) * np.exp(-t / .0022) * g
    return x * .5 * v
def key(v=1):
    m = int(.03 * SR); t = np.arange(m) / SR; nz = rng.standard_normal(m); nz = nz - lp(nz, .25)
    f = 1800 + rng.uniform(-300, 300)
    return (nz * .5 + .4 * np.sin(2 * np.pi * f * t)) * np.exp(-t / .0035) * .32 * v
def tap(v=1):
    m = int(.08 * SR); t = np.arange(m) / SR
    return (np.sin(2 * np.pi * (520 - 1800 * t) * t) * np.exp(-t / .018)) * .5 * v
def pop(v=1):
    m = int(.16 * SR); t = np.arange(m) / SR; f = 700 + 500 * (1 - np.exp(-t / .02))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, .002, .045) * .28 * v
def whoosh(v=1):
    m = int(.5 * SR); t = np.arange(m) / SR; nz = rng.standard_normal(m)
    k = .02 + .25 * np.sin(np.pi * t / t[-1]) ** 2; y = np.empty(m); acc = 0.0
    for i in range(m): acc += k[i] * (nz[i] - acc); y[i] = acc
    return y * np.sin(np.pi * t / t[-1]) ** 2 * .55 * v
def ding(v=1):
    m = int(.9 * SR); t = np.arange(m) / SR
    return (np.sin(2 * np.pi * 1318.5 * t) + .45 * np.sin(2 * np.pi * 1975.5 * t) + .2 * np.sin(2 * np.pi * 2637 * t)) * env(m, .003, .22) * .16 * v
GEN = dict(click=click, key=key, tap=tap, pop=pop, whoosh=whoosh, ding=ding)
vid = sys.argv[1]; meta = json.load(open(vid.replace('.mp4', '.sfx.json')))
N = int((meta['dur'] + .5) * SR); L = np.zeros(N); R = np.zeros(N)
for e in meta['sfx']:
    t = e['t'] - meta['t0']
    if t < 0 or t > meta['dur']: continue
    s = GEN[e['type']](e.get('vol', 1)); i = int(t * SR); j = min(N, i + len(s))
    pan = rng.uniform(-.15, .15); L[i:j] += s[:j - i] * (1 - pan); R[i:j] += s[:j - i] * (1 + pan)
mix = np.stack([L, R], 1); peak = np.abs(mix).max() or 1; mix = mix / peak * .5  # about -6 dBFS peaks
wav = vid.replace('.mp4', '.wav')
with wave.open(wav, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
out = vid.replace('.mp4', '-final.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], check=True)
print(out)
