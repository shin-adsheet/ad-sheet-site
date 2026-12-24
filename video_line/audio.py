# BGMと効果音をコードで作る（120BPM・45小節＝90秒）。 python3 audio.py sfx.json out.wav
import sys, json, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, sawtooth
SR = 48000; LEN = 91.0; N = int(SR * LEN); rng = np.random.default_rng(7); BEAT = .5; BAR = 2.0
f = lambda m: 440.0 * 2 ** ((m - 69) / 12)
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
def m(s): return NOTE[s[:-1]] + 12 * (int(s[-1]) + 1)
T = lambda d: np.arange(int(SR * d)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, c, o=2): return sosfilt(butter(o, c, 'low', fs=SR, output='sos'), x, axis=-1)
def hp(x, c, o=2): return sosfilt(butter(o, c, 'high', fs=SR, output='sos'), x, axis=-1)
class Bus:
    def __init__(s): s.b = np.zeros((2, N), np.float32)
    def add(s, x, t, g=1.0, pan=0.0):
        i = int(round(t * SR))
        if i >= N or i < 0: return
        x = np.asarray(x, np.float32); n = min(x.shape[-1], N - i); a = (pan + 1) * np.pi / 4; L, R = np.cos(a) * 1.414, np.sin(a) * 1.414
        if x.ndim == 1: s.b[0, i:i + n] += x[:n] * g * L; s.b[1, i:i + n] += x[:n] * g * R
        else: s.b[0, i:i + n] += x[0, :n] * g * L; s.b[1, i:i + n] += x[1, :n] * g * R
# ---- 音色 ----
def kick():
    t = T(.34); p = 2 * np.pi * (46 * t + (128 - 46) * .032 * (1 - np.exp(-t / .032))); return np.sin(p) * np.exp(-t / .13) + .28 * hp(rng.standard_normal(len(t)), 2500) * np.exp(-t / .004)
def clap():
    t = T(.28); n = bp(rng.standard_normal(len(t)), 900, 5200); e = sum(np.where(t >= d, np.exp(-(t - d) / (.010 if d < .025 else .075)), 0) for d in (0, .011, .022, .03)); return n * e * .5
def hat(d=.035): t = T(d * 6); return hp(rng.standard_normal(len(t)), 7500) * np.exp(-t / d)
def ep(fr, d, v=1.0):
    t = T(d + .5); a = np.minimum(1, t / .004) * np.exp(-t / (.55 + 120 / fr)) * np.where(t < d, 1, np.exp(-(t - d) / .09)); I = 1.7 * v * np.exp(-t / .28) + .25
    return a * (np.sin(2 * np.pi * fr * t + I * np.sin(2 * np.pi * fr * t)) + .12 * v * np.sin(2 * np.pi * fr * 14 * t) * np.exp(-t / .045) * (fr * 14 < 18000)) * .5
def pluck(fr, d=.4, bright=1.0): t = T(d); return np.minimum(1, t / .002) * np.exp(-t / (d * .3)) * np.sin(2 * np.pi * fr * t + 2.2 * bright * np.exp(-t / .05) * np.sin(4 * np.pi * fr * t)) * .5
def marimba(fr, d=.5): t = T(d); return np.minimum(1, t / .002) * (np.sin(2 * np.pi * fr * t) * np.exp(-t / .16) + .35 * np.sin(2 * np.pi * fr * 3.93 * t) * np.exp(-t / .035) + .1 * np.sin(2 * np.pi * fr * 9.2 * t) * np.exp(-t / .012)) * .6
def bell(fr, d=1.4): t = T(d); return np.minimum(1, t / .002) * (np.sin(2 * np.pi * fr * t) * np.exp(-t / .42) + .4 * np.sin(2 * np.pi * fr * 2.76 * t) * np.exp(-t / .16) + .2 * np.sin(2 * np.pi * fr * 5.4 * t) * np.exp(-t / .06)) * .42
def bass(fr, d):
    t = T(d + .06); a = np.minimum(1, t / .006) * np.where(t < d, 1, np.exp(-(t - d) / .02)) * np.exp(-t / 1.1); x = np.sin(2 * np.pi * fr * t) * .9
    for k in range(2, 11): x += np.sin(2 * np.pi * fr * k * t) / k * np.exp(-t * k / .22) * .75
    return a * x * .6
