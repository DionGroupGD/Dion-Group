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
def sting(v=1):
    # soft rising air into a bell chord as the logo settles
    m = int(2.2 * SR); t = np.arange(m) / SR; y = np.zeros(m)
    nz = rng.standard_normal(m); k = .01 + .2 * np.clip(t / .42, 0, 1) ** 2; acc = 0.0; air = np.empty(m)
    for i in range(m): acc += k[i] * (nz[i] - acc); air[i] = acc
    y += air * np.clip(t / .42, 0, 1) ** 2 * (t < .5) * .5
    for f in (698.46, 880.0, 1046.5, 1318.5):
        tt = np.clip(t - .42, 0, None); on = t >= .42
        y += on * (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * 2.01 * f * tt)) * np.exp(-tt / .9) * np.minimum(tt / .004, 1) * .12
    return y * v
GEN = dict(click=click, key=key, tap=tap, pop=pop, whoosh=whoosh, ding=ding, sting=sting)

from scipy import signal
def music(dur, start, end_at, root=53, bpm=96):
    """Quiet bed: pad chords from the logo on, plucked arpeggio and soft pulse from the hook to the end card."""
    N = int((dur + .5) * SR); L = np.zeros(N); R = np.zeros(N); beat = 60 / bpm; bar = 4 * beat
    tr_ = root - 53
    PROG = [[53, 60, 64, 67, 69], [50, 57, 60, 64, 65], [46, 53, 57, 60, 62], [48, 55, 60, 62, 65]]  # Fmaj9 Dm9 Bbmaj9 Csus
    hz = lambda m: 440 * 2 ** ((m + tr_ - 69) / 12)
    sos = signal.butter(2, 1700, 'low', fs=SR, output='sos')
    # pad: from 0.3 s, a chord per bar counted from the content start, the last one held under the end card
    t_pad = .3; nb = int(np.ceil((dur - start) / bar)) + 1
    segs = [(t_pad, start, PROG[0])] + [(start + i * bar, start + (i + 1) * bar, PROG[i % 4]) for i in range(nb)]
    segs = [(a, min(b, end_at) if a < end_at else b, c) for a, b, c in segs if a < end_at] + [(end_at, dur + .5, PROG[0])]
    pad = np.zeros(N)
    for a, b, ch in segs:
        i0, i1 = int(a * SR), min(N, int((b + .9) * SR)); n = i1 - i0
        if n <= 0: continue
        t = np.arange(n) / SR; env = np.minimum(t / .55, 1) * np.clip(1 - (t - (b - a)) / .9, 0, 1)
        for m in ch:
            f = hz(m)
            for dc in (-.004, .004):
                pad[i0:i1] += signal.sawtooth(2 * np.pi * f * (1 + dc) * t + rng.uniform(0, 6.28)) * env * .06
    pad = signal.sosfilt(sos, pad)
    # pluck arpeggio, 8th notes, from the content start to the end card
    pl = np.zeros(N); PAT = [0, 2, 1, 3, 2, 4, 3, 1]; step = beat / 2; k = 0; tt = start
    while tt < end_at - .05:
        ch = PROG[int((tt - start) // bar) % 4]; m = ch[PAT[k % 8] % len(ch)] + 12
        f = hz(m); n = int(.6 * SR); i0 = int(tt * SR); i1 = min(N, i0 + n); t = np.arange(i1 - i0) / SR
        vel = .8 if k % 2 == 0 else .55
        pl[i0:i1] += (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t) + .08 * np.sin(6 * np.pi * f * t)) * np.exp(-t / .17) * np.minimum(t / .003, 1) * .09 * vel
        tt += step; k += 1
    # soft pulse: low kick on 1 and 3, quiet off-beat ticks, both from the second bar
    pu = np.zeros(N); tt = start + bar; b = 0
    while tt < end_at - .05:
        i0 = int(tt * SR)
        if b % 2 == 0:
            n = int(.35 * SR); t = np.arange(n) / SR; f = 46 + 40 * np.exp(-t / .03)
            seg_ = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16) * .16; j = min(N, i0 + n); pu[i0:j] += seg_[:j - i0]
        n = int(.05 * SR); t = np.arange(n) / SR; h = rng.standard_normal(n); h = h - np.convolve(h, np.ones(8) / 8, 'same')
        j0 = int((tt + beat / 2) * SR); j = min(N, j0 + n); pu[j0:j] += (h * np.exp(-t / .012) * .03)[:j - j0]
        tt += beat; b += 1
    # stereo: ping-pong delay on the plucks, a synthetic hall on pad and plucks
    d = int(beat * .75 * SR); pL = pl.copy(); pR = pl.copy() * .9
    for r_ in range(1, 4):
        g = .33 ** r_; sh = d * r_
        (pR if r_ % 2 else pL)[sh:] += pl[:-sh] * g
    ir_n = int(2.4 * SR); ti = np.arange(ir_n) / SR
    irL = rng.standard_normal(ir_n) * np.exp(-ti / .55); irR = rng.standard_normal(ir_n) * np.exp(-ti / .55)
    irL, irR = [signal.sosfilt(signal.butter(1, 3500, 'low', fs=SR, output='sos'), x) / np.sqrt(np.sum(x ** 2)) for x in (irL, irR)]
    wet_in = pad + pl * .7
    wL = signal.fftconvolve(wet_in, irL)[:N]; wR = signal.fftconvolve(wet_in, irR)[:N]
    L = pad + pL + pu + .35 * wL; R = pad + pR + pu + .35 * wR
    fade = np.clip((dur - np.arange(N) / SR) / 1.6, 0, 1); L *= fade; R *= fade
    return np.stack([L, R], 1)

vid = sys.argv[1]; meta = json.load(open(vid.replace('.mp4', '.sfx.json')))
shift = meta.get('shift', 0)
N = int((meta['dur'] + .5) * SR); L = np.zeros(N); R = np.zeros(N)
for e in meta['sfx']:
    t = e['t'] + shift - meta['t0']
    if t < 0 or t > meta['dur']: continue
    s = GEN[e['type']](e.get('vol', 1)); i = int(t * SR); j = min(N, i + len(s))
    pan = rng.uniform(-.15, .15); L[i:j] += s[:j - i] * (1 - pan); R[i:j] += s[:j - i] * (1 + pan)
fx = np.stack([L, R], 1); fx = fx / (np.abs(fx).max() or 1) * .42
mus = meta.get('music')
if mus:
    bed = music(meta['dur'], shift, mus['end'] + shift, mus.get('root', 53))[:N]
    rms = np.sqrt(np.mean(bed[int(shift * SR):int((mus['end'] + shift) * SR)] ** 2)) or 1
    fx = fx + bed / rms * .085         # music about 21 dB below full scale, under the clicks
mix = np.tanh(fx * 1.1) / 1.1; mix = mix / (np.abs(mix).max() or 1) * .89   # peaks at -1 dBFS
wav = vid.replace('.mp4', '.wav')
with wave.open(wav, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
out = vid.replace('.mp4', '-final.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], check=True)
print(out)
