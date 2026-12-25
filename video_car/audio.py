# BGMと効果音（64秒・120BPM・32小節）。 python3 audio.py <meta.json> <out.wav>   音色の一部は ../video_line/audio.py のものを使う
# 車のCMのような、ウクレレと口笛。静かなショールームでは音を止めて、時計の音だけにする
import sys, json, os, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); SRC = open(D + '/../video_line/audio.py', encoding='utf-8').read(); exec(SRC.split('# ---- 曲 ----')[0].replace('LEN = 91.0', 'LEN = 64.0').replace('((m - 69) / 12)', '((m - 66) / 12)')); SFXS = json.load(open(sys.argv[1]))
exec([l for l in SRC.split('\n') if l.startswith('CH = {')][0]); S16 = BEAT / 4; NB = 32; SW = .026
PART = [(0, 'light', 'G A'), (2, 'stop', 'Em Em'), (4, 'rise', 'A'), (5, 'full', 'G A F#m Bm G A Bm'), (12, 'light', 'G A F#m Bm'), (16, 'work', 'Bm G Em A Bm'), (21, 'night', 'Bm G D A'), (25, 'full', 'G A F#m'), (28, 'rise', 'A A'), (30, 'full', 'D'), (31, 'end', 'D')]
part = lambda b: [p for p in PART if p[0] <= b][-1]
def chord(b): s, z, c = part(b); c = c.split(); return c[(b - s) % len(c)]
zone = lambda t: part(min(NB - 1, int(t / BAR + 1e-6)))[1]
def rise_u(t): a = part(min(NB - 1, int(t / BAR + 1e-6)))[0]; z = min([p[0] for p in PART if p[0] > a] + [NB]); return (t / BAR - a) / (z - a) # もり上がりの進みぐあい 0→1
UK = {'G': ['D4', 'G4', 'B4', 'F#5'], 'A': ['E4', 'A4', 'C#5', 'G5'], 'F#m': ['C#4', 'F#4', 'A4', 'E5'], 'Bm': ['D4', 'F#4', 'B4', 'A5'], 'Em': ['E4', 'G4', 'B4', 'E5'], 'D': ['D4', 'F#4', 'A4', 'E5']}
def nyl(fr, d=.8, mute=False): # ナイロン弦をはじく音
    t = T(d); x = sum(np.sin(2 * np.pi * fr * k * (1 + .0002 * k * k) * t + k) / k ** 1.25 * np.exp(-t * (2.4 + 1.35 * k) * (6 if mute else 1)) for k in range(1, 8) if fr * k < 15000); return np.minimum(1, t / .0015) * (x * .42 + bp(rng.standard_normal(len(t)), 1800, 5200) * np.exp(-t / .0035) * .28)
def whis(fr, d, scoop=70): # 口笛
    t = T(d + .07); vib = 14 * np.clip((t - .16) / .18, 0, 1) * np.sin(2 * np.pi * 5.6 * t); ct = vib - scoop * np.exp(-t / .028); ph = 2 * np.pi * np.cumsum(fr * 2 ** (ct / 1200)) / SR; a = np.minimum(1, t / .028) * np.where(t < d, 1, np.exp(-(t - d) / .022)); return a * (np.sin(ph) + .035 * np.sin(2 * ph) + bp(rng.standard_normal(len(t)), fr * .82, fr * 1.22) * .16) * .5
