/* ---------- ground: painted map textures, water bodies, banks ---------- */
const ROT = Math.atan2(196, 257);                 // street-grid direction of the district (~37°)
const BOULEVARDS = [
  { name: '下应南路', c: [[-1440, 1250], [-814, 536], [-662, 366], [-510, 188], [-281, -79], [164, -599], [232, -690], [620, -1220]], sep: 26.8, hw: 6, median: true },
  { name: '日丽东路', c: [[-285, -90], [-273, -81], [-16, 115], [165, 250], [192, 272]], sep: 16, hw: 4.6, median: true },
  { name: '金达南路', c: [[-760, 1480], [-333, 927], [-183, 735], [-50, 557], [170, 263], [178, 252], [385, -14], [710, -440], [747, -488], [1130, -1000]], sep: 24, hw: 6.6, median: true },
  { name: '首南东路', c: [[-420, -960], [215, -680], [310, -645], [444, -578], [593, -507], [711, -454], [860, -378], [950, -338], [1058, -268], [1230, -152], [1440, -12], [2400, 560]], sep: 12, hw: 5.4, median: true },
  { name: 'east', c: [[377, -13], [544, 115], [688, 226], [833, 333], [975, 440], [1900, 1140]], sep: 14, hw: 4.6, median: true },
  { name: '立德路', c: [[-1100, -290], [-520, 179], [-234, 409], [-45, 562], [640, 1100]], sep: 0, hw: 5.2 },
  { name: 'canal-w', c: [[-1200, -880], [-784, -509], [-631, -368], [-476, -243], [-409, -188], [-354, -139], [-291, -88]], sep: 0, hw: 4.2 },
  { name: 'bank-w', c: [[-841, 448], [-627, 236], [-484, 68], [-347, -132]], sep: 0, hw: 3.6 }
];
/* water bodies (x,z). The pond, garden pond and river through the campus form one polygon. */
const WATER_CAMPUS = [[-49, -127.5], [81, -127.5], [81, -112], [58, -112], [58, -59.5], [131, -59.5], [131, 24], [190, 26], [266, 88], [277, 75], [229, 34], [221, 17], [149, 16],
[149, -72], [152, -72], [152, -112], [131, -112], [131, -101], [141, -101], [141, -90.5], [90, -90.5], [90, -101], [95, -101], [95, -112], [87, -112], [87, -156], [80, -158], [70, -162], [63, -167], [57, -172],
[50, -174.5], [41, -174], [29, -172.5], [16, -171], [4, -172.5], [-9, -176], [-24, -184], [-43.7, -197], [-75.9, -228.5], [-99.8, -250], [-107, -233], [-44.3, -178.5], [-40.5, -172], [-38.4, -164.8], [-38.3, -158.4], [-39.8, -151.1], [-43.3, -143.5], [-47.4, -138.7], [-49.6, -134]];
const WATER_ARM = [[-141, -285], [-160, -293.8], [-171.5, -306.5], [-181, -318], [-192, -309], [-169.2, -292.9], [-150, -275.5]];
const WATER_NE = [[72, -443.5], [192.6, -363.5], [414.2, -215.7], [454.2, -188.6], [470, -181.5], [463, -172.6], [352.6, -243.3], [224.5, -326.7], [87.8, -415.3], [72, -425.6]];
const WATER_BIG = [[-1700, 1330], [-881, 483], [-715, 321], [-550, 130], [-455, 5], [-342, -159], [-207, -320], [-62, -500], [108, -712], [197, -828], [292, -940], [640, -1330], [560, -1390], [218, -988], [175, -883], [-108, -537], [-292, -306], [-394, -193], [-464, -93], [-552, 50], [-716, 242], [-926, 454], [-1760, 1270]];
const WATER_SW = [[-455, 5], [-428, 29], [-386, 64], [-333, 89], [-297, 106], [-236, 140], [-156, 197], [-127, 218], [-126, 231], [-186, 314], [-184, 321], [-120, 370], [-9, 456], [40, 492], [31, 502], [-58, 435], [-141, 371], [-198, 324], [-200, 312], [-192, 298], [-138, 227], [-139, 221], [-207, 173], [-257, 139], [-289, 120], [-335, 99], [-370, 88], [-426, 47], [-462, 13]];
const WATER_SE = [[-78, 1179], [-17, 1107], [34, 1038], [270, 727], [376, 587], [585, 309], [635, 244], [646, 252], [291, 724], [120, 948], [-55, 1184]];
/* car park and the open lot north-east of it, traced from satellite imagery after a student's markings; the car park polygon
   includes the lane to its vehicle entrance on 金达南路 */
