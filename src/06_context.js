/* ---------- trees, neighbouring buildings and the distant city ---------- */
const RBUILDS = [];
function inAnyRbuild(x, z, m) {
  for (const b of RBUILDS) {
    const dx = x - b.cx, dz = z - b.cz;
    if (Math.abs(dx) > b.r + m || Math.abs(dz) > b.r + m) continue;
    const lx = dx * b.ca + dz * b.sa, lz = -dx * b.sa + dz * b.ca;
    if (Math.abs(lx) < b.hw + m && Math.abs(lz) < b.hd + m) return true;
  }
  return false;
}
function defineNeighbours() {
  /* 洋江水岸 towers north-east of the canal */
  const ne = [[102, -452, 138, -434, 96], [155, -430, 222, -412, 99], [222, -388, 285, -370, 96], [302, -460, 372, -442, 102], [311, -391, 372, -373, 99], [316, -323, 374, -305, 96],
  [408, -435, 444, -417, 102], [400, -360, 432, -342, 99], [388, -292, 422, -274, 93], [420, -257, 478, -239, 90], [465, -468, 522, -450, 102], [455, -392, 522, -374, 99], [444, -310, 510, -292, 96],
  [213, -500, 283, -482, 102], [143, -500, 178, -482, 99], [330, -530, 396, -512, 105], [420, -500, 446, -482, 102], [470, -545, 530, -527, 105], [245, -565, 310, -547, 108], [380, -590, 440, -572, 108]];
  for (const t of ne) {
    box(t[0], t[1], t[2], t[3], t[4], { wall: 'apt', sides: { e: 'apt', w: 'apt' }, roof: 'dark', parapet: 1.4, ctx: 1 });
    const cx = (t[0] + t[2]) / 2;
    box(cx - 5, t[1] + 4, cx + 5, t[3] - 4, t[4] + 5, { base: t[4], wall: 'block', roof: 'dark', parapet: 0.5, noBottom: true, ctx: 1 });
  }
  box(455, -100, 540, -84, 30, { wall: 'block2', roof: 'light', ctx: 1 });       // hospital across 金达南路
  box(455, -84, 471, -26, 30, { wall: 'block2', roof: 'light', ctx: 1 });
  box(471, -42, 540, -26, 24, { wall: 'block2', roof: 'light', ctx: 1 });
  box(524, -84, 540, -42, 24, { wall: 'block2', roof: 'light', ctx: 1 });
}

