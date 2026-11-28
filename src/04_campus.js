/* ---------- the campus: every block measured from satellite imagery on a local metre grid ----------
   origin = centre of the main lawn; +x east, +z south. */
function defineCampus() {
  /* 教学楼 1–4, numbered from the gate inward (T1..T4; T4 is the bar nearest the library): a comb of four bars joined
     by an east spine and a west gallery. Heights checked against the 2026 aerial still: 教学楼 4 is 20.6 m (five
     floors), the rest 16.7 m (four floors). */
  box(43, -58, 104, -48.5, H5, { id: 'T4' });                          // 教学楼 4: five floors
  box(104, -58, 115, -48.5, H5, {});                                   // its east end
  box(104, -48.5, 115, -47, H4, { wall: 'brick' });                    // east spine, four floors: a pier,
  box(104, -47, 115, -31, H4, { base: 4.4 });                          //   the bridge over the campus road (cover photo 2 of the journal),
  box(104, -31, 115, -4, H4, {});                                      //   and the rest; in it two walk-throughs at ground level,
  box(104, -4, 115, 4, H4, { base: 4.2, sides: { e: 'fin', w: 'fin' } });   //   in line with the two southern courtyards (marked by a student)
  box(104, 4, 115, 32, H4, {});
  box(104, 32, 115, 40, H4, { base: 4.2, sides: { e: 'fin', w: 'fin' } });
  box(104, 40, 115, 62, H4, {});
  box(43, -48.5, 47, -47, H4, { wall: 'brick' });                      // west gallery, the same road passing under it
  box(43, -47, 47, -31, H4, { base: 4.4 });
  box(43, -31, 47, 3.5, H4, {});
  box(43, 3.5, 47, 8.5, H4, { base: 4.2, sides: { e: 'fin', w: 'fin' } });    // doorway from the lawn into the courtyard (2024-08 still; canopy in buildSpecials)
  box(43, 8.5, 47, 40.5, H4, {});
  box(43, 40.5, 47, 45.5, H4, { base: 4.2, sides: { e: 'fin', w: 'fin' } });
  box(43, 45.5, 47, 50, H4, {});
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
  /* two-storey brick wing from the library past the clock tower to the 行政楼; its north end bridges the campus road on an arch */
  box(-43.5, -40, -37.5, 4, 9.6, { wall: 'brick', fh: 9.6, roof: 'dark', parapet: 0.8 });          // passes the tower's west side and ends at the 行政楼
  box(-43.5, -48, -37.5, -40, 9.6, { base: 5.8, wall: 'brick', fh: 9.6, roof: 'dark', parapet: 0.8, noBottom: true });

  /* 科教中心 (the lettering on its south-east stair tower): two courtyard rings of FOUR storeys (16.7 m; counted on the
     2023-12 orbit footage and measured on the 2024-09 fly-over), only the stair tower with the lettering stands higher.
     (it is level with the library, to which a bridge at roof level joins it).
     South ring = 实验楼, north ring = 科艺楼 with the observatory and the 演播厅 drum. On the west side the rings are
     closed by two low two-storey blocks; the middle bar runs on westward as an open undercroft over the campus road.
     The 回廊 (marked by a student) is the passage under the northern low block, where the avenue from the pond comes through. */
  box(-146, -60.3, -75, -50.3, H4, {});
  box(-75, -60.3, -62, -48, H5, { wall: 'brick' });                               // stair tower with the lettering, level with the library roof
  box(-62, -60, -47, -48, H5, { base: 15.8, wall: 'fin', roof: 'dark' });           // link to the library: one enclosed floor high up (walkways below: buildSpecials)
  box(-74, -85, -62.6, -60.3, H4, { sides: { e: 'fin', w: 'fin' } });
  box(-146.8, -96.2, -62.6, -85, H4, {});
  box(-172.6, -96.2, -146.8, -85, H4, { base: 7.8 });                              // west tail on tall columns (built in buildSpecials)
  box(-172.6, -96.2, -168.4, -85, 7.8, { wall: 'bplain', roof: 'none' });           // its solid west pier
  box(-146.8, -85, -136.2, -60.3, KL, { sides: { e: 'fin', w: 'fin' }, equip: 3 });      // low block closing the 实验楼 court
  box(-146.8, -120.3, -136.2, -115.4, KL, { sides: { e: 'fin', w: 'fin' } });              // low block between the two rings, in three parts:
  box(-146.8, -115.4, -136.2, -108.9, KL, { base: 3.9, sides: { e: 'fin', w: 'fin' } });   //   the 回廊, where the avenue passes under its upper floor,
  box(-146.8, -108.9, -136.2, -96.2, KL, { sides: { e: 'fin', w: 'fin' }, equip: 2 });     //   and 课间物语 on the ground floor south of it
  box(-146.8, -131.2, -62.6, -120.3, H4, { roof: 'dark' });
  box(-139.7, -164.5, -131.5, -131.2, H4, { sides: { e: 'fin', w: 'fin' } });
  box(-74, -164.5, -62.5, -131.2, H4, { sides: { e: 'fin', w: 'fin' }, roof: 'atrium' });
  box(-146, -175.5, -62.5, -164.5, H4, {});
  box(-124, -164.5, -91, -150, 8.9, { roof: 'light' });
  box(-91, -164.5, -74, -147, H3, { roof: 'dark', equip: 3 });
  box(-131.5, -137, -126.5, -131.2, 20.3, { wall: 'glass', roof: 'light', parapet: 0.4 });     // glass stair tower in the courtyard

  /* clock tower: brick shaft, open roof deck behind a parapet with raised corners */
  box(-37.5, -4, -29.5, 4, 11.7, { wall: 'bplain', roof: 'none' });
  box(-37.5, -4, -29.5, 4, 37.7, { base: 11.7, vbase: 11.7, wall: 'tower', roof: 'none', noBottom: true });
  box(-37.5, -4, -29.5, 4, 47.4, { base: 37.7, wall: 'bplain', roof: 'deck', parapet: 1.3, capCol: [222, 190, 176], noBottom: true });

  /* 行政楼: the building between the clock tower and the gate, west of the lawn */
  box(-90, 4, -30, 20, H3, { roof: 'dark', equip: 5, sides: { e: 'brick' } });      // its east end wall is plain brick with the lettering (2024 footage)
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
  box(152, -198, 168, -141.7, 17.6, { wall: 'fin', sides: { n: 'brick', s: 'brick' }, equip: 6 });
  /* in the south row the link is only one storey high: a low block flush with the dormitories' south face, with the 小卖部
     on its ground floor under a bracketed canopy. The brick gateway between it and the canteen is built in buildSpecials. */
  box(152, -141.7, 168, SHOP_Z, 5.9, { wall: 'bplain', roof: 'dark', parapet: 0.7, equip: 2 });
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
  /* small helpers shared by the detail blocks below */
  /* timber pergola on four brick-footed posts; the slatted roof leaves a square open in the middle (as filmed) */
  const pergola = (px0, pz0, px1, pz1) => {
    const wood = C([96, 60, 46]), zc = (pz0 + pz1) / 2, xc = (px0 + px1) / 2;
    G.misc.box(px0 - 0.6, 0, pz0 - 0.6, px1 + 0.6, 0.14, pz1 + 0.6, C([190, 186, 178]), C([200, 196, 188]), true);
    for (const x of [px0, px1 - 0.4]) for (const z of [pz0, pz1 - 0.4]) {
      G.bplain.walls(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.14, 0.95, 4, 4); G.misc.top(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.95, 1, 1, C(PAL.cap));
      G.misc.box(x, 0.95, z, x + 0.4, 3.3, z + 0.4, wood, wood, true);
    }
    for (const z of [pz0, pz1 - 0.4]) G.misc.box(px0 - 0.6, 3.3, z + 0.05, px1 + 0.6, 3.6, z + 0.35, wood, wood, false);
    for (let x = px0 - 0.3; x <= px1 + 0.3; x += 0.6) {
      if (Math.abs(x + 0.09 - xc) < 1.1) { G.misc.box(x, 3.6, pz0 - 0.6, x + 0.18, 3.78, zc - 1.1, wood, wood, false); G.misc.box(x, 3.6, zc + 1.1, x + 0.18, 3.78, pz1 + 0.6, wood, wood, false); }
      else G.misc.box(x, 3.6, pz0 - 0.6, x + 0.18, 3.78, pz1 + 0.6, wood, wood, false);
    }
  };
  /* white triangular steel brackets standing on a canopy band: along (ax,az)→(bx,bz), pointing out along (nx,nz) */
  const brackets = (ax, az, bx, bz, nx, nz, y, step, d, h) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / step)), wh = C([238, 238, 234]), tx = (bx - ax) / L, tz = (bz - az) / L;
    for (let k = 0; k <= n; k++) {
      const x = lerp(ax, bx, k / n), z = lerp(az, bz, k / n), a = [x, y, z], b = [x, y + h, z], c = [x + nx * d, y + 0.03, z + nz * d], a2 = [x + tx * 0.34, y + 0.03, z + tz * 0.34];
      G.misc.tri(a, c, b, null, wh); G.misc.tri(a, b, c, null, wh); G.misc.tri(a, a2, c, null, wh); G.misc.tri(a, c, a2, null, wh);
    }
  };
  /* flat slab with an outline given counter-clockwise on the map (x east, z south, north up) */
  const slab = (pts, y0, y1, side, topC) => {
    let cx = 0, cz = 0; for (const q of pts) { cx += q[0] / pts.length; cz += q[1] / pts.length; }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      G.misc.tri([cx, y1, cz], [a[0], y1, a[1]], [b[0], y1, b[1]], null, topC);
      G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, side);
    }
  };
  const arc = (cx, cz, r, a0, a1, n) => { const o = []; for (let k = 0; k <= n; k++) { const a = lerp(a0, a1, k / n); o.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } return o; };
  /* café umbrella */
  const umbrella = (x, z, r, col) => { G.misc.cyl(x, z, 0.04, 0.04, 0.2, 2.5, 5, C([70, 70, 74])); G.misc.cyl(x, z, r, 0.06, 2.3, 2.95, 8, col); };
  /* a low fence drawn as a thin two-sided band */
  const fence = (pts, y0, y1, col) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, col); G.misc.wall(b[0], b[1], a[0], a[1], y0, y1, 0, 1, 0, 1, col); } };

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

  /* --- observatory on the 科艺楼 roof: a golden geodesic ball sitting on a low drum --- */
  (function () {
    const cx = -79, cz = -125.2, ry = H4 - 1.1, r = 3.8;
    G.misc.cyl(cx, cz, 3.1, 3.1, ry, ry + 0.7, 18, C([206, 204, 198]));
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const dome = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C([206, 170, 98]), metalness: 0.7, roughness: 0.34, flatShading: true }));
    dome.position.set(cx, ry + 0.7 + r * 0.55, cz); dome.castShadow = true; scene.add(dome);
    const seams = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color: C([238, 216, 156]) }));
    seams.position.copy(dome.position); seams.scale.setScalar(1.002); scene.add(seams);
  })();

  /* --- under the bridge between the 科教中心 and the library (2023-12 footage): a three-storey void with tall brick columns
         on its south side and two glass-railed walkways crossing it at the upper floors --- */
  (function () {
    const deck = C([196, 190, 180]), rail = C([150, 186, 190]);
    for (const x of [-57.4, -52.4]) G.bplain.walls(x, -49.3, x + 0.9, -48.4, 0, 15.8, 4, 4);
    for (const y of [7.9, 11.8]) {
      G.misc.box(-62, y - 0.35, -58.6, -47, y, -55.4, deck, deck, false);
      G.misc.wall(-62, -55.4, -47, -55.4, y, y + 1.1, 0, 1, 0, 1, rail); G.misc.wall(-47, -55.4, -62, -55.4, y, y + 1.1, 0, 1, 0, 1, rail);
    }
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
    const xa = -43.5, xb = -37.5, za = -48, zb = -40, yTop = 5.8, n = 12, soffit = C([222, 218, 210]);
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

  /* --- 课间物语, the 回廊 and the west garden. Sources: the 2024-09 fly-over (plan and heights), the 2026 MV (the terrace, the
         capsule, the fields), and a student's markings: 课间物语 is the shop with the glass vestibule on the ground floor of the
         low block; the terrace in the corner beside it is its own; the 回廊 is the passage through the block just north of it --- */
  (function () {
    const white = C([238, 238, 234]), dark = C([44, 46, 52]), rust = C([156, 90, 68]), glass = C([52, 62, 70]), tan = C([216, 198, 162]);
    const timber = C([190, 134, 84]), tile = C([178, 128, 104]), paveC = C([198, 194, 186]);
    /* the tail of the middle bar stands two storeys clear of the ground on pairs of tall brick columns; the campus road runs
       through the wide bay next to the main building. A rust-brown edge beam carries the floors above. */
    for (const x of [-163.2, -157.2, -149.4]) for (const z of [-95.7, -86.4]) G.bplain.walls(x, z, x + 0.9, z + 0.9, 0, 7.8, 4, 4);
    G.misc.box(-172.6, 7.0, -96.4, -146.8, 7.8, -96.2, rust, rust, false); G.misc.box(-172.6, 7.0, -85, -146.8, 7.8, -84.8, rust, rust, false);
    /* white capsule in the bay beside the solid west pier: a cylinder lying north–south, its round door face to the north */
    const cx = -165.8, cy = 2.05, r = 1.85, zf = -97.4, zb = -92.2;
    G.misc.tube([cx, cy, zf], [cx, cy, zb], r, 20, white, true);
    G.misc.tube([cx, cy, zf - 0.06], [cx, cy, zf], r * 0.9, 20, C([246, 246, 242]), true);
    G.misc.wall(cx + 0.36, zf - 0.08, cx - 0.36, zf - 0.08, 0.75, 2.75, 0, 1, 0, 1, dark);
    for (const [dx, dy] of [[-1.05, 2.7], [1.05, 2.7], [-1.05, 1.2], [1.05, 1.2]]) G.misc.wall(cx + dx + 0.22, zf - 0.08, cx + dx - 0.22, zf - 0.08, dy, dy + 0.4, 0, 1, 0, 1, dark);
    for (const z of [zf + 0.9, zb - 0.9]) G.misc.box(cx - 1.25, 0, z - 0.18, cx + 1.25, 0.55, z + 0.18, C([124, 126, 130]), null, true);
    G.misc.box(-169.2, 0, -102.2, -161.2, 0.08, -96.2, paveC, paveC, true);
    G.misc.box(-162.2, 0.08, -100.9, -162.1, 1.0, -100.8, dark, dark, true); G.misc.box(-162.5, 1.0, -100.95, -161.8, 1.45, -100.75, dark, dark, false);   // the little notice board
    /* west face of the low block: the 回廊 passage under a rust canopy, the glass vestibule of 课间物语 beside it, shop glazing behind the terrace */
    const fx = -146.8;
    G.misc.box(fx - 3.0, 3.7, -115.4, fx, 4.05, -108.9, rust, C([126, 74, 58]), false);
    G.misc.box(-136.2, 3.4, -115.4, -135.95, 3.9, -108.9, rust, rust, false);                                  // lintel on the avenue side
    for (const z of [-115.4, -109.35]) for (const x of [fx, -136.65]) G.bplain.walls(x, z, x + 0.45, z + 0.45, 0, 3.9, 4, 4);   // jamb piers of the 回廊
    const vx = fx - 2.5, vz0 = -108.7, vz1 = -106.5;
    G.misc.box(vx, 0.18, vz0, fx, 2.7, vz1, glass, white, true);
    G.misc.box(vx - 0.04, 2.7, vz0 - 0.04, fx, 3.0, vz1 + 0.04, white, white, false);
    for (const [x, z] of [[vx - 0.04, vz0 - 0.04], [vx - 0.04, vz1 - 0.04], [fx - 0.1, vz0 - 0.04], [fx - 0.1, vz1 - 0.04]]) G.misc.box(x, 0.18, z, x + 0.08, 2.7, z + 0.08, white, white, true);
    G.misc.box(vx - 0.04, 0.18, (vz0 + vz1) / 2 - 0.03, vx, 2.7, (vz0 + vz1) / 2 + 0.03, white, white, true);
    G.misc.box(vx - 0.1, 3.0, vz0 - 0.1, vx - 0.02, 3.66, vz1 + 0.1, C([70, 46, 40]), C([70, 46, 40]), false);                       // sign board over the vestibule
    G.misc.wall(fx - 0.06, -106.5, fx - 0.06, -97.2, 0.3, 3.1, 0, 1, 0, 1, glass);
    for (let z = -106.5; z <= -97.19; z += 2.325) G.misc.box(fx - 0.13, 0.3, z - 0.05, fx - 0.06, 3.1, z + 0.05, white, white, true);
    G.misc.box(fx - 0.13, 3.1, -106.5, fx - 0.06, 3.22, -97.2, white, white, false);
    /* the two terraces with their curved timber kerbs; the southern one, in the corner against the tail of the middle bar, is the café terrace:
       umbrellas over timber tables, a dark wall lettered HELLO at its south end, white letters "I ♥ YZZX" on the kerb */
    const S = [[-152, -96.5], [fx, -96.5], [fx, -106.5], [-149.4, -107.8]].concat(arc(-149.4, -105.2, 2.6, -Math.PI / 2, -Math.PI, 7).slice(1));
    slab(S, 0, 0.2, timber, tile);
    const N = arc(-148.8, -117.6, 2, Math.PI, Math.PI / 2, 5).concat([[fx, -115.6], [fx, -123.2]], arc(-148.8, -121.2, 2, -Math.PI / 2, -Math.PI, 5));
    slab(N, 0, 0.2, timber, tile);
    umbrella(-149.5, -103.2, 1.7, tan); umbrella(-149.5, -99.6, 1.7, tan); umbrella(-148.9, -119.4, 1.6, tan);
    const tbl = C([150, 104, 70]);
    for (const [x, z] of [[-149.5, -103.2], [-149.5, -99.6], [-148.9, -119.4]]) {
      G.misc.box(x - 0.75, 0.9, z - 0.4, x + 0.75, 0.98, z + 0.4, tbl, tbl, false);
      for (const dz of [-0.75, 0.75]) G.misc.box(x - 0.7, 0.52, z + dz - 0.15, x + 0.7, 0.6, z + dz + 0.15, tbl, tbl, false);
      for (const dx of [-0.6, 0.6]) G.misc.box(x + dx - 0.04, 0.2, z - 0.8, x + dx + 0.04, 0.9, z + 0.8, C([60, 60, 64]), null, true);
    }
    G.misc.box(-151.7, 0.2, -96.75, -147.4, 2.9, -96.5, C([62, 64, 70]), C([62, 64, 70]), true);
    for (const x of [-147.75, -151.35]) for (let k = 0; k < 6; k++) G.misc.wall(x + 0.3 - (k % 2) * 0.33, -96.77, x + 0.03 - (k % 2) * 0.33, -96.77, 1.25 + (k >> 1) * 0.42, 1.6 + (k >> 1) * 0.42, 0, 1, 0, 1, white);
    G.misc.cyl(-151.2, -104.2, 0.06, 0.06, 0.2, 3.4, 5, C([70, 72, 76])); G.misc.cyl(-151.2, -104.2, 0.34, 0.34, 3.4, 3.55, 10, white, white);
    for (const [x, z] of [[-150.9, -98.2], [-151.2, -101.4]]) { G.misc.cyl(x, z, 0.26, 0.22, 0.2, 0.7, 8, white, C([70, 110, 60])); }
    /* fields west of the road (2026 spring): rapeseed in flower, the fenced vegetable plot, brick paths (painted on the ground),
       a pergola at the north end of the rapeseed and another beyond the plot */
    const rr = mulberry32(2026);
    const rape = (x0, z0, x1, z1) => {
      const nx = Math.max(1, Math.round((x1 - x0) / 1.3)), nz = Math.max(1, Math.round((z1 - z0) / 1.3));
      G.misc.box(x0, 0, z0, x1, 0.5, z1, C([104, 144, 60]), C([150, 168, 58]), true);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const t = rr(), xa = lerp(x0, x1, i / nx), xb = lerp(x0, x1, (i + 1) / nx), za = lerp(z0, z1, j / nz), zb = lerp(z0, z1, (j + 1) / nz), h = 0.5 + rr() * 0.22;
        G.misc.box(xa + 0.08, 0.4, za + 0.08, xb - 0.08, h, zb - 0.08, C(mix([120, 158, 60], [196, 190, 56], t)), C(mix([170, 180, 56], [236, 214, 44], Math.min(1, t * 1.5))), true);
      }
    };
    rape(-171.4, -121.6, -158.8, -102.9); rape(-163.4, -141.4, -157.6, -125.2); rape(-171.4, -132.8, -163.4, -125.2);
    const pick = C([74, 52, 44]);
    fence([[-185.4, -121.8], [-174.4, -121.8], [-174.4, -102.8], [-185.4, -102.8], [-185.4, -121.8]], 0, 0.95, pick);
    for (let x = -184.6; x < -174.6; x += 1.5) G.misc.box(x, 0, -121.2, x + 0.75, 0.14, -103.4, C([118, 96, 74]), C([104, 132, 76]), true);         // planted ridges
    fence([[-171.5, -122], [-158.7, -122]], 0, 0.8, pick); fence([[-171.5, -125], [-163.4, -125]], 0, 0.8, pick);
    pergola(-169.6, -139.6, -165.2, -134.6); pergola(-193.2, -103.8, -188.6, -99.2);
    for (let k = 0; k < 9; k++) G.misc.box(-182.4 + k * 1.0, 0, -93.5 + k * 1.15, -181.7 + k * 1.0, 0.06, -93.0 + k * 1.15, paveC, paveC, true);       // stepping stones across the south-west lawn
  })();

  /* --- canteen west front (cover photo DSC01715 of the school journal): the entrance is on the first floor at the south end
         of the west face, level with the upper deck of the footbridge: a dark recess between brick piers; a grey canopy hangs
         on four rods at the second-floor line, and above it is an open loggia with a brick-lattice balustrade --- */
  (function () {
    const grey = C([150, 152, 156]), dark = C([58, 46, 42]), lattice = C([196, 132, 112]), za = -62.4, zb = -53.7, f1 = 4.37, f2 = 8.74;
    const piers = (y0, y1) => { for (const z of [za, (za + zb) / 2 - 0.25, zb - 0.5]) G.bplain.walls(167.6, z, 168.02, z + 0.5, y0, y1, 4, 4); };
    G.misc.wall(167.93, za, 167.93, zb, f1 + 0.05, f2 - 0.45, 0, 1, 0, 1, dark); piers(f1, f2 - 0.45);
    G.misc.box(164.5, f2 - 0.3, za - 0.4, 168, f2 - 0.05, zb + 0.4, grey, C([176, 178, 180]), false);
    for (const z of [za + 0.3, za + 3.1, zb - 3.1, zb - 0.3]) G.misc.tube([164.8, f2 - 0.05, z], [167.95, f2 + 2.6, z], 0.035, 4, white, false);
    G.misc.wall(167.93, za, 167.93, zb, f2 + 0.1, f2 + 3.5, 0, 1, 0, 1, dark);
    G.misc.wall(167.9, za, 167.9, zb, f2 + 0.1, f2 + 1.2, 0, 1, 0, 1, lattice); piers(f2 + 0.1, f2 + 3.5);
    G.misc.wall(167.93, -60.2, 167.93, -54.6, 0.2, 3.3, 0, 1, 0, 1, dark);                       // ground floor: door of the lower walk, under the deck
  })();

  /* --- the double-deck footbridge from 教学楼 4 to the canteen (same photo; position from satellite imagery). The upper deck,
         paved in grey squares between glass balustrades, runs level with the canteen's first-floor entrance; the lower walk at
         bank level lies between brick side walls pierced by white-trimmed arches. Two stair wells with glass rails open in the
         upper deck. The deck is set against the canteen; the model's 教学楼 4 stands about 3.5 m too far south of it (roofs
         traced from leaning satellite imagery), so the deck overhangs its north face. --- */
  (function () {
    const X0 = 115, X1 = 168, Z0 = -61.6, Z1 = -53.1, yD = 4.4, tD = 0.45, top = yD + 0.32, T = 0.4;
    const pvA = C([190, 190, 186]), pvB = C([174, 175, 172]), stoneE = C([150, 146, 140]), glassC = C([150, 186, 190]), trim = C([228, 224, 214]), dark = C([40, 38, 40]), soff = C([120, 112, 108]);
    const nx = 35, nz = 6, wells = [[12, 15, 4, 5, 1], [18, 22, 0, 1, -1]];           // stair wells in deck cells: [i0, i1, j0, j1, direction of descent]
    const cx = i => lerp(X0, X1, i / nx), cz = j => lerp(Z0 + T, Z1 - T, j / nz);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      if (wells.some(w => i >= w[0] && i <= w[1] && j >= w[2] && j <= w[3])) continue;
      G.misc.top(cx(i), cz(j), cx(i + 1), cz(j + 1), yD, 1, 1, (i + j) & 1 ? pvA : pvB);
    }
    G.misc.bottom(X0, Z0 + T, X1, Z1 - T, yD - tD, soff);
    G.misc.box(X0, -0.3, Z0 + T, X1, 0.2, Z1 - T, stoneE, pvB, true);                 // the lower walk
    /* glass rail along a polyline of [x, z] points, standing on y0 */
    const rail = (pts, y0) => {
      for (let k = 0; k < pts.length - 1; k++) {
        const a = pts[k], b = pts[k + 1];
        G.misc.wall(a[0], a[1], b[0], b[1], y0, y0 + 1.0, 0, 1, 0, 1, glassC); G.misc.wall(b[0], b[1], a[0], a[1], y0, y0 + 1.0, 0, 1, 0, 1, glassC);
        G.misc.box(Math.min(a[0], b[0]) - 0.03, y0 + 1.0, Math.min(a[1], b[1]) - 0.03, Math.max(a[0], b[0]) + 0.03, y0 + 1.06, Math.max(a[1], b[1]) + 0.03, C([206, 210, 212]), null, false);
      }
    };
    for (const [i0, i1, j0, j1, dir] of wells) {
      const xa = cx(i0), xb = cx(i1 + 1), za = cz(j0), zb = cz(j1 + 1), head = dir > 0 ? xa : xb, foot = dir > 0 ? xb : xa, n = 10;
      for (let k = 0; k < n; k++) {
        const x0 = lerp(head, foot, k / n), x1 = lerp(head, foot, (k + 1) / n), y = lerp(yD, 0.2, (k + 1) / n);
        G.misc.box(Math.min(x0, x1), y - 0.22, za + 0.1, Math.max(x0, x1), y, zb - 0.1, C([126, 126, 124]), C([170, 170, 166]), false);
      }
      rail([[head, j0 === 0 ? zb : za], [foot, j0 === 0 ? zb : za], [foot, j0 === 0 ? za : zb]], yD);     // open at the head of the stairs
    }
    /* vertical brick quad on the plane z, between xa and xb, from the bottom edge (ya at xa, yb at xb) up to y1; out = +1 faces south */
    const vq = (xa, xb, ya, yb, y1, z, out) => {
      const uv = [xa / 4, ya / 4, xb / 4, yb / 4, xb / 4, y1 / 4, xa / 4, y1 / 4];
      if (out > 0) G.bplain.quad([xa, ya, z], [xb, yb, z], [xb, y1, z], [xa, y1, z], uv);
      else G.bplain.quad([xb, yb, z], [xa, ya, z], [xa, y1, z], [xb, y1, z], [uv[2], uv[3], uv[0], uv[1], uv[6], uv[7], uv[4], uv[5]]);
    };
    const yArch = u => 2.0 + 1.15 * Math.sin(Math.PI * u);
    const sideWall = (z, out, wet0, wet1) => {
      const zi = z - out * T, zl = Math.min(z, zi), zh = Math.max(z, zi), n = 10, foot = x => (x > wet0 && x < wet1 ? -1.9 : 0);
      let x = X0;
      for (let k = 0; k <= 7; k++) {
        const xa = k < 7 ? X0 + 1.375 + k * 7.375 : X1, xb = xa + 6, fp = foot((x + xa) / 2), fa = foot((xa + xb) / 2);
        for (const [zz, o] of [[z, out], [zi, -out]]) {
          vq(x, xa, fp, fp, top, zz, o);                                                                // pier
          if (k === 7) continue;
          vq(xa, xb, fa, fa, 0.2, zz, o);                                                               // wall below the lower walk
          for (let j = 0; j < n; j++) vq(lerp(xa, xb, j / n), lerp(xa, xb, (j + 1) / n), yArch(j / n), yArch((j + 1) / n), top, zz, o);
        }
        if (k === 7) break;
        for (let j = 0; j < n; j++) {
          const x0 = lerp(xa, xb, j / n), x1 = lerp(xa, xb, (j + 1) / n), y0 = yArch(j / n), y1 = yArch((j + 1) / n), ze = z + out * 0.03;
          G.misc.quad([x0, y0, zl], [x1, y1, zl], [x1, y1, zh], [x0, y0, zh], null, soff);              // soffit of the arch
          if (out > 0) G.misc.quad([x0, y0, ze], [x1, y1, ze], [x1, y1 + 0.2, ze], [x0, y0 + 0.2, ze], null, trim);      // white trim
          else G.misc.quad([x1, y1, ze], [x0, y0, ze], [x0, y0 + 0.2, ze], [x1, y1 + 0.2, ze], null, trim);
        }
        G.misc.wall(xa, zh, xa, zl, 0.2, 2.0, 0, 1, 0, 1, soff); G.misc.wall(xb, zl, xb, zh, 0.2, 2.0, 0, 1, 0, 1, soff);    // jambs
        x = xb;
      }
      G.misc.top(X0, zl, X1, zh, top, 1, 1, C(PAL.cap));
      rail([[X0, (z + zi) / 2], [X1, (z + zi) / 2]], top);
    };
    sideWall(Z0, -1, X0 - 1, 149); sideWall(Z1, 1, 131, 149);
    /* at 教学楼 4: the door under a glass canopy; a brick end wall closes the part of the deck that overhangs the building */
    G.misc.wall(115.04, -53.9, 115.04, -57.2, yD, yD + 2.7, 0, 1, 0, 1, dark);
    G.misc.box(115, yD + 3.5, -57.9, 118.4, yD + 3.6, -53.3, glassC, glassC, false);
    for (const z of [-57.6, -55.6, -53.6]) G.misc.tube([118.2, yD + 3.6, z], [115.05, yD + 5.2, z], 0.03, 4, white, false);
    G.bplain.walls(X0, Z0, X0 + T, -58, -1.9, top, 4, 4); G.misc.top(X0, Z0, X0 + T, -58, top, 1, 1, C(PAL.cap));
    rail([[X0 + T / 2, Z0 + T / 2], [X0 + T / 2, -58]], top);
    for (const [x, z] of [[120, Z0 + 1.1], [128, Z1 - 1.1], [141, Z0 + 1.1], [152, Z1 - 1.1], [158, Z0 + 1.1], [164, Z1 - 1.1]]) {
      G.misc.cyl(x, z, 0.36, 0.3, yD, yD + 0.55, 8, C([150, 108, 88]), C([70, 100, 58]));
      G.misc.cyl(x, z, 0.5, 0.12, yD + 0.55, yD + 1.45, 7, C([78, 124, 62]), C([78, 124, 62]));
    }
  })();

  /* --- dormitory gate and 小卖部. Sources: the 2024-09 and 2026-09 fly-overs; a student marked the shop on the 2026 frame.
         Between the dormitories and the canteen the campus road passes under a low brick gateway: a wide segmental arch
         with a rust-brown fascia topped by white steel brackets, a side passage north of it and a narrow one south of it.
         The same canopy runs west along the low block that closes the dormitory row, where the 小卖部 is, and south along
         the canteen's west face. (The gap is about 19 m in reality; the model's blocks, traced from satellite roofs, leave
         15.6 m, so the gateway is slightly compressed.) --- */
  (function () {
    const rust = C([156, 90, 68]), rustD = C([126, 74, 58]), glass = C([50, 62, 72]), frame = C([214, 216, 212]), soffit = C([208, 202, 192]), doorC = C([36, 34, 36]);
    const X0 = 167.4, X1 = 175.4, ZN = SHOP_Z, ZS = -116, top = 5.9, roof = 5.2, T = 0.45, cap = C(PAL.cap);
    const zP = [ZN, -131.0, -127.9, -127.1, -118.6, -117.8, ZS];        // end pier | side passage | pier | arch | pier | narrow passage
    const zA = zP[3], zB = zP[4], spring = 3.0, rise = 1.0, band = 4.55, lintel = 3.1;
    const yArch = z => spring + rise * Math.sin(Math.PI * (z - zA) / (zB - zA));
    for (const k of [0, 2, 4]) for (const x of [X0, X1 - 0.9]) G.bplain.walls(x, zP[k], x + 0.9, zP[k + 1], 0, top, 4, 4);
    /* one face of the gateway: a thin brick wall from the curve yb(z) up to the parapet, facing `out` (-1 west, +1 east) */
    const face = (x, out, z0, z1, yb, n) => {
      const xi = x - out * T, xa = Math.min(x, xi), xb = Math.max(x, xi);
      for (let k = 0; k < n; k++) {
        const za = lerp(z0, z1, k / n), zb = lerp(z0, z1, (k + 1) / n), ya = yb(za), yc = yb(zb);
        const uvA = [za / 4, ya / 4, zb / 4, yc / 4, zb / 4, top / 4, za / 4, top / 4], uvB = [zb / 4, yc / 4, za / 4, ya / 4, za / 4, top / 4, zb / 4, top / 4];
        const W = xx => G.bplain.quad([xx, ya, za], [xx, yc, zb], [xx, top, zb], [xx, top, za], uvA), E = xx => G.bplain.quad([xx, yc, zb], [xx, ya, za], [xx, top, za], [xx, top, zb], uvB);
        if (out < 0) { W(x); E(xi); } else { E(x); W(xi); }
        G.misc.quad([xa, ya, za], [xb, ya, za], [xb, yc, zb], [xa, yc, zb], null, soffit);
      }
    };
    for (const [x, out] of [[X0, -1], [X1, 1]]) {
      face(x, out, zP[1], zP[2], () => lintel, 1); face(x, out, zA, zB, yArch, 14); face(x, out, zP[5], ZS, () => lintel, 1);
      G.misc.top(Math.min(x, x - out * T), ZN, Math.max(x, x - out * T), ZS, top, 1, 1, cap);
      // rust fascia following the arch
      const xf = x + out * 0.05;
      for (let k = 0; k < 14; k++) {
        const za = lerp(zA, zB, k / 14), zb = lerp(zA, zB, (k + 1) / 14);
        if (out < 0) G.misc.quad([xf, yArch(za), za], [xf, yArch(zb), zb], [xf, band, zb], [xf, band, za], null, rust);
        else G.misc.quad([xf, yArch(zb), zb], [xf, yArch(za), za], [xf, band, za], [xf, band, zb], null, rust);
      }
      brackets(x, zA + 0.3, x, zB - 0.3, out, 0, band, 1.1, 0.95, 0.5);
    }
    G.roofDark.top(X0 + T, ZN, X1 - T, ZS, roof, 16);
    G.misc.bottom(X0 + T, ZN, X1 - T, ZS, 4.62, soffit);
    G.bplain.walls(173.2, -129.4, 174.9, -119.6, roof, roof + 0.9, 4, 4); G.misc.top(173.4, -129.2, 174.7, -119.8, roof + 0.7, 1, 1, C([64, 66, 72]));       // brick upstand along the east side of the roof
    /* the low block that closes the dormitory row: glazed shopfront with a pale sign band, the canopy and its brackets */
    const zf = SHOP_Z + 0.06;
    G.misc.wall(156, zf, 166.9, zf, 0.25, 2.95, 0, 1, 0, 1, glass);
    for (let x = 156; x <= 166.91; x += 2.18) G.misc.box(x - 0.05, 0.25, zf, x + 0.05, 2.95, zf + 0.06, frame, frame, true);
    G.misc.box(156, 1.02, zf, 166.9, 1.1, zf + 0.05, frame, frame, false);
    G.misc.wall(156.6, zf + 0.02, 166.3, zf + 0.02, 2.98, 3.42, 0, 1, 0, 1, C([228, 224, 212]));
    /* dormitory entrances (marked by a student): the women's at the west end of the block, the men's at the east end, a door
       of the east dormitory reached under the north bay of the gateway */
    const door = (xa, xb) => {
      G.misc.wall(xa, zf, xb, zf, 0, 2.7, 0, 1, 0, 1, doorC);
      for (const x of [xa - 0.1, xb]) G.misc.box(x, 0, zf, x + 0.1, 2.8, zf + 0.08, frame, frame, true);
      G.misc.box(xa - 0.1, 2.7, zf, xb + 0.1, 2.8, zf + 0.08, frame, frame, false);
      G.misc.box(xa - 0.4, 0, zf, xb + 0.4, 0.15, zf + 1.2, C([188, 184, 176]), C([198, 194, 186]), true);
    };
    door(152.6, 155.2); door(169.7, 173.1);
    G.misc.box(152, 3.5, SHOP_Z, X0, 4.15, SHOP_Z + 1.5, rust, rustD, false);
    brackets(152.5, SHOP_Z + 0.02, X0 - 0.4, SHOP_Z + 0.02, 0, 1, 4.15, 1.15, 1.25, 0.5);
    // the canopy carries on south along the west face of the canteen as far as its entrance; a brick lattice panel next to the gateway
    G.misc.box(166.55, 3.5, ZS, 168, 4.15, -66.4, rust, rustD, false);
    brackets(167.98, ZS + 0.4, 167.98, -66.8, -1, 0, 4.15, 1.15, 1.25, 0.5);
    G.perf.wall(167.94, -115.5, 167.94, -108.3, 0.4, 3.3, 0, 1.8, 0.1, 0.825);
    // lamp post with two heads on the paving south of the road
    const iron = C([70, 72, 78]), lampC = C([240, 240, 234]);
    G.misc.cyl(163, -119.9, 0.08, 0.08, 0, 4.6, 6, iron);
    for (const dx of [-0.55, 0.55]) { G.misc.box(163 + Math.min(0, dx), 4.5, -119.95, 163 + Math.max(0, dx), 4.58, -119.85, iron, iron, false); G.misc.cyl(163 + dx, -119.9, 0.24, 0.24, 4.3, 4.5, 8, lampC, lampC); }
    /* small prefab kiosk east of the gateway, off the corner of the canteen */
    G.misc.box(211.6, 0, -120.2, 215.4, 2.9, -113.8, C([224, 142, 100]), C([92, 118, 168]), true);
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
  /* --- east side of the field (2026-09-28 nadir still): the 风雨跑道, a straight of running lanes under a long white membrane
         canopy of twenty vaults (it is not a stand); in front of it the rostrum with the three flagpoles behind it; the
         long-jump runways and their pits are painted on the ground. The big screen stands outside the north bend. --- */
  (function () {
    const steel = C([226, 228, 230]), x0 = 389.5, x1 = 401.5, z0 = -199, z1 = -67, bays = 20, yE = 5.0, rise = 1.25, seg = 8, lift = 0.5;
    for (let k = 0; k < bays; k++) {
      const za = lerp(z0, z1, k / bays), zb = lerp(z0, z1, (k + 1) / bays);
      for (let j = 0; j < seg; j++) {
        const t0 = j / seg, t1 = (j + 1) / seg, y0 = yE + rise * Math.sin(Math.PI * t0), y1 = yE + rise * Math.sin(Math.PI * t1), zA = lerp(za, zb, t0), zB = lerp(za, zb, t1);
        G.canopy.quad([x1, y0 + lift, zA], [x0, y0, zA], [x0, y1, zB], [x1, y1 + lift, zB], null, white);
      }
    }
    for (let k = 0; k <= bays; k++) {
      const z = lerp(z0, z1, k / bays);
      G.misc.tube([x0 + 0.5, 0, z], [x0 + 0.5, yE, z], 0.1, 6, steel, false); G.misc.tube([x1 - 0.5, 0, z], [x1 - 0.5, yE + lift, z], 0.1, 6, steel, false);
      G.misc.tube([x0, yE, z], [x1, yE + lift, z], 0.06, 5, steel, false);
    }
    G.misc.tube([x0, yE, z0], [x0, yE, z1], 0.07, 5, steel, false); G.misc.tube([x1, yE + lift, z0], [x1, yE + lift, z1], 0.07, 5, steel, false);
    const stoneS = C([214, 214, 210]), stoneT = C([234, 234, 230]);
    G.misc.box(384.6, 0, -136.4, 388, 0.9, -130.8, stoneS, stoneT, true);                                  // rostrum
    G.misc.box(384.1, 0, -135.2, 384.6, 0.45, -132, stoneS, stoneT, true);
    [[-136.2, 12.2], [-134.0, 13.6], [-131.9, 12.2]].forEach(([z, h], i) => {
      const x = 388.7;
      G.misc.tube([x, 0, z], [x, h, z], 0.1, 6, steel, true);
      G.canopy.quad([x, h - 1.3, z], [x, h - 1.3, z + 1.6], [x, h - 0.1, z + 1.6], [x, h - 0.1, z], null, i === 1 ? C([222, 40, 36]) : C([236, 236, 232]));
    });
    const sx0 = 346, sx1 = 356.5, sz = -229.6, base = 2.4, top = 8.2;
    G.misc.box(sx0, base, sz - 0.6, sx1, top, sz, C([40, 42, 46]), C([60, 62, 66]), false);
    G.misc.quad([sx0 + 0.3, base + 0.3, sz + 0.02], [sx1 - 0.3, base + 0.3, sz + 0.02], [sx1 - 0.3, top - 0.3, sz + 0.02], [sx0 + 0.3, top - 0.3, sz + 0.02], null, C([22, 34, 66]));
    for (const x of [sx0 + 1.6, sx1 - 1.6]) G.misc.box(x - 0.3, 0, sz - 0.5, x + 0.3, base, sz - 0.1, steel, null, true);
  })();

  /* --- 教学楼 walk-throughs (2024-08 still): a small flat grey canopy on two rods over each doorway in the west gallery --- */
  for (const z of [6, 43]) {
    G.misc.box(40.7, 3.82, z - 2.9, 43, 4.0, z + 2.9, C([150, 152, 156]), C([176, 178, 180]), false);
    for (const dz of [-2.6, 2.6]) G.misc.tube([40.9, 4.0, z + dz], [42.95, 5.3, z + dz], 0.03, 4, white, false);
  }

  /* --- 行政楼 (2024-09 fly-over): the main entrance is on the south face, in its eastern half: a glazed lobby between brick
         piers, and in front of it a pale stone forecourt a few steps above the ground --- */
  (function () {
    const glass = C([50, 62, 72]), frame = C([214, 216, 212]), stoneS = C([196, 192, 184]), stoneT = C([214, 210, 202]), z = 20.06;
    G.misc.wall(-58, z, -32, z, 0.5, 3.7, 0, 1, 0, 1, glass);
    for (let x = -58; x <= -31.99; x += 4.3333) G.bplain.walls(x - 0.35, 20, x + 0.35, 20.45, 0, 4.0, 4, 4);
    for (let x = -55.8333; x < -32; x += 4.3333) G.misc.box(x - 0.04, 0.5, z, x + 0.04, 3.7, z + 0.05, frame, frame, true);
    G.misc.box(-58.35, 3.7, 20, -31.65, 3.98, 20.5, C([150, 152, 156]), C([176, 178, 180]), false);
    G.misc.box(-58.6, 0, 20, -31, 0.5, 31, stoneS, stoneT, true);
    for (let k = 1; k <= 3; k++) {
      G.misc.box(-58.6, 0, 31 + (k - 1) * 0.36, -31, 0.5 - k * 0.125, 31 + k * 0.36, stoneS, stoneT, true);                 // steps to the south
      G.misc.box(-31 + (k - 1) * 0.36, 0, 22, -31 + k * 0.36, 0.5 - k * 0.125, 31, stoneS, stoneT, true);                   // and to the east, towards the lawn
    }
  })();

  /* --- 东门 (marked by a student on satellite imagery): the road north of the sports halls bends south-east to a small gate on
         金达南路: a flat canopy on four brick piers over the gateway, a guard booth beside it, a sliding gate half drawn back --- */
  (function () {
    const gx = 355, gz = -35, ca = Math.cos(ROT), sa = Math.sin(ROT), L = (lx, lz) => [gx + lx * ca - lz * sa, gz + lx * sa + lz * ca];
    const bk = C(PAL.brick), steel = C([188, 192, 196]);
    const q = G.misc.rbox(gx, gz, 3.4, 5.6, 4.3, 4.75, ROT, C([92, 94, 100]), C([70, 72, 78]));
    G.misc.quad([q[0][0], 4.3, q[0][1]], [q[3][0], 4.3, q[3][1]], [q[2][0], 4.3, q[2][1]], [q[1][0], 4.3, q[1][1]], null, C([150, 150, 148]));
    for (const [lx, lz] of [[-2.6, -4.9], [2.6, -4.9], [-2.6, 4.9], [2.6, 4.9]]) { const p = L(lx, lz); G.misc.rbox(p[0], p[1], 0.35, 0.35, 0, 4.3, ROT, bk, bk); }
    const b = L(0, -7.7); G.misc.rbox(b[0], b[1], 1.5, 1.6, 0, 2.9, ROT, C([206, 204, 198]), C([120, 122, 128]));
    const g = L(0, -1.7); G.misc.rbox(g[0], g[1], 0.05, 2.9, 0, 1.5, ROT, steel, steel);
  })();

  /* --- car park (outline, wall and gates marked by a student on satellite imagery): the wall between the campus and the open
         lot, the 东南门 with its gatehouse on the north-west edge, the booth at the vehicle entrance on 金达南路, a hut in the trees --- */
  (function () {
    const body = C([212, 208, 200]), roofR = C([150, 62, 52]), steel = C([188, 192, 196]);
    const seg = (a, b, hd, y0, y1, col, topC) => G.misc.rbox((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, hd, y0, y1, Math.atan2(b[1] - a[1], b[0] - a[0]), col, topC);
    seg([132, 58.5], [162, 29], 0.16, 0, 2.3, C([178, 170, 160]), C([150, 146, 140]));
    const edge = Math.atan2(86.5 - 97, 107 - 99.5);
    G.misc.rbox(102.6, 91.4, 2.6, 2.1, 0, 3.0, edge, body, C([96, 108, 128]));
    seg([105.6, 88.6], [108.4, 84.7], 0.05, 0, 1.5, steel, steel);
    G.misc.rbox(244, 123, 1.5, 1.5, 0, 2.7, ROT, body, roofR);
    G.misc.rbox(73.5, 118.5, 3.0, 2.0, 0, 2.8, Math.atan2(114.5 - 134.5, 75 - 53.5), C([170, 96, 76]), roofR);
  })();

  /* --- arched bridges over the campus river. o.rail: metal railings on a low kerb instead of brick parapets --- */
  const archBridge = (x0, x1, z0, z1, rise, o) => {
    o = o || {};
    const n = 14, yW = -1.5, deckT = 0.5, stoneC = o.deck || C([186, 180, 170]), soffit = C([110, 84, 74]), ph = o.rail ? 0.28 : 1.0, railC = C([214, 218, 220]);
    const top = t => rise * Math.sin(Math.PI * t), arch = t => yW + (rise + 1.5 - deckT) * Math.sin(Math.PI * clamp((t - 0.07) / 0.86, 0, 1));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, xa = lerp(x0, x1, t0), xb = lerp(x0, x1, t1);
      const ta = top(t0), tb = top(t1), aa = arch(t0), ab = arch(t1);
      G.bplain.quad([xa, aa, z1], [xb, ab, z1], [xb, tb + ph, z1], [xa, ta + ph, z1], [xa / 4, aa / 4, xb / 4, ab / 4, xb / 4, (tb + ph) / 4, xa / 4, (ta + ph) / 4]);
      G.bplain.quad([xb, ab, z0], [xa, aa, z0], [xa, ta + ph, z0], [xb, tb + ph, z0], [xb / 4, ab / 4, xa / 4, aa / 4, xa / 4, (ta + ph) / 4, xb / 4, (tb + ph) / 4]);
      G.misc.quad([xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, stoneC);                // deck
      G.misc.quad([xa, aa, z0], [xb, ab, z0], [xb, ab, z1], [xa, aa, z1], null, soffit);                                          // soffit
      G.misc.quad([xb, tb + ph, z1 - 0.35], [xa, ta + ph, z1 - 0.35], [xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], null, C(PAL.brickDark)); // parapet inner faces
      G.misc.quad([xa, ta + ph, z0 + 0.35], [xb, tb + ph, z0 + 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, C(PAL.brickDark));
      G.misc.quad([xa, ta + ph, z1], [xb, tb + ph, z1], [xb, tb + ph, z1 - 0.35], [xa, ta + ph, z1 - 0.35], null, C(PAL.cap));
      G.misc.quad([xa, ta + ph, z0 + 0.35], [xb, tb + ph, z0 + 0.35], [xb, tb + ph, z0], [xa, ta + ph, z0], null, C(PAL.cap));
      if (o.rail) for (const z of [z0 + 0.17, z1 - 0.17]) {
        const a = [xa, ta + ph, z], b = [xb, tb + ph, z], c = [xb, tb + ph + 0.95, z], d = [xa, ta + ph + 0.95, z];
        G.misc.quad(a, b, c, d, null, railC); G.misc.quad(b, a, d, c, null, railC);
      }
    }
  };
  archBridge(127.5, 152, -46.4, -38.6, 1.0, { rail: true, deck: C([112, 114, 120]) });     // the road bridge south of the double-deck footbridge
  archBridge(77.5, 90.5, -124.5, -118, 0.7);

  /* --- pond quay north of the library (2024-09 fly-over): square stone platforms stepping out into the water --- */
  for (const x of [11, 23, 35, 47]) G.misc.box(x, -1.7, -131.2, x + 6.5, 0.12, -127.4, C([190, 186, 176]), C([206, 202, 192]), true);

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
    const m = g.mesh(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, fog: true, side: o && o.both ? THREE.DoubleSide : THREE.FrontSide }), { cast: false, receive: false });
    m.renderOrder = 2; scene.add(m); dyn.letters.push(m); return m;
  };
  dyn.letters.forEach(m => { scene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); });
  dyn.letters = [];
  const e = 0.1, white = { color: '#f4efe6', vertical: true, weight: 700 };
  /* a row of plates sized from the text itself: centred on (cx, cz), running along (tx, tz) = left→right as seen from outside */
  const row = (parts, cx, cz, tx, tz, y0, h, gap) => {
    const ws = parts.map(([s, o]) => { const t = textTexture(s, o), w = h * t.userData.aspect; t.dispose(); return w; });
    let d = -(ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2;
    parts.forEach(([s, o], i) => { add(s, cx + tx * d, cz + tz * d, cx + tx * (d + ws[i]), cz + tz * (d + ws[i]), y0, y0 + h, o); d += ws[i] + gap; });
  };
  // 教学楼 1–4 on the west end walls of each bar (west faces: left = north). The end of 教学楼 4 is covered by the bridge to the
  // library, so its number is on the brick wall just south of that bridge (2024-08 still).
  [['教学楼4', -48.5, -47], ['教学楼3', -22.6, -13.4], ['教学楼2', 13.9, 23.1], ['教学楼1', 50.9, 61.1]].forEach(([s, za, zb], i) => {
    const zc = (za + zb) / 2, x = s === '教学楼1' ? 41 - e : 43 - e;
    add(s, x, zc - 0.75, x, zc + 0.75, 14.9 - 8 * (Array.from(s).length * 103.68 + 38.4) / 453.1, 14.9, white);
  });
  add('图书馆', 2.6, -48 + e, 9.4, -48 + e, 18.1, 19.9, { color: '#f4efe6', weight: 700, serif: true });
  add('科教中心', -69.25, -48 + e, -68.12, -48 + e, 13.0, 16.8, { color: '#f4efe6', vertical: true, weight: 700, serif: true });
  // 体育中心 on the west hall, high on the north end of its west face (as filmed)
  add('体育中心', 168.4 - e, -31.6, 168.4 - e, -25.7, 14.4, 16.6, { color: '#f4efe6', weight: 700, serif: true });
  // 演播厅 round the drum: one tangent plate per character, read from outside
  ['演', '播', '厅'].forEach((ch, i) => {
    const t = -0.42 - i * 0.2, Rr = 12.72, px = -62.5 + Rr * Math.cos(t), pz = -152.3 + Rr * Math.sin(t), rx = Math.sin(t), rz = -Math.cos(t), w = 1.62;
    add(ch, px - rx * w / 2, pz - rz * w / 2, px + rx * w / 2, pz + rz * w / 2, 10.3, 12.2, { color: '#f4efe6', weight: 700, serif: true });
  });
  // 课间物语: the board over its glass vestibule; HELLO on the dark wall of the terrace; the white letters on the terrace kerb
  row([['课间物语', { color: '#fff1d6', weight: 700 }]], -149.45 - e, -107.6, 0, 1, 3.02, 0.62, 0);
  row([['HELLO', { color: '#f4f4f0', weight: 800 }]], -149.55, -96.8 - e, -1, 0, 1.5, 1.05, 0);
  row([['I', { color: '#f6f6f2', weight: 800, both: true }], ['♥', { color: '#d8232a', weight: 800, both: true }], ['YZZX', { color: '#f6f6f2', weight: 800, both: true }]],
    -151.05, -106.85, -Math.SQRT1_2, Math.SQRT1_2, 0.12, 1.15, -0.3);
  // 行政楼, vertical, high on the east end wall near its south corner (2024-09 fly-over)
  add('行政楼', -30 + e, 18.4, -30 + e, 17.3, 11.5 - 1.1 * (3 * 103.68 + 38.4) / 134.4, 11.5, white);
  // 餐厅, small and high on the west face of the canteen (2026 fly-over)
  row([['餐厅', { color: '#f4efe6', weight: 700, serif: true }]], 168 - e, -82.6, 0, 1, 13.2, 0.92, 0);
  // dormitory blocks are numbered on their west end walls (as filmed in 2026)
  [['公寓楼2', -136.65], ['公寓楼4', -167.5]].forEach(([s, zc]) => add(s, 105 - e, zc - 0.7, 105 - e, zc + 0.7, 19.3 - 1.4 * (4 * 103.68 + 38.4) / 134.4, 19.3, white));
  // name plate on the east gate pier
  add('宁波市鄞州中学', 14.2, 57 + e, 16.2, 57 + e, 0.9, 8.6, { color: '#f0d9a2', vertical: true, weight: 700, serif: true, shadow: true });
  add('宁波市鄞州中学', -17.8, 57 + e, -15.8, 57 + e, 0.9, 8.6, { color: '#f0d9a2', vertical: true, weight: 700, serif: true, shadow: true });
}
