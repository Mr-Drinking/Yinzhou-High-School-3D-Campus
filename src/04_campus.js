/* ---------- the campus: every block measured from satellite imagery on a local metre grid ----------
   origin = centre of the main lawn; +x east, +z south. */
function defineCampus() {
  /* 蓝青楼 (the bar nearest the library, T4) and 教学楼 3, 2, 1 (T3..T1, numbered from the gate inward):
     a comb of four bars joined by an east spine and a west gallery. Heights checked against the 2026 aerial still:
     蓝青楼 20.6 m (five floors), the rest 16.7 m (four floors). */
  box(43, -58, 104, -48.5, H5, { id: 'T4' });                          // 蓝青楼: five floors
  box(104, -58, 115, -48.5, H5, {});                                   // its east end
  box(104, -48.5, 115, -47, H4, { wall: 'brick' });                    // east spine, four floors: a pier,
  box(104, -47, 115, -31, H4, { base: 4.4 });                          //   the bridge over the campus road (cover photo 2 of the journal),
  box(104, -31, 115, 62, H4, {});                                      //   and the rest
  box(43, -48.5, 47, -47, H4, { wall: 'brick' });                      // west gallery, the same road passing under it
  box(43, -47, 47, -31, H4, { base: 4.4 });
  box(43, -31, 47, 50, H4, {});
  box(47, -23.5, 104, -12.5, H4, { id: 'T3' });                        // 教学楼 3, 2, 1: four floors
  box(47, 13, 104, 24, H4, { id: 'T2' });
  box(47, 50, 104, 62, H4, { id: 'T1' });
  box(41, 50, 47, 62, 18.8, { wall: 'brick' });                        // stair tower the gate bridge lands on
  box(47, -12.5, 54, 3, H4 + 1.5, { wall: 'brick', parapet: 0.7 });    // stair blocks stand a little above the bars
  box(47, 24, 54, 40, H4 + 1.5, { wall: 'brick', parapet: 0.7 });
  box(72, -11.5, 79, -3, 4.2, { wall: 'glass', roof: 'glass', parapet: 0.3 });
  box(85, 33, 97, 39, 4.2, { wall: 'glass', roof: 'light', parapet: 0.3 });
  /* link between the library and the teaching comb, open at ground level */
  box(33, -58, 43, -49, H5, { base: 7.8, wall: 'fin', sides: { e: 'fin', w: 'fin' }, roof: 'dark' });

  /* 图书馆 (as filmed 2023-12): a south bar with a two-storey colonnade and four rows of windows above; behind it the
     reading hall rises as a wedge (high at the west) whose west face is one big glass wall standing on a low turf terrace */
  box(-47, -58, -31, -48, 8, { wall: 'brick', roof: 'none' });
  box(-31, -58, 25, -48, 8, { wall: 'brick', sides: { s: 'col' }, roof: 'none' });
  box(25, -58, 33, -48, 8, { wall: 'brick', roof: 'none' });
  box(-47, -58, 33, -48, 20.9, { base: 8, vbase: 8, wall: 'slit', sides: { e: 'brick', w: 'brick' }, roof: 'dark', noBottom: true, parapet: 1.2 });
  box(-47, -94, -31, -58, 20.9, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 });
  box(-31, -94, -22, -86, 20.9, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 });
  box(-31, -86, -22, -58, 12.8, { wall: 'slit', vbase: 8, roof: 'turf', parapet: 1.0 });
  box(-22, -94, 33, -86, 20.9, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 });
  box(-22, -86, 33, -58, 20.9, { wall: 'slit', vbase: 8, sides: { w: 'cw' }, roof: 'dark', parapet: 1.2 });
  box(33, -98, 55, -82.5, 8.4, { wall: 'brick', roof: 'green', parapet: 0.6 });      // two-storey annex with a planted roof
  /* two-storey brick wing from the library to the clock tower; its north end bridges the campus road on an arch */
  box(-43.5, -40, -38.5, -4, 9.6, { wall: 'brick', fh: 9.6, roof: 'dark', parapet: 0.8 });
  box(-43.5, -48, -38.5, -40, 9.6, { base: 5.8, wall: 'brick', fh: 9.6, roof: 'dark', parapet: 0.8, noBottom: true });

  /* 科教中心 (the lettering on its south-east stair tower): two courtyard rings.
     South ring = 科艺楼, north ring = 实验楼 with the observatory and the 演播厅 drum. */
  box(-146, -60.3, -75, -50.3, H5, {});
  box(-75, -60.3, -62, -48, 22.6, { wall: 'brick' });
  box(-62, -60, -47, -48, H5, { base: 11.7, wall: 'fin', roof: 'dark' });
  box(-74, -85, -62.6, -60.3, H5, { sides: { e: 'fin', w: 'fin' } });
  box(-146.8, -96.2, -62.6, -85, H5, {});
  box(-172.6, -96.2, -146.8, -85, H5, { base: 7.8 });                              // west tail on columns: the 回廊 (columns in buildSpecials)
  box(-172.6, -96.2, -168.4, -85, 7.8, { wall: 'bplain', roof: 'none' });           // its solid west pier
  box(-146.8, -85, -136.2, -60.3, H5, { sides: { e: 'fin', w: 'fin' }, equip: 5 });
  box(-146.8, -120.3, -136.2, -96.2, H5, { sides: { e: 'fin', w: 'fin' }, equip: 4 });
  box(-146.8, -131.2, -62.6, -120.3, H5, { roof: 'dark' });
  box(-139.7, -164.5, -131.5, -131.2, H5, { sides: { e: 'fin', w: 'fin' } });
  box(-74, -164.5, -62.5, -131.2, H5, { sides: { e: 'fin', w: 'fin' }, roof: 'atrium' });
  box(-146, -175.5, -62.5, -164.5, H5, {});
  box(-124, -164.5, -91, -150, 8.9, { roof: 'light' });
  box(-91, -164.5, -74, -147, H3, { roof: 'dark', equip: 3 });
  box(-131.5, -137, -126.5, -131.2, 24.2, { wall: 'glass', roof: 'light', parapet: 0.4 });     // glass stair tower in the courtyard

  /* clock tower: brick shaft, open roof deck behind a parapet with raised corners */
  box(-37.5, -4, -29.5, 4, 11.7, { wall: 'bplain', roof: 'none' });
  box(-37.5, -4, -29.5, 4, 37.7, { base: 11.7, vbase: 11.7, wall: 'tower', roof: 'none', noBottom: true });
  box(-37.5, -4, -29.5, 4, 47.4, { base: 37.7, wall: 'bplain', roof: 'deck', parapet: 1.3, capCol: [222, 190, 176], noBottom: true });

  /* 行政楼: the building between the clock tower and the gate, west of the lawn */
  box(-90, 4, -30, 20, H3, { roof: 'dark', equip: 5 });
  box(-96, 10, -90, 24, 15, { wall: 'brick' });

  /* gate bridge */
  box(-45, 50, 41, 58.5, 14, { base: 10, wall: 'bridge', roof: 'salmon', parapet: 0.45 });
  box(-49, 50, -45, 58.5, 14.6, { wall: 'brick' });
  box(-18.8, 51.6, -14.8, 57, 10, { wall: 'bplain', roof: 'none' });
  box(13.2, 51.6, 17.2, 57, 10, { wall: 'bplain', roof: 'none' });

  /* dormitories */
  for (const [za, zb] of [[-204, -192.7], [-173, -162], [-141.7, -131.6]]) {
    box(105, za, 152, zb, HD, { wall: 'dorm', roof: 'mid', heaters: 2, cap: 1 });
    box(168, za, 219.6, zb, HD, { wall: 'dorm', roof: 'mid', heaters: 1, cap: 1 });
  }
  box(152, -198, 168, -131.6, 17.6, { wall: 'fin', sides: { n: 'brick', s: 'brick' }, equip: 6 });
  box(166, -131.6, 171, -116, 8, { wall: 'glass', roof: 'light', parapet: 0.4 });
  box(174, -306, 210, -295, HD, { wall: 'dorm', roof: 'mid', heaters: 1, cap: 1 });
  box(188, -271, 260, -261, HD, { wall: 'dorm', roof: 'mid', heaters: 2, cap: 1 });
  box(174, -237, 289.5, -226.6, HD, { wall: 'dorm', roof: 'mid', heaters: 2, cap: 1 });
  box(185, -295, 197, -287, 14, { wall: 'brick' });
  box(203, -295, 207, -271, 17.6, { wall: 'glass', parapet: 0.5 });
  box(188, -261, 197, -251.6, 17.6, { wall: 'brick' });
  box(203, -261, 210, -237, 17.6, { wall: 'glass', parapet: 0.5 });

  /* canteen */
  box(168, -84, 212, -53, 14.2, { fh: 4.37, sides: { n: 'glass' }, cap: 1 });         // panels and condensers: buildRoofs
  box(168, -105, 212, -84, 9.84, { fh: 4.37, roof: 'light', parapet: 0.5 });          // roof terrace; its open frame: buildRoofs
  box(212, -105, 219, -53, 14.2, { wall: 'brick', fh: 4.37, equip: 8, cap: 1 });
  box(168, -116, 211, -105, 9, { fh: 3.95, roof: 'dark', equip: 3 });

  /* gymnasium halls with their podium terraces */
  box(168.4, -33, 211.5, 9.5, 19, { wall: 'gym', roof: 'dark', parapet: 1.2, cap: 1 });        // sawtooth roofs: buildRoofs
  box(223.8, -33, 293, 9.5, 19, { wall: 'gym', roof: 'dark', parapet: 1.2, cap: 1 });
  box(211.5, -33, 223.8, 9.5, 9, { wall: 'glass', roof: 'light', parapet: 0.5 });
  box(293, -33, 309, 9.5, 8, { wall: 'brick', roof: 'light' });
  box(160, -38, 168.4, 9.5, 6, { wall: 'brick', roof: 'light', parapet: 0.9 });
  box(160, 9.5, 293, 14, 6, { wall: 'brick', roof: 'light', parapet: 0.9 });

  /* 蓝青学校 next door (same brick family) */
  box(-15.5, -199, 72.5, -188.5, H5, { ctx: 1, cap: 1 });
  box(-15.5, -244, -5, -199, H5, { ctx: 1, cap: 1 });
  box(-5, -244, 72.5, -233.5, H5, { ctx: 1, cap: 1 });
  box(58, -233.5, 72.5, -199, H5, { ctx: 1, cap: 1 });
  box(3.5, -281, 92, -270, H5, { ctx: 1, cap: 1 });
  box(3.5, -270, 22, -247, H5, { ctx: 1, cap: 1 });
  box(50, -270, 64, -244, H5, { roof: 'dark', ctx: 1, cap: 1 });
  box(57, -297, 65, -281, H4, { roof: 'dark', ctx: 1, cap: 1 });
  box(57, -382, 92, -297, H4, { ctx: 1, cap: 1 });
}