function buildContext(G, scene, rng, quality) {
  /* rotated (street-aligned) buildings: wall quads with facade UVs, roof in vertex colours */
  const rbuild = (cx, cz, w, d, h, ang, style, roofCol, mansard) => {
    const geo = G[style], st = STYLES[style], ca = Math.cos(ang), sa = Math.sin(ang), hw = w / 2, hd = d / 2;
    RBUILDS.push({ cx, cz, hw, hd, ca, sa, r: Math.hypot(hw, hd) });
    const P = (lx, lz) => [cx + lx * ca - lz * sa, cz + lx * sa + lz * ca];
    const c = [P(-hw, hd), P(hw, hd), P(hw, -hd), P(-hw, -hd)], len = [w, d, w, d];
    for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4], nb = Math.max(1, Math.round(len[k] / st.bay));
      geo.wall(a[0], a[1], b[0], b[1], 0, h, 0, nb / st.tb, 0, h / st.fh / st.tf);
    }
    if (!mansard) { G.misc.quad([c[0][0], h, c[0][1]], [c[1][0], h, c[1][1]], [c[2][0], h, c[2][1]], [c[3][0], h, c[3][1]], null, roofCol); return; }
    const ins = Math.min(2.6, hw * 0.4, hd * 0.4), ci = [P(-hw + ins, hd - ins), P(hw - ins, hd - ins), P(hw - ins, -hd + ins), P(-hw + ins, -hd + ins)], ht = h + mansard;
    for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4], ai = ci[k], bi = ci[(k + 1) % 4];
      G.misc.quad([a[0], h, a[1]], [b[0], h, b[1]], [bi[0], ht, bi[1]], [ai[0], ht, ai[1]], null, roofCol);
    }
    G.misc.quad([ci[0][0], ht, ci[0][1]], [ci[1][0], ht, ci[1][1]], [ci[2][0], ht, ci[2][1]], [ci[3][0], ht, ci[3][1]], null, C(shade([88, 92, 100], 0.1)));
  };
  const red = () => C(shade([170, 78, 62], (rng() - 0.5) * 0.2)), grey = () => C(shade([150, 152, 156], (rng() - 0.5) * 0.2)), dark = () => C(shade([74, 76, 84], (rng() - 0.5) * 0.2));
  /* across 日丽东路 (as filmed): a long row of white neo-classical buildings with slate mansard roofs */
  const slate = () => C(shade([86, 92, 102], (rng() - 0.5) * 0.12));
  rbuild(-250, 57, 104, 62, 10.8, ROT, 'euro', slate(), 3.2); rbuild(-178, 128, 88, 58, 10.8, ROT, 'euro', slate(), 3.2); rbuild(-128, 174, 62, 46, 10.8, ROT, 'euro', red(), 3.0);
  rbuild(-76, 208, 56, 40, 10.8, ROT, 'euro', red(), 3.0); rbuild(-196, 30, 200, 20, 12.6, ROT, 'euro', slate(), 3.6); rbuild(-330, 20, 46, 40, 12, ROT, 'block2', dark());
  rbuild(-300, 176, 62, 18, 16, -0.09, 'block2', grey()); rbuild(-268, 222, 60, 18, 16, -0.09, 'block2', grey()); rbuild(-360, 242, 70, 20, 16, -0.09, 'block2', grey());
  /* towers south of the road (宁荟台 / 劝学里) */
  for (const [x, z, h] of [[-6, 206, 102], [58, 252, 108], [-42, 262, 99], [-108, 250, 96], [24, 316, 105], [-80, 330, 102], [100, 338, 99], [-150, 320, 96], [-30, 400, 108], [60, 420, 102], [-120, 430, 99]]) {
    rbuild(x, z, 34, 19, h, ROT, 'apt2', dark()); rbuild(x, z, 10, 9, h + 5, ROT, 'block2', dark());
  }
  rbuild(-52, 184, 44, 34, 9, ROT, 'block2', C([128, 150, 150]));
  /* sheds and offices south-east */
  rbuild(300, 176, 60, 46, 9, ROT, 'block', grey()); rbuild(436, 136, 70, 58, 10, ROT, 'block', red()); rbuild(296, 232, 80, 40, 8, ROT, 'block', dark());
  rbuild(380, 250, 90, 60, 9, ROT, 'block', red()); rbuild(430, 40, 60, 40, 14, ROT, 'block2', grey()); rbuild(560, -410, 60, 50, 9, ROT, 'block2', C([196, 170, 150]));
  rbuild(600, 60, 110, 60, 12, ROT, 'block', grey()); rbuild(520, 220, 90, 70, 10, ROT, 'block', red());
  /* 蓝青's hexagonal hall */
  rbuild(-26, -276, 32, 30, 14, 0.7, 'brick', C(PAL.roof));

  /* villas west of the big canal (instanced) */
  (function () {
    const g = new Geo(true), wall = C([222, 210, 190]), roof = C([92, 82, 80]), roof2 = C([116, 92, 80]);
    g.box(-5, 0, -4, 5, 6.6, 4, wall, wall, true);
    g.quad([-5.8, 6.6, 4.8], [5.8, 6.6, 4.8], [2.4, 10, 0], [-2.4, 10, 0], null, roof); g.quad([5.8, 6.6, -4.8], [-5.8, 6.6, -4.8], [-2.4, 10, 0], [2.4, 10, 0], null, roof);
    g.tri([5.8, 6.6, 4.8], [5.8, 6.6, -4.8], [2.4, 10, 0], null, roof2); g.tri([-5.8, 6.6, -4.8], [-5.8, 6.6, 4.8], [-2.4, 10, 0], null, roof2);
    const mesh0 = g.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
    const pts = [], district = [[-120, -560], [-292, -330], [-394, -215], [-470, -115], [-640, -200], [-900, -520], [-700, -900], [-330, -900]];
    const ang = Math.atan2(-246, 180);                                   // rows follow the canal
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let i = -40; i < 40; i++) for (let j = -30; j < 30; j++) {
      const lx = i * 19 + (rng() - 0.5) * 4, lz = j * 24 + (rng() - 0.5) * 3 + ((i & 1) ? 6 : 0);
      const x = -560 + lx * ca - lz * sa, z = -470 + lx * sa + lz * ca;
      if (!inPoly(x, z, district) || rng() < 0.12) continue;
      if (inPoly(x, z, WATER_BIG)) continue;
      pts.push([x, z]);
    }
    const im = new THREE.InstancedMesh(mesh0.geometry, mesh0.material, pts.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    pts.forEach((p, i) => { q.setFromAxisAngle(up, -ang + (rng() < 0.5 ? Math.PI : 0)); M.compose(new THREE.Vector3(p[0], 0, p[1]), q, new THREE.Vector3(0.9 + rng() * 0.3, 0.9 + rng() * 0.25, 0.9 + rng() * 0.3)); im.setMatrixAt(i, M); });
    im.castShadow = quality.farShadows; im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
    // mid-rise slabs behind the villas (文澜水岸 and beyond), kept strictly west of the big canal
    for (let k = 0; k < 16; k++) {
      const sx = -475 - (k % 4) * 46 + (k / 4 | 0) * 14, sz = -315 + (k / 4 | 0) * 62 + (k % 4) * 30;
      const sa2 = ang + Math.PI / 2, c2 = Math.cos(sa2), s2 = Math.sin(sa2);
      let wet = false;
      for (const [lx, lz] of [[0, 0], [-33, -9], [33, -9], [33, 9], [-33, 9]]) {
        const px = sx + lx * c2 - lz * s2, pz = sz + lx * s2 + lz * c2;
        if (inPoly(px, pz, WATER_BIG) || inPoly(px, pz, WATER_SW)) { wet = true; break; }
      }
      if (!wet) rbuild(sx, sz, 62, 15, 20 + (rng() * 3 | 0) * 3, sa2, 'apt2', dark());
    }
  })();

  /* the distant city: instanced boxes on the street grid, fading into haze */
  (function () {
    const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
    const col = [];
    const cnt = geo.attributes.position.count, pos = geo.attributes.position;
    for (let i = 0; i < cnt; i++) { const k = pos.getY(i) > 0.5 ? 1 : 0.72; col.push(k, k, k); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const list = [], clusters = [];
    for (let k = 0; k < 34; k++) { const a = rng() * TAU, r = 900 + rng() * 2500; clusters.push([140 + Math.cos(a) * r, -150 + Math.sin(a) * r, 140 + rng() * 200]); }
    clusters.push([760, -700, 240], [-520, 560, 220], [640, 520, 200], [-900, -200, 200], [300, 760, 220], [-200, -900, 220], [1000, -150, 240], [540, -820, 200]);
    const ca = Math.cos(ROT), sa = Math.sin(ROT), roads = BOULEVARDS.map(b => [b.c, b.sep / 2 + b.hw + 14]);
    const campusRing = CAMPUS_EDGE.concat([CAMPUS_EDGE[0]]);
    const villaDist = [[-120, -560], [-292, -330], [-394, -215], [-470, -115], [-640, -200], [-900, -520], [-700, -900], [-330, -900]];
    const riverPark = [[-640, 330], [-480, 130], [-330, -100], [-215, -270], [-70, -450], [90, -640]];
    const neComp = [[75, -470], [470, -205], [545, -310], [545, -605], [130, -605]];
    const sComp = [[-175, 185], [125, 195], [125, 445], [-175, 445]];
    const lqComp = [[-110, -440], [175, -440], [175, -155], [-110, -155]];
    const waters = [WATER_BIG, WATER_SE, WATER_SW, WATER_LINK, WATER_NE, WATER_ARM];
    const waterRings = waters.map(wp => wp.concat([wp[0]]));
    const occ = new Map(), cellK = (x, z) => ((x / 60) | 0) + ',' + ((z / 60) | 0);
    const step = 52;
    for (let i = -72; i <= 72; i++) for (let j = -72; j <= 72; j++) {
      const lx = i * step + (rng() - 0.5) * 20, lz = j * step + (rng() - 0.5) * 20;
      const x = 140 + lx * ca - lz * sa, z = -150 + lx * sa + lz * ca, r = Math.hypot(x - 140, z + 150);
      if (r > 3700) continue;
      // exclude only the actual hand-modelled campus, compounds and parks (no oversized empty rectangular ring around the satellite area)
      if (inPoly(x, z, CAMPUS_EDGE) || distToPolyline(x, z, campusRing) < 22) continue;
      if (inPoly(x, z, PARKING) || inPoly(x, z, WILDLOT) || inPoly(x, z, lqComp) || inPoly(x, z, neComp) || inPoly(x, z, sComp)) continue;
      if (inAnyBox(x, z, 26) || inAnyRbuild(x, z, 24)) continue;
      if (x < -100 && x > -960 && z < -80 && z > -940 && inPoly(x, z, villaDist)) continue;
      if (distToPolyline(x, z, riverPark) < 52) continue;
      if (Math.hypot(x + 385, Math.max(0, Math.abs(z - 152) - 32)) < 48) continue;
      // green wedges (fields / hills) only thin the far outskirts where farmland begins, not the urban blocks right outside campus
      const green = (Math.sin(x * 0.0021 + 1.3) + Math.sin(z * 0.0017 - 0.4) + Math.sin((x + z) * 0.0013)) / 3;
      if ((r > 1350 && green > 0.34) || rng() < 0.18 + Math.max(0, r - 2200) / 3000) continue;
      let tall = 0; for (const c of clusters) { const d = Math.hypot(x - c[0], z - c[1]); if (d < c[2]) tall = Math.max(tall, 1 - d / c[2]); }
      let w, d, h;
      if (tall > 0.3 && rng() < 0.55) { w = 24 + rng() * 14; d = 15 + rng() * 6; h = 48 + tall * 52 + rng() * 20; }
      else if (rng() < 0.3) { w = 32 + rng() * 14; d = 22 + rng() * 10; h = 7 + rng() * 6; }
      else { w = 26 + rng() * 16; d = 12 + rng() * 6; h = 15 + rng() * 14; }
      const ang = ROT + (rng() < 0.5 ? 0 : Math.PI / 2), cb = Math.cos(ang), sb = Math.sin(ang), rad = Math.hypot(w, d) * 0.52;
      let bad = false;
      for (const [rc, rw] of roads) if (distToPolyline(x, z, rc) < rw + rad * 0.65) { bad = true; break; }
      if (bad) continue;
      for (let wi = 0; wi < waters.length; wi++) if (inPoly(x, z, waters[wi]) || distToPolyline(x, z, waterRings[wi]) < rad + 6) { bad = true; break; }
      if (bad) continue;
      for (const [ox, oz] of [[0, 0], [-w * 0.52, -d * 0.52], [w * 0.52, -d * 0.52], [w * 0.52, d * 0.52], [-w * 0.52, d * 0.52]]) {
        const px = x + ox * cb - oz * sb, pz = z + ox * sb + oz * cb;
        if (inAnyBox(px, pz, 8) || inAnyRbuild(px, pz, 8)) { bad = true; break; }
      }
      if (bad) continue;
      const gx = (x / 60) | 0, gz = (z / 60) | 0;
      for (let dx = -1; dx <= 1 && !bad; dx++) for (let dz = -1; dz <= 1 && !bad; dz++) {
        const arr = occ.get((gx + dx) + ',' + (gz + dz));
        if (arr) for (const o of arr) if (Math.hypot(x - o[0], z - o[1]) < rad + o[2]) { bad = true; break; }
      }
      if (bad) continue;
      const ck = cellK(x, z); if (!occ.has(ck)) occ.set(ck, []); occ.get(ck).push([x, z, rad]);
      const tone = rng(), base = tone < 0.4 ? [214, 204, 190] : tone < 0.7 ? [200, 202, 204] : tone < 0.86 ? [222, 214, 206] : [178, 160, 150];
      list.push({ x, z, w, d, h, a: ang, c: shade(base, (rng() - 0.5) * 0.16) });
    }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const im = new THREE.InstancedMesh(geo, mat, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    list.forEach((b, i) => { q.setFromAxisAngle(up, -b.a); M.compose(new THREE.Vector3(b.x, 0, b.z), q, new THREE.Vector3(b.w, b.h, b.d)); im.setMatrixAt(i, M); im.setColorAt(i, C(b.c)); });
    im.instanceColor.needsUpdate = true; im.castShadow = false; im.receiveShadow = false; im.frustumCulled = false; scene.add(im);
    // hills on the horizon (Dongqian Lake side; openEnded avoids underground base-cap overlaps)
    const hillMat = new THREE.MeshLambertMaterial({ color: C([70, 104, 82]) });
    for (const [x, z, r, h] of [[3300, 900, 1500, 330], [4200, -300, 1300, 260], [2900, 2300, 1700, 380], [4300, 1800, 1500, 420], [1200, 4100, 1700, 300], [-900, 4500, 1500, 240], [4600, -1900, 1400, 280], [-3900, 3300, 1500, 260]]) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14, 1, true), hillMat); m.position.set(x, h / 2 - 8, z); m.scale.z = 0.7 + rng() * 0.5; m.rotation.y = rng() * 3; scene.add(m);
    }
  })();
}