const PARKING = [[53.5, 134.5], [75, 114.5], [86, 108], [99.5, 97], [107, 86.5], [109, 75], [115.5, 70], [132, 58.5], [171.5, 86], [169.5, 91], [154, 121.5],
  [198.5, 159], [241.5, 122], [246.5, 127], [203.5, 163.5], [163, 215], [143.5, 215.5]];
const WILDLOT = [[132, 58.5], [162, 29], [190, 26.5], [266, 88.5], [270, 97], [241.5, 122], [198.5, 159], [154, 121.5], [169.5, 91], [171.5, 86]];
const CAMPUS_EDGE = [[-241, -84], [-200, -50], [-21, 100], [10, 116], [48, 86], [120, 55], [196, 28], [280, 96], [468, -143], [440, -168], [70, -420], [-5, -428], [-178, -322], [-236, -110]];
const TRACK = { cx: 332.5, cz: -140.4, R: 48, r: 36.2, half: 40.5 };           // 400 m track, long axis north–south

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
  const lawn = 'rgb(104,168,62)', turf = 'rgb(82,132,62)', water = 'rgb(74,116,104)';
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
    for (const [x, z, r] of [[2500, 900, 900], [3100, 200, 800], [2300, 1900, 1000], [3200, -900, 700], [900, 2900, 900], [-2600, 2400, 800]]) {
      const g = ctx.createRadialGradient(x, z, r * 0.2, x, z, r); g.addColorStop(0, 'rgba(78,116,72,0.95)'); g.addColorStop(1, 'rgba(78,116,72,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, z, r, 0, TAU); ctx.fill();
    }
  }
  /* riverside park strip between the big canal and 下应南路 */
  strokeLine(ctx, [[-640, 330], [-480, 130], [-330, -100], [-215, -270], [-70, -450], [90, -640]], 96, 'rgb(104,142,82)');
  /* neighbouring compounds */
  fillPoly(ctx, [[-108, -537], [-292, -306], [-394, -193], [-464, -93], [-560, -160], [-700, -420], [-520, -700], [-260, -700]], 'rgb(150,152,142)');     // villa district
  fillPoly(ctx, [[75, -470], [470, -205], [560, -330], [640, -420], [430, -560], [240, -650]], 'rgb(158,160,150)');                                       // 洋江水岸
  fillPoly(ctx, [[-98, 150], [20, 240], [150, 340], [60, 470], [-226, 260]], 'rgb(156,158,150)');                                                          // south towers
  /* water painted flat (the detailed level cuts real holes on top of this) */
  for (const w of [WATER_BIG, WATER_SW, WATER_SE, WATER_NE, WATER_ARM, WATER_CAMPUS]) { fillPoly(ctx, w, water); }
  if (level >= 1) { ctx.lineWidth = 3; ctx.strokeStyle = 'rgb(120,128,112)'; tracePoly(ctx, WATER_BIG); ctx.stroke(); }

  /* ---- campus ground ---- */
  fillPoly(ctx, CAMPUS_EDGE, 'rgb(86,128,70)');
  fillPoly(ctx, [[-105, -432], [-5, -428], [70, -420], [166, -360], [166, -160], [100, -160], [100, -230], [-20, -230], [-60, -260], [-105, -330]], 'rgb(88,130,72)');   // 蓝青
  fillPoly(ctx, WILDLOT, 'rgb(98,148,64)');
  fillPoly(ctx, PARKING, 'rgb(202,200,192)');
  if (level === 0) {
    // wild lot mottling
    ctx.save(); tracePoly(ctx, WILDLOT); ctx.clip();
    for (let k = 0; k < 900; k++) { ctx.fillStyle = 'rgba(' + (70 + rng() * 60 | 0) + ',' + (120 + rng() * 50 | 0) + ',' + (48 + rng() * 30 | 0) + ',0.5)'; ctx.beginPath(); ctx.arc(110 + rng() * 180, 20 + rng() * 135, 1 + rng() * 3.5, 0, TAU); ctx.fill(); }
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
  /* paved areas (L0/L1) */
  const paved = [
    [-47, -48, 36, -40], [-45, 40, 43, 61], [-27, 58, 29, 112], [-58.6, 20, -30.5, 33], [-30.5, -40, -16.5, 40], [17.5, -40, 36.5, 40],
    [36, -48, 43, 50], [115, -48, 127, 68], [28, 61, 120, 69.5], [149, -47, 160, 13], [153, -47.5, 312, -40], [160, -53, 226, -46.5], [160, -116, 168, -50], [219, -116, 232, -46], [224, -232, 232, -46],
    [100, -210, 224, -128], [95, -122, 131, -101], [90, -101, 141, -90.5], [115, -61.6, 131, -53.1], [149, -61.6, 168, -53.1], [115, -53.1, 127.5, -46.4], [-49, -127.5, 97, -117.5], [-47, -117.5, 33, -94], [-66, -118, -47, -106], [93, -236, 100, -117], [160, 14, 300, 18.5], [293, -48, 346, 12],
    [271, -230, 285, -50], [381, -202, 403.5, -64], [-146.8, -50.3, -75, -46], [-62.5, -131, -47, -118], [-62, -48, -47, -30], [-148, -182, -60, -176.5],
    [-110, -48, -60, -42], [-123, -11, -94, -6.5], [100, -128, 168, -116], [232, -216, 271, -212], [311, -52, 346, -40]
  ];
  for (const p of paved) R(ctx, p[0], p[1], p[2], p[3], pave);
  if (level === 0) {
    // stone banding on the two plazas
    ctx.fillStyle = paveDark;
    for (let z = 62; z < 112; z += 7) ctx.fillRect(-27, z + 3.5, 56, 3.5);
    for (let x = -47; x < 36; x += 6) ctx.fillRect(x + 3, -48, 3, 8);
    for (let x = -45; x < 43; x += 7) ctx.fillRect(x + 3.5, 40, 3.5, 21);
    // gate driveway
    strokeLine(ctx, [[22, 118], [26, 100], [31, 82], [40, 70], [60, 66], [121, 65]], 7, 'rgb(120,122,126)');
    // from the south gate round the teaching comb, over the road bridge, past the sports halls and out through the 东门
    strokeLine(ctx, [[121, 66], [121, -42.5], [160, -42.5], [176, -44], [330, -44], [343, -41.6], [350, -38.8], [366, -26.6]], 6.5, 'rgb(128,130,134)');
    strokeLine(ctx, [[36.5, -39], [104, -39], [117, -41.2], [127.5, -42.5]], 6.5, 'rgb(120,122,126)');       // campus road through the comb, under the gallery and the spine
    // walk-throughs of the teaching comb: from the lawn-side path through the west gallery, across each courtyard, out through the spine
    strokeLine(ctx, [[36.5, 6], [98, 6], [104, 1], [121, 0]], 3, pave); strokeLine(ctx, [[36.5, 43], [99, 43], [104, 37], [121, 36]], 3, pave);
    // stone forecourt of the 行政楼
    R(ctx, -58.6, 20, -30.5, 33, 'rgb(204,200,190)'); ctx.fillStyle = paveDark; for (let x = -58.6; x < -32; x += 4.4) ctx.fillRect(x + 2.2, 20, 2.2, 13);
    // small garden beds between the road to the 东门 and the track
    for (let k = 0; k < 6; k++) { R(ctx, 282 + k * 5.3, -56.2, 286.2 + k * 5.3, -48.6, 'rgb(122,98,76)'); R(ctx, 282.5 + k * 5.3, -55.7, 285.7 + k * 5.3, -49.1, 'rgb(96,140,74)'); }
    strokeLine(ctx, [[228, -46], [228, -228]], 6, 'rgb(128,130,134)');
    strokeLine(ctx, [[96.5, -120], [96.5, -234]], 5, 'rgb(128,130,134)');
  }
  /* lawns */
  const lawns = [[-15.5, -40, 17, 39.5], [-12, 61.5, 18, 91], [-135, -46, -124, -27], [-106, -46, -62, -26], [-90, -24, -62, -8], [-186.4, -100.8, -156.2, -52], [-186.4, -152, -156.2, -124.6], [-158.6, -122.4, -156.2, -101], [60, -236, 92, -188],
  [100, -128, 150, -118], [176, -128, 219, -117], [398, -210, 440, -188], [300, -250, 390, -232], [60, 72, 112, 100], [-60, -30, -46, -8]];
  for (const p of lawns) R(ctx, p[0], p[1], p[2], p[3], lawn);
  if (level === 0) {
    // mowing stripes on the main lawn
    for (let z = -40; z < 39.5; z += 8) { ctx.fillStyle = 'rgba(140,200,80,0.16)'; ctx.fillRect(-15.5, z, 32.5, 4); }
    /* west garden, as filmed in 2024-09 and in spring 2026: the campus road runs past the 课间物语 terraces and under the tail of the middle bar;
       west of it the rapeseed field and the fenced vegetable plot lie between brick paths, the capsule's pad at the foot of the tail */
    const cRoad = 'rgb(126,128,132)', brickP = 'rgb(170,112,96)', pale = 'rgb(198,194,186)', rape = 'rgb(168,176,60)';
    strokeLine(ctx, [[-153, -182], [-153, -126], [-153.4, -110], [-153.4, -64], [-151.5, -53], [-146, -48.2]], 5.2, cRoad);
    /* the avenue (2024-09 fly-over; route marked by a student): from the road in front of 课间物语 through the 回廊, between the two
       rings of the 科教中心, then along the pond to the bridge: stone quay, a walk beside the tree row, long shallow steps */
    strokeLine(ctx, [[-153.4, -112], [-62, -112]], 4.6, cRoad);
    R(ctx, -60.5, -114, -56.5, -110, brickP);
    R(ctx, -47, -127.5, 77, -123.6, 'rgb(208,204,194)');
    ctx.fillStyle = paveDark; for (let z = -116; z < -100.5; z += 1.7) ctx.fillRect(-41, z, 72, 0.75);
    strokeLine(ctx, [[-62, -112], [-52, -113.5], [-45, -118.6], [70, -118.6], [77.5, -121.2]], 3.6, 'rgb(162,160,154)');
    R(ctx, -169.2, -102.2, -161.2, -96.2, pale);                                               // the capsule's pad
    R(ctx, -188.4, -124.3, -186.6, -70, brickP); R(ctx, -188.4, -124.3, -156, -122.6, brickP); R(ctx, -194, -102.6, -173.8, -101.2, brickP);
    R(ctx, -173.8, -124.3, -172.3, -96.4, pale);
    R(ctx, -185.4, -121.8, -174.4, -102.8, 'rgb(126,102,80)');                                 // soil of the fenced plot
    for (const q of [[-171.4, -121.6, -158.8, -102.9], [-163.4, -141.4, -157.6, -125.2], [-171.4, -132.8, -163.4, -125.2]]) R(ctx, q[0], q[1], q[2], q[3], rape);
    // the road from the pond bridge through the dormitory gate to the courts
    R(ctx, 150.5, -131.6, 167.4, -116, pave); R(ctx, 157.5, -120.7, 167.4, -116, 'rgb(176,128,112)');     // forecourt of the 小卖部; brick paving by the canteen corner
    strokeLine(ctx, [[90.5, -121.3], [104, -122], [128, -122.85], [228, -122.85]], 4.2, cRoad);
    // curved terrace path around the lecture hall
    ctx.beginPath(); ctx.arc(-62.5, -152.3, 20.2, -1.3, 1.5); ctx.lineWidth = 7.7; ctx.strokeStyle = 'rgb(128,76,68)'; ctx.stroke();          // timber deck of the 演播厅
    ctx.lineWidth = 0.18; ctx.strokeStyle = 'rgba(70,36,32,0.5)'; for (let rr = 17; rr < 24; rr += 1) { ctx.beginPath(); ctx.arc(-62.5, -152.3, rr, -1.3, 1.5); ctx.stroke(); }
  }
  /* sports: main track & field */
  (function () {
    const T = TRACK;
    const oval = (rad, half) => { ctx.beginPath(); ctx.arc(T.cx, T.cz - half, rad, Math.PI, 0); ctx.lineTo(T.cx + rad, T.cz + half); ctx.arc(T.cx, T.cz + half, rad, 0, Math.PI); ctx.closePath(); };
    R(ctx, T.cx - 52, T.cz - 93, T.cx + 52, T.cz + 93, 'rgb(72,150,112)');
    oval(T.R, T.half); ctx.fillStyle = 'rgb(54,100,192)'; ctx.fill();
    oval(T.r, T.half); ctx.fillStyle = 'rgb(66,150,116)'; ctx.fill();
    R(ctx, 298, -194.5, 364.5, -86, 'rgb(106,146,70)');
    if (level === 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(298, -194.5, 66.5, 108.5); ctx.clip();
      for (let k = 0; k < 420; k++) {
        ctx.fillStyle = 'rgba(' + (96 + rng() * 50 | 0) + ',' + (132 + rng() * 34 | 0) + ',' + (58 + rng() * 26 | 0) + ',0.22)';
        ctx.beginPath(); ctx.ellipse(298 + rng() * 66.5, -194.5 + rng() * 108.5, 2 + rng() * 6, 1.5 + rng() * 4, rng() * 3, 0, TAU); ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 0.28;
      for (let l = 0; l <= 8; l++) { oval(T.r + 0.6 + l * 1.3, T.half); ctx.stroke(); }
    }
  })();
  /* east of the track (2026-09-28 nadir still): green rubber apron with two long-jump runways and their sand pits, and the blue
     lanes of the 风雨跑道 under its canopy */
  R(ctx, 380.5, -202, 389.5, -64, 'rgb(72,150,112)'); R(ctx, 389.5, -200, 402, -66, 'rgb(54,100,192)');
  if (level === 0) {
    R(ctx, 383.3, -190, 386.1, -143, 'rgb(58,104,190)'); R(ctx, 383.3, -117, 386.1, -70, 'rgb(58,104,190)');
    R(ctx, 382.7, -197, 386.7, -190, 'rgb(206,184,138)'); R(ctx, 382.7, -70, 386.7, -63.5, 'rgb(206,184,138)');
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let l = 0; l <= 8; l++) ctx.fillRect(390.5 + l * 1.3, -199.4, 0.14, 132.8);
    for (const z of [-190, -143, -117, -70]) ctx.fillRect(383.3, z - 0.07, 2.8, 0.14);
  }
  /* courts */
  const bball = (x0, z0, x1, z1) => {
    R(ctx, x0, z0, x1, z1, 'rgb(150,204,160)');
    if (level !== 0) return;
    const cx = (x0 + x1) / 2, w = 15, l = Math.min(28, z1 - z0 - 2), a = cx - w / 2, zc = (z0 + z1) / 2, t = zc - l / 2, b = zc + l / 2;
    R(ctx, a, t, a + w, b, 'rgb(168,214,172)');
    R(ctx, cx - 2.45, t, cx + 2.45, t + 5.8, 'rgb(74,104,176)'); R(ctx, cx - 2.45, b - 5.8, cx + 2.45, b, 'rgb(74,104,176)');
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.22; ctx.strokeRect(a, t, w, l);
    ctx.beginPath(); ctx.moveTo(a, zc); ctx.lineTo(a + w, zc); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, zc, 1.8, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, t + 1.6, 6.75, 0.12, Math.PI - 0.12); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, b - 1.6, 6.75, Math.PI + 0.12, -0.12); ctx.stroke();
  };
  const tennis = (x0, z0, x1, z1, alongZ) => {
    R(ctx, x0, z0, x1, z1, 'rgb(64,138,104)');
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hw = alongZ ? 5.5 : 11.9, hl = alongZ ? 11.9 : 5.5;
    R(ctx, cx - hw, cz - hl, cx + hw, cz + hl, 'rgb(62,104,186)');
    if (level !== 0) return;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 0.2; ctx.strokeRect(cx - hw, cz - hl, hw * 2, hl * 2);
    ctx.beginPath(); if (alongZ) { ctx.moveTo(cx - hw, cz); ctx.lineTo(cx + hw, cz); ctx.moveTo(cx, cz - 6.4); ctx.lineTo(cx, cz + 6.4); } else { ctx.moveTo(cx, cz - hl); ctx.lineTo(cx, cz + hl); ctx.moveTo(cx - 6.4, cz); ctx.lineTo(cx + 6.4, cz); } ctx.stroke();
  };
  R(ctx, 232, -212, 271, -50, 'rgb(96,170,128)');
  tennis(234.7, -210.5, 253, -182, true); tennis(253, -210.5, 270.2, -182, true);
  for (const z of [[-176, -144], [-143, -112.5], [-112, -82], [-81.5, -51.2]]) { bball(234.8, z[0], 253.1, z[1]); bball(253.1, z[0], 270.3, z[1]); }
  // east of the 风雨跑道 (satellite imagery marked by a student): two tennis courts and a small football pitch, two more courts beyond
  R(ctx, 403.5, -183, 423, -96.5, 'rgb(64,138,104)'); R(ctx, 423, -169, 440, -111, 'rgb(64,138,104)');
  tennis(404, -147.5, 422.5, -123, true); tennis(404, -122, 422.5, -97.5, true); tennis(423.5, -168, 439.5, -141.5, true); tennis(423.5, -139, 439.5, -112.5, true);
  R(ctx, 404.5, -181.5, 422, -151.5, 'rgb(84,160,90)');
  if (level === 0) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 0.2; ctx.strokeRect(405.5, -180.5, 15.5, 28); ctx.beginPath(); ctx.moveTo(405.5, -166.5); ctx.lineTo(421, -166.5); ctx.stroke(); ctx.beginPath(); ctx.arc(413.25, -166.5, 3, 0, TAU); ctx.stroke(); }
  // 蓝青 track and courts
  ctx.beginPath(); ctx.arc(132.5, -335, 30, Math.PI, 0); ctx.lineTo(162.5, -286); ctx.arc(132.5, -286, 30, 0, Math.PI); ctx.closePath(); ctx.fillStyle = 'rgb(58,96,184)'; ctx.fill();
  R(ctx, 94, -392, 102, -256, 'rgb(58,96,184)');
  ctx.beginPath(); ctx.arc(132.5, -335, 22, Math.PI, 0); ctx.lineTo(154.5, -286); ctx.arc(132.5, -286, 22, 0, Math.PI); ctx.closePath(); ctx.fillStyle = 'rgb(76,170,150)'; ctx.fill();
  R(ctx, 100.8, -250.7, 162.6, -233.3, 'rgb(96,190,158)');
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
  for (const [x, z, r] of [[-284, -86, 30], [182, 262, 34], [379, -14, 25], [222, -688, 34], [713, -448, 34]]) { ctx.fillStyle = asphalt; ctx.beginPath(); ctx.arc(x, z, r, 0, TAU); ctx.fill(); }
  if (level === 0) {
    const zebra = (x, z, ang, len, wid) => { ctx.save(); ctx.translate(x, z); ctx.rotate(ang); ctx.fillStyle = 'rgba(255,255,255,0.88)'; for (let s = -len / 2; s < len / 2; s += 1.1) ctx.fillRect(s, -wid / 2, 0.55, wid); ctx.restore(); };
    zebra(8, 131, ROT, 26, 5);                                // in front of the main gate
    zebra(-153.4, -79.5, 0, 5.2, 3);                          // south of the tail of the middle bar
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
  const m = 1.5, holesRaw = [WATER_CAMPUS, WATER_NE, WATER_ARM, clipPoly(WATER_BIG, IN.x0 + m, IN.z0 + m, IN.x0 + IN.span - m, IN.z0 + IN.span - m), clipPoly(WATER_SW, IN.x0 + m, IN.z0 + m, IN.x0 + IN.span - m, IN.z0 + IN.span - m)].filter(h => h.length > 2);
  const V2 = p => new THREE.Vector2(p[0], p[1]);
  const contour = [[IN.x0, IN.z0], [IN.x0 + IN.span, IN.z0], [IN.x0 + IN.span, IN.z0 + IN.span], [IN.x0, IN.z0 + IN.span]];
  const all = contour.concat(...holesRaw), tris = THREE.ShapeUtils.triangulateShape(contour.map(V2), holesRaw.map(h => h.map(V2)));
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
  // frames for the two outer levels
  const frame = (L, hole, tex, y) => {
    const G = new Geo(), u = x => (x - L.x0) / L.span, v = z => 1 - (z - L.z0) / L.span;
    const q = (x0, z0, x1, z1) => G.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [u(x0), v(z1), u(x1), v(z1), u(x1), v(z0), u(x0), v(z0)]);
    const X0 = L.x0, X1 = L.x0 + L.span, Z0 = L.z0, Z1 = L.z0 + L.span, hx0 = hole.x0, hx1 = hole.x0 + hole.span, hz0 = hole.z0, hz1 = hole.z0 + hole.span;
    q(X0, Z0, X1, hz0); q(X0, hz1, X1, Z1); q(X0, hz0, hx0, hz1); q(hx1, hz0, X1, hz1);
    const me = G.mesh(mk(tex), { cast: false }); scene.add(me); return me;
  };
  frame(MID, IN, tex1, -0.02); frame(OUT, MID, tex2, -0.04);
  /* water */
  const wn = texWaterNormal(); wn.repeat.set(1, 1);
  const waterMat = new THREE.MeshStandardMaterial({ color: C([74, 138, 118]), roughness: 0.36, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.22, 0.22), envMapIntensity: 0.6 });
  waterMat.userData.keepEnv = true;
  dyn.waterMat = waterMat; dyn.waterNormal = wn;
  const WG = new Geo(), BG = new Geo(true), bankCol = C([150, 144, 130]), yW = -1.1;
  for (const h of holesRaw) {
    const t2 = THREE.ShapeUtils.triangulateShape(h.map(V2), []);
    const base = WG.count, nrm = [0, 1, 0];
    for (const p of h) WG._v([p[0], yW, p[1]], nrm, p[0] / 14, p[1] / 14);
    for (const t of t2) {
      const a = h[t[0]], b = h[t[1]], c = h[t[2]], cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (cross > 0) WG.i.push(base + t[0], base + t[2], base + t[1]); else WG.i.push(base + t[0], base + t[1], base + t[2]);
    }
    // bank walls facing the water
    let area = 0; for (let i = 0; i < h.length; i++) { const a = h[i], b = h[(i + 1) % h.length]; area += a[0] * b[1] - b[0] * a[1]; }
    for (let i = 0; i < h.length; i++) {
      const a = h[i], b = h[(i + 1) % h.length];
      if (area > 0) BG.wall(a[0], a[1], b[0], b[1], yW - 0.4, 0, 0, 1, 0, 1, bankCol); else BG.wall(b[0], b[1], a[0], a[1], yW - 0.4, 0, 0, 1, 0, 1, bankCol);
    }
  }
  const wm = WG.mesh(waterMat, { cast: false }); scene.add(wm);
  scene.add(BG.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), { cast: false }));
  return { IN, MID, OUT };
}
