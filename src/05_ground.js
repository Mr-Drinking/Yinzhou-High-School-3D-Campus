/* ---------- ground: painted map textures, water bodies, banks ---------- */
const ROT = Math.atan2(196, 257);                 // street-grid direction of the district (~37°)
const BOULEVARDS = [
  { name: '下应南路', c: [[-1440, 1250], [-814, 536], [-662, 366], [-510, 188], [-281, -79], [164, -599], [232, -690], [620, -1220]], sep: 26.8, hw: 6, median: true },
  { name: '日丽东路', c: [[-285, -90], [-273, -81], [-16, 115], [165, 250], [192, 272]], sep: 16, hw: 4.6, median: true },
  { name: '金达南路', c: [[-760, 1480], [-333, 927], [-183, 735], [-50, 557], [170, 263], [178, 252], [385, -14], [710, -440], [747, -488], [1130, -1000]], sep: 20, hw: 6.0, median: true },
  { name: '首南东路', c: [[-420, -960], [215, -680], [310, -645], [444, -578], [593, -507], [711, -454], [860, -378], [950, -338], [1058, -268], [1230, -152], [1440, -12], [2400, 560]], sep: 12, hw: 5.4, median: true },
  { name: 'east', c: [[377, -13], [544, 115], [688, 226], [833, 333], [975, 440], [1900, 1140]], sep: 14, hw: 4.6, median: true },
  { name: '立德路', c: [[-1100, -290], [-520, 179], [-234, 409], [-45, 562], [640, 1100]], sep: 0, hw: 5.2 },
  { name: 'canal-w', c: [[-1200, -880], [-784, -509], [-631, -368], [-476, -243], [-409, -188], [-354, -139], [-291, -88]], sep: 0, hw: 4.2 },
  { name: 'bank-w', c: [[-841, 448], [-627, 236], [-484, 68], [-347, -132]], sep: 0, hw: 3.6 }
];
/* water bodies (x,z). The pond, fountain fish pond, lotus pond and river through the campus form one polygon; it now runs on
   south-east along the campus edge to 金达南路, where it goes under the road (Esri imagery). */
const WATER_CAMPUS = [[-49, -127.5], [58.5, -127.5], [58.5, -124.5], [60.5, -124.5], [60.5, -117.0], [58.5, -97.5], [58.5, -77.5], [33.5, -77.5], [33.5, -65.2], [131, -65.2], [131, 47.0], [150.5, 25.0], [190, 26], [281, 97], [293, 82], [229, 34], [221, 17], [149, 16],
[149, -72], [152, -72], [152, -112], [136, -112], [136, -93.5], [91.5, -93.5], [91.5, -117.0], [89.0, -117.0], [89.0, -156], [80, -158], [70, -162], [63, -167], [57, -172],
[50, -174.5], [41, -174], [29, -172.5], [16, -171], [4, -172.5], [-9, -176], [-24, -184], [-43.7, -197], [-75.9, -228.5], [-99.8, -250], [-107, -233], [-44.3, -178.5], [-40.5, -172], [-38.4, -164.8], [-38.3, -158.4], [-39.8, -151.1], [-41.8, -142.8], [-46.2, -136.2], [-49.6, -132.0]];
const WATER_ARM = [[-141, -285], [-160, -293.8], [-171.5, -306.5], [-181, -318], [-192, -309], [-169.2, -292.9], [-150, -275.5]];
const WATER_NE = [[72, -443.5], [192.6, -363.5], [414.2, -215.7], [454.2, -188.6], [486.5, -170.4], [479.5, -161.5], [352.6, -243.3], [224.5, -326.7], [87.8, -415.3], [72, -425.6]];
/* a long strip of water along a centre line (offsetLine is in 01_core) */
const stripPoly = (c, w) => offsetLine(c, -w / 2).concat(offsetLine(c, w / 2).reverse());
/* the north river comes out on the far side of 金达南路 and runs south-east to the canal along the big factory (Esri imagery);
   its east mouth snaps flush onto WATER_SE's west bank ([808, -16] -> [838, -62]) so the two water sheets never overlap */
const WATER_LINK = (() => {
  const p = stripPoly([[508, -147], [545, -122], [582, -97], [622, -72], [662, -51], [705, -34], [760, -25], [808, -21]], 9);
  p[7] = [814.2, -25.5]; p[8] = [808.3, -16.5];
  return p;
})();
const WATER_BIG = [[-1700, 1330], [-881, 483], [-715, 321], [-550, 130], [-455, 5], [-342, -159], [-207, -320], [-62, -500], [108, -712], [197, -828], [292, -940], [640, -1330], [560, -1390], [218, -988], [175, -883], [-108, -537], [-292, -306], [-394, -193], [-464, -93], [-552, 50], [-716, 242], [-926, 454], [-1760, 1270]];
const WATER_SW = [[-455, 5], [-428, 29], [-386, 64], [-333, 89], [-297, 106], [-236, 140], [-156, 197], [-127, 218], [-126, 231], [-186, 314], [-184, 321], [-120, 370], [-9, 456], [40, 492], [31, 502], [-58, 435], [-141, 371], [-198, 324], [-200, 312], [-192, 298], [-138, 227], [-139, 221], [-207, 173], [-257, 139], [-289, 120], [-335, 99], [-370, 88], [-426, 47], [-461.08, 13]];
const WATER_SE = [[-78, 1179], [-17, 1107], [34, 1038], [270, 727], [376, 587], [585, 309], [635, 244], [700, 150], [760, 61], [808, -16], [838, -62], [866, -106],
  [878, -99], [850, -55], [820, -9], [772, 68], [712, 158], [646, 252], [291, 724], [120, 948], [-55, 1184]];   // carries on north along the factory's west side
/* canals drawn as a continuous surface over every ground level (no seam where the detailed square ends); the campus waters stay sunken */
const FLAT_WATER = [WATER_BIG, WATER_SW, WATER_ARM, WATER_SE, WATER_LINK];
/* car park and the open lot north-east of it, traced from satellite imagery after a student's markings; the car park polygon
   includes the lane to its vehicle entrance on 金达南路 */
const PARKING = [[53.5, 134.5], [100.2, 93.8], [106.0, 88.2], [132.0, 58.5], [171.5, 86], [169.5, 91], [154, 121.5],
  [198.5, 159], [241.5, 122], [246.5, 127], [203.5, 163.5], [163, 215], [143.5, 215.5]];
const WILDLOT = [[132, 58.5], [161.5, 31.0], [181.5, 31.0], [189.0, 27.5], [278.5, 97.5], [241.5, 122], [198.5, 159], [154, 121.5], [169.5, 91], [171.5, 86]];
const CAMPUS_EDGE = [[-241, -84], [-200, -50], [-21, 100], [10, 116], [33.5, 119.5], [53.5, 134.5], [100.2, 93.8], [106.0, 88.2], [132.0, 58.5], [196, 28], [280, 96], [468, -143], [440, -168], [70, -420], [-5, -428], [-178, -322], [-236, -110]];
const TRACK = { cx: 332.5, cz: -140.4, R: 48, r: 36.2, half: 40.5 };           // 400 m track, long axis north–south
/* the campus railing behind the field (0050@20–38s, Esri imagery): from the 东门 guardhouse north-east beside the path to the 风雨跑道,
   6 m inside 金达南路's kerb up to the north river, then 5 m back from the river's south bank behind the field */
const BOUNDARY_FIELD = [[361.55, -43.59], [421.08, -93.05], [473.35, -159.51], [349.88, -239.1], [326.0, -254.6]];
/* remaining campus perimeter walls marked by the user (2026-12-01; red = railing wall, black = concrete wall):
   east railing wall south of 东门 along 金达南路 down to the campus river;
   south-east railing wall south of 车入口 + concrete wall around the wooded lot and along the car park edge up to the river;
   south-west railing wall along 下应南路 from the lake south bank to the SW corner, east along 日丽东路 to 南门·连廊 */
const BOUNDARY_EAST_S = [[351.99, -31.39], [343.8, -3.2], [288.0, 74.0]];
const BOUNDARY_SE_RAIL = [[38.0, 75.5], [35.0, 102.0]];
const BOUNDARY_SE_CONC_1 = [[35.0, 102.0], [33.5, 119.5], [53.5, 134.5], [100.2, 93.8]];
const BOUNDARY_SE_CONC_2 = [[106.0, 88.2], [132.0, 58.5], [161.5, 31.0], [181.5, 31.0], [189.0, 27.5], [278.5, 97.5]];
const BOUNDARY_SW = [[-115.8, -231.3], [-243.0, -82.65], [-60.7, 56.4], [-51.2, 55.7]];
/* the two ramps down to the underground car park:
   1) north ramp between 教学楼 4 and the T3–T4 road (GARAGE_RAMP);
   2) south curved ramp inside the South Gate 车入口 woods south of 教学楼 1 (GARAGE_RAMP_S, user satellite & d2_0002@95–105s) */
const GARAGE_RAMP = [[49, -50.9], [84, -50.9], [84, -45.6], [49, -45.6]];
const GARAGE_RAMP_S_SPEC = { cx: 69.5, cz: 78.0, rIn: 10.2, rOut: 16.8, a0: Math.PI, a1: 0.14 * Math.PI, n: 18 };
const GARAGE_RAMP_S = (() => {
  const s = GARAGE_RAMP_S_SPEC, P = [];
  for (let k = 0; k <= s.n; k++) { const a = lerp(s.a0, s.a1, k / s.n); P.push([+(s.cx + s.rOut * Math.cos(a)).toFixed(2), +(s.cz + s.rOut * Math.sin(a)).toFixed(2)]); }
  for (let k = s.n; k >= 0; k--) { const a = lerp(s.a0, s.a1, k / s.n); P.push([+(s.cx + s.rIn * Math.cos(a)).toFixed(2), +(s.cz + s.rIn * Math.sin(a)).toFixed(2)]); }
  return P;
})();
/* the path the user walked from the 东门 road to the 风雨跑道 (0050@18–60s): past the guardhouse, then along the inside of that railing */
const PATH_FIELD = [[349.6, -41.6], [354.83, -48.96], [362.33, -48.92], [393.09, -74.48], [397.1, -78.6], [397.1, -84.0]];

function tracePoly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); }
function fillPoly(ctx, pts, col) { tracePoly(ctx, pts); ctx.fillStyle = col; ctx.fill(); }
function strokeLine(ctx, pts, w, col, dash) {
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'butt'; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
}
function R(ctx, x0, z0, x1, z1, col) { ctx.fillStyle = col; ctx.fillRect(x0, z0, x1 - x0, z1 - z0); }