def noise_sweep(d, c0, c1, c2, width=.8):
    t = T(d); n = rng.standard_normal((2, len(t))); out = np.zeros((2, len(t))); K = 9; cs = [c0 * (c1 / c0) ** (i / 4) if i <= 4 else c1 * (c2 / c1) ** ((i - 4) / 4) for i in range(K)]
    for i, c in enumerate(cs): w = np.exp(-((t / d - i / (K - 1)) ** 2) / (2 * .085 ** 2)); out += np.stack([bp(n[0], c / 1.5, min(c * 1.5, 20000)), bp(n[1], c / 1.5, min(c * 1.5, 20000))]) * w
    return out * np.sin(np.pi * np.minimum(1, t / d)) ** .7
# ---- 曲 ----
CH = {'G': ('G2', ['B3', 'D4', 'F#4', 'A4']), 'A': ('A2', ['C#4', 'E4', 'G4', 'B4']), 'F#m': ('F#2', ['A3', 'C#4', 'E4', 'A4']), 'Bm': ('B2', ['A3', 'D4', 'F#4', 'C#5']), 'Em': ('E2', ['G3', 'B3', 'D4', 'F#4']), 'D': ('D2', ['F#3', 'A3', 'E4', 'A4'])}
prog = {}
for b in range(45): prog[b] = ['G', 'A', 'F#m', 'Bm'][(b - 2) % 4]
for b, c in zip(range(18, 24), ['Em', 'A', 'D', 'Bm', 'Em', 'A']): prog[b] = c
for b, c in zip(range(31, 38), ['Em', 'A', 'D', 'Bm', 'Em', 'F#m', 'A']): prog[b] = c
prog.update({0: 'G', 1: 'A', 38: 'G', 39: 'A', 40: 'F#m', 41: 'Bm', 42: 'G', 43: 'A', 44: 'D'})
ASK = [(18, 20), (34, 36), (45.5, 48), (59, 62), (73, 76)]; CON = [(4, 8.25), (20, 24.25), (36, 40.25), (48, 53.25), (62, 65.5)]
inr = lambda t, L: any(a - 1e-6 <= t < b - 1e-6 for a, b in L)
def zone(t): return 'intro' if t < 4 else 'ask' if inr(t, ASK) else 'con' if inr(t, CON) else 'sum' if 76 <= t < 82 else 'end' if t >= 88 else 'full'
dr, bs, ch, pd, ar, ld = Bus(), Bus(), Bus(), Bus(), Bus(), Bus(); KT = []
K, C = kick(), clap(); H = [hat(.022) for _ in range(6)]; HO = [hat(.075) for _ in range(3)]
for b16 in range(45 * 16):
    t = b16 * .125 + (.012 if b16 % 2 else 0); tt = b16 * .125; s = b16 % 16; z = zone(tt); last = inr(tt, [(a - .5, a) for a, _ in ASK])
    if (z == 'full' and s % 4 == 0) or (z == 'con' and s in (0, 6, 8)) or (z == 'intro' and tt >= 2 and s % 4 == 0) or (z == 'sum' and s in (0, 10)) or tt in (88.0,): dr.add(K, tt, .78 if z != 'con' else .7); KT.append(tt)
    if (z in ('full', 'con') and s in (4, 12)) or (z == 'ask' and s in (4, 12)) or (z == 'sum' and s == 8): dr.add(C, tt, .42 if z != 'sum' else .25)
    if last and s % 4 == 2: dr.add(C, tt, .25)
    if z in ('full', 'con', 'ask') or (z == 'intro' and tt >= 2) or z == 'sum':
        v = {0: .16, 2: .3, 1: .09, 3: .1}[s % 4] * {'full': 1, 'con': .8, 'ask': .55, 'intro': .7, 'sum': .5}[z]; dr.add(H[b16 % 6], t, v, .25 if b16 % 4 == 1 else -.15)
        if z == 'full' and s % 4 == 2: dr.add(HO[b16 % 3], t, .13, .1)
def side(tt, depth): 
    g = np.ones(N, np.float32); 
    for k in KT: i = int(k * SR); n = min(int(.32 * SR), N - i); g[i:i + n] = np.minimum(g[i:i + n], 1 - depth * np.exp(-np.arange(n) / SR / .10))
    return g
