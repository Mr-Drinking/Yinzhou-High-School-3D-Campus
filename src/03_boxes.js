/* ---------- box-based building system ----------
   Buildings are unions of axis-aligned boxes (x east, z south, y up, metres).
   Shared faces between abutting boxes are culled, parapets only run along free edges. */
const BOXES = [];
const STYLES = {
  fin: { bay: 1.45, fh: 3.9, tb: 4, tf: 2 },
  corr: { bay: 3.6, fh: 3.9, tb: 2, tf: 2 },
  dorm: { bay: 3.6, fh: 3.3, tb: 2, tf: 2 },
  slit: { bay: 1.25, fh: 3.225, tb: 4, tf: 2 },
  cw: { bay: 6, fh: 6, tb: 1, tf: 1, fixed: true },
  old: { bay: 3.2, fh: 4.2, tb: 1, tf: 1, fixed: true },
  euro: { bay: 4.2, fh: 3.6, tb: 2, tf: 2 },
  brick: { bay: 8, fh: 7.8, tb: 1, tf: 1, centred: true },
  bplain: { bay: 4, fh: 4, tb: 1, tf: 1, fixed: true },
  perf: { bay: 4, fh: 4, tb: 1, tf: 1, fixed: true },
  punch: { bay: 4, fh: 4, tb: 1, tf: 1, fixed: true },
  terra: { bay: 4, fh: 4, tb: 1, tf: 1, fixed: true },
  lattice: { bay: 1.6, fh: 1.6, tb: 1, tf: 1, fixed: true },
  tower: { bay: 8, fh: 2.6, tb: 1, tf: 1 },
  gym: { bay: 1.6, fh: 19, tb: 4, tf: 1 },
  glass: { bay: 1.0, fh: 2.0, tb: 2, tf: 2 },
  apt: { bay: 3.8, fh: 3.1, tb: 4, tf: 4 },
  apt2: { bay: 3.8, fh: 3.1, tb: 4, tf: 4 },
  block: { bay: 3.4, fh: 3.4, tb: 4, tf: 4 },
  block2: { bay: 3.4, fh: 3.4, tb: 4, tf: 4 }
};
const H5 = 20.6, H4 = 16.7, H3 = 12.8, HD = 17.6, HD6 = 20.9, KL = 8.9; // HD: 5F 公寓楼 1–6; HD6: 6F northern dorms; KL: 2F blocks of 科教中心
const SHOP_Z = -135.2;                                               // south face of the dormitory row and of the low block with the 小卖部 (lean-corrected)
const DORM_UNDERCROFTS = [];                                         // [x0, za, x1, zb] of each dormitory block whose ground floor is an open undercroft (filled by defineCampus)

function box(x0, z0, x1, z1, h, o) {
  const b = Object.assign({
    x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1),
    h: h, base: 0, wall: 'fin', roof: 'dark', parapet: 1.1
  }, o || {});
  BOXES.push(b);
  return b;
}
function sideStyle(b, side, len) {
  if (b.sides && b.sides[side]) return b.sides[side];
  if ((b.wall === 'fin' && len < 12.5) || (b.wall === 'dorm' && len < 14)) return 'brick';
  return b.wall;
}