/* ---- trees ---- */
function buildTrees(scene, rng, quality) {
  const T = [];                                   // [x, z, size, kind]
  const lawns = [[-172.6, -125.8, -156.2, -99.0], [-186.4, -125.4, -173.6, -104.8], [-164.4, -145.2, -156.6, -126.8], [-176.2, -146.5, -162.5, -126.8], [-195, -108.4, -187, -100.4],   // rapeseed, vegetable plot, pergolas (-2.8 m)
    [-156.4, -184.8, -149.6, -48.8], [-153, -126.8, -146.8, -99.0], [-172.6, -99.0, -146.8, -87.8],                                        // west campus road, 课间物语 terraces, under the tail
    [-134, -168, -73, -133], [-137, -88, -73, -63],                                                                                        // 科艺楼 & 实验楼 courtyards (exact trees placed below)
    [143.2, -136.2, 182.5, -117.0], [100, -127.6, 229, -122.0], [210.6, -122.7, 216.4, -114.3], [151.5, -196.8, 168.5, -176.0],            // dorm forecourt, gate roof clearance, road, kiosk & Row 2–3 open courtyard
    [151.5, -117.5, 168.5, -63.5],                                                                                                         // canteen west waterfront striped promenade
    [-138, -44, -44, -7], [-151, -50.8, -37.0, -44.0], [-29.8, -12.6, -24.5, -3.5],                                                        // 校史馆 plazas, relief square, 实验楼–校史馆 asphalt road & Clock Tower east arched door steps
    [-15.5, -40, 17, 39.5], [-12, 58.7, 18, 91], [-52, 46, 42, 64], [-45.5, 39.5, -24.0, 68.5], [159.5, -44, 344.0, 22.0], [112, -116, 132, -97], // lawns, South Gate + west guardhouse clearance, Gym + East Grand Plaza, Sundial square
    [296, -196, 366, -85], [232, -212, 275.5, -48.5], [270.8, -185, 286, -92], [268, -219, 285, -180], [281, -203, 302, -77],              // courts, stands, fitness pad + hut, west 100 m track chutes
    [380.0, -204, 398.5, -71.5], [396.2, -190.5, 434.0, -99.5], [336, -236, 364, -214],                                                    // 风雨跑道, East Sports Courts (with crown margin), Big Screen sightline
    [113, -65.2, 170, -54.0], [126, -47.5, 153.5, -37.5], [126.8, -36.0, 131.6, 48.0],                                                     // two bridges to canteen & west riverside glass-railed walk + wedge landing
    [57.5, -128.5, 97, -113.5], [32, -104, 59, -62],                                                                                       // extended lotus-pond bridge + waterside pavilion, 喷泉鱼池 & 2F annex
    [-136.2, -123.1, -62.6, -99.0], [-66, -122.5, -44.5, -106.5], [-47, -127.6, 59, -97.5], [-63.2, -106.5, -46.5, -51.5],                 // the avenue, transition stairs, pond quay, north library steps & Lab–Library alley
    [25, -51.5, 44.5, 48],                                                                                                                 // 教学楼 west corridor & walkway (tidy avenue placed below)
    [-59.6, 17.3, -29.5, 31.4], [40, -13.0, 48, 10.5], [40, 24.0, 48, 47.0], [41, 56.5, 116, 65.5], [103, -16.0, 121, 11.0], [103, 20.5, 121, 48.0], [47, 1.7, 100, 4.7], [47, 38.7, 100, 41.7],   // 行政楼 forecourt, teaching 1F west, south & east entrances
    [312, -48.5, 346, -39.5], [342, -45, 372, -22], [280, -57.5, 314, -47], [95, 70, 112, 98], [62.0, 115.5, 69.0, 122.5], [39.5, 66.0, 118.0, 77.5], // road to 东门, garden beds, 东南门, SE hut inside wall, SE driveway & 车入口
    [270.8, -93, 276.8, -47], [395.4, -202, 398.8, -70], [210, -125, 222, -110],                                                         // fenced walkways, refuse station
    [47.5, -51.8, 93, -44.6], [276.0, -62.6, 292.6, -51.6],                                                                               // the car park ramp beside 教学楼 4, the south fitness pad + bleachers cage
    [92, -226, 234, -213], [-108, -248, -80, -220],                                                                                       // 鄞中–蓝青 north boundary road, Gates 1–2 & NW canal bridge (Gate 3)
    [-47, -51.5, 36, -40], [-27, 92, 29, 112]];
  const WATER_CAMPUS_RING = WATER_CAMPUS.concat([WATER_CAMPUS[0]]);
  const trackOval = (x, z) => { const T2 = TRACK, dz = Math.max(0, Math.abs(z - T2.cz) - T2.half); return Math.hypot(x - T2.cx, dz) < T2.R + 5.8; };
  const blocked = (x, z) => {
    if (inAnyBox(x, z, 1.6) || inAnyRbuild(x, z, 2.2)) return true;
    if (x > -62.5 && Math.hypot(x + 62.5, z + 151.5) < 25.0) return true;                       // steps and deck of the 演播厅 (-2.8 m, cz = -151.5)
    for (const l of lawns) if (x > l[0] && x < l[2] && z > l[1] && z < l[3]) return true;
    if (trackOval(x, z)) return true;
    if (distToPolyline(x, z, BOUNDARY_FIELD) < 1.8 || distToPolyline(x, z, PATH_FIELD) < 2.6) return true;      // the field's boundary railing and the path beside it
    if (distToPolyline(x, z, [[-153, -184.8], [-136, -192], [-120, -205], [-109, -218], [-101.5, -226.0]]) < 4.0) return true;
    if (distToPolyline(x, z, [[-85.5, -242.0], [-74, -254], [-60, -267]]) < 4.0 || distToPolyline(x, z, [[-82, -245], [-66, -229], [-40, -212]]) < 3.6) return true;
    const rGs = Math.hypot(x - GARAGE_RAMP_S_SPEC.cx, z - GARAGE_RAMP_S_SPEC.cz);
    if (z > 74.5 && x < 87.0 && rGs > GARAGE_RAMP_S_SPEC.rIn - 1.6 && rGs < GARAGE_RAMP_S_SPEC.rOut + 1.8) return true; // south curved 地库入口 ramp clearance
    if (inPoly(x, z, WATER_CAMPUS) || distToPolyline(x, z, WATER_CAMPUS_RING) < 2.4) return true;
    if (inPoly(x, z, WATER_BIG) || inPoly(x, z, WATER_NE) || inPoly(x, z, WATER_SE) || inPoly(x, z, WATER_SW) || inPoly(x, z, WATER_ARM) || inPoly(x, z, WATER_LINK)) return true;
    if (inPoly(x, z, PARKING) || inPoly(x, z, WILDLOT)) return true;
    if (Math.hypot(x - 132.5, Math.max(0, Math.abs(z + 310) - 25)) < 31.5) return true;               // 蓝青 track
    for (const b of BOULEVARDS) {
      const d = distToPolyline(x, z, b.c);
      if (b.sep > 0) { if (Math.abs(d - b.sep / 2) < b.hw + 0.8) return true; } else if (d < b.hw + 0.8) return true;
    }
    return false;
  };
  for (let i = 0; i < TREE_PTS.length; i += 2) {
    const x = TREE_PTS[i] / 2, z = TREE_PTS[i + 1] / 2;
    if (blocked(x, z)) continue;
    const onCampus = inPoly(x, z, CAMPUS_EDGE);
    T.push([x, z, (onCampus ? 0.92 : 0.85) + rng() * 0.4, rng() < 0.1 ? 1 : 0]);
  }
  // west garden (-2.8 m, 2026 MV): young blossom trees on the lawn south-west of the tail, small saplings beside the road (clear of I ♥ YZZX), bamboo grove
  const rg = mulberry32(77);
  for (let k = 0; k < 16; k++) { const x = -185 + rg() * 27, z = -101.8 + rg() * 27; if (!blocked(x, z)) T.push([x, z, 0.3 + rg() * 0.12, 0]); }
  for (const z of [-123.0, -118.4, -103.5]) T.push([-157.8, z, 0.26, 0]);
  for (let k = 0; k < 30; k++) { const x = -200 + rg() * 24, z = -153.8 + rg() * 25; if (!blocked(x, z)) T.push([x, z, 1.0 + rg() * 0.4, 1]); }
  // Dormitory Row 2–Row 3 open central courtyard ornamental trees (01_dorms_main & MC archive)
  T.push([156.2, -187.8, 0.36, 0]); T.push([163.8, -184.2, 0.36, 0]);
  // 4 slender ornamental trees lining the north driveway edge of Gymnasium East Grand Plaza (zoom_egate_gym.jpg & photos/egate.jpg)
  for (const [x, z, sc] of [[308, -37.2, 0.44], [317, -37.2, 0.46], [326, -37.2, 0.44], [335, -37.2, 0.42]]) T.push([x, z, sc, 0]);
  // young ginkgo trees between the steel figures on the strip north of the sports halls (DJI_20261130 0046, 0047)
  for (const x of [170.5, 183.0, 195.8, 208.4, 235.6, 249.0, 262.0, 270.5]) T.push([x, -38.7, 0.38 + rg() * 0.05, 0]);
  // young staked trees on the lawn strip between the track and the hedge along the path to the 风雨跑道 (0050@20–38s)
  for (let t = 3; t < 37; t += 5.5) T.push([359.65 + 0.769 * t, -52.15 - 0.639 * t, 0.36 + rg() * 0.06, 0]);
  // dormitory courtyards: a few more lawn trees (0038–0040)
  for (const [x, z] of [[116, -186], [132, -152], [190, -188], [206, -153], [124, -158], [198, -184]]) T.push([x, z, 0.5 + rg() * 0.1, 0]);
  // the avenue between the two rings of the 科教中心 (-2.8 m, tv_d132_45.jpg): young plane trees on each side, keeping zebra-crossing porches & central Lab portal clear!
  for (let x = -131; x <= -67; x += 6.4) {
    if (x < -74.5 || x > -62.0) T.push([x, -120.1, 0.5 + rg() * 0.08, 0]);
    const xs = x + 3.2;
    if ((xs < -112.0 || xs > -98.0) && (xs < -76.5 || xs > -62.0)) T.push([xs, -109.4, 0.5 + rg() * 0.08, 0]);
  }
  for (let x = -42; x <= 56; x += 7.5) T.push([x, -120.4, 0.6 + rg() * 0.1, 0]);
  // three embankment trees lining the east edge of the 2F library annex beside the lotus pond (satellite & DJI_0044@92s)
  for (const [x, z, sc] of [[57.0, -93.2, 0.52], [57.0, -86.6, 0.56], [56.9, -80.4, 0.48]]) T.push([x, z, sc, 0]);
  // tidy camphor avenue along the east edge of the central lawn, keeping the 教学楼 west corridor unobstructed (DJI_0133@18s & DJI_0139)
  for (let z = -36; z <= 36; z += 9.0) T.push([22.5, z, 0.58 + rg() * 0.08, 0]);
  // 科艺楼 sunken courtyard ornamental trees (DJI_0136 d136_06: flanking the NW glass tower) & 实验楼 courtyard trees (hd_0136_labn.jpg)
  for (const [x, z, sc] of [[-128.0, -148.5, 0.56], [-118.5, -150.0, 0.52], [-121.0, -74.0, 0.46], [-91.5, -75.0, 0.44]]) T.push([x, z, sc, 0]);
  // Tidy ginkgo avenue along 实验楼 south lawn strip (hd_0136_labs.jpg: clear of SW entrance pad & SE open pass-through portal!)
  for (const x of [-131.5, -123.0, -114.5, -106.0, -97.5, -91.2, -74.5]) T.push([x, -49.2, 0.54 + rg() * 0.08, 0]);
  for (const [x, z, sc] of [[-89.5, -1.5, 0.62], [-76.0, -8.5, 0.52], [-50.5, -16.0, 0.55], [-49.5, -28.0, 0.56]]) T.push([x, z, sc, 0]);
  // trees in the newly restored 6 m gap between the clock tower (-12..-4) and the 行政楼 (1.8..17.8)
  T.push([-33.8, -1.1, 0.85, 0]); T.push([-29.8, -0.9, 0.72, 0]);
  // 6 young ornamental trees in the South Plaza brick planters (DJI_0132@16s, photos/gate.jpg), 1 ornamental tree SW of west guardhouse,
  // the iconic golden-yellow ginkgo beside South Gate east 1F house (photos/gate.jpg), and the crimson maple beside Teaching 1–2 west ramp (d2_0002@40s)
  for (const x of [-20.5, 22.5]) for (const z of [66, 77, 88]) T.push([x, z, 0.34, 0]);
  T.push([-45.2, 63.8, 0.48, 0]);
  T.push([34.0, 59.2, 0.44, 0, [224, 186, 46]]);                                                               // bright golden ginkgo at South Gate east (photos/gate.jpg)
  T.push([38.2, 46.8, 0.34, 0, [178, 62, 54]]);                                                                // crimson maple beside T1–T2 west ramp (d2_0002@40s)
  // T1 south lawn & SE wooded corner trees (d2_0002@70–130s, d2_0003@23–26.5s; clearing T1 SE tile path 104.5..109.2 & SE driveway)
  for (const [x, z, sc] of [
    [51.0, 64.6, 0.56], [56.8, 63.2, 0.58], [62.6, 65.0, 0.62], [68.8, 63.0, 0.56], [74.6, 65.2, 0.60], [85.8, 64.0, 0.58], [100.2, 65.4, 0.54],
    [112.0, 64.4, 0.48], [116.2, 63.0, 0.46],
    [43.8, 79.5, 0.48], [48.2, 81.8, 0.52], [87.5, 80.5, 0.62], [94.0, 84.5, 0.58],
    [110.5, 78.5, 0.44], [115.8, 73.2, 0.42], [121.5, 67.5, 0.40], [126.2, 62.5, 0.40]
  ]) T.push([x, z, sc, 0]);
  // lush green tree belt between the east sports courts and 金达南路 / NE canal (kept cleanly outside x <= 434.0 & z -190.5..-99.5)
  for (const [x, z, sc] of [[404, -91, 0.72], [414, -95, 0.72], [425, -97, 0.70], [437, -112, 0.76], [438, -124, 0.82], [440, -138, 0.86], [444, -148, 0.90], [442, -162, 0.92], [438, -174, 0.86], [426, -193, 0.82]]) {
    if (!blocked(x, z)) T.push([x, z, sc, 0]);
  }
  // pond islands
  for (const [x, z] of [[32, -143], [51, -143], [69, -143]]) for (const [ox, oz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) T.push([x + ox, z + oz, 0.62 + rng() * 0.1, 0]);
  // beyond the surveyed image: street trees, parks, gardens — blend seamlessly with satellite TREE_PTS by proximity instead of a hard rectangle
  const satGrid = new Map(), sgK = (x, z) => ((x / 10) | 0) + ',' + ((z / 10) | 0);
  for (let i = 0; i < T.length; i++) { const k = sgK(T[i][0], T[i][1]); if (!satGrid.has(k)) satGrid.set(k, []); satGrid.get(k).push(T[i]); }
  const hasNearSat = (x, z, d) => {
    const gx = (x / 10) | 0, gz = (z / 10) | 0, d2 = d * d;
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const arr = satGrid.get((gx + dx) + ',' + (gz + dz));
      if (arr) for (const t of arr) { const ex = x - t[0], ez = z - t[1]; if (ex * ex + ez * ez < d2) return true; }
    }
    return false;
  };
  for (const b of BOULEVARDS) {
    const offs = b.sep > 0 ? [-(b.sep / 2 + b.hw + 3), 0, b.sep / 2 + b.hw + 3] : [-(b.hw + 3), b.hw + 3];
    for (const o of offs) {
      if (o === 0 && b.sep - b.hw * 2 < 5) continue;
      const ln = offsetLine(b.c, o);
      for (let s = 0; s < ln.length - 1; s++) {
        const a = ln[s], c = ln[s + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.floor(L / 10);
        for (let k = 0; k < n; k++) {
          const x = lerp(a[0], c[0], (k + 0.5) / n), z = lerp(a[1], c[1], (k + 0.5) / n);
          if (Math.hypot(x - 140, z + 150) > 1500) continue;
          if (inPoly(x, z, CAMPUS_EDGE) || hasNearSat(x, z, 7.5)) continue;
          if (inAnyBox(x, z, 1.8) || inAnyRbuild(x, z, 2.2) || inPoly(x, z, WATER_BIG) || inPoly(x, z, WATER_SW) || inPoly(x, z, WATER_SE) || inPoly(x, z, WATER_LINK) || inPoly(x, z, WATER_NE)) continue;
          T.push([x + (rng() - 0.5) * 1.5, z + (rng() - 0.5) * 1.5, 0.85 + rng() * 0.3, 0]);
        }
      }
    }
  }
  const scatter = (poly, n, bb) => { for (let k = 0; k < n; k++) { const x = lerp(bb[0], bb[2], rng()), z = lerp(bb[1], bb[3], rng()); if (!hasNearSat(x, z, 7.5) && inPoly(x, z, poly) && !blocked(x, z)) T.push([x, z, 0.8 + rng() * 0.5, rng() < 0.15 ? 1 : 0]); } };
  scatter([[-640, 330], [-480, 130], [-330, -100], [-215, -270], [-70, -450], [90, -640], [140, -610], [-20, -420], [-170, -240], [-285, -70], [-440, 150], [-600, 350]], 520, [-640, -640, 140, 350]);
  scatter([[-120, -560], [-292, -330], [-394, -215], [-470, -115], [-640, -200], [-900, -520], [-700, -900], [-330, -900]], 700, [-900, -900, -120, -115]);
  scatter([[75, -470], [470, -205], [560, -330], [640, -420], [430, -560], [240, -650]], 240, [75, -650, 640, -205]);
  scatter([[-98, 150], [20, 240], [150, 340], [60, 470], [-226, 260]], 120, [-226, 150, 150, 470]);

  /* geometry: lumpy crown with baked shading, simple trunk */
  const crown = new THREE.IcosahedronGeometry(1, quality.treeDetail);
  const p = crown.attributes.position, cols = [], r2 = mulberry32(5);
  const bump = {};
  for (let i = 0; i < p.count; i++) {
    const key = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3);
    if (bump[key] === undefined) bump[key] = 0.82 + r2() * 0.36;
    const k = bump[key], y = p.getY(i);
    p.setXYZ(i, p.getX(i) * k, y * k * 0.92, p.getZ(i) * k);
    const sh = 0.55 + 0.45 * smooth(clamp((y + 1) / 2, 0, 1)); cols.push(sh, sh, sh);
  }
  crown.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  // blobby normals (pointing away from the centre, biased upward) so the foliage shades softly
  const nrm = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 0.35, z = p.getZ(i), l = Math.hypot(x, y, z) || 1; nrm.push(x / l, y / l, z / l); }
  crown.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  const cone = new THREE.ConeGeometry(1, 2.6, 7, 2); cone.translate(0, 0.5, 0);
  const cc = []; for (let i = 0; i < cone.attributes.position.count; i++) { const sh = 0.6 + 0.4 * clamp((cone.attributes.position.getY(i) + 0.8) / 2.6, 0, 1); cc.push(sh, sh, sh); }
  cone.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  const trunk = new THREE.CylinderGeometry(0.16, 0.24, 1, 5); trunk.translate(0, 0.5, 0);
  const leafMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const trunkMat = new THREE.MeshLambertMaterial({ color: C([92, 74, 60]) });
  const broad = T.filter(t => t[3] === 0), conif = T.filter(t => t[3] === 1);
  const imB = new THREE.InstancedMesh(crown, leafMat, broad.length), imC = new THREE.InstancedMesh(cone, leafMat, conif.length), imT = new THREE.InstancedMesh(trunk, trunkMat, T.length);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3();
  const greens = [[52, 110, 48], [62, 122, 50], [46, 100, 46], [74, 130, 54], [56, 114, 58], [86, 138, 58]];
  let ti = 0;
  broad.forEach((t, i) => {
    const k = t[2], trunkH = 2.6 + k * 2.2, rx = 4.2 * k * (0.9 + rng() * 0.25), ry = 4.3 * k * (0.9 + rng() * 0.4);
    q.setFromAxisAngle(up, rng() * TAU); M.compose(v.set(t[0], trunkH + ry * 0.72, t[1]), q, s.set(rx, ry, rx * (0.9 + rng() * 0.2))); imB.setMatrixAt(i, M);
    imB.setColorAt(i, C(t[4] ? t[4] : shade(greens[rng() * greens.length | 0], (rng() - 0.5) * 0.22)));
    M.compose(v.set(t[0], 0, t[1]), q, s.set(k * 1.2, trunkH + ry * 0.4, k * 1.2)); imT.setMatrixAt(ti++, M);
  });
  conif.forEach((t, i) => {
    const k = t[2], hgt = 5.2 * k;
    q.setFromAxisAngle(up, rng() * TAU); M.compose(v.set(t[0], 1.6, t[1]), q, s.set(2.0 * k, hgt, 2.0 * k)); imC.setMatrixAt(i, M);
    imC.setColorAt(i, C(shade([50, 104, 62], (rng() - 0.5) * 0.2)));
    M.compose(v.set(t[0], 0, t[1]), q, s.set(k, 3, k)); imT.setMatrixAt(ti++, M);
  });
  for (const im of [imB, imC]) { im.instanceColor.needsUpdate = true; im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false; scene.add(im); }
  imT.castShadow = false; imT.frustumCulled = false; scene.add(imT);
  return T.length;
}