/* things that are not plain boxes */
function buildSpecials(G, scene, dyn) {
  const brick = C(PAL.brick), stone = C(PAL.stone), conc = C(PAL.concrete), white = C([238, 238, 234]);
  /* --- clock tower: raised corner piers, railing and loudspeakers on the roof deck, arched door facing the lawn --- */
  (function () {
    const X0 = -37.5, X1 = -29.5, Z0 = -4, Z1 = 4, top = 47.4, deck = 46.1, pier = 2.1, ph = 1.5;
    const capC = C([222, 190, 176]), rail = C([150, 156, 160]), black = C([30, 30, 32]);
    for (const [x, z] of [[X0, Z0], [X1 - pier, Z0], [X0, Z1 - pier], [X1 - pier, Z1 - pier]]) {
      G.bplain.walls(x, z, x + pier, z + pier, top, top + ph, 4, 4);
      G.misc.top(x, z, x + pier, z + pier, top + ph, 1, 1, capC);
    }
    const r0x = X0 + 1.2, r1x = X1 - 1.2, r0z = Z0 + 1.2, r1z = Z1 - 1.2, ry = deck + 1.1;
    G.misc.box(r0x, ry, r0z, r1x, ry + 0.06, r0z + 0.06, rail, null, true); G.misc.box(r0x, ry, r1z - 0.06, r1x, ry + 0.06, r1z, rail, null, true);
    G.misc.box(r0x, ry, r0z, r0x + 0.06, ry + 0.06, r1z, rail, null, true); G.misc.box(r1x - 0.06, ry, r0z, r1x, ry + 0.06, r1z, rail, null, true);
    for (const [x, z] of [[r0x, r0z], [r1x - 0.06, r0z], [r0x, r1z - 0.06], [r1x - 0.06, r1z - 0.06]]) G.misc.box(x, deck, z, x + 0.06, ry, z + 0.06, rail, null, true);
    G.misc.tube([X0 + pier + 0.1, top + 0.5, Z0 + 0.5], [X0 + pier + 0.7, top + 0.5, Z0 + 0.9], 0.26, 8, black, true);
    G.misc.tube([X1 - pier - 0.1, top + 0.5, Z0 + 0.5], [X1 - pier - 0.7, top + 0.5, Z0 + 0.9], 0.26, 8, black, true);
    // arched glazed door with a pale frame and steps, on the east face
    const fx = X1, frame = C([150, 160, 166]), glassC = C([46, 58, 66]), stoneC = C([188, 184, 176]);
    const door = (x, w, y0, yc, col) => {
      G.misc.quad([x, y0, w], [x, y0, -w], [x, yc, -w], [x, yc, w], null, col);
      for (let k = 0; k < 10; k++) {
        const a0 = Math.PI * k / 10, a1 = Math.PI * (k + 1) / 10;
        G.misc.tri([x, yc, 0], [x, yc + w * Math.sin(a1), w * Math.cos(a1)], [x, yc + w * Math.sin(a0), w * Math.cos(a0)], null, col);
      }
    };
    door(fx + 0.03, 1.45, 0.35, 3.3, frame); door(fx + 0.06, 1.2, 0.35, 3.3, glassC);
    G.misc.box(fx, 0, -1.9, fx + 1.5, 0.35, 1.9, stoneC, stoneC, true);
  })();
  const clockC = makeCanvas(256, 256), emblemC = makeCanvas(256, 256);
  drawClock(clockC, new Date()); drawEmblem(emblemC);
  const clockT = toTex(clockC, { repeat: false }), emblemT = toTex(emblemC, { repeat: false });
  dyn.clock = { canvas: clockC, tex: clockT }; dyn.emblem = { canvas: emblemC, tex: emblemT };
  const yc0 = 38.6, yc1 = 44.6, e = 0.08;
  dyn.clockMat = new THREE.MeshStandardMaterial({ map: clockT, roughness: 0.6, emissive: 0xffffff, emissiveMap: clockT, emissiveIntensity: 0 });
  const embMat = new THREE.MeshStandardMaterial({ map: emblemT, roughness: 0.85 });
  const dq = (mat, ax, az, bx, bz) => {
    const g = new Geo(); g.wall(ax, az, bx, bz, yc0, yc1, 0, 1, 0, 1); const m = g.mesh(mat, { cast: false }); scene.add(m); return m;
  };
  dq(dyn.clockMat, -29.5 + e, 3, -29.5 + e, -3); dq(dyn.clockMat, -37.5 - e, -3, -37.5 - e, 3);
  dq(embMat, -36.5, 4 + e, -30.5, 4 + e); dq(embMat, -30.5, -4 - e, -36.5, -4 - e);

  /* --- library reading hall: a wedge rising from the main roof, high at the west where its face is all glass;
         one white roof plane in five panels; sloping slate glazing on the turf terrace; big fans along the front --- */
  (function () {
    const x0 = -22, x1 = 21, z0 = -85, z1 = -60, yb = 19.7, yw = 30.6, ye = 22.4;
    const ys = x => yw + (ye - yw) * (x - x0) / (x1 - x0);
    G.bplain.quad([x0, yb, z1], [x1, yb, z1], [x1, ye, z1], [x0, yw, z1], [x0 / 4, yb / 4, x1 / 4, yb / 4, x1 / 4, ye / 4, x0 / 4, yw / 4]);
    G.bplain.quad([x1, yb, z0], [x0, yb, z0], [x0, yw, z0], [x1, ye, z0], [x1 / 4, yb / 4, x0 / 4, yb / 4, x0 / 4, yw / 4, x1 / 4, ye / 4]);
    G.bplain.wall(x1, z1, x1, z0, yb, ye, 0, (z1 - z0) / 4, yb / 4, ye / 4);
    G.cw.wall(x0, z0, x0, z1, 20.9, yw, (z0 + 86) / 6, (z1 + 86) / 6, 20.9 / 6, yw / 6);
    const roofW = C([238, 238, 234]), seam = C([160, 162, 160]), rim = C([206, 206, 202]);
    G.misc.quad([x0, yw, z1], [x1, ye, z1], [x1, ye, z0], [x0, yw, z0], null, roofW);
    for (let k = 1; k < 5; k++) {
      // between the panels: a band of small roof lights, read as alternating pale frames and dark glass
      const xa = x0 + k * (x1 - x0) / 5 - 0.6, xb = xa + 1.2, n = 18, glassD = C([84, 92, 100]);
      for (let j = 0; j < n; j++) {
        const za = z0 + 0.8 + (z1 - z0 - 1.6) * j / n, zb = z0 + 0.8 + (z1 - z0 - 1.6) * (j + 1) / n, zm = za + (zb - za) * 0.34;
        G.misc.quad([xa, ys(xa) + 0.06, zm], [xb, ys(xb) + 0.06, zm], [xb, ys(xb) + 0.06, za], [xa, ys(xa) + 0.06, za], null, seam);
        G.misc.quad([xa, ys(xa) + 0.06, zb], [xb, ys(xb) + 0.06, zb], [xb, ys(xb) + 0.06, zm], [xa, ys(xa) + 0.06, zm], null, glassD);
      }
    }
    // the north face also stands on a two-storey glazed colonnade, like the entrance side
    G.col.wall(33, -94.07, -31, -94.07, 0, 8, 0, 8, 0, 1);
    G.misc.quad([x0, yw, z1 + 0.35], [x1, ye, z1 + 0.35], [x1, ye, z1], [x0, yw, z1], null, rim);
    G.misc.quad([x0, yw, z0], [x1, ye, z0], [x1, ye, z0 - 0.35], [x0, yw, z0 - 0.35], null, rim);
    const slate = C([92, 110, 136]), sy0 = 11.8, sy1 = 15.6;
    G.misc.quad([-31, sy1, -62], [-26.5, sy0, -62], [-26.5, sy0, -84], [-31, sy1, -84], null, slate);
    G.misc.tri([-31, sy0, -62], [-26.5, sy0, -62], [-31, sy1, -62], null, slate);
    G.misc.tri([-26.5, sy0, -84], [-31, sy0, -84], [-31, sy1, -84], null, slate);
  })();

  /* --- observatory on the 科教中心 roof: a golden geodesic ball sitting on a low drum --- */
  (function () {
    const cx = -79, cz = -125.2, ry = H5 - 1.1, r = 3.8;
    G.misc.cyl(cx, cz, 3.1, 3.1, ry, ry + 0.7, 18, C([206, 204, 198]));
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const dome = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C([206, 170, 98]), metalness: 0.7, roughness: 0.34, flatShading: true }));
    dome.position.set(cx, ry + 0.7 + r * 0.55, cz); dome.castShadow = true; scene.add(dome);
    const seams = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color: C([238, 216, 156]) }));
    seams.position.copy(dome.position); seams.scale.setScalar(1.002); scene.add(seams);
  })();

  /* --- 演播厅 (lettering on the building): a half-drum of perforated brick facing the pond; below it a crescent of
         dark stone steps, then the timber deck (painted on the ground) with a stone kerb, bollards and lamps at the water --- */
  (function () {
    const cx = -62.5, cz = -152.3, r = 12.6, h = 12.6, seg = 28, A0 = -Math.PI / 2, A1 = Math.PI / 2;
    const P = (Rr, t) => [cx + Rr * Math.cos(t), cz + Rr * Math.sin(t)];
    for (let k = 0; k < seg; k++) {
      const t0 = lerp(A0, A1, k / seg), t1 = lerp(A0, A1, (k + 1) / seg), a = P(r, t1), b = P(r, t0), u1 = (k + 1) / seg * 10, u0 = k / seg * 10;
      G.bplain.wall(a[0], a[1], b[0], b[1], 0, 1.4, u1, u0, 0, 0.35);
      G.perf.wall(a[0], a[1], b[0], b[1], 1.4, 9.9, u1, u0, 0, 2.125);
      G.bplain.wall(a[0], a[1], b[0], b[1], 9.9, h, u1, u0, 9.9 / 4, h / 4);
      G.roofDark.tri([cx, h - 0.9, cz], [a[0], h - 0.9, a[1]], [b[0], h - 0.9, b[1]], [0, 0, 1, 0, 1, 1]);
      const ai = P(r - 0.35, t1), bi = P(r - 0.35, t0);
      G.misc.quad([bi[0], h, bi[1]], [ai[0], h, ai[1]], [a[0], h, a[1]], [b[0], h, b[1]], null, C(PAL.cap));
      G.misc.wall(bi[0], bi[1], ai[0], ai[1], h - 0.9, h, 0, 1, 0, 1, C(PAL.brickDark));
    }
    const n2 = 24;
    const ring = (R0, R1, y, col, S0, S1) => {
      for (let k = 0; k < n2; k++) {
        const t0 = lerp(S0, S1, k / n2), t1 = lerp(S0, S1, (k + 1) / n2), a0 = P(R0, t0), a1 = P(R0, t1), b0 = P(R1, t0), b1 = P(R1, t1);
        G.misc.quad([a0[0], y, a0[1]], [a1[0], y, a1[1]], [b1[0], y, b1[1]], [b0[0], y, b0[1]], null, col);
      }
    };
    const riser = (Rr, y0, y1, col, S0, S1) => {
      for (let k = 0; k < n2; k++) { const p0 = P(Rr, lerp(S0, S1, (k + 1) / n2)), p1 = P(Rr, lerp(S0, S1, k / n2)); G.misc.wall(p0[0], p0[1], p1[0], p1[1], y0, y1, 0, 1, 0, 1, col); }
    };
    const stone = C([74, 76, 82]), stoneL = C([100, 102, 106]), kerb = C([204, 200, 190]);
    ring(12.6, 13.9, 0.75, stone, -1.05, 1.4); riser(13.9, 0.5, 0.75, stoneL, -1.05, 1.4);
    ring(13.9, 15.1, 0.5, stoneL, -1.05, 1.4); riser(15.1, 0.25, 0.5, stone, -1.05, 1.4);
    ring(15.1, 16.3, 0.25, stone, -1.05, 1.4); riser(16.3, 0, 0.25, stoneL, -1.05, 1.4);
    ring(24, 24.5, 0.3, kerb, -1.3, 1.5); riser(24.5, -1.5, 0.3, kerb, -1.3, 1.5); riser(24, 0, 0.3, kerb, -1.3, 1.5);
    const iron = C([58, 60, 66]), lampC = C([236, 236, 230]);
    for (let t = -1.25; t <= 1.46; t += 0.15) { const q = P(23.7, t); G.misc.cyl(q[0], q[1], 0.13, 0.13, 0, 0.9, 6, iron, iron); }
    for (const t of [-0.8, 0.35]) { const q = P(23.2, t); G.misc.cyl(q[0], q[1], 0.07, 0.07, 0, 3.6, 5, iron); G.misc.cyl(q[0], q[1], 0.3, 0.3, 3.6, 4.1, 8, lampC, lampC); }
  })();

  /* --- the arch under the brick wing where the campus road passes (spandrels on both faces + pale soffit) --- */
  (function () {
    const xa = -43.5, xb = -38.5, za = -48, zb = -40, yTop = 5.8, n = 12, soffit = C([222, 218, 210]);
    const yA = z => 3.9 + 1.9 * Math.sin(Math.PI * (z - za) / (zb - za));
    for (let k = 0; k < n; k++) {
      const z0 = za + (zb - za) * k / n, z1 = za + (zb - za) * (k + 1) / n, y0 = yA(z0), y1 = yA(z1);
      G.bplain.quad([xa, y0, z0], [xa, y1, z1], [xa, yTop, z1], [xa, yTop, z0], [z0 / 4, y0 / 4, z1 / 4, y1 / 4, z1 / 4, yTop / 4, z0 / 4, yTop / 4]);
      G.bplain.quad([xb, y1, z1], [xb, y0, z0], [xb, yTop, z0], [xb, yTop, z1], [z1 / 4, y1 / 4, z0 / 4, y0 / 4, z0 / 4, yTop / 4, z1 / 4, yTop / 4]);
      G.misc.quad([xa, y0, z0], [xb, y0, z0], [xb, y1, z1], [xa, y1, z1], null, soffit);
    }
  })();

  /* --- 校史馆 (school history museum): the grey-brick, grey-tiled T-shaped house in the west garden; red windows, a porch whose gable carries a red star --- */
  (function () {
    const tile = C([100, 106, 114]), stoneC = C([176, 176, 172]), red = C([196, 34, 30]);
    const hip = (x0, z0, x1, z1, ye, yr) => {
      const o = 0.7; x0 -= o; x1 += o; z0 -= o; z1 += o;
      const alongX = (x1 - x0) >= (z1 - z0), d = (alongX ? (z1 - z0) : (x1 - x0)) / 2;
      if (alongX) {
        const zc = (z0 + z1) / 2, a = [x0 + d, yr, zc], b = [x1 - d, yr, zc];
        G.misc.quad([x0, ye, z1], [x1, ye, z1], b, a, null, tile); G.misc.quad([x1, ye, z0], [x0, ye, z0], a, b, null, tile);
        G.misc.tri([x1, ye, z1], [x1, ye, z0], b, null, tile); G.misc.tri([x0, ye, z0], [x0, ye, z1], a, null, tile);
      } else {
        const xc = (x0 + x1) / 2, a = [xc, yr, z0 + d], b = [xc, yr, z1 - d];
        G.misc.quad([x1, ye, z1], [x1, ye, z0], a, b, null, tile); G.misc.quad([x0, ye, z0], [x0, ye, z1], b, a, null, tile);
        G.misc.tri([x0, ye, z1], [x1, ye, z1], b, null, tile); G.misc.tri([x1, ye, z0], [x0, ye, z0], a, null, tile);
      }
    };
    G.old.walls(-121, -41, -108, -24.5, 0, 4.2, 3.2, 4.2); hip(-121, -41, -108, -23, 4.2, 7.4);
    G.old.walls(-135, -24.5, -92, -12, 0, 4.2, 3.2, 4.2); hip(-135, -24.5, -92, -12, 4.2, 7.8);
    // porch on the south side: gabled, the pediment faces the garden with a red star; red door
    const px0 = -117.4, px1 = -111.6, pz0 = -12, pz1 = -8.2, pe = 3.7, pr = 5.6, xc = (px0 + px1) / 2;
    G.old.walls(px0, pz0, px1, pz1, 0, pe, 3.2, 4.2);
    G.misc.quad([px0 - 0.35, pe, pz0], [px0 - 0.35, pe, pz1 + 0.4], [xc, pr, pz1 + 0.4], [xc, pr, pz0], null, tile);
    G.misc.quad([px1 + 0.35, pe, pz1 + 0.4], [px1 + 0.35, pe, pz0], [xc, pr, pz0], [xc, pr, pz1 + 0.4], null, tile);
    G.misc.tri([px0, pe, pz1], [px1, pe, pz1], [xc, pr - 0.15, pz1], null, C([148, 150, 152]));
    const sx = xc, sy = pe + 0.75, so = pz1 + 0.03, R1 = 0.48, R2 = 0.19;
    const SP = (ang, r) => [sx + r * Math.cos(ang), sy - r * Math.sin(ang), so];
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * TAU / 5;
      G.misc.tri([sx, sy, so], SP(a, R1), SP(a - TAU / 10, R2), null, red);
      G.misc.tri([sx, sy, so], SP(a + TAU / 10, R2), SP(a, R1), null, red);
    }
    G.misc.quad([xc - 0.75, 0.3, pz1 + 0.04], [xc + 0.75, 0.3, pz1 + 0.04], [xc + 0.75, 2.5, pz1 + 0.04], [xc - 0.75, 2.5, pz1 + 0.04], null, C([170, 30, 28]));
    G.misc.box(px0 - 0.8, 0, pz1, px1 + 0.8, 0.3, pz1 + 1.6, stoneC, stoneC, true);
    G.misc.box(-136, 0, -12, -91, 0.25, -10.6, stoneC, stoneC, true);
  })();

  /* --- 科艺楼 west end (2026 MV footage): the tail of the bar stands on tall brick columns, the 回廊; beside it the
         bakery 课间物语 with a white-fenced terrace, a white cylindrical capsule on a pad, and a timber pergola in the garden --- */
  (function () {
    const white = C([232, 232, 228]), dark = C([44, 46, 52]), fence = C([240, 240, 236]);
    for (const x of [-163.6, -157.4, -151.2]) for (const z of [-95.6, -86.5]) G.bplain.walls(x, z, x + 0.9, z + 0.9, 0, 7.8, 4, 4);
    G.misc.box(-159.4, 0, -76, -154.6, 0.35, -70, dark, dark, true);
    G.misc.tube([-157, 2.5, -75.6], [-157, 2.5, -70.4], 2.15, 18, white, true);
    G.misc.tube([-157, 2.5, -75.68], [-157, 2.5, -75.6], 1.2, 12, C([190, 192, 196]), true);
    const fx = -146.87, glass = C([52, 62, 70]), board = C([78, 50, 42]);
    G.misc.wall(fx, -110, fx, -102.5, 0.25, 3.2, 0, 1, 0, 1, glass);
    for (let z = -110; z <= -102.4; z += 2.5) G.misc.box(fx - 0.06, 0.25, z - 0.06, fx, 3.2, z + 0.06, fence, fence, true);
    G.misc.wall(fx - 0.03, -108.6, fx - 0.03, -103.8, 3.3, 5.1, 0, 1, 0, 1, board);
    G.misc.box(-152.4, 0, -110.4, -146.9, 0.18, -102.2, C([196, 190, 180]), C([206, 200, 190]), true);
    for (let z = -110.2; z <= -102.3; z += 0.45) G.misc.box(-152.4, 0.18, z, -152.32, 1.0, z + 0.12, fence, fence, true);
    G.misc.box(-152.42, 0.62, -110.2, -152.3, 0.7, -102.3, fence, fence, true);
    G.misc.box(-152.5, 0.5, -106.7, -152.42, 1.3, -105.9, C([208, 40, 44]), C([208, 40, 44]), true);
    const wood = C([96, 60, 46]), px0 = -192, px1 = -184, pz0 = -111, pz1 = -103;
    G.misc.box(px0 - 0.5, 0, pz0 - 0.5, px1 + 0.5, 0.12, pz1 + 0.5, C([190, 186, 178]), C([198, 194, 186]), true);
    for (const x of [px0, px1 - 0.4]) for (const z of [pz0, pz1 - 0.4]) {
      G.bplain.walls(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.12, 0.95, 4, 4); G.misc.top(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.95, 1, 1, C(PAL.cap));
      G.misc.box(x, 0.95, z, x + 0.4, 3.3, z + 0.4, wood, wood, true);
    }
    for (const z of [pz0, pz1 - 0.4]) G.misc.box(px0 - 0.6, 3.3, z + 0.05, px1 + 0.6, 3.6, z + 0.35, wood, wood, false);
    for (let x = px0 - 0.3; x <= px1 + 0.3; x += 0.9) G.misc.box(x, 3.6, pz0 - 0.6, x + 0.18, 3.78, pz1 + 0.6, wood, wood, false);
  })();

  /* --- canteen west front (cover photos 3 and 4 of the journal): grey entrance canopy, an open loggia with a brick-lattice
         balustrade above it --- */
  (function () {
    const grey = C([150, 152, 156]), dark = C([58, 46, 42]), lattice = C([196, 132, 112]);
    G.misc.box(164.2, 3.5, -66, 168, 3.78, -54, grey, C([176, 178, 180]), false);
    for (const z of [-65.6, -60, -54.4]) G.misc.box(164.3, 0, z - 0.09, 164.48, 3.5, z + 0.09, grey, grey, true);
    G.misc.wall(167.93, -66, 167.93, -54, 4.5, 8.4, 0, 1, 0, 1, dark);
    G.misc.wall(167.9, -66, 167.9, -54, 4.5, 5.7, 0, 1, 0, 1, lattice);
    for (let z = -66; z <= -54.01; z += 4) G.bplain.walls(167.6, z - 0.3, 168.02, z + 0.3, 4.5, 8.4, 4, 4);
  })();

  /* --- 小卖部 (2019 film on the station's Bilibili channel): a glazed shopfront under the colonnade on the north side
         of the canteen, facing the dormitory forecourt --- */
  (function () {
    const z = -116, glass = C([54, 66, 76]), frame = C([222, 222, 216]), board = C([226, 222, 210]);
    G.misc.box(168, 3.7, z - 4.2, 211, 4.1, z, C([188, 150, 136]), C([150, 146, 140]), false);
    for (let x = 169; x <= 210; x += 5.85) G.bplain.walls(x, z - 4.2, x + 0.8, z - 3.4, 0, 3.7, 4, 4);
    const fz = z - 0.07;
    G.misc.wall(199, fz, 175, fz, 0.2, 3.0, 0, 1, 0, 1, glass);
    for (let x = 175; x <= 199.01; x += 3) G.misc.box(x - 0.06, 0.2, fz - 0.05, x + 0.06, 3.0, fz, frame, frame, true);
    G.misc.wall(196, fz - 0.02, 178, fz - 0.02, 3.05, 3.6, 0, 1, 0, 1, board);
  })();

  /* --- on the lawns (2024–2026 footage): the stone sundial near the library, the pair of relief walls east of the 校史馆 --- */
  (function () {
    const stone = C([206, 202, 192]), bronze = C([58, 50, 44]), sx = -6, sz = -33;
    G.misc.box(sx - 0.8, 0, sz - 0.8, sx + 0.8, 0.9, sz + 0.8, stone, stone, true);
    G.misc.tube([sx, 1.95, sz + 0.087], [sx, 2.05, sz - 0.087], 1.2, 20, stone, true);          // dial in the equatorial plane
    G.misc.tube([sx, 1.5, sz + 0.87], [sx, 2.5, sz - 0.87], 0.04, 5, bronze, false);              // gnomon towards the pole
    for (const zc of [-24, -18.8]) {
      G.misc.box(-66.3, 0, zc - 1.6, -65.7, 3.6, zc + 1.6, stone, stone, true);
      G.misc.box(-65.7, 1.2, zc - 0.9, -65.58, 2.7, zc + 0.9, bronze, bronze, true);
    }
  })();

  /* --- gate: fence line under the bridge, guard house, name plate --- */
  (function () {
    const steel = C([132, 136, 142]);
    for (let x = -14.4; x < 13; x += 0.9) G.misc.box(x, 0, 57.6, x + 0.12, 1.5, 57.75, steel, null, true);
    G.misc.box(-14.6, 1.4, 57.6, 13, 1.5, 57.75, steel, null, true); G.misc.box(-14.6, 0.25, 57.6, 13, 0.35, 57.75, steel, null, true);
    for (const [a, b] of [[-45, -18.8], [17.2, 41]]) { for (let x = a + 0.6; x < b; x += 1.1) G.misc.box(x, 0, 57.6, x + 0.1, 2.1, 57.72, steel, null, true); G.misc.box(a, 2.0, 57.6, b, 2.12, 57.72, steel, null, true); }
    G.misc.box(37, 0, 62, 43, 3.2, 68, C(shade(PAL.brick, -0.05)), C(PAL.roof), true);
    // blue canopy tent
    G.misc.box(25, 2.3, 58.6, 31, 2.5, 64, C([36, 74, 160]), null, false);
    for (const [x, z] of [[25.1, 58.7], [30.8, 58.7], [25.1, 63.8], [30.8, 63.8]]) G.misc.box(x, 0, z, x + 0.1, 2.3, z + 0.1, steel, null, true);
    G.misc.quad([25, 2.5, 64], [31, 2.5, 64], [28, 3.5, 61.3], [28, 3.5, 61.3], null, C([44, 86, 178]));
    G.misc.quad([31, 2.5, 58.6], [25, 2.5, 58.6], [28, 3.5, 61.3], [28, 3.5, 61.3], null, C([44, 86, 178]));
    G.misc.quad([31, 2.5, 64], [31, 2.5, 58.6], [28, 3.5, 61.3], [28, 3.5, 61.3], null, C([40, 80, 170]));
    G.misc.quad([25, 2.5, 58.6], [25, 2.5, 64], [28, 3.5, 61.3], [28, 3.5, 61.3], null, C([40, 80, 170]));
  })();

  /* --- stadium grandstands (as filmed): tiers on a brick building with arched openings at the back, under a row of
         white membrane vaults hung from white masts; the middle west stand stands taller --- */
  const stand = (xF, xB, z0, z1, o) => {
    o = Object.assign({ yE: 9.8, rise: 1.2, bay: 5.2, back: 9.2, arcade: true }, o || {});
    const dir = Math.sign(xB - xF), n = 6, yF = 1.5, yB = Math.min(6.3, o.back - 2.9), seat = C([222, 200, 188]), riser = C([196, 176, 166]);
    const face = (xa, xb, y0, y1) => dir > 0 ? G.bplain.wall(xa, z0, xa, z1, y0, y1, 0, (z1 - z0) / 4, y0 / 4, y1 / 4) : G.bplain.wall(xa, z1, xa, z0, y0, y1, 0, (z1 - z0) / 4, y0 / 4, y1 / 4);
    face(xF, 0, 0, yF);
    for (let k = 0; k < n; k++) {
      const xa = xF + (xB - xF) * k / n, xb = xF + (xB - xF) * (k + 1) / n, y = yF + (yB - yF) * k / n, y2 = yF + (yB - yF) * (k + 1) / n;
      G.misc.top(Math.min(xa, xb), z0, Math.max(xa, xb), z1, y, 1, 1, seat);
      if (dir > 0) G.misc.wall(xb, z0, xb, z1, y, y2, 0, 1, 0, 1, riser); else G.misc.wall(xb, z1, xb, z0, y, y2, 0, 1, 0, 1, riser);
    }
    // the stand building behind the top tier: brick, its outer face opened by one tall arch per bay
    const xo = xB + dir * 1.6, xw0 = Math.min(xB, xo), xw1 = Math.max(xB, xo), H = o.back;
    G.misc.top(xw0, z0, xw1, z1, H, 1, 1, C(PAL.cap));
    if (dir < 0) G[o.arcade ? 'arcade' : 'bplain'].wall(xo, z0, xo, z1, 0, H, 0, (z1 - z0) / (o.arcade ? 5.2 : 4), 0, o.arcade ? 1 : H / 4);
    else G[o.arcade ? 'arcade' : 'bplain'].wall(xo, z1, xo, z0, 0, H, 0, (z1 - z0) / (o.arcade ? 5.2 : 4), 0, o.arcade ? 1 : H / 4);
    G.bplain.wall(xw1, z0, xw0, z0, 0, H, 0, 0.4, 0, H / 4);
    G.bplain.wall(xw0, z1, xw1, z1, 0, H, 0, 0.4, 0, H / 4);
    if (dir < 0) G.bplain.wall(xB, z1, xB, z0, yB, H, 0, (z1 - z0) / 4, yB / 4, H / 4);
    else G.bplain.wall(xB, z0, xB, z1, yB, H, 0, (z1 - z0) / 4, yB / 4, H / 4);
    for (const z of [z0, z1]) {
      const s = z === z0 ? -1 : 1, zz = z + s * 0.01;
      const a = [xF, 0, zz], b = [xB, 0, zz], c = [xB, yB + 1.1, zz], d = [xF, yF + 1.1, zz];
      if ((dir > 0) === (s > 0)) G.bplain.quad(a, b, c, d, [0, 0, 3, 0, 3, 1.8, 0, 0.6]); else G.bplain.quad(b, a, d, c, [0, 0, 3, 0, 3, 0.6, 0, 1.8]);
    }
    // canopy: one white membrane vault per bay, springing from a low valley line, slightly raised at the back
    const steel = C([226, 228, 230]), m = Math.max(2, Math.round((z1 - z0) / o.bay)), cx0 = xB + dir * 0.4, cx1 = xF - dir * 2.8, seg = 8;
    for (let k = 0; k < m; k++) {
      const za = z0 + (z1 - z0) * k / m, zb = z0 + (z1 - z0) * (k + 1) / m;
      for (let j = 0; j < seg; j++) {
        const t0 = j / seg, t1 = (j + 1) / seg, y0 = o.yE + o.rise * Math.sin(Math.PI * t0), y1 = o.yE + o.rise * Math.sin(Math.PI * t1);
        const zA = lerp(za, zb, t0), zB = lerp(za, zb, t1);
        G.canopy.quad([cx0, y0 + 0.9, zA], [cx1, y0, zA], [cx1, y1, zB], [cx0, y1 + 0.9, zB], null, white);
      }
      // mast at each valley, with a stay to the front edge
      G.misc.tube([xB, H, za], [xB, o.yE + o.rise + 2.6, za], 0.14, 6, steel, false);
      G.misc.tube([xB, o.yE + o.rise + 2.6, za], [cx1, o.yE + 0.05, za], 0.04, 4, steel, false);
    }
    G.misc.tube([xB, H, z1], [xB, o.yE + o.rise + 2.6, z1], 0.14, 6, steel, false);
    G.misc.tube([cx1, o.yE, z0], [cx1, o.yE, z1], 0.1, 6, steel, false);
  };
  stand(284.2, 273.4, -182, -157); stand(284.2, 273.4, -151, -125, { yE: 11.2, rise: 1.7, back: 10.4 }); stand(284.2, 273.4, -120, -95);
  stand(385.6, 392.6, -199, -78, { yE: 7.4, rise: 0.8, bay: 4.4, back: 6.2, arcade: false });

  /* three flagpoles at the west edge of the field, and the big screen beyond the north bend */
  (function () {
    const steel = C([214, 216, 218]);
    [[298.5, -146, 15.5], [298.5, -140.4, 18], [298.5, -134.8, 15.5]].forEach(([x, z, h], i) => {
      G.misc.tube([x, 0, z], [x, h, z], 0.12, 6, steel, true);
      const col = i === 1 ? C([222, 40, 36]) : C([236, 236, 232]);
      G.canopy.quad([x, h - 1.9, z], [x + 0.05, h - 1.9, z + 2.8], [x + 0.05, h - 0.1, z + 2.8], [x, h - 0.1, z], null, col);
    });
    const sx0 = 325, sx1 = 340, sz = -236, base = 2.6, top = 10.6;
    G.misc.box(sx0, base, sz - 0.6, sx1, top, sz, C([40, 42, 46]), C([60, 62, 66]), false);
    G.misc.quad([sx0 + 0.3, base + 0.3, sz + 0.02], [sx1 - 0.3, base + 0.3, sz + 0.02], [sx1 - 0.3, top - 0.3, sz + 0.02], [sx0 + 0.3, top - 0.3, sz + 0.02], null, C([20, 24, 30]));
    for (const x of [sx0 + 2, sx1 - 2]) G.misc.box(x - 0.3, 0, sz - 0.5, x + 0.3, base, sz - 0.1, steel, null, true);
  })();

  /* --- arched bridges over the campus river --- */
  const archBridge = (x0, x1, z0, z1, rise) => {
    const n = 14, yW = -1.5, deckT = 0.5, stoneC = C([186, 180, 170]), soffit = C([110, 84, 74]);
    const top = t => rise * Math.sin(Math.PI * t), arch = t => yW + (rise + 1.5 - deckT) * Math.sin(Math.PI * clamp((t - 0.07) / 0.86, 0, 1));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, xa = lerp(x0, x1, t0), xb = lerp(x0, x1, t1);
      const ta = top(t0), tb = top(t1), aa = arch(t0), ab = arch(t1);
      G.bplain.quad([xa, aa, z1], [xb, ab, z1], [xb, tb + 1.0, z1], [xa, ta + 1.0, z1], [xa / 4, aa / 4, xb / 4, ab / 4, xb / 4, (tb + 1) / 4, xa / 4, (ta + 1) / 4]);
      G.bplain.quad([xb, ab, z0], [xa, aa, z0], [xa, ta + 1.0, z0], [xb, tb + 1.0, z0], [xb / 4, ab / 4, xa / 4, aa / 4, xa / 4, (ta + 1) / 4, xb / 4, (tb + 1) / 4]);
      G.misc.quad([xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, stoneC);                // deck
      G.misc.quad([xa, aa, z0], [xb, ab, z0], [xb, ab, z1], [xa, aa, z1], null, soffit);                                          // soffit
      G.misc.quad([xb, tb + 1, z1 - 0.35], [xa, ta + 1, z1 - 0.35], [xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], null, C(PAL.brickDark)); // parapet inner faces
      G.misc.quad([xa, ta + 1, z0 + 0.35], [xb, tb + 1, z0 + 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, C(PAL.brickDark));
      G.misc.quad([xa, ta + 1, z1], [xb, tb + 1, z1], [xb, tb + 1, z1 - 0.35], [xa, ta + 1, z1 - 0.35], null, C(PAL.cap));
      G.misc.quad([xa, ta + 1, z0 + 0.35], [xb, tb + 1, z0 + 0.35], [xb, tb + 1, z0], [xa, ta + 1, z0], null, C(PAL.cap));
    }
  };
  archBridge(127, 153, -47, -40.5, 1.3);
  archBridge(126, 154, -60, -49.5, 0.7);              // the wide footbridge from the 蓝青楼 to the canteen door
  archBridge(77.5, 90.5, -124.5, -118, 0.7);

  /* --- pond islands (as filmed): three square stone-edged planters, four trees each --- */
  for (const [x, z] of [[32, -143], [51, -143], [69, -143]]) {
    G.misc.box(x - 4.3, -1.6, z - 4.3, x + 4.3, 0.4, z + 4.3, C([184, 178, 166]), C([92, 120, 70]), true);
    G.misc.top(x - 3.8, z - 3.8, x + 3.8, z + 3.8, 0.42, 1, 1, C([86, 128, 64]));
  }
}

