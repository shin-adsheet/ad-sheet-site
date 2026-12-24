# BGMと効果音（64秒・120BPM・32小節）。 python3 audio.py <meta.json> <out.wav>   音色は ../video_line/audio.py のものを使う
import sys, json, os, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); SRC = open(D + '/../video_line/audio.py', encoding='utf-8').read(); exec(SRC.split('# ---- 曲 ----')[0].replace('LEN = 91.0', 'LEN = 64.0')); SFXS = json.load(open(sys.argv[1]))
exec([l for l in SRC.split('\n') if l.startswith('CH = {')][0]); S16 = BEAT / 4; NB = 32; G = {b: [] for b in range(NB)}
#        場面の始まり（小節）と、伴奏の形・和音
PART = [(0, 'light', 'G A F#m Bm'), (4, 'full', 'G A F#m Bm'), (8, 'half', 'Bm G A'), (11, 'light', 'Em F#m G'), (14, 'full', 'D A Bm'), (17, 'light', 'G A F#m Bm'), (21, 'full', 'Em A D Bm'), (25, 'half', 'G A Bm'), (28, 'rise', 'A'), (29, 'end', 'G D D')]
def part(b): return [p for p in PART if p[0] <= b][-1]
def chord(b): s, z, c = part(b); c = c.split(); return c[(b - s) % len(c)]
zone = lambda t: part(min(NB - 1, int(t / BAR + 1e-6)))[1]
dr, bs, ch, pd, ar, ld = Bus(), Bus(), Bus(), Bus(), Bus(), Bus(); KT = []; K, C = kick(), clap(); H = [hat(.018) for _ in range(6)]; HO = [hat(.06) for _ in range(3)]
rim = (lambda t: np.sin(2 * np.pi * 1750 * t) * np.exp(-t / .012) * .6 + bp(rng.standard_normal(len(t)), 1200, 4200) * np.exp(-t / .01) * .4)(T(.08)); sh = T(.07); SK = hp(rng.standard_normal(len(sh)), 5600) * np.sin(np.pi * np.minimum(1, sh / .07)) ** 2
KP = {'full': (0, 6, 10), 'light': (0, 8), 'half': (0, 10), 'rise': (), 'end': (0, 8)}
for i in range(NB * 16):
    tt = i * S16; s = i % 16; b = i // 16; z = zone(tt); last = b + 1 in [p[0] for p in PART] and s >= 12
    if tt > 62.5: continue
    if s in KP[z] and tt > .4: dr.add(K, tt, .66 if s == 0 else .5); KT.append(tt)
    if z in ('full', 'end') and s in (4, 12): dr.add(C, tt, .26)
    if z == 'light' and s in (4, 12): dr.add(rim, tt, .34, .2)
    if z == 'half' and s == 8: dr.add(C, tt, .28)
    if last and s in (13, 14, 15): dr.add(rim, tt, .22 + .05 * (s - 13), -.25 + .2 * (s - 13))
    if z == 'rise': dr.add(rim, tt, .10 + .24 * (tt - 56) / 2, .2 * (-1) ** s)
    if z in ('full', 'light', 'half', 'end'): dr.add(SK, tt + (.012 if s % 2 else 0), {0: .09, 2: .16, 1: .045, 3: .055}[s % 4] * (.8 if z == 'half' else 1), .3 if s % 4 == 2 else -.2)
    if z == 'full' and s % 4 == 2: dr.add(H[i % 6], tt, .15, -.15)
    if z == 'full' and s == 14 and b % 2: dr.add(HO[i % 3], tt, .10, .1)
def side(depth, rel=.10):
    g = np.ones(N, np.float32)
    for k in KT: i = int(k * SR); n = min(int(.32 * SR), N - i); g[i:i + n] = np.minimum(g[i:i + n], 1 - depth * np.exp(-np.arange(n) / SR / rel))
    return g