for b in range(45):
    root, vo = CH[prog[b]]; t0 = b * BAR; r = f(m(root)); z0 = zone(t0 + 1e-3)
    # ベース
    for st, d, o in [(0, .3, 0), (3, .16, 0), (6, .22, 12), (8, .3, 0), (11, .16, 0), (14, .2, 7)]:
        t = t0 + st * .125; z = zone(t)
        if z in ('intro', 'end') or (z == 'ask' and st not in (0, 8)) or (z == 'sum' and st not in (0, 8, 14)): continue
        bs.add(bass(r * 2 ** (o / 12), d * (1 if z != 'ask' else 2.6)), t, .62 if z != 'ask' else .5)
    # 和音のきざみ
    pat = {'full': [(0, .2), (3, .12), (6, .2), (10, .2), (13, .12)], 'con': [(0, .16), (6, .16), (10, .24)], 'ask': [(0, 1.6)], 'intro': [(0, 1.5)], 'sum': [(0, .9), (8, .9)], 'end': [(0, 2.4)]}
    for st in range(16):
        t = t0 + st * .125; z = zone(t + 1e-4)
        for p, d in pat[z]:
            hit = p == st
            if z == 'ask' and any(abs(t - a) < 1e-3 for a, _ in ASK): hit, d = True, .45
            if hit:
                for i, n in enumerate(vo): ch.add(ep(f(m(n)), d, .8 if z == 'full' else .6), t + i * .004, {'full': .21, 'con': .19, 'ask': .25, 'intro': .2, 'sum': .22, 'end': .27}[z] * (1 if p % 4 == 0 else .82), (-.45, -.15, .15, .45)[i])
                break
    # パッド
    if z0 in ('full', 'intro', 'sum', 'end') or True:
        d = BAR * (1 if b < 44 else 1.4); t = T(d + .5); a = np.minimum(1, t / .25) * np.where(t < d, 1, np.exp(-(t - d) / .16))
        for i, n in enumerate(vo):
            fr = f(m(n)); x = np.stack([sum(sawtooth(2 * np.pi * fr * (1 + dt) * t + rng.uniform(0, 6.28)) for dt in (-.0045, .001, .005)), sum(sawtooth(2 * np.pi * fr * (1 + dt) * t + rng.uniform(0, 6.28)) for dt in (-.005, -.001, .0045))]); pd.add(x * a, t0, .045)
    # 分散和音
    seq = [vo[0], vo[2], vo[1], vo[3], vo[2], vo[1], vo[3], vo[2]]
    for st in range(16):
        t = t0 + st * .125; z = zone(t + 1e-4)
        if z in ('ask', 'end') or (z == 'con' and st % 2) or (z == 'sum' and st % 4 == 3): continue
        ar.add(pluck(f(m(seq[st % 8]) + 12), .34, .9 if z == 'full' else .6), t + (.012 if st % 2 else 0), {'full': .085, 'con': .06, 'intro': .11, 'sum': .075}[z] * (1.15 if st % 4 == 0 else .85), np.sin(st * 1.3) * .6)
# メロディ（画面の場面だけ、小さく）
MEL = [[('F#5', 0), ('A5', 3), ('B5', 6), ('A5', 8), ('F#5', 11), ('E5', 14)], [('E5', 0), ('F#5', 4), ('C#5', 7), ('E5', 10)], [('E5', 0), ('F#5', 3), ('A5', 6), ('F#5', 8), ('E5', 11), ('C#5', 14)], [('D5', 0), ('F#5', 4), ('A5', 7), ('B5', 10)]]
for b in range(45):
    for n, st in MEL[(b - 2) % 4] if prog[b] in ('G', 'A', 'F#m', 'Bm') else [(('F#5', 'E5', 'A5')[k % 3], s) for k, s in enumerate((0, 3, 6, 10))]:
        t = b * BAR + st * .125
        if zone(t) in ('full', 'sum') or (2 <= t < 4 and False): ld.add(marimba(f(m(n)), .55), t, .15 if zone(t) == 'full' else .1, .12)
