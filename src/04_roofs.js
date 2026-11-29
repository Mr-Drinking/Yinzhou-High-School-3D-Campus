/* ---------- what stands on the roofs ----------
   Sources: the school TV station's aerial stills of 2024-08 and 2026-09 (the latter rectified to plan with a fitted
   camera) and satellite imagery. Positions are in the same local metre grid as the buildings.

   Photovoltaic modules are NOT a roof finish here. They stand on low frames in east–west rows tilted to the south,
   with walkways between the rows and white cable trays beside them, and only on these roofs:
     教学楼 1–4 and the spine joining them · three bars and one wing of the 科教中心 · the canteen's south half ·
     the west sports hall (laid on its sawtooth) · the neighbouring 蓝青 school.
   Nothing on: library, clock tower, 校史馆, the west building by the lawn, gate bridge, dormitories (hot-water
   tanks instead), the east sports hall (bare sawtooth), the observatory bar and the lecture hall. */
function buildRoofs(G, rng) {
  const white = C([232, 234, 236]), under = C([50, 52, 58]), unit = C([226, 228, 228]), unitTop = C([160, 164, 170]), grey = C([146, 148, 150]);

  /* one table of modules: x0..x1, north (high) edge at zn, south (low) edge at zs, on a roof at height y */
  const table = (x0, x1, zn, zs, y) => {
    const lo = y + 0.3, hi = lo + (zs - zn) * 0.17, u0 = x0 / 4.536, u1 = x1 / 4.536;
    G.pv.quad([x0, lo, zs], [x1, lo, zs], [x1, hi, zn], [x0, hi, zn], [u0, 0, u1, 0, u1, 1, u0, 1]);
    G.misc.quad([x1, y, zn], [x0, y, zn], [x0, hi, zn], [x1, hi, zn], null, under);                 // shaded back of the frame
    G.misc.tri([x1, y, zs], [x1, y, zn], [x1, hi, zn], null, under);
    G.misc.tri([x0, y, zn], [x0, y, zs], [x0, hi, zn], null, under);
  };
  /* a long row: tables end to end with a narrow gap every few modules */
  const strip = (x0, x1, zn, zs, y, seg) => {
    const n = Math.max(1, Math.round((x1 - x0) / (seg || 13.6))), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) table(x0 + i * w + 0.22, x0 + (i + 1) * w - 0.22, zn, zs, y);
  };
  /* short rows stacked north to south: the form used where the roof itself runs north–south */
  const stack = (x0, x1, z0, z1, y, o) => {
    o = Object.assign({ depth: 1.9, pitch: 2.75, split: 0 }, o || {});
    for (let z = z0; z + o.depth <= z1 + 0.01; z += o.pitch) {
      if (o.split) { table(x0, o.split - 0.3, z, z + o.depth, y); table(o.split + 0.3, x1, z, z + o.depth, y); }
      else if (x1 - x0 > 18) strip(x0, x1, z, z + o.depth, y);
      else table(x0, x1, z, z + o.depth, y);
    }
  };
  /* white cable tray along a polyline of [x, z] points (axis-aligned runs) */
  const tray = (pts, y, w) => {
    w = w || 0.3;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      G.misc.box(Math.min(a[0], b[0]) - w / 2, y + 0.1, Math.min(a[1], b[1]) - w / 2, Math.max(a[0], b[0]) + w / 2, y + 0.36, Math.max(a[1], b[1]) + w / 2, white, white, true);
    }
  };
  const ac = (x, z, y, w, d, h) => G.misc.box(x, y, z, x + (w || 1.1), y + (h || 1.5), z + (d || 0.95), unit, unitTop, true);
  /* white roof ventilator: a drum on a short duct */
  const vent = (x, z, y, r) => {
    r = r || 0.6;
    G.misc.box(x - r * 0.7, y, z - r * 0.7, x + r * 0.7, y + 0.5, z + r * 0.7, unit, unit, true);
    G.misc.cyl(x, z, r, r, y + 0.5, y + 1.15, 10, white, unitTop);
  };
  const bulk = (x0, z0, x1, z1, y, h, col) => G.misc.box(x0, y, z0, x1, y + h, z1, col || grey, C([120, 122, 126]), true);

  /* ===== 教学楼 1–4 (lean-corrected: T4 -3.5 m & 11.5 m deep, T1–T3 and spine -2.8 m) ===== */
  const yT = H5 - 1.1, yT4 = H4 - 1.1;                // 教学楼 4 is one floor taller than 教学楼 1–3 and the spine
  // each bar: two rows along its length, a tray between them, the south band left clear with a small plant housing
  for (const [zN, depth] of [[-26.3, 11], [10.2, 11], [47.2, 12]]) {
    strip(48.6, 103, zN + 1.1, zN + 3.9, yT4); strip(48.6, 103, zN + 5.1, zN + 7.9, yT4);
    tray([[48.2, zN + 4.5], [103.6, zN + 4.5]], yT4);
    bulk(56, zN + depth - 2.5, 61, zN + depth - 0.6, yT4, 1.3);
  }
  // 教学楼4 (-63.5..-52.0): rows on its western two thirds; over the east end a raised, cream-edged roof light
  strip(48.6, 84.4, -62.2, -59.2, yT); strip(48.6, 84.4, -57.6, -54.6, yT); tray([[44.6, -62.8], [85, -62.8]], yT);
  (function () {
    const cream = C([222, 206, 172]), pane = C([92, 104, 114]), x0 = 85.6, x1 = 107.4, z0 = -62.0, z1 = -53.2, h = 1.25, t = 0.55;
    G.misc.box(x0, yT, z0, x1, yT + h, z1, cream, cream, true);
    G.misc.top(x0 + t, z0 + t, (x0 + x1) / 2 - t / 2, z1 - t, yT + h + 0.02, 1, 1, pane);
    G.misc.top((x0 + x1) / 2 + t / 2, z0 + t, x1 - t, z1 - t, yT + h + 0.02, 1, 1, pane);
  })();
  // the spine: short rows in two columns, the tray stepping between them; a white kerb along its west edge
  stack(106.2, 113.7, -48.4, 55.4, yT4, { split: 109.95, depth: 1.8, pitch: 3.2 });
  tray([[105.45, -49.2], [105.45, -39.0], [109.95, -39.0], [109.95, -12.0], [105.45, -12.0], [105.45, 4.5], [109.95, 4.5], [109.95, 28.7], [114.35, 28.7], [114.35, 42.4], [109.95, 42.4], [109.95, 56.6]], yT4);
  G.misc.box(104.45, yT4, -49.4, 104.9, yT4 + 0.3, 55.2, white, white, true);
  tray([[44.3, -49.8], [44.3, 46.2]], yT4, 0.24);                          // pipe along the west gallery
  bulk(48.5, -11.5, 51.5, -7.5, yT4, 0.9); bulk(48.5, 25.5, 51.5, 29.5, yT4, 0.9);

  /* ===== 图书馆 (-3.5 m): no panels; white condensers at the foot of the reading-hall wedge and a white pipe loop ===== */
  (function () {
    const y = 20.9 - 1.2;
    for (let k = 0; k < 12; k++) if (k !== 5) ac(-17.5 + k * 3.1, -91.9, y, 2.3, 1.0, 1.6);
    tray([[-29, -93.7], [31, -93.7], [31, -55.7], [-44.2, -55.7], [-44.2, -60.9]], y, 0.26);
    for (const x of [-18, -8, 5, 14]) { G.misc.box(x, y, -60.1, x + 2.2, y + 0.9, -57.7, unit, unitTop, true); }
    bulk(22.5, -70.0, 25.8, -66.0, y, 1.5, C([200, 176, 160]));
  })();

  /* ===== 科教中心 (four storeys, -2.8 m) ===== */
  const yK = H4 - 1.1;
  // south bar: clear band on its north side
  strip(-145, -76, -60.3, -57.5, yK); strip(-145, -76, -56.8, -54.0, yK); tray([[-145.6, -60.9], [-75.4, -60.9]], yK);
  for (const x of [-128, -112, -84]) ac(x, -62.7, yK, 1.0, 0.8, 0.9);
  // middle bar: two rows, with five white ventilators and the tray between them
  strip(-171.6, -76, -98.1, -95.3, yK); strip(-171.6, -76, -92.0, -89.2, yK); tray([[-171.6, -92.9], [-75.2, -92.9]], yK);
  for (const x of [-134, -122, -110, -98, -86]) vent(x, -94.3, yK);
  G.misc.box(-147.9, yK, -98.7, -147.45, yK + 0.3, -88.1, white, white, true); G.misc.box(-145.9, yK, -98.7, -145.45, yK + 0.3, -88.1, white, white, true);
  // the wing joining them: short rows between two trays
  stack(-70.6, -64.8, -86.8, -64.8, yK, { depth: 1.8, pitch: 3.2 }); tray([[-71.6, -88.2], [-71.6, -64.0]], yK, 0.24); tray([[-63.8, -88.2], [-63.8, -65.8]], yK, 0.24);
  // north bar
  strip(-145, -77, -177.2, -174.4, yK); strip(-145, -77, -173.4, -170.6, yK); tray([[-145.2, -173.9], [-76.2, -173.9]], yK);
  ac(-72, -174.8, yK, 2.2, 2, 1.1);
  // 科艺楼 rooftop green gardens with timber deck paths & open brick pergola beams (DJI_0132@55s & DJI_0044@116s)
  (function () {
    const turfC = C([86, 134, 68]), deckC = C([116, 76, 62]), bk = C(shade(PAL.brick, -0.02)), cap = C(PAL.cap);
    const glFrame = C([62, 66, 70]), glPane = C([158, 178, 184]);
    // 1) South observatory bar west half (-134.5..-96.0, DJI_0136 d136_05/06): sunken green roof terrace + wooden deck + 2 brick cross-beams + glass skylight strip
    G.misc.top(-134.5, -132.2, -96.0, -124.2, yK + 0.04, 1, 1, turfC);
    G.misc.top(-131.0, -129.6, -116.0, -127.0, yK + 0.08, 1, 1, deckC);
    G.misc.top(-116.0, -131.0, -101.0, -128.4, yK + 0.08, 1, 1, deckC);
    for (const x of [-134.5, -121.7, -108.8, -96.0]) G.misc.box(x - 0.30, yK + 0.85, -132.4, x + 0.30, H4, -123.5, bk, cap, false);
    G.misc.box(-134.5, yK + 0.85, -124.2, -96.0, H4, -123.5, bk, cap, false);
    // narrow skylight corridor along the north rim of the observatory bar (-134.5..-96.0, z -134.0..-132.2)
    G.misc.box(-134.5, yK, -133.9, -96.0, yK + 0.55, -132.2, glFrame, glPane, false);
    for (let x = -134.0; x <= -96.5; x += 2.2) G.misc.box(x - 0.08, yK + 0.55, -133.9, x + 0.08, yK + 0.65, -132.2, glFrame, glFrame, false);
    // 2) East wing behind 演播厅 (-73.2..-63.2, z -166.5..-134.8): green planted terrace + stepped timber deck + open brick cross-beams
    G.misc.top(-73.0, -166.5, -63.4, -134.8, yK + 0.04, 1, 1, turfC);
    G.misc.top(-71.2, -163.0, -68.4, -148.0, yK + 0.08, 1, 1, deckC);
    G.misc.top(-69.0, -150.0, -66.2, -138.0, yK + 0.08, 1, 1, deckC);
    for (let z = -166.0; z <= -135.5; z += 6.1) G.misc.box(-73.6, yK + 0.85, z - 0.28, -62.8, H4, z + 0.28, bk, cap, false);
  })();
  // 行政楼 (-2.2 m): one pipe run with short branches
  tray([[-87, 9.4], [-42, 9.4]], H3 - 1.1, 0.24);
  for (const x of [-78, -62, -48]) tray([[x, 7.6], [x, 11.2]], H3 - 1.1, 0.22);

  /* ===== canteen (-2.4 m; roof terrace with open brick frame, NW stairwell headhouse, blue canopies, east duct) ===== */
  (function () {
    const y = 14.2 - 1.1;
    stack(170, 209.5, -84.7, -60.6, y, { depth: 2.0, pitch: 2.75 });
    for (let k = 0; k < 14; k++) ac(186 + k * 1.5, -59.0, y);                               // the long row of condensers on the south edge
    // open frame around the roof terrace on the north side: posts, a ring beam and cross beams, in the same brick
    const bk = C(shade(PAL.brick, -0.03)), top = C([206, 176, 160]), y0 = 9.84, yb = 13.3, yt = 14.2;
    G.misc.box(168, yb, -107.4, 212, yt, -106.6, bk, top); G.misc.box(168, yb, -106.6, 168.8, yt, -86.4, bk, top);
    for (const x of [182.3, 197]) G.misc.box(x, yb, -106.6, x + 0.7, yt, -86.4, bk, top);
    G.misc.box(168.8, yb, -97.3, 212, yt, -96.6, bk, top);
    for (const x of [168, 182.3, 197, 211.3]) G.misc.box(x, y0, -107.4, x + 0.7, yb, -106.7, bk, bk, true);
    G.misc.box(168, y0, -97.3, 168.7, yb, -96.6, bk, bk, true);
    // east-wing rooftop mechanical plant, duct (strictly on east wing x 212..219, NOT floating over the open 3F terrace) & solar strip (04_gym_egate & full_v24_46_33_dorms)
    stack(212.8, 218.2, -105.6, -90.4, y, { depth: 1.8, pitch: 2.65 });
    G.misc.box(213.2, y, -88.2, 217.6, y + 1.35, -84.0, unit, unitTop, true);
    G.misc.box(214.6, y + 0.55, -104.2, 215.5, y + 1.25, -88.0, white, white, true);
    G.misc.box(213.4, y, -83.8, 217.6, y + 0.28, -76.0, white, white, true);
  })();

  /* ===== sports halls (-3.2 m): sawtooth metal roofs, ridges running north–south ===== */
  (function () {
    const ry = 19 - 1.2, h = 1.45, off = 0.75;
    const steep = C([56, 66, 80]), slope = C([138, 150, 164]), endC = C([208, 212, 214]), ridgeC = C([214, 218, 222]), gutterC = C([62, 68, 76]);
    const saw = (xa, xb, za, zb, w, pv) => {
      const n = Math.round((xb - xa) / w); w = (xb - xa) / n;
      for (let i = 0; i < n; i++) {
        const x0 = xa + i * w, x1 = x0 + w, xp = x0 + off, yp = ry + h;
        G.misc.quad([x0, ry, za], [x0, ry, zb], [xp, yp, zb], [xp, yp, za], null, steep);          // short steep glazed face, west
        G.misc.quad([xp, yp, za], [xp, yp, zb], [x1, ry, zb], [x1, ry, za], null, slope);          // long standing-seam face, east
        G.misc.box(xp - 0.08, yp - 0.04, za, xp + 0.12, yp + 0.08, zb, ridgeC, ridgeC, false);     // crisp bright metal ridge cap (DJI_0138_04/06)
        G.misc.box(x1 - 0.14, ry, za, x1 + 0.06, ry + 0.12, zb, gutterC, gutterC, false);          // dark valley gutter seam
        G.misc.tri([x0, ry, zb], [x1, ry, zb], [xp, yp, zb], null, endC);                           // gable, south
        G.misc.tri([x1, ry, za], [x0, ry, za], [xp, yp, za], null, endC);                           // gable, north
        if (pv && i > 0 && i < n - 1) {
          // modules laid flat on the long face
          const e = 0.07, a = za + 3, b = zb - 1.5, t0 = 0.08, t1 = 0.94;
          const P = (t, z) => [lerp(xp, x1, t), lerp(yp, ry, t) + e, z];
          G.pv.quad(P(t0, a), P(t0, b), P(t1, b), P(t1, a), [a / 4.536, 1, b / 4.536, 1, b / 4.536, 0, a / 4.536, 0]);
        }
      }
    };
    saw(178.5, 208.5, -34.2, 4.3, 3.0, true);         // west hall: panels on the sawtooth (2026 still)
    saw(231.5, 274.5, -34.2, 4.3, 3.07, false);       // east hall: 14 bare metal ridges leaving dark-charcoal flat east roof terrace (zoom_egate_gym!)
    for (let k = 0; k < 12; k++) ac(172.2, -30.7 + k * 2.6, ry, 2.0, 1.5, 1.7);                     // condensers along the west hall's west margin
    for (let k = 0; k < 3; k++) ac(226 + k * 1.5, -33.4, ry);
    for (const z of [-23.2, -11.2, -0.2]) vent(227.6, z, ry, 0.9);
    // crisp white vent ducts & condensers on East Hall's dark flat terrace (zoom_egate_gym.jpg)
    for (const z of [-22.5, -15.5]) G.misc.tube([274.8, ry + 0.65, z], [279.6, ry + 0.65, z], 0.48, 8, white, true);
    for (const z of [-28.0, -9.0, 0.5]) vent(277.5, z, ry, 0.85);
    for (const z of [-27.2, -16.2, -5.2, 2.2]) ac(284.5, z, ry, 2.2, 1.4, 1.2);
  })();

  /* ===== 蓝青学校 (next door, -3.5 m for H5, -2.8 m for H4) ===== */
  strip(-14, 57, -201.4, -198.6, yT); strip(-14, 57, -197.8, -195.0, yT);
  stack(-14.2, -6.3, -246.5, -203.5, yT);
  strip(-3, 40, -246.4, -243.6, yT); strip(-3, 40, -242.8, -240.0, yT);
  stack(59.5, 71, -235.5, -204.0, yT);
  strip(5, 90, -283.4, -280.6, yT); strip(5, 90, -279.8, -277.0, yT);
  stack(5, 20.5, -272.0, -252.0, yT);
  stack(60, 89, -380.8, -303.8, H4 - 1.1, { depth: 2.1, pitch: 3.2 });
}