/* wall-mounted lettering, added once fonts are available */
function buildLettering(scene, dyn) {
  const add = (text, ax, az, bx, bz, y0, y1, o) => {
    const t = textTexture(text, o), g = new Geo();
    g.wall(ax, az, bx, bz, y0, y1, 0, 1, 0, 1);
    const m = g.mesh(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, fog: true }), { cast: false, receive: false });
    m.renderOrder = 2; scene.add(m); dyn.letters.push(m); return m;
  };
  dyn.letters.forEach(m => { scene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); });
  dyn.letters = [];
  const e = 0.1, white = { color: '#f4efe6', vertical: true, weight: 700 };
  // 教学楼 1–4 on the west end walls of each bar (west faces: left = north)
  [['教学楼3', -22.6, -13.4], ['教学楼2', 13.9, 23.1], ['教学楼1', 50.9, 61.1]].forEach(([s, za, zb], i) => {
    const zc = (za + zb) / 2, x = s === '教学楼1' ? 41 - e : 43 - e;
    add(s, x, zc - 0.75, x, zc + 0.75, 14.9 - 8 * (Array.from(s).length * 103.68 + 38.4) / 453.1, 14.9, white);
  });
  add('图书馆', 2.6, -48 + e, 9.4, -48 + e, 18.1, 19.9, { color: '#f4efe6', weight: 700, serif: true });
  add('科教中心', -67.2, -48 + e, -65.4, -48 + e, 11.5, 19.5, { color: '#f4efe6', vertical: true, weight: 700, serif: true });
  // 体育中心 on the west hall, high on the north end of its west face (as filmed)
  add('体育中心', 168.4 - e, -31.6, 168.4 - e, -25.7, 14.4, 16.6, { color: '#f4efe6', weight: 700, serif: true });
  // 演播厅 round the drum: one tangent plate per character, read from outside
  ['演', '播', '厅'].forEach((ch, i) => {
    const t = -0.42 - i * 0.2, Rr = 12.72, px = -62.5 + Rr * Math.cos(t), pz = -152.3 + Rr * Math.sin(t), rx = Math.sin(t), rz = -Math.cos(t), w = 1.62;
    add(ch, px - rx * w / 2, pz - rz * w / 2, px + rx * w / 2, pz + rz * w / 2, 10.3, 12.2, { color: '#f4efe6', weight: 700, serif: true });
  });
  add('课间物语', -146.9 - e, -108.2, -146.9 - e, -104.2, 3.45, 4.95, { color: '#fff1d6', weight: 700 });
  // name plate on the east gate pier
  add('宁波市鄞州中学', 14.2, 57 + e, 16.2, 57 + e, 0.9, 8.6, { color: '#f0d9a2', vertical: true, weight: 700, serif: true, shadow: true });
  add('宁波市鄞州中学', -17.8, 57 + e, -15.8, 57 + e, 0.9, 8.6, { color: '#f0d9a2', vertical: true, weight: 700, serif: true, shadow: true });
}