/* Paints the world in metres. level 0 = campus detail, 1 = district, 2 = far city. */
function paintWorld(ctx, level, rng, view) {
  const [VX0, VZ0, VX1, VZ1] = view;
  const asphalt = 'rgb(74,77,84)', walk = 'rgb(176,174,168)', pave = 'rgb(180,177,168)', paveDark = 'rgb(152,149,142)';
  const lawn = 'rgb(104,168,62)', turf = 'rgb(82,132,62)', water = 'rgb(56,96,92)';
  /* base: urban ground mottled by district */
  ctx.fillStyle = 'rgb(152,153,144)'; ctx.fillRect(VX0, VZ0, VX1 - VX0, VZ1 - VZ0);
  const cell = 330, ca = Math.cos(ROT), sa = Math.sin(ROT), dr = mulberry32(99);
  const tints = ['rgb(158,156,146)', 'rgb(146,150,140)', 'rgb(164,160,152)', 'rgb(132,146,120)', 'rgb(150,148,144)', 'rgb(120,142,104)', 'rgb(160,154,142)'];
  ctx.save(); ctx.rotate(ROT);
  for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) {
    const t = tints[(dr() * tints.length) | 0];
    const wx = (i + 0.5) * cell * ca - (j + 0.5) * cell * sa, wz = (i + 0.5) * cell * sa + (j + 0.5) * cell * ca;
    if (wx < VX0 - cell || wx > VX1 + cell || wz < VZ0 - cell || wz > VZ1 + cell) continue;
    ctx.fillStyle = t; ctx.fillRect(i * cell, j * cell, cell + 1, cell + 1);
  }
  // generic street grid away from the surveyed neighbourhood
  ctx.strokeStyle = 'rgb(96,98,104)';
  for (let i = -16; i <= 16; i++) {
    ctx.lineWidth = (i % 3 === 0) ? 22 : 12;
    const far = Math.abs(i * cell - 60) > 900;
    if (far) { ctx.beginPath(); ctx.moveTo(i * cell, -6000); ctx.lineTo(i * cell, 6000); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6000, i * cell); ctx.lineTo(6000, i * cell); ctx.stroke(); }
  }
  ctx.restore();
  /* hills and farmland towards the east / south-east horizon */
  if (level >= 1) {
    // patchwork of fields along the street grid (these used to be soft round green discs that read as crop circles from above)
    const fr = mulberry32(57), fields = ['rgba(88,124,74,0.85)', 'rgba(110,138,82,0.8)', 'rgba(128,140,90,0.75)', 'rgba(96,130,70,0.8)', 'rgba(140,146,104,0.7)'];
    for (const [x, z, r] of [[2500, 900, 900], [3100, 200, 800], [2300, 1900, 1000], [3200, -900, 700], [900, 2900, 900], [-2600, 2400, 800]]) {
      ctx.save(); ctx.translate(x, z); ctx.rotate(ROT);
      for (let k = 0; k < 70; k++) {
        const u = (fr() - 0.5) * 2 * r, v = (fr() - 0.5) * 2 * r * 0.8, w = 60 + fr() * 170, d = 40 + fr() * 120;
        if (Math.abs(u) + Math.abs(v) * 0.9 > r * 1.15) continue;
        ctx.fillStyle = fields[(fr() * fields.length) | 0]; ctx.fillRect(u - w / 2, v - d / 2, w, d);
      }
      ctx.restore();
    }
  }
  /* riverside park strip between the big canal and 下应南路 */
  strokeLine(ctx, [[-640, 330], [-480, 130], [-330, -100], [-215, -270], [-70, -450], [90, -640]], 96, 'rgb(104,142,82)');
  /* neighbouring compounds */
  fillPoly(ctx, [[-108, -537], [-292, -306], [-394, -193], [-464, -93], [-560, -160], [-700, -420], [-520, -700], [-260, -700]], 'rgb(150,152,142)');     // villa district
  fillPoly(ctx, [[75, -470], [470, -205], [560, -330], [640, -420], [430, -560], [240, -650]], 'rgb(158,160,150)');                                       // 洋江水岸
  fillPoly(ctx, [[-98, 150], [20, 240], [150, 340], [60, 470], [-226, 260]], 'rgb(156,158,150)');                                                          // south towers
  /* water painted flat (the detailed level cuts real holes on top of this) */
  for (const w of [WATER_BIG, WATER_SW, WATER_SE, WATER_LINK, WATER_NE, WATER_ARM, WATER_CAMPUS]) { fillPoly(ctx, w, water); }
  if (level >= 1) { ctx.lineWidth = 3; ctx.strokeStyle = 'rgb(120,128,112)'; tracePoly(ctx, WATER_BIG); ctx.stroke(); }

  /* ---- campus ground ---- */
  fillPoly(ctx, CAMPUS_EDGE, 'rgb(86,128,70)');
  fillPoly(ctx, [[-105, -432], [-5, -428], [70, -420], [166, -360], [166, -160], [100, -160], [100, -230], [-20, -230], [-60, -260], [-105, -330]], 'rgb(88,130,72)');   // 蓝青
  fillPoly(ctx, WILDLOT, 'rgb(98,148,64)');
  fillPoly(ctx, PARKING, 'rgb(202,200,192)');
  if (level === 0) {
    // wild lot mottling
    ctx.save(); tracePoly(ctx, WILDLOT); ctx.clip();
    // rough grass: fine tufts and a few worn tracks instead of large round blotches
    for (let k = 0; k < 2600; k++) { ctx.fillStyle = 'rgba(' + (74 + rng() * 50 | 0) + ',' + (118 + rng() * 44 | 0) + ',' + (50 + rng() * 26 | 0) + ',0.32)'; ctx.fillRect(110 + rng() * 180, 20 + rng() * 135, 0.3 + rng() * 0.9, 0.3 + rng() * 0.9); }
    strokeLine(ctx, [[150, 128], [176, 110], [206, 96], [236, 92]], 1.1, 'rgba(150,140,110,0.45)');
    strokeLine(ctx, [[176, 110], [188, 72], [196, 46]], 0.9, 'rgba(150,140,110,0.4)');
    ctx.restore();
    // parking bays
    ctx.save(); tracePoly(ctx, PARKING); ctx.clip(); ctx.translate(150, 138); ctx.rotate(ROT);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 0.22;
    for (let row = -5; row <= 5; row++) { const z = row * 16.5; ctx.beginPath(); ctx.moveTo(-104, z); ctx.lineTo(104, z); ctx.stroke(); for (let x = -104; x < 104; x += 2.6) { ctx.beginPath(); ctx.moveTo(x, z - 5.2); ctx.lineTo(x, z + 5.2); ctx.stroke(); } }
    const cars = ['rgb(230,230,232)', 'rgb(40,42,48)', 'rgb(150,152,158)', 'rgb(176,40,36)', 'rgb(44,70,130)', 'rgb(210,206,196)'];
    for (let k = 0; k < 38; k++) { const west = k < 27, row = west ? 1 + (rng() * 3 | 0) : (rng() * 7 | 0) - 3, x = Math.round((west ? -72 + rng() * 42 : -60 + rng() * 120) / 2.6) * 2.6 + 0.4,   // most cars stand in the west corner
      s = rng() < 0.5 ? -4.9 : 0.5; ctx.fillStyle = cars[rng() * cars.length | 0]; ctx.fillRect(x, row * 16.5 + s, 1.8, 4.3); }
    ctx.restore();
  }
  /* paved areas (L0/L1, aligned with lean-corrected buildings) */
  const paved = [
    [-47, -51.5, 36, -40], [-45, 39.5, 43, 58.2], [-27, 55.2, 29, 112], [-58.6, 17.8, -30.5, 30.8], [-30.5, -40, -16.5, 40], [17.5, -40, 36.5, 40],
    [36, -51.5, 43, 47.2], [115, -51.5, 127, 57], [28, 58.5, 41.2, 69.5], [149, -47, 160, 11.8], [153, -47.5, 312, -40], [160, -55.4, 226, -46.5], [160, -117.5, 168, -52.4], [219, -117.5, 232, -46], [224, -225.5, 232, -46],
    [95, -124, 131, -101], [90, -101, 141, -90.5], [115, -63.9, 131, -55.4], [149, -63.9, 168, -55.4], [115, -55.4, 127.5, -46.4], [-49, -127.5, 97, -117.5], [-47, -117.5, 33, -97.5], [-66, -120.5, -47, -108.8], [93, -240, 100, -117], [160, 11.8, 300, 16.5], [293, -48, 346, 16.5],
    [271, -230, 285, -50], [381, -202, 398.5, -78], [-146.8, -53.1, -75, -48.5], [-62.6, -108.8, -47, -51.5], [-62.5, -133.8, -47, -120.8], [-62, -51.5, -47, -33], [-148, -184.8, -60, -179.3],
    [-110, -51.5, -60, -45], [-123, -12, -94, -7.5], [100, -135.2, 168, -117.5], [232, -216, 271, -212], [311, -52, 346, -40]
  ];
  for (const p of paved) R(ctx, p[0], p[1], p[2], p[3], pave);
  if (level === 0) {
    // stone banding on the two plazas (north–south bands matching DJI_0132@16s & photos/gate.jpg)
    ctx.fillStyle = paveDark;
    for (let x = -27; x < 29; x += 6.2) ctx.fillRect(x + 3.1, 55.5, 3.1, 56.5);
    for (let x = -47; x < 36; x += 6) ctx.fillRect(x + 3, -44.8, 3, 4.8);
    for (let x = -45; x < 43; x += 6.2) ctx.fillRect(x + 3.1, 39.5, 3.1, 16);
    // lotus-pond garden square: red-brown brick paving laid between a grid of pale granite bands, a lawn bed, and the hedged
    // planting beds around the disc sculpture (DJI_20261130 0054@5–39s; the earlier red-and-white stripes were wrong)
    R(ctx, 96, -119.0, 136, -96.0, 'rgb(158,104,88)');
    ctx.fillStyle = 'rgba(120,74,62,0.35)'; for (let x = 96.6; x < 136; x += 0.9) ctx.fillRect(x, -119.0, 0.06, 23);
    for (let z = -118.6; z < -96; z += 0.45) ctx.fillRect(96, z, 40, 0.05);
    ctx.fillStyle = 'rgb(196,192,184)'; for (let x = 96; x <= 136; x += 5) ctx.fillRect(x - 0.18, -119.0, 0.36, 23); for (let z = -119; z <= -96; z += 5) ctx.fillRect(96, z - 0.18, 40, 0.36);
    R(ctx, 113.0, -108.5, 123.2, -98.5, lawn);
    // Canteen west waterfront red-and-white striped promenade + pale granite coping + low green planters (full_v26_62_12_pond & MC archive)
    R(ctx, 152.0, -116.5, 168.0, -64.4, 'rgb(206,204,198)');
    for (let z = -115.6; z < -65.4; z += 4.2) {
      R(ctx, 153.8, z, 167.2, Math.min(-65.4, z + 2.3), 'rgb(168,124,112)');
      R(ctx, 153.8, Math.min(-65.4, z + 2.3), 167.2, Math.min(-65.4, z + 4.2), 'rgb(208,204,198)');
    }
    for (const [za, zb] of [[-110.5, -102.0], [-95.5, -86.5], [-80.5, -72.0]]) R(ctx, 154.6, za, 158.4, zb, lawn);
    // Open landscaped central courtyard between Dormitory Row 2 & Row 3 (152..168, -196.3..-176.6; 01_dorms_main & MC archive)
    R(ctx, 152.6, -195.8, 167.4, -177.2, lawn);
    R(ctx, 158.5, -196.3, 161.5, -176.6, pave);
    // walk-throughs of the teaching comb: wide west 1F entrances through courtyards and out through the open east spine colonnades
    strokeLine(ctx, [[36.5, 3.8], [104, 3.8], [121, 3.8]], 4.2, pave); strokeLine(ctx, [[36.5, 40.5], [104, 40.5], [121, 40.5]], 4.2, pave);
    R(ctx, 104, -15.3, 121, 10.2, pave); R(ctx, 104, 21.2, 121, 47.2, pave);
    R(ctx, 54, -17.9, 104, -14.2, pave); R(ctx, 54, 18.6, 104, 22.3, pave); R(ctx, 47, 56.6, 104, 59.8, pave);
    // stone forecourt of the 行政楼 (-2.2 m)
    R(ctx, -58.6, 17.8, -30.5, 30.8, 'rgb(204,200,190)'); ctx.fillStyle = paveDark; for (let x = -58.6; x < -32; x += 4.4) ctx.fillRect(x + 2.2, 17.8, 2.2, 13);
    // recessed stone-bordered parking bays on both sides of the road to 东门 (DJI_0136 d136_15.jpg)
    // grass-paver bays north of the road, between the bleachers cage and the track fence (0048@7–19s)
    for (let k = 0; k < 3; k++) { R(ctx, 292.8 + k * 5.3, -55.4, 297.0 + k * 5.3, -48.6, 'rgb(188,186,180)'); R(ctx, 293.2 + k * 5.3, -54.9, 296.6 + k * 5.3, -49.1, 'rgb(96,122,78)'); }
    R(ctx, 283.4, -63.0, 292.6, -55.8, 'rgb(54,100,192)');                                                     // blue rubber track apron east of 南单杠 & under green steel stand (0051@58–68s)
    R(ctx, 230.4, -145.0, 234.8, -142.0, pave); R(ctx, 230.4, -113.75, 234.8, -110.75, pave);                 // paved aprons for the two west basketball court gates (user satellite)
    for (let k = 0; k < 5; k++) { R(ctx, 315 + k * 5.0, -38.8, 319.0 + k * 5.0, -32.2, 'rgb(168,166,160)'); R(ctx, 315.4 + k * 5.0, -38.4, 318.6 + k * 5.0, -32.6, 'rgb(126,128,132)'); }
  }
  /* lawns */
  const lawns = [[-15.5, -40, 17, 39.5], [-12, 58.7, 18, 91], [-135, -44.2, -124, -28], [-106, -44.2, -62, -27], [-90, -25, -62, -9], [-186.4, -103.6, -156.2, -54.8], [-186.4, -154.8, -156.2, -127.4], [-158.6, -125.2, -156.2, -103.8], [60, -240, 92, -191.5],
  [100, -214, 224, -131.6], [100, -131.6, 146.5, -119.5], [176, -131.6, 219, -118.5], [398, -210, 440, -188], [300, -250, 390, -232], [-60, -32, -46, -10]];
  for (const p of lawns) R(ctx, p[0], p[1], p[2], p[3], lawn);
  if (level === 0) {
    // T1 south green lawn strip (d2_0002@70–95s & d2_0003@23–26.5s) + lush wooded SE lawn around south 地库入口 & 东南门
    R(ctx, 41.2, 59.5, 120.0, 72.5, lawn);
    fillPoly(ctx, [[38.0, 73.0], [116.5, 65.5], [124.2, 56.0], [131.8, 58.5], [106.0, 88.2], [100.2, 93.8], [53.5, 134.5], [33.5, 119.5], [35.0, 102.0]], lawn);
    // SE walkways & aprons connecting 教学楼 1 SE portal, south 地库入口 ramp & 东南门 (painted under the unified 3-pass roads below)
    strokeLine(ctx, [[95, 74], [101.8, 90.2]], 4.4, pave);                                                     // walkway from SE driveway to 东南门 turnstile canopy
    R(ctx, 52.6, 74.8, 59.4, 78.2, 'rgb(184,182,176)');                                                        // pale concrete threshold apron into south 地库入口 ramp
    R(ctx, 104.5, 59.2, 109.2, 71.0, pave);                                                                    // crisp grey tile path from T1 SE portal across lawn to driveway (d2_0003@26.5s)
    R(ctx, 127.6, -36.0, 131.0, 47.0, 'rgb(168,144,132)');                                                     // brick-paved riverside promenade south of car bridge to wedge bay (d2_0003@80–115s)
    // mowing stripes on the main lawn
    for (let z = -40; z < 39.5; z += 8) { ctx.fillStyle = 'rgba(140,200,80,0.16)'; ctx.fillRect(-15.5, z, 32.5, 4); }
    /* west garden (-2.8 m, as filmed in 2024-09, photos/oldhouse.jpg & photos/lib.jpg) */
    const cRoad = 'rgb(90,94,100)', brickP = 'rgb(170,112,96)', pale = 'rgb(198,194,186)', rape = 'rgb(168,176,60)';
    // north library striped brick-and-stone promenade (photos/pond.jpg, DJI_0132@72s & DJI_0044@92s)
    R(ctx, -47, -127.5, 60.5, -121.6, 'rgb(208,204,194)');
    R(ctx, 33, -104.2, 58.5, -97.5, lawn);                                                      // lawn strip between annex north facade and promenade
    for (let x = -45; x < 56; x += 4.2) {
      R(ctx, x, -117.8, x + 2.4, -104.2, 'rgb(164,132,122)');
      R(ctx, x + 2.4, -117.8, x + 4.2, -104.2, 'rgb(192,188,180)');
    }
    strokeLine(ctx, [[-52.2, -114.2], [-45, -119.5], [56, -119.5], [60.5, -121.2]], 3.6, 'rgb(162,160,154)');
    // 科艺楼 sunken stone courtyard plaza, central lawn bed, SE entrance steps pad & north pass-through (5D5A4381 & tv_d132_58)
    R(ctx, -132.0, -159.0, -74.0, -134.0, 'rgb(194,192,186)');
    R(ctx, -118.0, -152.5, -104.5, -144.5, lawn);
    R(ctx, -73.0, -123.5, -62.5, -114.8, 'rgb(206,204,198)');
    R(ctx, -124.2, -184.8, -113.8, -166.5, 'rgb(196,194,188)');
    // 实验楼 structured stone courtyard plaza, geometric lawn beds & 4-side open pass-through walkways (hd_0136_labs/labn, tv_d132_45 & MC)
    R(ctx, -146.8, -99.0, -136.2, -53.1, 'rgb(196,194,188)');                                      // west open 1F colonnade + SW & NW pass-through walk
    R(ctx, -136.2, -90.6, -74.0, -60.3, 'rgb(194,192,186)');                                       // courtyard stone deck
    R(ctx, -111.2, -114.8, -98.8, -79.4, 'rgb(142,144,146)');                                      // central north pass-through driveway from 林荫路 into courtyard (tv_d132_45)
    R(ctx, -90.8, -64.5, -75.0, -50.3, 'rgb(198,196,190)');                                        // SE wide open 1F pass-through portal connecting south road to courtyard
    R(ctx, -153.4, -76.5, -146.2, -67.5, 'rgb(198,196,190)');                                      // west side entrance apron connecting west road to colonnade
    R(ctx, -75.8, -114.8, -68.2, -98.5, 'rgb(206,204,198)');                                       // NE north entrance stone walk to zebra crossing
    R(ctx, -134.0, -78.4, -112.4, -67.8, lawn);                                                    // west courtyard lawn bed (clearing BOTH north & south colonnades!)
    R(ctx, -97.6, -78.4, -85.5, -73.6, lawn); R(ctx, -97.6, -72.0, -76.5, -67.8, lawn);            // east split lawn beds around east stone court (hd_0136_labn & tv_d132_45)
    R(ctx, -143.5, -53.1, -136.2, -50.3, 'rgb(206,204,198)');                                      // SW south entrance stone pad (hd_0136_labs.jpg)
    // 校史馆 white-stone garden plazas, sweeping S-curved west stone path & geometric square relief-wall courtyard (photos/oldhouse.jpg & aerial)
    const whiteS = 'rgb(214,212,206)', hedgeG = 'rgb(74,126,56)';
    R(ctx, -108.5, -34.2, -88.0, -22.6, whiteS);                                                  // NE square stone terrace of 校史馆
    R(ctx, -124.5, -13.0, -104.5, -6.8, whiteS);                                                  // south red-star porch forecourt
    R(ctx, -135.5, -10.5, -88.0, -7.8, whiteS);                                                   // east–west south garden walk
    R(ctx, -90.5, -44.4, -87.8, -7.8, whiteS);                                                    // north–south walk linking road to garden
    strokeLine(ctx, [[-149.0, -45.5], [-146.0, -34.0], [-139.0, -28.0], [-128.0, -31.5], [-120.5, -33.0]], 2.6, whiteS); // sweeping S-curved west path (photos/oldhouse.jpg)
    // Geometric white-stone square garden courtyard between 校史馆 (-88) and Clock Tower brick wing (-44) (DJI_0141_02!)
    R(ctx, -87.8, -34.8, -44.2, -32.2, whiteS);                                                   // north straight stone walk
    R(ctx, -87.8, -22.8, -81.0, -20.2, whiteS);                                                   // west axial entry into relief square
    R(ctx, -81.0, -30.5, -51.0, -12.0, whiteS);                                                   // outer white stone frame of square courtyard
    R(ctx, -78.2, -28.0, -53.8, -14.5, lawn);                                                     // crisp rectangular central lawn holding the 2 white relief monuments
    R(ctx, -87.8, -32.2, -81.4, -23.2, hedgeG); R(ctx, -87.8, -19.8, -81.4, -12.0, hedgeG);      // neat clipped hedge beds flanking west walk
    R(ctx, -81.0, -32.2, -51.0, -30.5, hedgeG);                                                   // clipped north hedge border
    // 教学楼 1–3 courtyards paved plazas, T3–T4 campus road & T1–T2 sweeping diagonal promenade (DJI_0139_01)
    R(ctx, 54, -15.3, 104, 10.2, lawn); R(ctx, 54, 21.2, 104, 47.2, lawn);
    R(ctx, 56, -13.5, 86, 7.8, pave); R(ctx, 56, -13.5, 67, -2.2, lawn);
    R(ctx, 56, 33.5, 84, 45.5, pave);
    strokeLine(ctx, [[54, 40.2], [72, 37.8], [92, 34.0], [104, 33.2]], 3.6, pave);
    R(ctx, 33, -65.2, 115, -51.0, pave);                                                         // paved walk from 喷泉鱼池 straight through Library–T4 portal & open 1F arcade of T4
    R(ctx, -169.2, -105.0, -161.2, -99.0, pale);                                               // the capsule's pad
    R(ctx, -188.4, -127.1, -186.6, -72.8, brickP); R(ctx, -188.4, -127.1, -156, -125.4, brickP); R(ctx, -194, -105.4, -173.8, -104.0, brickP);
    R(ctx, -173.8, -127.1, -172.3, -99.2, pale);
    R(ctx, -185.4, -124.6, -174.4, -105.6, 'rgb(126,102,80)');                                 // soil of the fenced plot
    for (const q of [[-171.4, -124.4, -158.8, -105.7], [-163.4, -144.2, -157.6, -128.0], [-171.4, -135.6, -163.4, -128.0]]) R(ctx, q[0], q[1], q[2], q[3], rape);
    /* dormitory courtyards are lawns crossed by stone paths (DJI_20261130 0038–0040, 0044@24s); paving only under and around the
       blocks (their open ground floors), along the central lane and from the side roads to each stair porch */
    const dApron = 'rgb(186,183,174)', dSlab = 'rgb(200,198,190)';
    for (const [x0, za, x1, zb] of DORM_UNDERCROFTS) if (za > -215) R(ctx, x0 - 1.4, za - 1.0, x1 + 1.4, zb + 1.2, dApron);
    for (const za of [-207.6, -176.6, -145.3]) { R(ctx, 100, za - 4.2, 110.6, za - 2.4, dSlab); R(ctx, 214.0, za - 4.2, 224, za - 2.4, dSlab); }
    R(ctx, 145.6, -214, 174.4, -207.6, dApron); R(ctx, 158.5, -196.3, 161.5, -176.6, dSlab); R(ctx, 152, -165.6, 168, -145.3, dApron);
    for (const z of [-190.6, -159.6]) for (const x of [118, 128, 138, 186, 196, 206]) R(ctx, x, z - 0.6, x + 1.6, z + 0.6, dSlab);   // stepping-stone slabs across the lawns
    R(ctx, 212.2, -122.4, 221.2, -111.2, pave);                                                                                        // apron of the refuse station east of the gateway
    R(ctx, 167.4, -135.2, 176.6, -117.5, pave);                                                                                        // paving under the shop–canteen gateway and its passages
    // forecourt under dorm gate extending to 女寝入口 (143.6..152.0)
    R(ctx, 143.2, -135.2, 167.4, -117.5, pave); R(ctx, 157.5, -122.2, 167.4, -117.5, 'rgb(176,128,112)');
    // Unified 3-pass internal campus asphalt road network (curbs → seamless asphalt junctions + ramp flares → dashed yellow centerlines)
    const campusRoads = [
      // South gate 车入口 → T1 south & 地库入口 mouth → smooth SE bend inside wall → east spine road → car bridge → 东门
      [[[22, 118], [26, 100], [31, 82], [38, 71], [52, 71.5], [74, 72.5], [96, 73.5], [107, 70], [116.5, 65.5], [121, 59], [121, -42.5], [160, -42.5], [176, -44], [330, -44], [343, -41.6], [350, -38.8], [366, -26.6]], 6.2],
      [[[36.5, -41.8], [104, -41.8], [121, -42.5]], 6.0],                                                       // straight campus road through T3–T4 to car bridge
      [[[228, -44], [228, -222.5], [96.5, -222.5]], 5.6],                                                        // east dorm road & north boundary road past Gates 1–2
      [[[96.5, -121.8], [96.5, -238]], 4.8],                                                                     // west dorm road
      [[[90.5, -121.3], [104, -122.5], [128, -124.8], [228, -124.8]], 4.4],                                      // pond bridge → dorm gate → courts
      [[[-153, -184.8], [-153, -128.8], [-153.4, -112.8], [-153.4, -66.8], [-151.8, -55.2], [-146.5, -49.2], [-138, -47.4], [-62, -47.4], [-46, -47.4], [-36.5, -47.4]], 5.2], // west road → 实验楼/校史馆 → 2F wing arch
      [[[-153, -184.8], [-136, -192], [-120, -205], [-109, -218], [-101.5, -226.0]], 4.4],                       // 科艺楼 NW road to the canal bridge (Gate 3)
      [[[-85.5, -242.0], [-74, -254], [-60, -267]], 4.4],                                                        // NE approach on 蓝青 side of NW canal bridge
      [[[-82, -245], [-66, -229], [-40, -212]], 4.0],                                                            // 蓝青 bank path branching SE from NW bridge
      [[[-54.8, -47.4], [-54.8, -114.8]], 5.0],                                                                  // N–S avenue through 科教中心–图书馆 portal
      [[[-153.4, -114.8], [-54.8, -114.8]], 4.6]                                                                 // 林荫路 through 回廊 between 实验楼 & 科艺楼
    ];
    for (const [pts, w] of campusRoads) strokeLine(ctx, pts, w + 0.72, 'rgb(206,204,198)');
    for (const [pts, w] of campusRoads) strokeLine(ctx, pts, w, cRoad);
    fillPoly(ctx, [[83.5, -51.2], [89.5, -51.2], [92.5, -45.0], [83.5, -45.0]], cRoad);                          // curb-cut asphalt flare into north 地库入口 ramp
    R(ctx, 52.8, 72.5, 59.2, 75.3, cRoad);                                                                       // curb-cut asphalt flare into south 地库入口 ramp pad
    for (const [pts] of campusRoads) strokeLine(ctx, pts, 0.18, 'rgba(232,202,92,0.82)', [2.4, 2.8]);
    // zebra crossings at 林荫路 east mouth (tv_d132_45.jpg) + alley crossing outside Library west side entrance
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    for (let z = -117.0; z <= -112.6; z += 0.9) ctx.fillRect(-72.8, z, 2.2, 0.42);
    for (let x = -56.6; x <= -51.4; x += 0.9) ctx.fillRect(x, -84.6, 0.42, 2.2);
    // curved terrace path around the lecture hall (-2.8 m, centered at cz = -151.5)
    ctx.beginPath(); ctx.arc(-62.5, -151.5, 18.2, -1.15, 1.35); ctx.lineWidth = 5.4; ctx.strokeStyle = 'rgb(128,76,68)'; ctx.stroke();          // timber deck of the 演播厅
    ctx.lineWidth = 0.18; ctx.strokeStyle = 'rgba(70,36,32,0.5)'; for (let rr = 16.0; rr < 20.5; rr += 0.9) { ctx.beginPath(); ctx.arc(-62.5, -151.5, rr, -1.15, 1.35); ctx.stroke(); }
  }
  /* sports: main track & field (verified against 2026-09-28 nadir photo 0044 & 04_gym_egate: rounded stadium-contour green apron,
     blue 400 m track + North & South 100 m west straightaway chutes, full natural football pitch, curved-arc south shot-put wedges) */
  (function () {
    const T = TRACK;
    const oval = (rad, half) => { ctx.beginPath(); ctx.arc(T.cx, T.cz - half, rad, Math.PI, 0); ctx.lineTo(T.cx + rad, T.cz + half); ctx.arc(T.cx, T.cz + half, rad, 0, Math.PI); ctx.closePath(); };
    // Rounded stadium-contour green apron (no sharp rectangular corners poking into East Gate lawn!) + neat west chute & east pads
    oval(T.R + 4.2, T.half + 1.2); ctx.fillStyle = 'rgb(72,150,112)'; ctx.fill();
    R(ctx, T.cx - T.R - 1.4, T.cz - T.half - 20.5, T.cx - T.r + 3.2, T.cz + T.half + 20.5, 'rgb(72,150,112)');
    R(ctx, T.cx + T.R - 2.0, -202.0, 386.5, -78.0, 'rgb(72,150,112)');
    // Main blue 400 m track oval + North & South 100 m west straightaway extension chutes (04_gym_egate & 2026_0044)
    const chX0 = T.cx - T.R, chX1 = T.cx - T.r, chZN = T.cz - T.half - 18.2, chZS = T.cz + T.half + 18.2;
    R(ctx, chX0, chZN, chX1, chZS, 'rgb(54,100,192)');
    oval(T.R, T.half); ctx.fillStyle = 'rgb(54,100,192)'; ctx.fill();
    oval(T.r, T.half); ctx.fillStyle = 'rgb(56,154,114)'; ctx.fill();
    // Clip natural football grass turf + south throwing-sector grass wedges cleanly inside the inner track oval
    ctx.save(); oval(T.r, T.half); ctx.clip();
    const gx0 = T.cx - T.r, gx1 = T.cx + T.r, gz0 = -194.2, gz1 = -86.6;
    R(ctx, gx0, gz0, gx1, gz1, 'rgb(104,154,62)');
    if (level === 0) {
      // subtle alternating natural grass mowing bands
      for (let z = gz0, k = 0; z < gz1; z += 5.98, k++) {
        if (k & 1) R(ctx, gx0, z, gx1, Math.min(gz1, z + 5.98), 'rgb(96,146,56)');
      }
      ctx.save(); ctx.beginPath(); ctx.rect(gx0, gz0, gx1 - gx0, gz1 - gz0); ctx.clip();
      for (let k = 0; k < 460; k++) {
        ctx.fillStyle = 'rgba(' + (92 + rng() * 44 | 0) + ',' + (136 + rng() * 32 | 0) + ',' + (52 + rng() * 24 | 0) + ',0.20)';
        ctx.beginPath(); ctx.ellipse(gx0 + rng() * (gx1 - gx0), gz0 + rng() * (gz1 - gz0), 2 + rng() * 6, 1.5 + rng() * 4, rng() * 3, 0, TAU); ctx.fill();
      }
      ctx.restore();
      // standard white football pitch markings (64 m × 104 m)
      const px0 = T.cx - 31.5, px1 = T.cx + 31.5, pz0 = -192.4, pz1 = -88.4, pzc = (pz0 + pz1) / 2;
      ctx.strokeStyle = 'rgba(248,250,244,0.78)'; ctx.lineWidth = 0.24;
      ctx.strokeRect(px0, pz0, px1 - px0, pz1 - pz0);
      ctx.beginPath(); ctx.moveTo(px0, pzc); ctx.lineTo(px1, pzc); ctx.stroke();
      ctx.beginPath(); ctx.arc(T.cx, pzc, 9.15, 0, TAU); ctx.stroke();
      ctx.strokeRect(T.cx - 20.16, pz0, 40.32, 16.5); ctx.strokeRect(T.cx - 9.16, pz0, 18.32, 5.5);
      ctx.strokeRect(T.cx - 20.16, pz1 - 16.5, 40.32, 16.5); ctx.strokeRect(T.cx - 9.16, pz1 - 5.5, 18.32, 5.5);
      ctx.beginPath(); ctx.arc(T.cx, pz0 + 11.0, 9.15, 0.64, Math.PI - 0.64); ctx.stroke();
      ctx.beginPath(); ctx.arc(T.cx, pz1 - 11.0, 9.15, Math.PI + 0.64, TAU - 0.64); ctx.stroke();
      // South D-zone: two curved-arc grass shot-put sectors hugging the inner track curve, flanking the central runway (2026_0044 nadir photo!)
      const zS = T.cz + T.half, rSec = T.r - 2.6;
      const drawArcSector = (a0, a1, sx, sz) => {
        ctx.beginPath();
        ctx.moveTo(sx, sz);
        ctx.arc(T.cx, zS, rSec, a0, a1);
        ctx.closePath();
        ctx.fillStyle = 'rgb(102,148,60)'; ctx.fill();
        ctx.strokeStyle = 'rgba(248,250,244,0.68)'; ctx.lineWidth = 0.2; ctx.stroke();
        ctx.fillStyle = 'rgb(156,158,154)'; ctx.beginPath(); ctx.arc(sx, sz, 1.35, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(248,250,244,0.82)'; ctx.stroke();
      };
      drawArcSector(0.42, 1.42, 355.5, -83.8);                                                  // east curved shot-put wedge
      drawArcSector(Math.PI - 1.42, Math.PI - 0.42, 309.5, -83.8);                              // west curved shot-put wedge
      // Central green rubber runway between the two curved shot-put wedges
      R(ctx, 329.8, -86.6, 335.2, -65.2, 'rgb(56,154,114)');
      ctx.strokeStyle = 'rgba(248,250,244,0.74)'; ctx.lineWidth = 0.22;
      ctx.beginPath(); ctx.moveTo(330.5, -86.6); ctx.lineTo(330.5, -66.0); ctx.moveTo(334.5, -86.6); ctx.lineTo(334.5, -66.0); ctx.stroke();
      // North D-zone: concrete throwing circle inside the east-side throwing cage (cx=353.5, cz=-199.5) + sector lines
      ctx.fillStyle = 'rgb(156,158,154)'; ctx.beginPath(); ctx.arc(353.5, -199.5, 1.35, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(248,250,244,0.78)'; ctx.lineWidth = 0.2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(353.5, -199.5); ctx.lineTo(348.5, -194.2); ctx.moveTo(353.5, -199.5); ctx.lineTo(354.8, -194.2); ctx.stroke();
    }
    ctx.restore();
    if (level === 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 0.28;
      for (let l = 0; l <= 8; l++) {
        const rad = T.r + 0.6 + l * 1.3;
        oval(rad, T.half); ctx.stroke();
        // straightaway lane lines extending into both North & South 100 m chutes
        const lx = T.cx - rad;
        ctx.beginPath();
        ctx.moveTo(lx, chZN + 0.4); ctx.lineTo(lx, T.cz - T.half);
        ctx.moveTo(lx, T.cz + T.half); ctx.lineTo(lx, chZS - 0.4);
        ctx.stroke();
      }
      // crisp white start/finish bars across west straightaway & chutes
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      for (const zMark of [chZN + 2.5, T.cz - T.half, T.cz + T.half, chZS - 2.5]) ctx.fillRect(chX0 + 0.6, zMark - 0.14, chX1 - chX0 - 1.2, 0.28);
    }
  })();
  /* east of the track (2026-09-28 nadir still & satellite): green rubber apron with two long-jump runways and 3D sand pits,
     and the blue lanes of the 风雨跑道 (x 386.5..397.5, z -200..-80) well clear of 金达南路 */
  R(ctx, 380.5, -202, 386.5, -78, 'rgb(72,150,112)'); R(ctx, 386.5, -200.5, 395.1, -79.5, 'rgb(54,100,192)');
  // fenced walkways (the user: paths between railings from the sports hall road up to the field): one between the 风雨跑道 and the
  // east courts (DJI_20261130 0050@14–19s), one up the west side past the basketball courts (0048@0–3s)
  R(ctx, 395.6, -202, 398.6, -78.6, 'rgb(118,120,124)'); R(ctx, 271.4, -93, 276.0, -47.6, 'rgb(176,174,168)');
  // the path from the 东门 road along the inside of the boundary railing, with a strip of grooved concrete between it and the railing
  strokeLine(ctx, [[360.85, -44.44], [396.23, -73.84]], 2.2, 'rgb(184,182,176)');
  strokeLine(ctx, PATH_FIELD, 2.8, 'rgb(112,114,118)');
  if (level === 0) {
    R(ctx, 382.4, -192.5, 384.9, -148.0, 'rgb(58,104,190)'); R(ctx, 382.4, -132.0, 384.9, -87.5, 'rgb(58,104,190)');
    R(ctx, 381.8, -200.5, 385.5, -192.5, 'rgb(212,190,144)'); R(ctx, 381.8, -87.5, 385.5, -79.5, 'rgb(212,190,144)');
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let l = 0; l <= 7; l++) ctx.fillRect(387.4 + l * 1.32, -200.0, 0.14, 120.0);
    for (const z of [-192.5, -148.0, -132.0, -87.5]) ctx.fillRect(382.4, z - 0.07, 2.5, 0.14);
  }
  /* courts (detailed markings matching 2026-09 8K aerial & photos/field.jpg) */
  const bball = (x0, z0, x1, z1) => {
    R(ctx, x0, z0, x1, z1, 'rgb(150,204,160)');
    if (level !== 0) return;
    const cx = (x0 + x1) / 2, w = 15, l = Math.min(28, z1 - z0 - 2), a = cx - w / 2, zc = (z0 + z1) / 2, t = zc - l / 2, b = zc + l / 2;
    R(ctx, a, t, a + w, b, 'rgb(164,210,168)');
    R(ctx, cx - 2.45, t, cx + 2.45, t + 5.8, 'rgb(70,108,184)'); R(ctx, cx - 2.45, b - 5.8, cx + 2.45, b, 'rgb(70,108,184)');
    ctx.fillStyle = 'rgb(70,108,184)'; ctx.beginPath(); ctx.arc(cx, zc, 1.8, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 0.22; ctx.strokeRect(a, t, w, l);
    ctx.beginPath(); ctx.moveTo(a, zc); ctx.lineTo(a + w, zc); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, zc, 1.8, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, t + 5.8, 1.8, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, b - 5.8, 1.8, Math.PI, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, t + 1.6, 6.75, 0.12, Math.PI - 0.12); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, b - 1.6, 6.75, Math.PI + 0.12, -0.12); ctx.stroke();
  };
  const tennis = (x0, z0, x1, z1, alongZ) => {
    R(ctx, x0, z0, x1, z1, 'rgb(64,138,104)');
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hw = alongZ ? 5.5 : 11.9, hl = alongZ ? 11.9 : 5.5;
    R(ctx, cx - hw, cz - hl, cx + hw, cz + hl, 'rgb(64,114,196)');
    if (level !== 0) return;
    ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 0.2; ctx.strokeRect(cx - hw, cz - hl, hw * 2, hl * 2);
    ctx.beginPath();
    if (alongZ) {
      const sw = 4.12;
      ctx.moveTo(cx - sw, cz - hl); ctx.lineTo(cx - sw, cz + hl); ctx.moveTo(cx + sw, cz - hl); ctx.lineTo(cx + sw, cz + hl);
      ctx.moveTo(cx - hw, cz); ctx.lineTo(cx + hw, cz);
      ctx.moveTo(cx - sw, cz - 6.4); ctx.lineTo(cx + sw, cz - 6.4); ctx.moveTo(cx - sw, cz + 6.4); ctx.lineTo(cx + sw, cz + 6.4);
      ctx.moveTo(cx, cz - 6.4); ctx.lineTo(cx, cz + 6.4);
    } else {
      const sw = 4.12;
      ctx.moveTo(cx - hw, cz - sw); ctx.lineTo(cx + hw, cz - sw); ctx.moveTo(cx - hw, cz + sw); ctx.lineTo(cx + hw, cz + sw);
      ctx.moveTo(cx, cz - hl); ctx.lineTo(cx, cz + hl);
      ctx.moveTo(cx - 6.4, cz - sw); ctx.lineTo(cx - 6.4, cz + sw); ctx.moveTo(cx + 6.4, cz - sw); ctx.lineTo(cx + 6.4, cz + sw);
      ctx.moveTo(cx - 6.4, cz); ctx.lineTo(cx + 6.4, cz);
    }
    ctx.stroke();
  };
  const volleyball = (x0, z0, x1, z1) => {
    R(ctx, x0, z0, x1, z1, 'rgb(58,128,96)');
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hw = 4.5, hl = 9.0;
    R(ctx, cx - hw, cz - hl, cx + hw, cz + hl, 'rgb(52,112,202)');
    if (level !== 0) return;
    ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 0.2; ctx.strokeRect(cx - hw, cz - hl, hw * 2, hl * 2);
    ctx.beginPath();
    ctx.moveTo(cx - hw, cz); ctx.lineTo(cx + hw, cz);
    ctx.moveTo(cx - hw, cz - 3); ctx.lineTo(cx + hw, cz - 3); ctx.moveTo(cx - hw, cz + 3); ctx.lineTo(cx + hw, cz + 3);
    ctx.stroke();
  };
  R(ctx, 232, -212, 268.4, -180.5, 'rgb(96,170,128)');
  R(ctx, 232, -180.5, 271, -50, 'rgb(96,170,128)');
  R(ctx, 268.4, -211.2, 283.5, -183.0, 'rgb(72,150,112)');                                      // fitness / pull-up bars pad north of west stands
  R(ctx, 268.4, -183.0, 271.4, -180.5, 'rgb(72,150,112)');
  tennis(233.6, -210.5, 250.9, -182, true); tennis(250.9, -210.5, 268.1, -182, true);
  for (const z of [[-176, -144], [-143, -112.5], [-112, -82], [-81.5, -51.2]]) { bball(234.8, z[0], 253.1, z[1]); bball(253.1, z[0], 270.3, z[1]); }
  // east of the 风雨跑道 (photos/field.jpg & user satellite image — clear green tree strip before 金达南路!):
  // west column (398.5..414.5): 1 small futsal pitch (-187..-160) + 2 volleyball courts (-159.5..-107.5);
  // east column (415.0..429.5): 2 tennis courts (-174.0..-121.0), offset north of the south volleyball court
  R(ctx, 398.5, -187.2, 414.6, -107.3, 'rgb(58,128,96)'); R(ctx, 414.6, -174.2, 429.6, -120.8, 'rgb(64,138,104)');
  volleyball(398.8, -159.2, 414.2, -133.3); volleyball(398.8, -133.2, 414.2, -107.5);
  tennis(414.8, -174.0, 429.4, -147.8, true); tennis(414.8, -147.2, 429.4, -121.0, true);
  R(ctx, 399.0, -186.8, 414.0, -160.0, 'rgb(74,148,78)');
  if (level === 0) {
    for (let z = -186.8, k = 0; z < -160.0; z += 2.68, k++) if (k & 1) R(ctx, 399.0, z, 414.0, Math.min(-160.0, z + 2.68), 'rgb(90,166,92)');
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.22;
    ctx.strokeRect(399.8, -186.0, 13.4, 25.0);
    ctx.beginPath(); ctx.moveTo(399.8, -173.5); ctx.lineTo(413.2, -173.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(406.5, -173.5, 2.7, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(406.5, -186.0, 4.0, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(406.5, -161.0, 4.0, Math.PI, TAU); ctx.stroke();
  }
  // 蓝青 track & courts (10_lanqing.jpg: lane lines, 4 infield basketball courts + 2 south basketball courts)
  ctx.beginPath(); ctx.arc(132.5, -335, 30, Math.PI, 0); ctx.lineTo(162.5, -286); ctx.arc(132.5, -286, 30, 0, Math.PI); ctx.closePath(); ctx.fillStyle = 'rgb(58,96,184)'; ctx.fill();
  R(ctx, 94, -392, 102, -256, 'rgb(58,96,184)');
  ctx.beginPath(); ctx.arc(132.5, -335, 22, Math.PI, 0); ctx.lineTo(154.5, -286); ctx.arc(132.5, -286, 22, 0, Math.PI); ctx.closePath(); ctx.fillStyle = 'rgb(76,170,150)'; ctx.fill();
  if (level === 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.78)'; ctx.lineWidth = 0.22;
    for (let l = 0; l <= 6; l++) {
      const rL = 22.4 + l * 1.2;
      ctx.beginPath(); ctx.arc(132.5, -335, rL, Math.PI, 0); ctx.lineTo(132.5 + rL, -286); ctx.arc(132.5, -286, rL, 0, Math.PI); ctx.closePath(); ctx.stroke();
    }
    for (const [z0, z1] of [[-344, -312], [-309, -277]]) { bball(115.5, z0, 132.0, z1); bball(133.0, z0, 149.5, z1); }
  }
  R(ctx, 100.8, -250.7, 162.6, -233.3, 'rgb(96,190,158)');
  if (level === 0) {
    // 2 east–west basketball courts on the south 蓝青 court strip
    ctx.save();
    for (const cx of [117.5, 146.5]) {
      ctx.save(); ctx.translate(cx, -242.0); ctx.rotate(Math.PI / 2);
      bball(-7.6, -13.5, 7.6, 13.5);
      ctx.restore();
    }
    ctx.restore();
  }
  // primary school track across the road (context)
  ctx.save(); ctx.translate(-385, 152); ctx.rotate(-0.09);
  ctx.beginPath(); ctx.arc(0, -32, 30, Math.PI, 0); ctx.lineTo(30, 32); ctx.arc(0, 32, 30, 0, Math.PI); ctx.closePath(); ctx.fillStyle = 'rgb(176,74,60)'; ctx.fill();
  ctx.fillStyle = 'rgb(88,150,84)'; ctx.fillRect(-21, -42, 42, 84); ctx.restore();

  /* ---- roads ---- */
  for (const b of BOULEVARDS) {
    const full = b.sep + b.hw * 2 + 9;
    strokeLine(ctx, b.c, full, walk);
    if (b.sep > 0 && b.median) strokeLine(ctx, b.c, Math.max(2, b.sep - b.hw * 2 + 0.5), 'rgb(98,140,78)');
  }
  for (const b of BOULEVARDS) {
    const lanes = b.sep > 0 ? [offsetLine(b.c, -b.sep / 2), offsetLine(b.c, b.sep / 2)] : [b.c];
    for (const ln of lanes) {
      strokeLine(ctx, ln, b.hw * 2, asphalt);
      if (level === 0) {
        strokeLine(ctx, offsetLine(ln, -b.hw + 0.45), 0.24, 'rgba(255,255,255,0.8)'); strokeLine(ctx, offsetLine(ln, b.hw - 0.45), 0.24, 'rgba(255,255,255,0.8)');
        const n = Math.max(1, Math.round(b.hw * 2 / 3.6) - 1);
        for (let k = 1; k <= n; k++) strokeLine(ctx, offsetLine(ln, -b.hw + k * (b.hw * 2 / (n + 1))), 0.2, 'rgba(255,255,255,0.75)', [3, 6]);
      }
    }
  }
  // junction pads and crossings
  // ordinary crossroads (Esri imagery shows no roundabouts): a square of asphalt aligned with the street grid
  for (const [x, z, r] of [[-284, -86, 22], [182, 262, 24], [379, -14, 19], [222, -688, 24], [713, -448, 24]]) { ctx.save(); ctx.translate(x, z); ctx.rotate(ROT); ctx.fillStyle = asphalt; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore(); }
  if (level === 0) {
    const zebra = (x, z, ang, len, wid) => { ctx.save(); ctx.translate(x, z); ctx.rotate(ang); ctx.fillStyle = 'rgba(255,255,255,0.88)'; for (let s = -len / 2; s < len / 2; s += 1.1) ctx.fillRect(s, -wid / 2, 0.55, wid); ctx.restore(); };
    zebra(8, 131, ROT, 26, 5);                                // in front of the main gate
    zebra(-153.4, -82.3, 0, 5.2, 3);                          // south of the tail of the middle bar (-2.8 m)
    zebra(-262, -62, ROT + Math.PI / 2, 26, 5); zebra(160, 240, ROT + Math.PI / 2, 26, 5); zebra(360, 0, ROT, 30, 5); zebra(398, -36, ROT + Math.PI / 2, 30, 5);
    ctx.fillStyle = 'rgba(244,196,60,0.85)';
    ctx.save(); ctx.translate(182, 262); ctx.rotate(ROT); for (let i = -9; i < 9; i += 2) ctx.fillRect(i, -9, 0.25, 18); ctx.restore();
  }
  /* soft contact shadows around ground-level buildings */
  if (level === 0) {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = view[4] * 5; ctx.fillStyle = 'rgb(70,66,62)';
    for (const b of BOXES) if (b.base < 0.5 && b.h > 3) ctx.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0);
    ctx.restore();
    // water's edge
    ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgb(150,146,134)'; for (const w of [WATER_CAMPUS, WATER_NE]) { tracePoly(ctx, w); ctx.stroke(); }
  }
}