def tom(fr): t = T(.4); return np.sin(2 * np.pi * (fr * t + fr * .035 * (1 - np.exp(-t / .03)))) * np.exp(-t / .12) + .10 * lp(rng.standard_normal(len(t)), 2500) * np.exp(-t / .012)
def ratch(n=5): x = np.zeros(int(.16 * SR)); [x.__setitem__(slice(int(i * .024 * SR), int(i * .024 * SR) + 500), hp(rng.standard_normal(500), 3000) * np.exp(-np.arange(500) / 70) * (1 - .1 * i)) for i in range(n)]; return x
dr, bs, uk, pd, ar, ld = Bus(), Bus(), Bus(), Bus(), Bus(), Bus(); KT = []; K, C = kick(), clap(); H = [hat(.018) for _ in range(6)]; HO = [hat(.07) for _ in range(3)]; RT = ratch()
rim = (lambda t: np.sin(2 * np.pi * 1750 * t) * np.exp(-t / .012) * .6 + bp(rng.standard_normal(len(t)), 1200, 4200) * np.exp(-t / .01) * .4)(T(.08)); sh = T(.07); SK = hp(rng.standard_normal(len(sh)), 5600) * np.sin(np.pi * np.minimum(1, sh / .07)) ** 2
KP = {'light': (0, 8), 'full': (0, 6, 8, 14), 'work': (0, 4, 8, 12), 'night': (0, 10), 'end': (0,)}
for i in range(NB * 16):
    tt = i * S16; s = i % 16; b = i // 16; z = zone(tt); sw = tt + (SW if s % 2 else 0); fill = b + 1 in [p[0] for p in PART] and s >= 12 and z not in ('stop', 'rise')
    if z == 'stop' or b == 1 and s > 13 or z == 'end' and s: continue
    if s in KP.get(z, ()): dr.add(K, sw, .66 if s in (0, 8) else .46); KT.append(tt)
    if z == 'full' and s in (4, 12): dr.add(C, tt, .34)
    if z in ('light', 'night') and s in (4, 12): dr.add(rim, tt, .34, .2)
    if z == 'work': (s % 8 == 4 and dr.add(C, tt, .26)); (s in (2, 10) and dr.add(RT, tt, .20, .35)); (s in (6, 7, 14) and dr.add(rim, sw, .22, -.3))
    if fill: dr.add(tom([196, 165, 147, 123][s - 12]), sw, .30 + .04 * (s - 12), -.35 + .22 * (s - 12))
    if z == 'rise': u = rise_u(tt); dr.add(tom(110 + 60 * u), sw, .10 + .30 * u, .25 * (-1) ** s); (s % 4 == 0 and dr.add(C, tt, .10 + .24 * u))
    elif z != 'end': dr.add(SK, sw, {0: .09, 2: .17, 1: .045, 3: .06}[s % 4] * (.75 if z == 'night' else 1), .3 if s % 4 == 2 else -.2)
    if z == 'full' and s % 4 == 2: dr.add(H[i % 6], tt, .15, -.15)
    if z == 'full' and s == 14 and b % 2: dr.add(HO[i % 3], tt, .10, .1)
def side(depth, rel=.10):
    g = np.ones(N, np.float32)
    for k in KT: i = int(k * SR); n = min(int(.32 * SR), N - i); g[i:i + n] = np.minimum(g[i:i + n], 1 - depth * np.exp(-np.arange(n) / SR / rel))
    return g
def strum(ns, t, g, up=False, mute=False, d=.9):
    q = ns[::-1] if up else ns
    for i, n in enumerate(q): uk.add(nyl(f(m(n)), .12 if mute else d, mute), t + i * (.007 if up else .011), g * (1 - .07 * i), -.22 + .12 * i)