function emitBoxes(G, rng) {
  const EPS = 0.06, T = 0.32;
  const capCol = C(PAL.cap), innerCol = C(shade(PAL.brickDark, -0.1)), undersideCol = C([70, 60, 58]);
  const paleCap = C([212, 176, 158]);                 // the pale precast coping of the dormitories, sports halls and canteen (cap: 1)
  for (const A of BOXES) {
    const W = A.x1 - A.x0, D = A.z1 - A.z0;
    const sides = [['s', W], ['e', D], ['n', W], ['w', D]];
    const hasRoof = A.roof !== 'none';
    const par = hasRoof ? A.parapet : 0;
    for (const [side, len] of sides) {
      const pt = s => side === 's' ? [A.x0 + s, A.z1] : side === 'n' ? [A.x1 - s, A.z0] : side === 'e' ? [A.x1, A.z1 - s] : [A.x0, A.z0 + s];
      const inward = side === 's' ? [0, -1] : side === 'n' ? [0, 1] : side === 'e' ? [-1, 0] : [1, 0];
      // neighbours hiding parts of this face
      const blk = [];
      for (const B of BOXES) {
        if (B === A) continue;
        // When a lower roofed neighbour B abuts a taller wall A, B's own parapet against A is culled,
        // so B only solidly covers A up to B's roof membrane (B.h - B.parapet) — eliminating any seam gap!
        const bh = (B.roof !== 'none' && B.parapet > 0 && B.h < A.h - 0.05) ? (B.h - B.parapet) : B.h;
        let lo, hi, touch;
        if (side === 's') { touch = B.z0 <= A.z1 + EPS && B.z1 > A.z1 + EPS; lo = Math.max(A.x0, B.x0); hi = Math.min(A.x1, B.x1); if (touch && hi - lo > 0.02) blk.push([lo - A.x0, hi - A.x0, B.base, bh]); }
        else if (side === 'n') { touch = B.z1 >= A.z0 - EPS && B.z0 < A.z0 - EPS; lo = Math.max(A.x0, B.x0); hi = Math.min(A.x1, B.x1); if (touch && hi - lo > 0.02) blk.push([A.x1 - hi, A.x1 - lo, B.base, bh]); }
        else if (side === 'e') { touch = B.x0 <= A.x1 + EPS && B.x1 > A.x1 + EPS; lo = Math.max(A.z0, B.z0); hi = Math.min(A.z1, B.z1); if (touch && hi - lo > 0.02) blk.push([A.z1 - hi, A.z1 - lo, B.base, bh]); }
        else { touch = B.x1 >= A.x0 - EPS && B.x0 < A.x0 - EPS; lo = Math.max(A.z0, B.z0); hi = Math.min(A.z1, B.z1); if (touch && hi - lo > 0.02) blk.push([lo - A.z0, hi - A.z0, B.base, bh]); }
      }
      const cuts = [0, len];
      for (const b of blk) { cuts.push(clamp(b[0], 0, len), clamp(b[1], 0, len)); }
      cuts.sort((a, b) => a - b);
      const styleName = sideStyle(A, side, len), st = STYLES[styleName], geo = G[styleName];
      const fh = A.fh || st.fh;
      const nb = Math.max(1, Math.round(len / st.bay));
      const U = s => st.fixed ? s / st.bay : st.centred ? (s - len / 2) / st.bay + 0.5 : (s / len) * nb / st.tb;
      const V = y => (st.fixed || st.centred) ? y / fh : (y - (A.vbase || 0)) / fh / st.tf;
      for (let k = 0; k < cuts.length - 1; k++) {
        const s0 = cuts[k], s1 = cuts[k + 1];
        if (s1 - s0 < 0.03) continue;
        const mid = (s0 + s1) / 2;
        const cover = blk.filter(b => b[0] <= mid && b[1] >= mid).sort((a, b) => a[2] - b[2]);
        const segs = []; let cur = A.base;
        for (const b of cover) {
          if (b[2] > cur + 0.05) segs.push([cur, Math.min(b[2], A.h), false]);
          cur = Math.max(cur, b[3]);
        }
        if (cur < A.h - 0.05) segs.push([cur, A.h, true]);
        const p0 = pt(s0), p1 = pt(s1);
        for (const [y0, y1, topFree] of segs) {
          if (y1 - y0 < 0.03) continue;
          geo.wall(p0[0], p0[1], p1[0], p1[1], y0, y1, U(s0), U(s1), V(y0), V(y1));
          if (topFree && par > 0) {
            const q0 = [p0[0] + inward[0] * T, p0[1] + inward[1] * T], q1 = [p1[0] + inward[0] * T, p1[1] + inward[1] * T];
            G.misc.wall(q1[0], q1[1], q0[0], q0[1], A.h - par, A.h, 0, 1, 0, 1, innerCol);
            G.misc.quad([p0[0], A.h, p0[1]], [p1[0], A.h, p1[1]], [q1[0], A.h, q1[1]], [q0[0], A.h, q0[1]], null, A.capCol ? C(A.capCol) : A.cap ? paleCap : capCol);
          }
        }
      }
    }
    if (A.base > 0.01 && !A.noBottom) G.misc.bottom(A.x0, A.z0, A.x1, A.z1, A.base, undersideCol);
    if (!hasRoof) continue;
    const ry = A.h - par;
    const longX = W >= D;
    /* every roof is a plain membrane here; whatever stands on it (photovoltaic tables, plant, tanks) is added
       piece by piece in buildRoofs, from the aerial photographs */
    if (A.roof === 'dark') G.roofDark.top(A.x0, A.z0, A.x1, A.z1, ry, 16);
    else if (A.roof === 'light') G.roofLight.top(A.x0, A.z0, A.x1, A.z1, ry, 16);
    else if (A.roof === 'mid') G.roofMid.top(A.x0, A.z0, A.x1, A.z1, ry, 16);
    else if (A.roof === 'atrium') {
      // long glazed roof over a corridor: pale panes between dark glazing bars
      G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C([92, 96, 96]));
      const alongZ = D > W, L = alongZ ? D : W, n = Math.max(2, Math.round(L / 3.3)), pane = C([168, 180, 174]);
      for (let k = 0; k < n; k++) {
        const a = k / n * L + 0.25, b = (k + 1) / n * L - 0.25;
        if (alongZ) G.misc.top(A.x0 + 1.2, A.z0 + a, A.x1 - 1.2, A.z0 + b, ry + 0.45, 1, 1, pane);
        else G.misc.top(A.x0 + a, A.z0 + 1.2, A.x0 + b, A.z1 - 1.2, ry + 0.45, 1, 1, pane);
      }
    }
    else if (A.roof === 'green') G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C([86, 132, 70]));
    else if (A.roof === 'salmon') G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C(PAL.salmon));
    else if (A.roof === 'white') G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C([236, 236, 232]));
    else if (A.roof === 'turf') G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C([84, 152, 74]));
    else if (A.roof === 'deck') G.misc.top(A.x0, A.z0, A.x1, A.z1, ry, 1, 1, C([206, 180, 168]));
    else if (A.roof === 'glass') { G.roofDark.top(A.x0, A.z0, A.x1, A.z1, ry, 16); G.skylight.top(A.x0 + 0.8, A.z0 + 0.8, A.x1 - 0.8, A.z1 - 0.8, ry + 0.5, 3, 3); }
    // rooftop clutter
    if (A.equip) {
      for (let k = 0; k < A.equip; k++) {
        const w = 1.2 + rng() * 2.2, d = 1 + rng() * 1.6, hh = 0.8 + rng() * 1.2;
        const x = lerp(A.x0 + 1.5, A.x1 - 1.5 - w, rng()), z = lerp(A.z0 + 1.5, A.z1 - 1.5 - d, rng());
        G.misc.box(x, ry, z, x + w, ry + hh, z + d, C(shade([188, 190, 192], (rng() - 0.5) * 0.3)), null, true);
      }
    }
    if (A.heaters) {
      // Dormitory roof equipment verified against 2024-09 & 2026-09 8K aerials (01_dorms_main & 02_dorms_north):
      //   heaters 1|2 (northern 6F dorms): bright-blue hot-water pipes + 3 blue horizontal tanks + white condensers;
      //   heaters 3|4 (main 公寓楼 1–6): white insulated pipes + silver-white horizontal tanks & heat-pump condenser clusters (NO blue pipes!).
      const isBlue = A.heaters <= 2;
      const pipeC = isBlue ? C([72, 146, 212]) : C([232, 234, 232]);
      const tankA = isBlue ? C([72, 146, 212]) : C([218, 222, 224]);
      const tankB = isBlue ? C([60, 128, 196]) : C([198, 204, 208]);
      const stand = C([214, 200, 190]), unit = C([228, 230, 230]), unitTop = C([166, 170, 174]);
      const zc = (A.z0 + A.z1) / 2, xa = A.x0 + 2.2, xb = A.x1 - 2.2;
      for (const dz of [0.9, 1.5]) G.misc.box(xa, ry + 0.34, zc + dz, xb, ry + 0.56, zc + dz + 0.22, pipeC, pipeC, true);
      for (let x = xa + 2; x < xb - 1; x += 8.5) {
        G.misc.box(x, ry, zc + 0.75, x + 0.55, ry + 0.34, zc + 1.9, stand, stand, true);
        G.misc.box(x + 0.15, ry + 0.34, zc - 2.6, x + 0.33, ry + 0.5, zc + 0.9, unit, unit, true);      // white branch going to the rooms below
      }
      const xc = A.x0 + W * ((A.heaters === 2 || A.heaters === 4) ? 0.3 : 0.7);
      const nTanks = isBlue ? 3 : 2;
      for (let k = 0; k < nTanks; k++) {
        const z = zc - (isBlue ? 3.5 : 2.9) + k * 1.55;
        G.misc.tube([xc - 2.0, ry + 0.96, z], [xc + 2.0, ry + 0.96, z], 0.64, 10, (k & 1) ? tankB : tankA, true);
        for (const dx of [-1.25, 1.25]) G.misc.box(xc + dx - 0.12, ry, z - 0.48, xc + dx + 0.12, ry + 0.48, z + 0.48, stand, stand, true);
      }
      const nUnits = isBlue ? 2 : 4;
      for (let k = 0; k < nUnits; k++) G.misc.box(xc - 5.6 + k * 1.35, ry, zc - 3.3, xc - 4.5 + k * 1.35, ry + 1.35, zc - 2.35, unit, unitTop, true);
    }
  }
}
/* helper for trees / painting: is the point under any ground-touching or low-cantilevered box (with margin)? */
function inAnyBox(x, z, m) {
  for (const b of BOXES) if (b.base < 12 && x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m) return true;
  return false;
}