function makeGroundTexture(px, x0, z0, span, level, seed) {
  const c = makeCanvas(px, px), ctx = c.getContext('2d'), s = px / span;
  ctx.setTransform(s, 0, 0, s, -x0 * s, -z0 * s);
  paintWorld(ctx, level, mulberry32(seed), [x0, z0, x0 + span, z0 + span, s]);
  // grain
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const n = makeCanvas(128, 128), nx = n.getContext('2d'), id = nx.createImageData(128, 128), r = mulberry32(seed + 5);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 13; }
  nx.putImageData(id, 0, 0); ctx.fillStyle = ctx.createPattern(n, 'repeat'); ctx.fillRect(0, 0, px, px);
  const t = toTex(c, { repeat: false }); t.anisotropy = MAX_ANISO;
  return t;
}

/* clip polygon to an axis-aligned rectangle (Sutherland–Hodgman) */
function clipPoly(poly, x0, z0, x1, z1) {
  const edges = [[p => p[0] >= x0, (a, b) => [x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0])]], [p => p[0] <= x1, (a, b) => [x1, a[1] + (b[1] - a[1]) * (x1 - a[0]) / (b[0] - a[0])]],
  [p => p[1] >= z0, (a, b) => [a[0] + (b[0] - a[0]) * (z0 - a[1]) / (b[1] - a[1]), z0]], [p => p[1] <= z1, (a, b) => [a[0] + (b[0] - a[0]) * (z1 - a[1]) / (b[1] - a[1]), z1]]];
  let out = poly;
  for (const [inside, cut] of edges) {
    const inp = out; out = [];
    for (let i = 0; i < inp.length; i++) {
      const a = inp[i], b = inp[(i + 1) % inp.length], ia = inside(a), ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) out.push(cut(a, b));
    }
    if (!out.length) break;
  }
  return out;
}

