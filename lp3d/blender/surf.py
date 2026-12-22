"""細分割した面を部品に切り分けるための小さな道具（numpy）"""
import numpy as np
from lib import *

class Surf:
    """三角形の面。P=点, N=法線, T=三角形, G=三角形ごとの元の面番号"""
    def __init__(s, P, N, T, G): s.P, s.N, s.T, s.G = np.asarray(P, float), np.asarray(N, float), np.asarray(T, int).reshape(-1, 3), np.asarray(G, int)
    @staticmethod
    def from_obj(ob, attr='src'):
        me = evaluated_mesh(ob)
        n = len(me.vertices); P = np.empty(n * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
        N = np.empty(n * 3); me.vertex_normals.foreach_get('vector', N); N = N.reshape(-1, 3)
        me.calc_loop_triangles(); m = len(me.loop_triangles)
        T = np.empty(m * 3, np.int32); me.loop_triangles.foreach_get('vertices', T)
        pi = np.empty(m, np.int32); me.loop_triangles.foreach_get('polygon_index', pi)
        a = np.empty(len(me.polygons), np.int32); me.attributes[attr].data.foreach_get('value', a)
        bpy.data.meshes.remove(me)
        return Surf(P, N, T.reshape(-1, 3), a[pi])
    def pick(s, mask):
        T = s.T[mask]; u, inv = np.unique(T.ravel(), return_inverse=True)
        return Surf(s.P[u], s.N[u], inv.reshape(-1, 3), s.G[mask])
    def refine(s, f, lmin=.026, it=3, band=1.0):
        """f=0 の境目が通る三角形だけを細かく割る（割った点は、なめらかな面の上に置く）"""
        P, N, T, G = s.P, s.N, s.T, s.G
        for _ in range(it):
            v = f(P)
            tv = v[T]; L = np.stack([np.linalg.norm(P[T[:, i]] - P[T[:, (i + 1) % 3]], axis=1) for i in range(3)], 1)
            c = P[T].mean(1); vc = f(c)
            near = (tv.min(1) * tv.max(1) <= 0) | (np.sign(vc) != np.sign(tv[:, 0])) | (np.minimum(np.abs(tv).min(1), np.abs(vc)) < L.max(1) * .10 * band)
            near &= L.max(1) > lmin
            if not near.any(): break
            Lm = L.max(1)
            sp = set()
            for t, l in zip(T[near], L[near]):
                for i in range(3):
                    if l[i] > max(lmin, l.max() * .45): a_, b_ = int(t[i]), int(t[(i + 1) % 3]); sp.add((a_, b_) if a_ < b_ else (b_, a_))
            if not sp: break
            E = np.array(sorted(sp)); A, B_ = P[E[:, 0]], P[E[:, 1]]; NA, NB = N[E[:, 0]], N[E[:, 1]]; D = B_ - A
            ta = D - NA * (D * NA).sum(1)[:, None]; tb = D - NB * (D * NB).sum(1)[:, None]
            M = (A + B_) / 2 + (ta - tb) / 8; NM = NA + NB; NM /= np.linalg.norm(NM, axis=1)[:, None]
            mid = {(int(a_), int(b_)): len(P) + i for i, (a_, b_) in enumerate(E)}
            P, N = np.vstack([P, M]), np.vstack([N, NM])
            nT, nG = [], []
            get = lambda a_, b_: mid.get((a_, b_) if a_ < b_ else (b_, a_))
            for t, g in zip(T.tolist(), G.tolist()):
                a_, b_, c_ = t; m = [get(a_, b_), get(b_, c_), get(c_, a_)]; k = sum(x is not None for x in m)
                if k == 0: nT.append(t); nG.append(g); continue
                if k == 3: q = [(a_, m[0], m[2]), (m[0], b_, m[1]), (m[2], m[1], c_), (m[0], m[1], m[2])]
                elif k == 1:
                    i = next(i for i in range(3) if m[i] is not None); x, y, z = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; q = [(x, m[i], z), (m[i], y, z)]
                else:
                    i = next(i for i in range(3) if m[i] is None); x, y, z = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; my, mz = m[(i + 1) % 3], m[(i + 2) % 3]  # 辺 yz, zx が割れる
                    q = [(my, z, mz), (x, y, my), (x, my, mz)]
                nT += q; nG += [g] * len(q)
            T, G = np.array(nT), np.array(nG)
        return Surf(P, N, T, G)
    def clip(s, f, keep_positive=True, snap=.28):
        """f(P)->値。値が正の側だけ残す。境目に近い点は境目の上へ寄せて、細かい切れはしを作らない"""
        sg = 1.0 if keep_positive else -1.0
        P, N = s.P.copy(), s.N.copy(); val = f(P) * sg
        if (val > 0).all(): return s
        e = np.concatenate([s.T[:, [0, 1]], s.T[:, [1, 2]], s.T[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0)
        def roots(ed, P):
            A, B_ = P[ed[:, 0]], P[ed[:, 1]]; va = (f(A) * sg) > 0; t0, t1 = np.zeros(len(ed)), np.ones(len(ed))
            for _ in range(20):
                t = (t0 + t1) / 2; vm = (f(A + (B_ - A) * t[:, None]) * sg) > 0
                same = vm == va; t0 = np.where(same, t, t0); t1 = np.where(same, t1, t)
            return (t0 + t1) / 2
        ed = e[(val[e[:, 0]] > 0) != (val[e[:, 1]] > 0)]
        t = roots(ed, P) if len(ed) else np.zeros(0)
        # 近い端を境目へ寄せる
        best = {}
        for (a_, b_), tt in zip(ed.tolist(), t.tolist()):
            if tt < snap and (a_ not in best or tt < best[a_][0]): best[a_] = (tt, b_, tt)
            if 1 - tt < snap and (b_ not in best or 1 - tt < best[b_][0]): best[b_] = (1 - tt, a_, 1 - tt)
        P0, N0 = P.copy(), N.copy(); sgn = np.where(val > 0, 1, -1)
        for v, (_, o, tt) in best.items():
            P[v] = P0[v] + (P0[o] - P0[v]) * tt; q = N0[v] * (1 - tt) + N0[o] * tt; N[v] = q / np.linalg.norm(q); sgn[v] = 0
        ed = e[sgn[e[:, 0]] * sgn[e[:, 1]] < 0]; n = len(P)
        if len(ed):
            A, B_ = P[ed[:, 0]], P[ed[:, 1]]; va = sgn[ed[:, 0]] > 0; t0, t1 = np.zeros(len(ed)), np.ones(len(ed))
            for _ in range(20):
                tm = (t0 + t1) / 2; vm = (f(A + (B_ - A) * tm[:, None]) * sg) > 0
                same = vm == va; t0 = np.where(same, tm, t0); t1 = np.where(same, t1, tm)
            tt = ((t0 + t1) / 2)[:, None]
            NP = A + (B_ - A) * tt; NN = N[ed[:, 0]] * (1 - tt) + N[ed[:, 1]] * tt; NN /= np.linalg.norm(NN, axis=1)[:, None]
            idx = {(int(a_), int(b_)): n + i for i, (a_, b_) in enumerate(ed)}
        else: NP = np.zeros((0, 3)); NN = np.zeros((0, 3)); idx = {}
        st = sgn[s.T]; mn, mx = st.min(1), st.max(1)
        keep = (mn >= 0) & (mx > 0)
        flat = (mn == 0) & (mx == 0)
        if flat.any(): keep[flat] = (f(P[s.T[flat]].mean(1)) * sg) > 0
        T, G = [s.T[keep]], [s.G[keep]]; ext, eg = [], []
        for ti in np.nonzero((mn < 0) & (mx > 0))[0]:
            tri = s.T[ti].tolist(); poly = []
            for i in range(3):
                a_, b_ = tri[i], tri[(i + 1) % 3]
                if sgn[a_] >= 0: poly.append(a_)
                if sgn[a_] * sgn[b_] < 0: poly.append(idx[(a_, b_) if a_ < b_ else (b_, a_)])
            for i in range(1, len(poly) - 1): ext.append((poly[0], poly[i], poly[i + 1])); eg.append(s.G[ti])
        if ext: T.append(np.array(ext)); G.append(np.array(eg))
        r = Surf(np.vstack([P, NP]), np.vstack([N, NN]), np.vstack(T), np.concatenate(G))
        if not len(r.T): return r
        return r.pick(np.ones(len(r.T), bool)).weld()
    def weld(s, d=2e-4):
        """とても近い点をまとめて、つぶれた三角形を消す"""
        q = np.round(s.P / d).astype(np.int64); _, first, inv = np.unique(q, axis=0, return_index=True, return_inverse=True)
        T = inv.ravel()[s.T]; ok = (T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 2] != T[:, 0])
        r = Surf(s.P[first], s.N[first], T[ok], s.G[ok]); return r.pick(np.ones(len(r.T), bool))
    def boundary(s):
        """ふちの辺（向きつき）と、点ごとの内向きの方向"""
        E = {}
        for t in s.T:
            for i in range(3):
                a, b = int(t[i]), int(t[(i + 1) % 3])
                E[(a, b)] = 1
        return [(a, b) for (a, b) in E if (b, a) not in E]
    def panel(s, gap=.002, round_=.0022, depth=.016):
        """すき間のぶんだけ縮めて、ふちを内側へ折り返す（パネルの厚み）"""
        be = s.boundary()
        P, N = s.P.copy(), s.N.copy()
        inn = {}
        for a, b in be:
            d = P[b] - P[a]; L = np.linalg.norm(d)
            if L < 1e-9: continue
            d = d / L
            for v in (a, b):
                q = np.cross(N[v], d); inn.setdefault(v, []).append(q / max(1e-9, np.linalg.norm(q)))
        ids = list(inn); mp = {}
        dirs = {}
        for v in ids:
            q = np.sum(inn[v], 0); l = np.linalg.norm(q); q = q / l if l > 1e-6 else inn[v][0]
            # 角では、両方の辺から同じだけ離れるように少し長くする
            c = max(.45, float(np.dot(q, inn[v][0]))); dirs[v] = q / c
        base = s.P
        loops = [(gap + round_, 0.0, 0.15), (gap + round_ * .3, -round_ * .35, 0.62), (gap, -round_ * 1.4, .97), (gap, -depth, 1.0)]
        nP, nN = [], []; n = len(P)
        for li, (ins, h, side) in enumerate(loops):
            for i, v in enumerate(ids):
                p = base[v] + dirs[v] * ins + s.N[v] * h
                nn = s.N[v] * (1 - side) - dirs[v] / np.linalg.norm(dirs[v]) * side; nn = nn / np.linalg.norm(nn)
                if li == 0: P[v] = p; N[v] = nn
                else: nP.append(p); nN.append(nn)
        ix = {v: i for i, v in enumerate(ids)}; m = len(ids)
        def nid(li, v): return v if li == 0 else n + (li - 1) * m + ix[v]
        ext = []
        for a, b in be:
            for li in range(len(loops) - 1):
                p, q, r, t = nid(li, a), nid(li, b), nid(li + 1, b), nid(li + 1, a)
                ext += [(p, t, q), (q, t, r)]
        G = np.concatenate([s.G, np.full(len(ext), -1)])
        return Surf(np.vstack([P, np.array(nP)]), np.vstack([N, np.array(nN)]), np.vstack([s.T, np.array(ext)]), G)
    def offset(s, d): return Surf(s.P + s.N * d, s.N, s.T, s.G)
    def flip(s): return Surf(s.P, -s.N, s.T[:, ::-1], s.G)
    def obj(s, name, m):
        ob = mesh_obj(name, s.P, s.T, [m] if m else None)
        ob.data.normals_split_custom_set_from_vertices([tuple(v) for v in s.N])
        return ob

def merge(*ss_):
    P, N, T, G = [], [], [], []; o = 0
    for s in ss_: P.append(s.P); N.append(s.N); T.append(s.T + o); G.append(s.G); o += len(s.P)
    return Surf(np.vstack(P), np.vstack(N), np.vstack(T), np.concatenate(G))

def sdf_poly(poly, r=0.0):
    """2次元の多角形の符号つき距離（内側が正）。r で角を丸める。poly は凸でなくてもよい"""
    V = np.asarray(poly, float); n = len(V)
    if r > 0:
        area = 0.5 * sum(V[i][0] * V[(i + 1) % n][1] - V[(i + 1) % n][0] * V[i][1] for i in range(n)); sg = 1 if area > 0 else -1
        out = []
        for i in range(n):
            a, b, c = V[i - 1], V[i], V[(i + 1) % n]; u, w = (a - b), (c - b); lu, lw = np.linalg.norm(u), np.linalg.norm(w); u, w = u / lu, w / lw
            cosang = np.clip(np.dot(u, w), -1, 1); half = math.acos(cosang) / 2
            if half > math.radians(82): out.append(b); continue
            t = min(r / math.tan(half), lu * .48, lw * .48); rr = t * math.tan(half)
            bis = (u + w) / np.linalg.norm(u + w); cen = b + bis * (rr / math.sin(half)); p0, p1 = b + u * t, b + w * t
            a0, a1 = math.atan2(*(p0 - cen)[::-1]), math.atan2(*(p1 - cen)[::-1]); d = (a1 - a0 + math.pi) % (2 * math.pi) - math.pi
            for k in range(7): q = a0 + d * k / 6; out.append(cen + rr * np.array([math.cos(q), math.sin(q)]))
        V = np.array(out); n = len(V)
    A = V; B_ = np.roll(V, -1, 0); E = B_ - A; EE = (E * E).sum(1)
    def f(q):
        q = np.asarray(q, float); W = q[:, None, :] - A[None]
        t = np.clip((W * E[None]).sum(2) / EE[None], 0, 1); D = W - E[None] * t[..., None]; d = np.sqrt((D * D).sum(2)).min(1)
        ya, yb = A[None, :, 1], B_[None, :, 1]; y = q[:, 1:2]; x = q[:, 0:1]
        cond = (ya > y) != (yb > y); xi = (B_[None, :, 0] - A[None, :, 0]) * (y - ya) / np.where(yb - ya == 0, 1e-12, yb - ya) + A[None, :, 0]
        ins = (cond & (x < xi)).sum(1) % 2 == 1
        return np.where(ins, d, -d)
    return f