# 口笛のふし（和音ごとに、16分の位置・長さ・音）
MEL = {'G': [(0, .30, 'B5'), (3, .18, 'D6'), (6, .32, 'F#6'), (10, .16, 'E6'), (12, .34, 'D6')], 'A': [(0, .46, 'E6'), (4, .18, 'C#6'), (6, .30, 'A5'), (10, .16, 'B5'), (12, .34, 'C#6')], 'F#m': [(0, .30, 'C#6'), (3, .18, 'E6'), (6, .34, 'A6'), (10, .16, 'F#6'), (12, .30, 'E6')], 'Bm': [(0, .62, 'F#6'), (6, .22, 'E6'), (8, .60, 'D6')], 'Em': [(0, .4, 'E6'), (6, .4, 'G6')], 'D': [(0, 1.5, 'F#6')]}
for b in range(NB):
    c = chord(b); root, vo = CH[c]; t0 = b * BAR; r = f(m(root)); z = part(b)[1]; ns = UK[c]
    B = {'light': [(0, .34, 0), (8, .34, 7), (14, .2, 12)], 'full': [(0, .3, 0), (3, .14, 0), (6, .22, 12), (8, .3, 7), (11, .14, 7), (14, .2, 12)], 'work': [(0, .13, 0), (3, .10, 0), (4, .13, 12), (7, .10, 0), (8, .13, 0), (11, .10, 7), (12, .13, 12), (14, .10, 7)], 'night': [(0, .8, 0), (10, .5, 7)], 'rise': [(k, .1, 0) for k in range(0, 16, 2)], 'end': [(0, 1.5, 0)], 'stop': []}[z]
    for st, d, o in B: bs.add(bass(r * 2 ** (o / 12), d), t0 + st * S16 + (SW if st % 2 else 0), .54 * (.55 + .45 * rise_u(t0 + st * S16) if z == 'rise' else 1))
    P = {'light': [(0, 0, 0), (4, 0, 0), (6, 1, 0), (10, 1, 0), (12, 0, 0), (14, 1, 0)], 'full': [(0, 0, 0), (3, 1, 1), (4, 0, 0), (6, 1, 0), (7, 0, 1), (10, 1, 0), (12, 0, 0), (14, 1, 0), (15, 0, 1)], 'work': [(k, k % 4 == 2, 1) for k in range(0, 16, 2)] + [(14, 1, 0)], 'night': [(0, 0, 0), (8, 0, 0)], 'rise': [(k, k % 2, 1) for k in range(12)] + [(12, 0, 0), (14, 1, 0)], 'end': [(0, 0, 0)], 'stop': [(0, 0, 0)] if b == 2 else []}[z]
    for st, up, mu in P: strum(ns, t0 + st * S16 + (SW if st % 2 else 0) + (.12 if z == 'stop' else 0), {'light': .26, 'full': .24, 'work': .22, 'night': .20, 'rise': .16 + .010 * st, 'end': .34, 'stop': .20}[z] * (.8 if up else 1), up, bool(mu), 2.0 if z in ('end', 'stop', 'night') else .9)
    if z in ('night', 'light', 'end', 'rise', 'full'):
        d = BAR; t = T(d + .6); a = np.minimum(1, t / .3) * np.where(t < d, 1, np.exp(-(t - d) / .2))
        for n in vo: fr = f(m(n)); x = np.stack([sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.0045, .001, .005)), sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.005, -.001, .0045))]); pd.add(x * a, t0, .030 * {'night': 1.5, 'rise': 1.3}.get(z, .8))
    if z in ('full', 'light') and not (b in (12, 13)):
        for st, d, n in MEL[c]: ld.add(whis(f(m(n)), d), t0 + st * S16 + (SW if st % 2 else 0), .15 if z == 'full' else .115, .10)
    if z == 'end': ld.add(whis(f(m('F#6')), 1.2), t0, .13, .10)
    if z == 'night' or b in (12, 13):
        sq = [vo[0], vo[2], vo[1], vo[3], vo[2], vo[1], vo[3], vo[2]]
        for st in range(0, 16, 1 if z == 'night' else 2): ar.add(pluck(f(m(sq[st % 8]) + 12), .36, .6), t0 + st * S16 + (SW if st % 2 else 0), (.07 if z == 'night' else .08) * (1.15 if st % 4 == 0 else .85), np.sin(st * 1.3) * .6)
    if z == 'work':
        for k, st in enumerate((0, 3, 6, 8, 11, 14)): ar.add(marimba(f(m(vo[(k * 2 + b) % 4]) + 12), .4), t0 + st * S16 + (SW if st % 2 else 0), .11, -.3 + .12 * k)
