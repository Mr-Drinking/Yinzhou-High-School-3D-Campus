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

  /* ===== 教学楼 1–4 ===== */
  const yT = H5 - 1.1, yT4 = H4 - 1.1;                // 教学楼 4 is one floor taller than 教学楼 1–3 and the spine
  // each bar: two rows along its length, a tray between them, the south band left clear with a small plant housing
  for (const [zN, depth] of [[-23.5, 11], [13, 11], [50, 12]]) {
    strip(48.6, 103, zN + 1.1, zN + 3.9, yT4); strip(48.6, 103, zN + 5.1, zN + 7.9, yT4);
    tray([[48.2, zN + 4.5], [103.6, zN + 4.5]], yT4);
    bulk(56, zN + depth - 2.5, 61, zN + depth - 0.6, yT4, 1.3);
  }
  // 教学楼4: rows on its western two thirds; over the east end a raised, cream-edged roof light
  strip(48.6, 84.4, -56.9, -54.1, yT); strip(48.6, 84.4, -53.3, -50.5, yT); tray([[44.6, -57.5], [85, -57.5]], yT);
  (function () {
    const cream = C([222, 206, 172]), pane = C([92, 104, 114]), x0 = 85.6, x1 = 107.4, z0 = -56.9, z1 = -49.5, h = 1.25, t = 0.55;
    G.misc.box(x0, yT, z0, x1, yT + h, z1, cream, cream, true);
    G.misc.top(x0 + t, z0 + t, (x0 + x1) / 2 - t / 2, z1 - t, yT + h + 0.02, 1, 1, pane);
    G.misc.top((x0 + x1) / 2 + t / 2, z0 + t, x1 - t, z1 - t, yT + h + 0.02, 1, 1, pane);
  })();
  // the spine: short rows in two columns, the tray stepping between them; a white kerb along its west edge
  stack(106.2, 113.7, -45.6, 58.2, yT4, { split: 109.95, depth: 1.8, pitch: 3.2 });
  tray([[105.45, -46.4], [105.45, -36.2], [109.95, -36.2], [109.95, -9.2], [105.45, -9.2], [105.45, 7.3], [109.95, 7.3], [109.95, 31.5], [114.35, 31.5], [114.35, 45.2], [109.95, 45.2], [109.95, 59.4]], yT4);
  G.misc.box(104.45, yT4, -46.6, 104.9, yT4 + 0.3, 58, white, white, true);
  tray([[44.3, -47], [44.3, 49]], yT4, 0.24);                          // pipe along the west gallery
  bulk(49, -9.5, 52, -4, H4 + 1.5 - 0.7, 1.1); bulk(49, 28, 52, 34, H4 + 1.5 - 0.7, 1.1);

  /* ===== 图书馆: no panels; white condensers at the foot of the reading-hall wedge and a white pipe loop ===== */
  (function () {
    const y = 20.9 - 1.2;
    for (let k = 0; k < 12; k++) if (k !== 5) ac(-17.5 + k * 3.1, -88.4, y, 2.3, 1.0, 1.6);
    tray([[-29, -90.2], [31, -90.2], [31, -52.2], [-45.5, -52.2], [-45.5, -57.4]], y, 0.26);
    for (const x of [-18, -8, 5, 14]) { G.misc.box(x, y, -56.6, x + 2.2, y + 0.9, -54.2, unit, unitTop, true); }
    bulk(22.5, -66.5, 25.8, -62.5, y, 1.5, C([200, 176, 160]));
  })();

  /* ===== 科教中心 (four storeys) ===== */
  const yK = H4 - 1.1;
  // south bar: clear band on its north side
  strip(-145, -76, -57.5, -54.7, yK); strip(-145, -76, -54.0, -51.2, yK); tray([[-145.6, -58.1], [-75.4, -58.1]], yK);
  for (const x of [-128, -112, -84]) ac(x, -59.9, yK, 1.0, 0.8, 0.9);
  // middle bar: two rows, with five white ventilators and the tray between them
  strip(-171.6, -76, -95.3, -92.5, yK); strip(-171.6, -76, -89.2, -86.4, yK); tray([[-171.6, -90.1], [-75.2, -90.1]], yK);
  for (const x of [-134, -122, -110, -98, -86]) vent(x, -91.5, yK);
  G.misc.box(-147.9, yK, -95.9, -147.45, yK + 0.3, -85.3, white, white, true); G.misc.box(-145.9, yK, -95.9, -145.45, yK + 0.3, -85.3, white, white, true);
  // the wing joining them: short rows between two trays
  stack(-70.6, -64.8, -84, -62, yK, { depth: 1.8, pitch: 3.2 }); tray([[-71.6, -85.4], [-71.6, -61.2]], yK, 0.24); tray([[-63.8, -85.4], [-63.8, -61.2]], yK, 0.24);
  // north bar
  strip(-145, -77, -174.4, -171.6, yK); strip(-145, -77, -170.6, -167.8, yK); tray([[-145.2, -171.1], [-76.2, -171.1]], yK);
  ac(-72, -172, yK, 2.2, 2, 1.1);
  // observatory bar: no panels; a line of small roof lights and one pipe run
  for (let x = -132.5; x < -100; x += 2.3) G.misc.box(x, yK, -124.5, x + 1.15, yK + 0.4, -123.3, C([186, 190, 188]), C([212, 218, 218]), true);
  tray([[-140, -127.7], [-100.5, -127.7]], yK, 0.24);
  // west building by the lawn: one pipe run with short branches
  tray([[-87, 11.6], [-42, 11.6]], H3 - 1.1, 0.24);
  for (const x of [-78, -62, -48]) tray([[x, 9.8], [x, 13.4]], H3 - 1.1, 0.22);

  /* ===== canteen ===== */
  (function () {
    const y = 14.2 - 1.1;
    stack(170, 209.5, -82.3, -58.2, y, { depth: 2.0, pitch: 2.75 });
    for (let k = 0; k < 14; k++) ac(186 + k * 1.5, -56.6, y);                               // the long row of condensers on the south edge
    // open frame around the roof terrace on the north side: posts, a ring beam and cross beams, in the same brick
    const bk = C(shade(PAL.brick, -0.03)), top = C([206, 176, 160]), y0 = 9.84, yb = 13.3, yt = 14.2;
    G.misc.box(168, yb, -105, 212, yt, -104.2, bk, top); G.misc.box(168, yb, -104.2, 168.8, yt, -84, bk, top);
    for (const x of [182.3, 197]) G.misc.box(x, yb, -104.2, x + 0.7, yt, -84, bk, top);
    G.misc.box(168.8, yb, -94.9, 212, yt, -94.2, bk, top);
    for (const x of [168, 182.3, 197, 211.3]) G.misc.box(x, y0, -105, x + 0.7, yb, -104.3, bk, bk, true);
    for (const z of [-94.9]) G.misc.box(168, y0, z, 168.7, yb, z + 0.7, bk, bk, true);
    // the big white duct and pipe rack on the east side
    G.misc.tube([205, y + 1.1, -98], [216, y + 1.1, -98], 0.75, 10, white, true);
    G.misc.box(213.4, y, -96, 217.6, y + 0.28, -80, white, white, true);
  })();

  /* ===== sports halls: sawtooth metal roofs, ridges running north–south ===== */
  (function () {
    const ry = 19 - 1.2, h = 1.45, off = 0.75;
    const steep = C([92, 102, 118]), slope = C([112, 124, 140]), endC = C([208, 212, 214]);   // grey-blue standing-seam metal, as it looks in sun
    const saw = (xa, xb, za, zb, w, pv) => {
      const n = Math.round((xb - xa) / w); w = (xb - xa) / n;
      for (let i = 0; i < n; i++) {
        const x0 = xa + i * w, x1 = x0 + w, xp = x0 + off, yp = ry + h;
        G.misc.quad([x0, ry, za], [x0, ry, zb], [xp, yp, zb], [xp, yp, za], null, steep);          // short steep face, west
        G.misc.quad([xp, yp, za], [xp, yp, zb], [x1, ry, zb], [x1, ry, za], null, slope);          // long face, east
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
    saw(178.5, 208.5, -31, 7.5, 3.0, true);         // west hall: panels on the sawtooth (2026 still)
    saw(231.5, 284, -31, 7.5, 3.28, false);         // east hall: bare metal
    for (let k = 0; k < 12; k++) ac(172.2, -27.5 + k * 2.6, ry, 2.0, 1.5, 1.7);                     // condensers along the west hall's west margin
    for (let k = 0; k < 3; k++) ac(226 + k * 1.5, -30.2, ry);
    for (const z of [-20, -8, 3]) vent(227.6, z, ry, 0.9);
    for (const z of [-24, -13, -2, 6]) vent(288, z, ry, 0.9);
  })();

  /* ===== 蓝青学校 (next door) ===== */
  strip(-14, 57, -197.9, -195.1, yT); strip(-14, 57, -194.3, -191.5, yT);
  stack(-14.2, -6.3, -243, -200, yT);
  strip(-3, 40, -242.9, -240.1, yT); strip(-3, 40, -239.3, -236.5, yT);
  stack(59.5, 71, -232, -200.5, yT);
  strip(5, 90, -279.9, -277.1, yT); strip(5, 90, -276.3, -273.5, yT);
  stack(5, 20.5, -268.5, -248.5, yT);
  stack(60, 89, -378, -301, H4 - 1.1, { depth: 2.1, pitch: 3.2 });
}