MEL = {'G': [('B5', 0), ('D6', 3), ('A5', 6), ('B5', 10)], 'A': [('A5', 0), ('C#6', 4), ('E6', 8), ('C#6', 11)], 'F#m': [('A5', 0), ('C#6', 3), ('F#5', 6), ('A5', 10)], 'Bm': [('F#5', 0), ('B5', 4), ('D6', 8)], 'Em': [('G5', 0), ('B5', 3), ('E6', 6), ('D6', 10)], 'D': [('F#5', 0), ('A5', 3), ('D6', 6), ('E6', 10)]}
for b in range(NB):
    root, vo = CH[chord(b)]; t0 = b * BAR; r = f(m(root)); z = part(b)[1]; fin = b == NB - 1
    for st, d, o in [(0, .3, 0), (3, .16, 0), (6, .22, 12), (8, .3, 0), (11, .16, 0), (14, .2, 7)]:
        if z in ('rise',) or fin and st or (z == 'half' and st not in (0, 8)) or (z in ('light', 'end') and st in (3, 6, 11)) : continue
        bs.add(bass(r * 2 ** (o / 12), 1.6 if fin else d * (2 if z == 'half' else 1.2)), t0 + st * S16, .56)
    pat = {'full': [(0, .2), (3, .12), (6, .2), (10, .2), (13, .12)], 'light': [(0, .7), (10, .3)], 'half': [(0, 1.6)], 'rise': [(0, 1.7)], 'end': [(0, 1.7 if fin else .8), (8, .7)]}[z]
    for st, d in pat:
        if fin and st: continue
        for i, n in enumerate(vo): ch.add(ep(f(m(n)), d, .72 if z == 'full' else .55), t0 + st * S16 + i * .005, {'full': .2, 'light': .18, 'half': .2, 'rise': .2, 'end': .24}[z] * (1 if st % 4 == 0 else .82), (-.45, -.15, .15, .45)[i])
    d = BAR; t = T(d + .6); a = np.minimum(1, t / .3) * np.where(t < d, 1, np.exp(-(t - d) / .2))
    for i, n in enumerate(vo): fr = f(m(n)); x = np.stack([sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.0045, .001, .005)), sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.005, -.001, .0045))]); pd.add(x * a, t0, .034 * (1.5 if z == 'rise' else 1))
    seq = [vo[0], vo[2], vo[1], vo[3], vo[2], vo[1], vo[3], vo[2]]
    for st in range(16):
        if (z == 'light' and st % 2) or (z == 'half' and st % 4 == 3) or (z == 'end' and st % 2) or (fin and st > 4): continue
        ar.add(pluck(f(m(seq[st % 8]) + 12 + (12 if z == 'rise' and st > 7 else 0)), .36, .7), t0 + st * S16 + (.012 if st % 2 else 0), {'full': .07, 'light': .075, 'half': .055, 'rise': .06 + .004 * st, 'end': .08}[z] * (1.15 if st % 4 == 0 else .85), np.sin(st * 1.3) * .6)
    if z in ('full', 'end') and not fin:
        for n, st in MEL[chord(b)]: ld.add(marimba(f(m(n)), .55), t0 + st * S16, .12, .12)
tt = T(1.9); q = tt / 1.9; pd.add(np.stack([hp(rng.standard_normal(len(tt)), 1500), hp(rng.standard_normal(len(tt)), 1500)]) * q ** 2.6 * .5, 56.05, .13); tt = T(1.3); pd.add(np.stack([hp(rng.standard_normal(len(tt)), 1700)] * 2) * (tt / 1.3) ** 2.6 * .5, 26.65, .10)
sc1, sc2 = side(.5), side(.3); bs.b *= side(.45); bs.b = lp(bs.b, 2200); pd.b = hp(lp(pd.b, 1700), 220) * sc1; ch.b = hp(ch.b, 150) * sc2; dl = ar.b + ld.b * .75
for k, (tm, g) in enumerate([(.375, .34), (.75, .2), (1.125, .11), (1.5, .06)]): i = int(tm * SR); x = lp(dl, 4000); ar.b[k % 2, i:] += x[(k + 1) % 2, :-i] * g; ar.b[(k + 1) % 2, i:] += x[k % 2, :-i] * g * .3
GN = dict(dr=.58, bs=.6, ch=1.5, pd=.95, ar=2.9, ld=3.1); music = lp(dr.b * GN['dr'] + bs.b * GN['bs'] + ch.b * GN['ch'] + pd.b * GN['pd'] + ar.b * GN['ar'] + ld.b * GN['ld'], 13000)
# ---- 効果音 ----
sys.argv[1] = sys.argv[1]; exec(SRC.split('# ---- 効果音 ----\n')[1].split('# 表紙の終わりの盛り上がり')[0])
for s in SFXS:
    if s['k'] == 'sel': tt = T(.06); put(np.sin(2 * np.pi * 1250 * tt) * np.exp(-tt / .012) + .5 * hp(rng.standard_normal(len(tt)), 2500) * np.exp(-tt / .004), s['t'], .24, .1, .2)
# ---- 響き・仕上げ ----
L = int(1.5 * SR); tt = np.arange(L) / SR; ir = np.stack([hp(lp(rng.standard_normal(L), 6500), 300) for _ in range(2)]) * np.exp(-tt / .33) * np.minimum(1, tt / .012); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
send = dr.b * .04 + ch.b * .22 + ar.b * .6 + ld.b * .8 + pd.b * .1 + wet.b * .55; rev = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)])
e = np.abs(fx.b).max(0); k = int(.02 * SR); e = np.convolve(e, np.ones(k) / k, 'same'); duck = 1 - .30 * np.clip(e / .22, 0, 1); k = int(.05 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
x = music * .62 * duck + fx.b * .84 + rev * .6; x = hp(x, 28); t = np.arange(N) / SR; x *= np.clip((LEN - .1 - t) / 1.4, 0, 1) ** 1.3 * np.minimum(1, t / .004)
x = x / np.percentile(np.abs(x), 99.95) * .72; x = np.where(np.abs(x) < .5, x, np.sign(x) * (.5 + .27 * np.tanh((np.abs(x) - .5) / .27))); x *= .82
from scipy.io import wavfile; wavfile.write(sys.argv[2], SR, (np.clip(x, -1, 1).T * 32767).astype(np.int16)); print('peak', np.abs(x).max().round(3), 'rms', np.sqrt((x ** 2).mean()).round(4), 'sec', N / SR)