sc1, sc2 = side(0, .6), side(0, .35)
bs.b *= side(0, .5); bs.b = lp(bs.b, 2400); pd.b = hp(lp(pd.b, 1500), 220) * sc1; ch.b = hp(ch.b, 150) * sc2; dl = ar.b + ld.b * .7; 
for k, (tm, g) in enumerate([(.375, .34), (.75, .2), (1.125, .11), (1.5, .06)]): i = int(tm * SR); x = lp(dl, 4200); ar.b[k % 2, i:] += x[(k + 1) % 2, :-i] * g; ar.b[(k + 1) % 2, i:] += x[k % 2, :-i] * g * .3
GN = dict(dr=.60, bs=.60, ch=1.55, pd=.95, ar=3.1, ld=3.3)
music = dr.b * GN['dr'] + bs.b * GN['bs'] + ch.b * GN['ch'] + pd.b * GN['pd'] + ar.b * GN['ar'] + ld.b * GN['ld']
# ---- 効果音 ----
fx = Bus(); wet = Bus(); S = json.load(open(sys.argv[1])); STEP = ['D5', 'E5', 'F#5', 'A5', 'B5']
def put(x, t, g, pan=0, w=0): fx.add(x, t, g, pan); w and wet.add(x, t, g * w, pan)
for s in S:
    t, k, v = s['t'], s['k'], s['v']; j = rng.uniform(.93, 1.07)
    if k == 'key': tt = T(.05); put((hp(rng.standard_normal(len(tt)), 1800) * np.exp(-tt / .004) + .5 * np.sin(2 * np.pi * 1700 * j * tt) * np.exp(-tt / .006)) * .5, t, .16 * v * 2, rng.uniform(-.2, .2))
    elif k == 'tick': tt = T(.05); put(np.sin(2 * np.pi * 2300 * j * tt) * np.exp(-tt / .008), t, .1 * v * 2)
    elif k == 'click':
        tt = T(.05); c = (hp(rng.standard_normal(len(tt)), 1200) * np.exp(-tt / .0025) + np.sin(2 * np.pi * 2900 * tt) * np.exp(-tt / .004)) * .5; put(c, t, .62, .05, .15); put(c, t + .07, .34, .05)
    elif k == 'pop': tt = T(.12); put(np.sin(2 * np.pi * (330 * tt + 3400 * tt ** 2)) * np.exp(-tt / .035), t, .34, 0, .2)
    elif k == 'whoosh': put(noise_sweep(.46, 420, 3000, 900), t - .03, .25 * v, 0, .2)
    elif k == 'boom': tt = T(.5); put(np.sin(2 * np.pi * (44 * tt + 60 * .05 * (1 - np.exp(-tt / .05)))) * np.exp(-tt / .15) + .22 * lp(rng.standard_normal(len(tt)), 1800) * np.exp(-tt / .03), t, .72 * v, 0, .25); put(bell(f(m('D6')), .7), t + .02, .10, 0, .7)
    elif k == 'red': put(marimba(f(m('B5')), .4), t, .46, -.1, .3); put(marimba(f(m('E5')), .5), t + .09, .46, .1, .3)
    elif k == 'stamp': tt = T(.22); put(np.sin(2 * np.pi * (70 * tt + 90 * .02 * (1 - np.exp(-tt / .02)))) * np.exp(-tt / .06) + .5 * bp(rng.standard_normal(len(tt)), 300, 2600) * np.exp(-tt / .018), t, .74 * v, 0, .2)
    elif k == 'sort': [put(pluck(f(m('D5') + q), .16), t + i * .055, .24, -.3 + i * .15, .2) for i, q in enumerate((0, 4, 7, 12, 16))]
    elif k == 'ask': [put(bell(f(m(n)), 1.2), t + i * .07, .24, -.25 + i * .25, .8) for i, n in enumerate(('D6', 'F#6', 'A6'))]
    elif k == 'step': i = min(int(s['x']), len(STEP) - 1); put(marimba(f(m(STEP[i]) + 12), .5), t, .5, -.3 + .15 * min(i, 4), .5)
    elif k == 'gem': [put(bell(f(m(n) + 12), .5), t + i * .045, .17, .3, .6) for i, n in enumerate(('B5', 'D6', 'F#6'))]
    elif k == 'tap': tt = T(.12); put(np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / .025) + .4 * lp(rng.standard_normal(len(tt)), 2400) * np.exp(-tt / .006), t, .7)
    elif k == 'miss': tt = T(.42); p = 2 * np.pi * np.cumsum(np.where(tt < .16, 392, 294) * (1 + .012 * np.sin(2 * np.pi * 26 * tt))) / SR; put(lp(np.sign(np.sin(p)) * .5, 1900) * np.minimum(1, tt / .006) * np.where((tt > .14) & (tt < .17), 0, 1) * np.exp(-np.maximum(0, tt - .3) / .04), t, .24, 0, .2)
    elif k == 'kids': [put(marimba(f(m(n) + 12), .4) + .3 * bell(f(m(n) + 12), .4), t + i * .125, .3, .15 * (-1) ** i, .3) for i, n in enumerate(('D5', 'F#5', 'A5', 'F#5', 'B5', 'A5', 'F#5'))]
    elif k == 'swap': tt = T(.16); q = np.repeat(rng.standard_normal(len(tt) // 40 + 1), 40)[:len(tt)]; put((q * .35 + np.sin(2 * np.pi * (900 * tt - 2400 * tt ** 2))) * np.exp(-tt / .05), t, .3, 0, .25)
    elif k == 'huh': put(pluck(f(m('A5')), .22), t, .34, .3, .3); put(pluck(f(m('E6')), .3), t + .1, .36, .3, .4)
    elif k == 'shutter':
        tt = T(.09); c = lambda a, d: bp(rng.standard_normal(len(tt)), a, 9000) * np.exp(-tt / d); put(c(900, .006), t, .95, -.05, .2); put(c(1800, .010), t + .045, .6, .05); put(c(700, .016), t + .10, .85, 0, .2)
    elif k == 'send': tt = T(.17); put(np.sin(2 * np.pi * (420 * tt + 2600 * tt ** 2)) * np.exp(-tt / .06) * np.minimum(1, tt / .004), t, .4, .25, .25); put(noise_sweep(.2, 900, 4200, 5000), t - .02, .14)
    elif k == 'recv': put(bell(f(m('F#6')), .5), t, .3, -.25, .4); put(bell(f(m('B6')), .7), t + .09, .3, -.2, .5)
    elif k == 'logo': [put(bell(f(m(n) + 12), 1.8), t + i * .06, .17, -.5 + i * .25, 1) for i, n in enumerate(('D5', 'A5', 'D6', 'E6', 'A6'))]
    elif k == 'final': [put(bell(f(m(n)), 2.2), t + i * .035, .24, -.4 + i * .2, 1) for i, n in enumerate(('D5', 'F#5', 'A5', 'E6', 'A6'))]
# 表紙の終わりの盛り上がり
tt = T(1.35); fx.add(np.stack([hp(rng.standard_normal(len(tt)), 1800), hp(rng.standard_normal(len(tt)), 1800)]) * (tt / 1.35) ** 2.4 * .13, 2.65)
# ---- 響き ----
L = int(1.5 * SR); tt = np.arange(L) / SR; ir = np.stack([hp(lp(rng.standard_normal(L), 6500), 300) for _ in range(2)]) * np.exp(-tt / .33) * np.minimum(1, tt / .012); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
send = dr.b * .04 + ch.b * .22 + ar.b * .6 + ld.b * .8 + pd.b * .1 + wet.b * .55; rev = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)])
# 効果音のところで、音楽を少し下げる
e = np.abs(fx.b).max(0); k = int(.02 * SR); e = np.convolve(e, np.ones(k) / k, 'same'); duck = 1 - .30 * np.clip(e / .22, 0, 1); k = int(.05 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
x = music * .62 * duck + fx.b * .92 + rev * .62; x = hp(x, 28)
t = np.arange(N) / SR; x *= np.clip((LEN - .15 - t) / 1.5, 0, 1) ** 1.3 * np.minimum(1, t / .004)
x = x / np.abs(x).max() * float(sys.argv[3] if len(sys.argv) > 3 else 1.6); x = np.where(np.abs(x) < .5, x, np.sign(x) * (.5 + .27 * np.tanh((np.abs(x) - .5) / .27)))
if len(sys.argv) > 4:
    for nm, b in dict(dr=dr.b * GN['dr'], bs=bs.b * GN['bs'], ch=ch.b * GN['ch'], pd=pd.b * GN['pd'], ar=ar.b * GN['ar'], ld=ld.b * GN['ld'], fx=fx.b / .62 * .92, rev=rev).items(): print(nm, 'rms', round(20 * np.log10(np.sqrt((b[:, 4 * SR:82 * SR] ** 2).mean()) + 1e-9), 1), 'peak', round(20 * np.log10(np.abs(b).max() + 1e-9), 1))
from scipy.io import wavfile; x *= .92; wavfile.write(sys.argv[2], SR, (np.clip(x, -1, 1).T * 32767).astype(np.int16)); print('peak', np.abs(x).max().round(3), 'rms', np.sqrt((x ** 2).mean()).round(3))