/* Builds ground meshes (3 nested levels), sunken water and bank walls. */
function buildGround(scene, quality, dyn) {
  const IN = { x0: -320, z0: -610, span: 900 }, MID = { x0: -1260, z0: -1550, span: 2800 }, OUT = { x0: -4500, z0: -4800, span: 9200 };
  const px0 = quality.groundPx, tex0 = makeGroundTexture(px0, IN.x0, IN.z0, IN.span, 0, 11);
  const tex1 = makeGroundTexture(quality.midPx, MID.x0, MID.z0, MID.span, 1, 12);
  const tex2 = makeGroundTexture(1024, OUT.x0, OUT.z0, OUT.span, 2, 13);
  const mk = t => new THREE.MeshStandardMaterial({ map: t, roughness: 0.96, metalness: 0 });
  // inner ground with holes for water
  const holesRaw = [WATER_CAMPUS, WATER_NE];                                            // sunken campus waters; the canals beyond are FLAT_WATER
  /* the shore cut back round the library's lakeside quay and its seven granite steps (buildSpecials), which go down
     from just above the ground to the quay at -0.58 m and used to lie buried under the ground sheet; the bank walls
     follow the cut and line its ends as cheek walls (water, shore shading and trees keep the plain shore) */
  const shores = [[[-49, -127.5], [-46, -127.5], [-46, -121.2], [58.5, -121.2]].concat(WATER_CAMPUS.slice(2)), WATER_NE];
  const groundHoles = shores.concat([GARAGE_RAMP, GARAGE_RAMP_S]);                        // plus both underground car park ramps (floors & walls: buildSpecials)
  const V2 = p => new THREE.Vector2(p[0], p[1]);
  const contour = [[IN.x0, IN.z0], [IN.x0 + IN.span, IN.z0], [IN.x0 + IN.span, IN.z0 + IN.span], [IN.x0, IN.z0 + IN.span]];
  const all = contour.concat(...groundHoles), tris = THREE.ShapeUtils.triangulateShape(contour.map(V2), groundHoles.map(h => h.map(V2)));
  const pos = [], uv = [], nor = [], idx = [];
  for (const p of all) { pos.push(p[0], 0, p[1]); nor.push(0, 1, 0); uv.push((p[0] - IN.x0) / IN.span, 1 - (p[1] - IN.z0) / IN.span); }
  for (const t of tris) {
    const a = all[t[0]], b = all[t[1]], c = all[t[2]];
    const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (cross > 0) idx.push(t[0], t[2], t[1]); else idx.push(t[0], t[1], t[2]);         // face up (+y) with z pointing south
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const ground = new THREE.Mesh(g, mk(tex0)); ground.receiveShadow = true; ground.matrixAutoUpdate = false; scene.add(ground);
  dyn.ground = ground;
  // frames for the two outer levels: four trapezoids flush at y = 0 sharing every whole corner-to-corner edge with IN and MID
  // (no 2 cm step-down crack leaking the sky dome and no T-junctions around the 900 m satellite-detail square)
  const frame = (L, hole, tex, y) => {
    const G = new Geo(), u = x => (x - L.x0) / L.span, v = z => 1 - (z - L.z0) / L.span;
    const trap = (a, b, c, d) => G.quad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [u(a[0]), v(a[1]), u(b[0]), v(b[1]), u(c[0]), v(c[1]), u(d[0]), v(d[1])]);
    const X0 = L.x0, X1 = L.x0 + L.span, Z0 = L.z0, Z1 = L.z0 + L.span, hx0 = hole.x0, hx1 = hole.x0 + hole.span, hz0 = hole.z0, hz1 = hole.z0 + hole.span;
    trap([hx0, hz0], [hx1, hz0], [X1, Z0], [X0, Z0]); // north
    trap([X0, Z1], [X1, Z1], [hx1, hz1], [hx0, hz1]); // south
    trap([X0, Z1], [hx0, hz1], [hx0, hz0], [X0, Z0]); // west
    trap([hx1, hz1], [X1, Z1], [X1, Z0], [hx1, hz0]); // east
    const me = G.mesh(mk(tex), { cast: false }); scene.add(me); return me;
  };
  frame(MID, IN, tex1, 0); frame(OUT, MID, tex2, 0);
  /* water: shoreline/depth mask + world-space multi-scale animated Fresnel shader (keeps real shadows & fog) */
  const wn = texWaterNormal(); wn.repeat.set(1, 1);
  const WD = { x0: -140, z0: -460, span: 680 };
  const makeWaterDepthTex = () => {
    const N = 256, c = makeCanvas(N, N), ctx = c.getContext('2d');
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, N, N);
    ctx.save(); ctx.scale(N / WD.span, N / WD.span); ctx.translate(-WD.x0, -WD.z0);
    ctx.fillStyle = '#fff';
    for (const h of holesRaw) { tracePoly(ctx, h); ctx.fill(); }
    // cut out in-water obstacles (3 lake islands, fountain-pond walkway/plants, bridge piers) so shoreline shading hugs them too
    ctx.fillStyle = '#000';
    for (const [ix, iz] of [[32, -143], [51, -143], [69, -143]]) ctx.fillRect(ix - 4.3, iz - 4.3, 8.6, 8.6);
    ctx.fillRect(53.4, -77.6, 5.3, 12.4);
    ctx.fillRect(131.6, -64.0, 2.4, 8.8);
    ctx.fillRect(134.8, -46.4, 2.6, 7.8); ctx.fillRect(142.8, -46.4, 2.6, 7.8);
    ctx.restore();
    const raw = ctx.getImageData(0, 0, N, N).data;
    const base = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) base[i] = raw[i * 4] / 255;
    const boxBlur = (src, rad, passes) => {
      let a = new Float32Array(src), b = new Float32Array(N * N);
      const w = 2 * rad + 1;
      for (let p = 0; p < passes; p++) {
        for (let y = 0; y < N; y++) {
          let sum = 0; const row = y * N;
          for (let dx = -rad; dx <= rad; dx++) sum += a[row + clamp(dx, 0, N - 1)];
          for (let x = 0; x < N; x++) {
            b[row + x] = sum / w;
            sum += a[row + clamp(x + rad + 1, 0, N - 1)] - a[row + clamp(x - rad, 0, N - 1)];
          }
        }
        for (let x = 0; x < N; x++) {
          let sum = 0;
          for (let dy = -rad; dy <= rad; dy++) sum += b[clamp(dy, 0, N - 1) * N + x];
          for (let y = 0; y < N; y++) {
            a[y * N + x] = sum / w;
            sum += b[clamp(y + rad + 1, 0, N - 1) * N + x] - b[clamp(y - rad, 0, N - 1) * N + x];
          }
        }
      }
      return a;
    };
    const tight = boxBlur(base, 2, 3), broad = boxBlur(base, 6, 3);
    const out = ctx.createImageData(N, N), od = out.data;
    for (let i = 0; i < N * N; i++) {
      od[i * 4] = clamp(tight[i] * 255, 0, 255) | 0;
      od[i * 4 + 1] = clamp(broad[i] * 255, 0, 255) | 0;
      od[i * 4 + 2] = (base[i] * 255) | 0;
      od[i * 4 + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
    return t;
  };
  const waterDepthTex = makeWaterDepthTex();
  const waterU = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5) },
    uSunCol: { value: C([255, 250, 238]) },
    uSkyTop: { value: C([72, 134, 214]) },
    uSkyHor: { value: C([184, 214, 236]) },
    uMoonDir: { value: new THREE.Vector3(-0.35, 0.44, -0.82).normalize() },
    uNight: { value: 0 },
    uDepthMap: { value: waterDepthTex },
    uDepthRect: { value: new THREE.Vector4(WD.x0, WD.z0, 1 / WD.span, 1 / WD.span) }
  };
  const enhanceWater = (mat, useDepth) => {
    const uFlag = { value: useDepth ? 1.0 : 0.0 };
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, waterU, { uUseDepth: uFlag });
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', [
          '#include <common>',
          'varying vec3 vWPos;',
          'uniform float uTime, uNight, uUseDepth;',
          'uniform vec3 uSunDir, uSunCol, uSkyTop, uSkyHor, uMoonDir;',
          'uniform sampler2D uDepthMap;',
          'uniform vec4 uDepthRect;'
        ].join('\n'))
        .replace('#include <color_fragment>', [
          '#include <color_fragment>',
          'vec2 wDUv = (vWPos.xz - uDepthRect.xy) * uDepthRect.zw;',
          'float wInD = uUseDepth * step(0.01, wDUv.x) * step(wDUv.x, 0.99) * step(0.01, wDUv.y) * step(wDUv.y, 0.99);',
          'vec3 wDSmp = texture2D(uDepthMap, vec2(wDUv.x, 1.0 - wDUv.y)).rgb;',
          'float wShore = mix(0.88, smoothstep(0.42, 0.92, wDSmp.r), wInD);',
          'float wDepth = mix(0.76, smoothstep(0.45, 0.96, wDSmp.g), wInD);',
          'float wVar = 0.5 + 0.5 * sin(vWPos.x * 0.032 + vWPos.z * 0.021) * cos(vWPos.z * 0.027 - vWPos.x * 0.018);',
          'vec3 wShallow = vec3(0.072, 0.168, 0.142);',
          'vec3 wMidC = vec3(0.038, 0.122, 0.114);',
          'vec3 wDeepC = vec3(0.022, 0.084, 0.094);',
          'vec3 wCol = mix(wShallow, wMidC, smoothstep(0.0, 0.55, wDepth));',
          'wCol = mix(wCol, wDeepC, smoothstep(0.42, 1.0, wDepth));',
          'wCol *= mix(0.92, 1.08, wVar);',
          'wCol *= mix(0.66, 1.0, smoothstep(0.0, 0.55, wShore));',
          'diffuseColor.rgb = wCol;'
        ].join('\n'))
        .replace('#include <normal_fragment_maps>', [
          'float wCamDist = length(cameraPosition - vWPos);',
          'float wNear = 1.0 - smoothstep(45.0, 280.0, wCamDist);',
          'float wMidF = 1.0 - smoothstep(180.0, 950.0, wCamDist);',
          'vec2 wN1 = texture2D(normalMap, vWPos.xz * 0.075 + vec2(uTime * 0.014, uTime * 0.009)).xy * 2.0 - 1.0;',
          'vec2 wUv2 = mat2(0.819, -0.574, 0.574, 0.819) * (vWPos.xz * 0.185) + vec2(-uTime * 0.020, uTime * 0.015);',
          'vec2 wN2 = texture2D(normalMap, wUv2).xy * 2.0 - 1.0;',
          'vec2 wUv3 = mat2(0.891, 0.454, -0.454, 0.891) * (vWPos.xz * 0.44) + vec2(uTime * 0.028, -uTime * 0.022);',
          'vec2 wN3 = texture2D(normalMap, wUv3).xy * 2.0 - 1.0;',
          'vec2 wRip = (wN1 * 0.48 * wMidF + wN2 * 0.40 * wMidF + wN3 * 0.30 * wNear) * 0.48;',
          'vec3 wWorldN = normalize(vec3(wRip.x, 1.0, wRip.y));',
          'normal = normalize((viewMatrix * vec4(wWorldN, 0.0)).xyz);'
        ].join('\n'))
        .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', [
          'vec3 wView = normalize(cameraPosition - vWPos);',
          'float wNdotV = max(dot(wWorldN, wView), 0.02);',
          'float wFres = clamp(0.05 + 0.72 * pow(1.0 - wNdotV, 3.6), 0.05, 0.72);',
          'vec3 wReflDir = reflect(-wView, wWorldN);',
          'float wSkyK = pow(clamp(wReflDir.y * 1.15, 0.0, 1.0), 0.52);',
          'vec3 wSkyRefl = mix(uSkyHor, uSkyTop, wSkyK);',
          'float wWaveTone = clamp((wN1.x * 0.5 + wN2.y * 0.5) * (0.4 + 0.6 * wMidF), -1.0, 1.0);',
          'wSkyRefl *= 0.90 + 0.18 * wWaveTone;',
          'float wBankOcc = mix(0.46, 1.0, wShore);',
          'float wDayK = 1.0 - uNight * 0.75;',
          'float wLit = clamp(length(reflectedLight.directDiffuse) * 14.0, 0.0, 1.0);',
          'float wCaustic = pow(clamp(1.0 - abs(wN2.x + wN3.y) * 1.35, 0.0, 1.0), 4.0) * (1.0 - wDepth * 0.65) * wNear * wLit * wDayK;',
          'outgoingLight += vec3(0.036, 0.072, 0.062) * wCaustic;',
          'outgoingLight = mix(outgoingLight, wSkyRefl * (0.72 + 0.14 * wDayK), wFres * 0.56 * wBankOcc);',
          'vec3 wLDir = normalize(uNight > 0.5 ? uMoonDir : uSunDir);',
          'float wLVis = smoothstep(-0.02, 0.12, wLDir.y);',
          'vec3 wH = normalize(wLDir + wView);',
          'float wNdotH = max(dot(wWorldN, wH), 0.0);',
          'vec3 wSpecCol = mix(uSunCol, vec3(0.62, 0.74, 0.96), uNight);',
          'float wSpark = pow(wNdotH, 68.0) * 0.24 + pow(wNdotH, 320.0) * 1.25 * (0.35 + 0.65 * wMidF);',
          'outgoingLight += wSpecCol * wSpark * wLVis * wLit * (0.35 + 0.65 * wBankOcc);',
          'float wEdgeGlint = (1.0 - smoothstep(0.0, 0.20, wShore)) * (0.022 + 0.022 * clamp(wN2.x * 0.5 + 0.5, 0.0, 1.0)) * wDayK * wInD;',
          'outgoingLight += vec3(0.54, 0.70, 0.66) * wEdgeGlint;',
          'gl_FragColor = vec4( outgoingLight, diffuseColor.a );'
        ].join('\n'));
    };
    mat.customProgramCacheKey = () => useDepth ? 'campus_water_v2' : 'flat_water_v2';
  };
  const waterMat = new THREE.MeshStandardMaterial({ color: C([52, 108, 96]), roughness: 0.16, metalness: 0.04, normalMap: wn, normalScale: new THREE.Vector2(0.28, 0.28), envMapIntensity: 0.9 });
  waterMat.userData.keepEnv = true;
  enhanceWater(waterMat, true);
  dyn.waterMat = waterMat; dyn.waterNormal = wn; dyn.waterUniforms = waterU;
  const WG = new Geo(), BG = new Geo(true), OG = new Geo(true), yW = -1.1;                // OG: the dark culvert mouths, laid on the headwalls
  const bankSub = C([66, 74, 68]), bankWet = C([106, 106, 98]), bankDry = C([154, 150, 140]), bankCap = C([184, 180, 172]);
  for (const h of holesRaw) {
    const t2 = THREE.ShapeUtils.triangulateShape(h.map(V2), []);
    const base = WG.count, nrm = [0, 1, 0];
    for (const p of h) WG._v([p[0], yW, p[1]], nrm, p[0] / 14, p[1] / 14);
    for (const t of t2) {
      const a = h[t[0]], b = h[t[1]], c = h[t[2]], cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (cross > 0) WG.i.push(base + t[0], base + t[2], base + t[1]); else WG.i.push(base + t[0], base + t[1], base + t[2]);
    }
  }
  for (const h of shores) {
    // layered bank walls facing the water: submerged dark stone -> damp wet waterline -> dry weathered stone -> granite rim
    let area = 0; for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const tiers = [[yW - 0.4, yW + 0.02, bankSub], [yW + 0.02, yW + 0.34, bankWet], [yW + 0.34, -0.10, bankDry], [-0.10, 0, bankCap]];
    for (let i = 0; i < h.length; i++) {
      const a = h[i], b = h[(i + 1) % h.length];
      for (const [ya, yb, col] of tiers) {
        if (area > 0) BG.wall(a[0], a[1], b[0], b[1], ya, yb, 0, 1, 0, 1, col); else BG.wall(b[0], b[1], a[0], a[1], ya, yb, 0, 1, 0, 1, col);
      }
    }
  }
  /* the river ends at 金达南路: concrete culvert headwalls with a dark opening where the campus river and the north river go
     under the road (Esri imagery), and where the north river comes out again on the far side */
  const culvert = (a, b, y0, y1, o0, o1) => {
    const con = C([168, 166, 160]), dark = C([22, 26, 26]), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L;
    for (const s of [1, -1]) {
      const ox = nx * 0.2 * s, oz = nz * 0.2 * s;
      if (s > 0) BG.wall(a[0] + ox, a[1] + oz, b[0] + ox, b[1] + oz, y0, y1, 0, 1, 0, 1, con); else BG.wall(b[0] + ox, b[1] + oz, a[0] + ox, a[1] + oz, y0, y1, 0, 1, 0, 1, con);
    }
    BG.quad([a[0] + nx * 0.2, y1, a[1] + nz * 0.2], [b[0] + nx * 0.2, y1, b[1] + nz * 0.2], [b[0] - nx * 0.2, y1, b[1] - nz * 0.2], [a[0] - nx * 0.2, y1, a[1] - nz * 0.2], null, con);
    const p0 = [lerp(a[0], b[0], 0.22), lerp(a[1], b[1], 0.22)], p1 = [lerp(a[0], b[0], 0.78), lerp(a[1], b[1], 0.78)];
    for (const s of [1, -1]) {
      const ox = nx * 0.23 * s, oz = nz * 0.23 * s;
      if (s > 0) OG.wall(p0[0] + ox, p0[1] + oz, p1[0] + ox, p1[1] + oz, o0, o1, 0, 1, 0, 1, dark); else OG.wall(p1[0] + ox, p1[1] + oz, p0[0] + ox, p0[1] + oz, o0, o1, 0, 1, 0, 1, dark);
    }
  };
  culvert([281, 97], [293, 82], yW - 0.4, 0.45, yW + 0.02, -0.3);
  culvert([486.5, -170.4], [479.5, -161.5], yW - 0.4, 0.45, yW + 0.02, -0.3);
  const wm = WG.mesh(waterMat, { cast: false }); scene.add(wm);
  /* the canals beyond the campus: one water surface laid just over the ground and carried across the edge of the detailed square,
     framed by a strip of stone bank (kept out of negative polygonOffset so horizontal bands never lift over buildings or bridges) */
  const FG = new Geo(), FBG = new Geo(true), bankBand = C([146, 142, 130]), yF = 0.09, yB = 0.05, flatMat = waterMat.clone();
  flatMat.userData.keepEnv = true;
  enhanceWater(flatMat, false);
  const MX0 = MID.x0, MZ0 = MID.z0, MX1 = MID.x0 + MID.span, MZ1 = MID.z0 + MID.span;
  for (let pi = 0; pi < FLAT_WATER.length; pi++) {
    const P = clipPoly(FLAT_WATER[pi], MX0, MZ0, MX1, MZ1);
    if (P.length < 3) continue;
    const t2 = THREE.ShapeUtils.triangulateShape(P.map(V2), []), base = FG.count;
    for (const p of P) FG._v([p[0], yF, p[1]], [0, 1, 0], p[0] / 14, p[1] / 14);
    for (const t of t2) {
      const a = P[t[0]], b = P[t[1]], c = P[t[2]], cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (cross > 0) FG.i.push(base + t[0], base + t[2], base + t[1]); else FG.i.push(base + t[0], base + t[1], base + t[2]);
    }
    let area = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const onEdge = (a, b) => (Math.abs(a[0] - b[0]) < 1e-6 && (Math.abs(a[0] - MX0) < 1e-6 || Math.abs(a[0] - MX1) < 1e-6)) || (Math.abs(a[1] - b[1]) < 1e-6 && (Math.abs(a[1] - MZ0) < 1e-6 || Math.abs(a[1] - MZ1) < 1e-6));
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      if (L < 0.05 || onEdge(a, b)) continue;
      const s = area > 0 ? 1 : -1, ox = dz / L * 1.6 * s, oz = -dx / L * 1.6 * s;                      // outward, 1.6 m wide bank
      const mx = (a[0] + b[0]) / 2 + ox * 0.5, mz = (a[1] + b[1]) / 2 + oz * 0.5;
      let inOther = false; for (let pj = 0; pj < FLAT_WATER.length; pj++) if (pj !== pi && inPoly(mx, mz, FLAT_WATER[pj])) { inOther = true; break; }
      if (inOther) continue;                                                                             // skip bank strip across canal junctions
      if (area > 0) FBG.quad([a[0], yB, a[1]], [b[0], yB, b[1]], [b[0] + ox, yB, b[1] + oz], [a[0] + ox, yB, a[1] + oz], null, bankBand);
      else FBG.quad([a[0], yB, a[1]], [a[0] + ox, yB, a[1] + oz], [b[0] + ox, yB, b[1] + oz], [b[0], yB, b[1]], null, bankBand);
    }
  }
  const flatMesh = FG.mesh(flatMat, { cast: false }); scene.add(flatMesh);
  culvert([508 - 4.5 * 0.562, -147 + 4.5 * 0.828], [508 + 4.5 * 0.562, -147 - 4.5 * 0.828], -0.3, 0.75, 0.09, 0.55);   // the north river's outfall east of the road
  const bankMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  scene.add(BG.mesh(bankMat, { cast: false }));
  scene.add(FBG.mesh(bankMat, { cast: false }));
  const mouthMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -0.5, polygonOffsetUnits: -4 });
  scene.add(OG.mesh(mouthMat, { cast: false }));
  return { IN, MID, OUT };
}