for t1, d in ((10.02, 1.9), (59.86, 3.2), (41.98, .9)): tt = T(d); pd.add(np.stack([hp(rng.standard_normal(len(tt)), 1500)] * 2) * (tt / d) ** 2.6 * .5, t1 - d, .11)
bs.b *= side(.40); bs.b = lp(bs.b, 2000); pd.b = hp(lp(pd.b, 1700), 220) * side(.5); uk.b = hp(uk.b, 170) * side(.18); dl = ar.b * .9 + ld.b * .55
for k, (tm, g) in enumerate([(.375, .30), (.75, .17), (1.125, .09)]): i = int(tm * SR); x = lp(dl, 4000); ar.b[k % 2, i:] += x[(k + 1) % 2, :-i] * g; ar.b[(k + 1) % 2, i:] += x[k % 2, :-i] * g * .3
GN = dict(dr=.60, bs=.62, uk=1.55, pd=.85, ar=2.7, ld=1.75); music = lp(dr.b * GN['dr'] + bs.b * GN['bs'] + uk.b * GN['uk'] + pd.b * GN['pd'] + ar.b * GN['ar'] + ld.b * GN['ld'], 14000)
q = np.arange(N) / SR; gate = np.ones(N); 
for a, b_ in ((3.80, 4.10), (59.80, 59.995)): gate *= 1 - np.clip((q - a) / .08, 0, 1) * np.clip((b_ - q) / .02, 0, 1)
music *= gate
# ---- 効果音 ----
own = {'tock', 'wind', 'beep', 'engine', 'brake', 'lid', 'hop', 'party', 'horn', 'mark'}; MINE = [s for s in SFXS if s['k'] in own]; SFXS = [s for s in SFXS if s['k'] not in own]
exec(SRC.split('# ---- 効果音 ----\n')[1].split('# 表紙の終わりの盛り上がり')[0].replace("json.load(open(sys.argv[1]))", 'SFXS'))
for s in MINE:
    t, k, v = s['t'], s['k'], s['v']; x = s.get('x', 0)
    if k == 'tock': tt = T(.09); fr = 1180 if v >= 1 else 940; put((np.sin(2 * np.pi * fr * tt) * np.exp(-tt / .014) + .4 * bp(rng.standard_normal(len(tt)), 1500, 5000) * np.exp(-tt / .004)), t, .52, .35, .9)
    elif k == 'wind': # 風と、ころがる草（右から左へ）
        tt = T(3.4); u = tt / 3.4; e = np.sin(np.pi * u) ** 1.2 * (.75 + .25 * np.sin(2 * np.pi * .9 * tt)); w = rng.standard_normal(len(tt)); x = bp(w, 260, 700) * (1 - u) + bp(w, 420, 1150) * np.sin(np.pi * u) + bp(w, 260, 620) * u; q = .5 + .5 * (1 - 2 * u) * .8; put(np.stack([x * e * np.sqrt(1 - q), x * e * np.sqrt(q)]) * 1.3, t, .20, 0, .35)
        for j in range(1, 5): put(bp(rng.standard_normal(int(.12 * SR)), 1800, 6500) * np.exp(-np.arange(int(.12 * SR)) / SR / .03), t - .05 + 3.4 * j * np.pi / 15, .11, .8 - .35 * j, .25)
    elif k == 'beep': tt = T(.09); put(np.tanh(np.sin(2 * np.pi * 2090 * tt) * 1.6) * np.minimum(1, tt / .002) * np.where(tt < .065, 1, np.exp(-(tt - .065) / .006)), t, .15, .1, .3)
    elif k == 'engine': tt = T(1.5); u = np.minimum(1, tt / .9); fr = 48 + 62 * u ** .7; ph = 2 * np.pi * np.cumsum(fr) / SR; z = lp(sawtooth(ph) * .6 + sawtooth(ph * 2.01) * .3 + bp(rng.standard_normal(len(tt)), 90, 700) * .5 * (1 + np.sin(ph)), 620); put(z * np.minimum(1, tt / .06) * np.clip((1.5 - tt) / .9, 0, 1) ** 1.3, t, .62 * v, -.1, .1)
    elif k == 'brake': tt = T(.5); put(lp(bp(rng.standard_normal(len(tt)), 260, 1500), 1500) * np.sin(np.pi * tt / .5) ** 1.2, t, .26 * v, 0, .2)
    elif k == 'lid': tt = T(.26); put(np.sin(2 * np.pi * (240 * tt + 1500 * tt ** 2)) * np.exp(-tt / .06), t, .55, 0, .3); put(noise_sweep(.55, 500, 3600, 1500), t + .02, .26, 0, .3)
    elif k == 'hop': tt = T(.55); ph = 2 * np.pi * np.cumsum(330 * 2 ** (1.55 * tt / .4) * (1 + .03 * np.sin(2 * np.pi * 17 * tt))) / SR; put(np.sin(ph) * np.minimum(1, tt / .01) * np.exp(-tt / .20), t, .34, .3, .35)
    elif k == 'mark': n = ('B4', 'D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'E6')[int(x) % 8]; put(marimba(f(m(n) + 12), .4), t, .40, -.3 + .085 * x, .4); put(ratch(4), t - .05, .22, -.3 + .085 * x, .1)
    elif k == 'party': # クラッカーと、紙ふぶき
        for dt, pn in ((0, -.55), (.07, .55)): tt = T(.22); put(np.tanh(rng.standard_normal(len(tt)) * 1.6) * np.exp(-tt / .018) + np.sin(2 * np.pi * (170 * tt + 60 * np.exp(-tt / .02) * .02)) * np.exp(-tt / .05) * .9, t + dt, .36, pn, .4)
        tt = T(2.6); e = np.minimum(1, tt / .10) * np.exp(-tt / .9); put(np.stack([hp(rng.standard_normal(len(tt)), 5200) * (rng.random(len(tt)) > .55) for _ in range(2)]) * e, t + .05, .050, 0, .4)
    elif k == 'horn': # 車の、みじかいあいさつ「プップー」
        for dt, d in ((0, .09), (.17, .24)): tt = T(d + .05); a = np.minimum(1, tt / .006) * np.where(tt < d, 1, np.exp(-(tt - d) / .012)); put(lp(sum(np.tanh(np.sin(2 * np.pi * f(m(n)) * tt) * 2.2) for n in ('D5', 'F#5')) * .5, 3600) * a, t + dt, .15, .15, .3)
# ---- 響き・仕上げ ----
L = int(1.5 * SR); tt = np.arange(L) / SR; ir = np.stack([hp(lp(rng.standard_normal(L), 6500), 300) for _ in range(2)]) * np.exp(-tt / .30) * np.minimum(1, tt / .012); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
send = dr.b * .04 + uk.b * .18 + ar.b * .5 + ld.b * .55 + pd.b * .1 + wet.b * .55; rev = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)])
e = np.abs(fx.b).max(0); k = int(.02 * SR); e = np.convolve(e, np.ones(k) / k, 'same'); duck = 1 - .28 * np.clip(e / .22, 0, 1); k = int(.05 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
x = music * .62 * duck + fx.b * .84 + rev * .6; x = hp(x, 28); t = np.arange(N) / SR; x *= np.clip((LEN - .1 - t) / 1.2, 0, 1) ** 1.3 * np.minimum(1, t / .004)
x = x / np.percentile(np.abs(x), 99.95) * .72; x = np.where(np.abs(x) < .5, x, np.sign(x) * (.5 + .27 * np.tanh((np.abs(x) - .5) / .27))); x *= .82
from scipy.io import wavfile; wavfile.write(sys.argv[2], SR, (np.clip(x, -1, 1).T * 32767).astype(np.int16)); print('peak', np.abs(x).max().round(3), 'rms', np.sqrt((x ** 2).mean()).round(4), 'sec', N / SR)
for a, b_ in ((0, 4), (4, 8), (8, 10), (10, 24), (24, 32), (32, 42), (42, 50), (50, 56), (56, 64)): q = lambda y: 20 * np.log10(np.sqrt((y[:, int(a * SR):int(b_ * SR)] ** 2).mean()) + 1e-9); print(f'{a:>4}-{b_:<4} 全体 {q(x):6.1f}  曲 {q(music * .62):6.1f}  効果音 {q(fx.b * .84):6.1f}  | 口笛 {q(ld.b * GN["ld"]):6.1f} 弦 {q(uk.b * GN["uk"]):6.1f} 低音 {q(bs.b * GN["bs"]):6.1f} 太鼓 {q(dr.b * GN["dr"]):6.1f}')
