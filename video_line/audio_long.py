# くわしい版（2本目・3本目）のBGMと効果音。96BPM。章ごとに伴奏の形を変える。 python3 audio_long.py meta.json out.wav
import sys, json, numpy as np
M = json.load(open(sys.argv[1])); SRC = open('audio.py', encoding='utf-8').read(); exec(SRC.split('# ---- 曲 ----')[0].replace('LEN = 91.0', f"LEN = {M['total']}").replace("BEAT = .5; BAR = 2.0", "BEAT = .625; BAR = 2.5"))
S16 = BEAT / 4; NB = int(np.ceil(LEN / BAR)); CHT = M['ch']; END = M['end']
exec([l for l in SRC.split('\n') if l.startswith('CH = {')][0].replace('CH = {', 'CHD = {'))
PR = [['G', 'A', 'F#m', 'Bm'], ['D', 'A', 'Bm', 'G'], ['Em', 'A', 'D', 'Bm'], ['G', 'F#m', 'Em', 'A']]; ST = ['light', 'full', 'half', 'light', 'full', 'half', 'light']
def chap_of(t):
    k = -1
    for i, c in enumerate(CHT):
        if t >= c - .2: k = i
    return k
def zone(t):
    if t < 4.6: return 'cover'
    if t >= END - .05: return 'end'
    k = chap_of(t)
    if k < 0: return 'light'
    if t < CHT[k] + 1.95: return 'card'
    return ST[k % len(ST)]
def bar_in(b): # 章のはじめから何小節めか
    k = chap_of(b * BAR + .01); t0 = CHT[k] if k >= 0 else 4.6; return int((b * BAR - t0) / BAR + .999)
def chord(b): k = max(0, chap_of(b * BAR + BAR * .5) + 1); return PR[k % 4][b % 4] if b * BAR < END - 1 else ['G', 'A', 'D', 'D'][min(3, int((b * BAR - END + 1) / BAR))]
dr, bs, ch, pd, ar, ld = Bus(), Bus(), Bus(), Bus(), Bus(), Bus(); KT = []; K, C = kick(), clap(); H = [hat(.018) for _ in range(6)]; HO = [hat(.06) for _ in range(3)]
rim = lambda: (lambda t: np.sin(2 * np.pi * 1750 * t) * np.exp(-t / .012) * .6 + bp(rng.standard_normal(len(t)), 1200, 4200) * np.exp(-t / .01) * .4)(T(.08)); R = rim()
sh = T(.09); SK = hp(rng.standard_normal(len(sh)), 5200) * np.sin(np.pi * np.minimum(1, sh / .09)) ** 2
KP = {'full': (0, 7, 10), 'light': (0, 10), 'half': (0,), 'cover': (0, 8), 'end': (0, 8)}
for i in range(NB * 16):
    tt = i * S16; s = i % 16; t = tt + (.02 if s % 2 else 0); z = zone(tt); b = i // 16; p = bar_in(b) % 8
    if z == 'card' or tt > END + 5: continue
    brk = p == 7 and z != 'cover' # 8小節に1回、少し抜く
    if s in KP[z] and not (brk and s) and not (z == 'cover' and tt < 1.2): dr.add(K, tt, .62 if s == 0 else .48); KT.append(tt)
    if z == 'full' and s in (4, 12): dr.add(C, tt, .24)
    if z == 'light' and s in (4, 12): dr.add(R, tt, .34, .2)
    if z == 'half' and s == 8: dr.add(C, tt, .26)
    if z == 'end' and s in (4, 12): dr.add(C, tt, .24)
    if brk and s in (13, 15): dr.add(R, t, .26, -.2)
    if z in ('full', 'light', 'half', 'cover', 'end'): dr.add(SK, t, {0: .10, 2: .17, 1: .05, 3: .06}[s % 4] * (1 if z != 'half' else .8), .3 if s % 4 == 2 else -.2)
    if z == 'full' and s % 4 == 2: dr.add(H[i % 6], t, .13, -.15)
    if z == 'full' and s == 14 and b % 2: dr.add(HO[i % 3], t, .10, .1)
