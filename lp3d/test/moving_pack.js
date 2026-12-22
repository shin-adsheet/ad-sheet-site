// 荷台への積み方（10cmのマスで、低いところ・奥から詰める）
const SIZE = { fridge: [0.66, 1.75, 0.67], cupboard: [0.92, 1.79, 0.48], shelf: [0.81, 1.78, 0.3], lamp: [0.38, 1.53, 0.38], washer: [0.62, 0.9, 0.63], bed: [1.04, 0.87, 2.04], sofa: [1.82, 0.85, 0.85], table: [1.6, 0.96, 1.49], tv: [1.36, 1.16, 0.41], desk: [1.2, 0.99, 0.6], bike: [1.67, 1.01, 0.6], microwave: [0.52, 1.04, 0.41], cases: [0.44, 0.74, 0.44], plant: [0.51, 1.08, 0.48], aircon: [0.82, 0.28, 0.24] };
const BEDS = [[1.95, 1.4, 1.25], [3.1, 1.6, 1.85], [4.3, 1.75, 2.0], [4.8, 2.0, 2.15], [6.2, 2.1, 2.3]];
const SOFT = { aircon: 1, cases: 1, box: 1, microwave: 1 };
function pack(keys, nb, bed) {
  const C = 0.1, nx = Math.floor(bed[0] / C + 0.01), nz = Math.floor(bed[1] / C + 0.01), hm = new Float32Array(nx * nz), out = { places: {}, boxes: [], ok: true, vol: 0 };
  const list = Object.keys(SIZE).filter((k) => keys[k]).map((k) => ({ k, s: SIZE[k] })); for (let i = 0; i < nb; i++) list.push({ k: 'box', s: [0.44, 0.33, 0.34] });
  for (const it of list) {
    const [sx, sy, sz] = it.s; let best = null;
    for (const rot of [0, 1]) { const fx = Math.ceil((rot ? sz : sx) / C - 0.45), fz = Math.ceil((rot ? sx : sz) / C - 0.45);
      for (let x = 0; x + fx <= nx; x++) for (let z = 0; z + fz <= nz; z++) { let b = 0, lo = 9; for (let i = x; i < x + fx; i++) for (let j = z; j < z + fz; j++) { const h = hm[i * nz + j]; if (h > b) b = h; if (h < lo) lo = h; } if (b > 0.01 && !SOFT[it.k]) continue; if (b - lo > 0.06) continue; if (b + sy > bed[2]) continue; const sc = (x + fx) * 1.0 + b * (it.k === 'box' ? 1.2 : 2.0) + z * 0.02 + (it.k !== 'box' && rot ? 0.05 : 0); if (!best || sc < best.sc) best = { sc, x, z, fx, fz, b, rot }; } }
    if (!best) { out.ok = false; continue; }
    for (let i = best.x; i < best.x + best.fx; i++) for (let j = best.z; j < best.z + best.fz; j++) hm[i * nz + j] = best.b + sy; out.vol += sx * sy * sz; const p = { x: (best.x + best.fx / 2) * C, z: (best.z + best.fz / 2) * C, y: best.b, rot: best.rot }; if (it.k === 'box') out.boxes.push(p); else out.places[it.k] = p;
  }
  return out;
}
function plan(keys, nb) { for (let i = 0; i < 5; i++) { const r = pack(keys, nb, BEDS[i]); if (r.ok || i === 4) return Object.assign(r, { truck: i, pct: Math.min(100, Math.round(r.vol / (BEDS[i][0] * BEDS[i][1] * BEDS[i][2]) / 0.62 * 100)) }); } }
if (typeof module !== 'undefined') module.exports = { pack, plan, SIZE, BEDS };