def side(depth, rel=.12):
    g = np.ones(N, np.float32)
    for k in KT: i = int(k * SR); n = min(int(.36 * SR), N - i); g[i:i + n] = np.minimum(g[i:i + n], 1 - depth * np.exp(-np.arange(n) / SR / rel))
    return g
MEL = {'G': [('B5', 0), ('D6', 3), ('A5', 6), ('B5', 10)], 'A': [('A5', 0), ('C#6', 4), ('E6', 8), ('C#6', 11)], 'F#m': [('A5', 0), ('C#6', 3), ('F#5', 6), ('A5', 10)], 'Bm': [('F#5', 0), ('B5', 4), ('D6', 8)], 'Em': [('G5', 0), ('B5', 3), ('E6', 6), ('D6', 10)], 'D': [('F#5', 0), ('A5', 3), ('D6', 6), ('E6', 10)]}
for b in range(NB):
    root, vo = CHD[chord(b)]; t0 = b * BAR; r = f(m(root)); p = bar_in(b); q = p % 8
    for st, d, o in [(0, .42, 0), (6, .2, 0), (7, .24, 12), (10, .36, 0), (14, .22, 7)]:
        t = t0 + st * S16; z = zone(t)
        if z in ('cover', 'card') or (z == 'half' and st not in (0, 10)) or (z == 'light' and st in (6, 14)) or t > END + 5: continue
        bs.add(bass(r * 2 ** (o / 12), d * (1.7 if z == 'half' else 1)), t, .5)
    pat = {'full': [(0, .3), (3, .16), (6, .26), (11, .26)], 'light': [(0, .9), (10, .4)], 'half': [(0, 1.9)], 'cover': [(0, 1.8)], 'card': [], 'end': [(0, 1.6), (10, .5)]}
    for st in range(16):
        t = t0 + st * S16; z = zone(t)
        for a, d in pat[z]:
            if a == st:
                for i, n in enumerate(vo): ch.add(ep(f(m(n)), d, .62 if z == 'full' else .5), t + i * (.006 if z == 'full' else .018), {'full': .17, 'light': .17, 'half': .2, 'cover': .2, 'end': .2}[z] * (1 if a % 4 == 0 else .8), (-.45, -.15, .15, .45)[i])
    d = BAR; t = T(d + .7); a = np.minimum(1, t / .4) * np.where(t < d, 1, np.exp(-(t - d) / .22))
    for i, n in enumerate(vo):
        fr = f(m(n)); x = np.stack([sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.0045, .001, .005)), sum(sawtooth(2 * np.pi * fr * (1 + k) * t + rng.uniform(0, 6.28)) for k in (-.005, -.001, .0045))]); pd.add(x * a, t0, .034)
    seq = [vo[0], vo[2], vo[1], vo[3], vo[2], vo[1], vo[3], vo[2]]
    for st in range(16):
        t = t0 + st * S16; z = zone(t)
        if z in ('card', 'end') or (z in ('light', 'cover') and st % 2) or (z == 'half' and st % 4 == 3) or (z == 'full' and (p // 8) % 2 == 1 and st % 2): continue
        ar.add(pluck(f(m(seq[st % 8]) + 12), .4, .55), t + (.02 if st % 2 else 0), {'full': .05, 'light': .062, 'half': .05, 'cover': .08}[z] * (1.15 if st % 4 == 0 else .85), np.sin(st * 1.3) * .6)
    for n, st in MEL[chord(b)]: # メロディは8小節おき。楽器を変える
        t = t0 + st * S16; z = zone(t)
        if z == 'end' or (z in ('full', 'light', 'half') and (p // 4) % 2 == 1 and q != 7):
            k = max(0, chap_of(t)) % 3; w = marimba(f(m(n)), .6) if k == 0 or z == 'end' else bell(f(m(n)), .9) * .8 if k == 1 else ep(f(m(n)), .5, .5); ld.add(w, t, {'full': .10, 'light': .11, 'half': .11, 'end': .13}[z], .12)
sc1, sc2 = side(.45), side(.25); bs.b *= side(.4); bs.b = lp(bs.b, 1900); pd.b = hp(lp(pd.b, 1300), 220) * sc1; ch.b = hp(ch.b, 150) * sc2; dl = ar.b + ld.b * .8
for k, (tm, g) in enumerate([(.46875, .32), (.9375, .19), (1.40625, .10), (1.875, .05)]): i = int(tm * SR); x = lp(dl, 3600); ar.b[k % 2, i:] += x[(k + 1) % 2, :-i] * g; ar.b[(k + 1) % 2, i:] += x[k % 2, :-i] * g * .3
GN = dict(dr=.55, bs=.62, ch=1.5, pd=.95, ar=2.8, ld=3.0)
music = dr.b * GN['dr'] + bs.b * GN['bs'] + ch.b * GN['ch'] + pd.b * GN['pd'] + ar.b * GN['ar'] + ld.b * GN['ld']; music = lp(music, 11000)
# ---- 効果音（1本目と同じ音＋話すところの音） ----
fxs = SRC.split('# ---- 効果音 ----\n')[1].split('# 表紙の終わりの盛り上がり')[0].replace('json.load(open(sys.argv[1]))', "M['sfx']")
for s in M['sfx']:
    if s['k'] == 'shutter': s['k'] = 'shut2' # くわしい版は、シャッターの音をやわらかく
exec(fxs)
for s in M['sfx']:
    t, k, v = s['t'], s['k'], s['v']
    if k == 'say': tt = T(.09); put(np.sin(2 * np.pi * (520 * tt + 1500 * tt ** 2)) * np.exp(-tt / .022) * np.minimum(1, tt / .002), t, .17 * v, .35, .15)
    elif k == 'shut2':
        tt = T(.08); c = lambda a, d: bp(rng.standard_normal(len(tt)), a, 5200) * np.exp(-tt / d) * np.minimum(1, tt / .0006); put(c(900, .006), t, .42, -.05, .2); put(c(1600, .009), t + .05, .28, .05); put(c(700, .014), t + .10, .38, 0, .2)
    elif k == 'mark': n = ('E5', 'F#5', 'A5', 'B5', 'D6')[int(s['x']) % 5]; put(marimba(f(m(n) + 12), .35), t, .22 * v, -.1 + .1 * s['x'], .3); put(noise_sweep(.22, 1800, 5200, 3000), t - .02, .10 * v)
# ---- 響き・仕上げ ----
L = int(1.5 * SR); tt = np.arange(L) / SR; ir = np.stack([hp(lp(rng.standard_normal(L), 6000), 300) for _ in range(2)]) * np.exp(-tt / .33) * np.minimum(1, tt / .012); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
send = dr.b * .04 + ch.b * .22 + ar.b * .6 + ld.b * .8 + pd.b * .1 + wet.b * .55; rev = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)])
e = np.abs(fx.b).max(0); k = int(.02 * SR); e = np.convolve(e, np.ones(k) / k, 'same'); duck = 1 - .28 * np.clip(e / .22, 0, 1); k = int(.05 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
x = music * .60 * duck + fx.b * .80 + rev * .6; x = hp(x, 28); t = np.arange(N) / SR; x *= np.clip((LEN - .15 - t) / 2.2, 0, 1) ** 1.3 * np.minimum(1, t / .004)
x = x / np.percentile(np.abs(x), 99.95) * .72; x = np.where(np.abs(x) < .5, x, np.sign(x) * (.5 + .27 * np.tanh((np.abs(x) - .5) / .27)))
from scipy.io import wavfile; x *= float(sys.argv[3]) if len(sys.argv) > 3 else .92; wavfile.write(sys.argv[2], SR, (np.clip(x, -1, 1).T * 32767).astype(np.int16)); print('peak', np.abs(x).max().round(3), 'rms', np.sqrt((x ** 2).mean()).round(4), 'sec', N / SR)
