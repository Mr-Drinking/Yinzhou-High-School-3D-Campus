/* ---------- procedural canvas textures ---------- */
const PAL = {
  brick: [164, 104, 86], brickLight: [180, 118, 98], brickDark: [124, 78, 64], mortar: [138, 90, 76],
  glassA: [30, 41, 54], glassB: [56, 74, 92], frame: [70, 74, 80],
  roof: [58, 62, 72], roofLight: [168, 164, 156], cap: [96, 88, 86],
  lit: [255, 216, 150], litCool: [226, 236, 255],
  salmon: [226, 174, 156], concrete: [190, 188, 182], stone: [204, 200, 190]
};
let MAX_ANISO = 4;
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function toTex(canvas, o) {
  o = o || {};
  const t = new THREE.CanvasTexture(canvas);
  if (o.repeat !== false) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  if (o.srgb !== false) t.encoding = THREE.sRGBEncoding;
  t.anisotropy = o.aniso || MAX_ANISO;
  return t;
}
/* height canvas (greyscale, white = out) -> tangent-space normal map */
function heightToNormal(hc, strength) {
  const w = hc.width, h = hc.height, src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h), octx = out.getContext('2d'), img = octx.createImageData(w, h), d = img.data;
  const H = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) / 255 * strength, dy = (H(x, y + 1) - H(x, y - 1)) / 255 * strength;
    const nx = -dx, ny = dy, l = Math.hypot(nx, ny, 1), i = (y * w + x) * 4;
    d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  octx.putImageData(img, 0, 0);
  return toTex(out, { srgb: false });
}
/* brick courses; bw/bh in px must divide the tile so the pattern wraps */
function paintBrick(ctx, x, y, w, h, base, rng, bw, bh, vary) {
  bw = bw || 16; bh = bh || 8; vary = vary === undefined ? 0.16 : vary;
  ctx.fillStyle = rgb(shade(base, -0.14)); ctx.fillRect(x, y, w, h);
  let row = Math.round(y / bh);
  for (let yy = y; yy < y + h - 0.01; yy += bh, row++) {
    const off = (row & 1) ? bw / 2 : 0;
    for (let xx = Math.floor((x - off) / bw) * bw + off; xx < x + w; xx += bw) {
      const a = Math.max(x, xx), b = Math.min(x + w, xx + bw - 1);
      if (b - a < 1) continue;
      ctx.fillStyle = rgb(shade(base, (rng() - 0.5) * vary));
      ctx.fillRect(a, yy, b - a, Math.min(bh - 1, y + h - yy));
    }
  }
}
function paintGlass(ctx, x, y, w, h, rng, tone) {
  const g = ctx.createLinearGradient(0, y, 0, y + h), k = (tone || 0) + (rng() - 0.5) * 0.25;
  g.addColorStop(0, rgb(shade(PAL.glassB, k))); g.addColorStop(1, rgb(shade(PAL.glassA, k)));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
/* A facade set: albedo + night-lights + height canvases drawn together */
function facadeSet(W, H) {
  const a = makeCanvas(W, H), e = makeCanvas(W, H), hc = makeCanvas(W, H);
  const s = { W, H, a: a.getContext('2d'), e: e.getContext('2d'), h: hc.getContext('2d'), ca: a, ce: e, ch: hc };
  s.e.fillStyle = '#000'; s.e.fillRect(0, 0, W, H);
  s.h.fillStyle = '#fff'; s.h.fillRect(0, 0, W, H);
  s.depth = (x, y, w, hh, v) => { s.h.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; s.h.fillRect(x, y, w, hh); };
  s.light = (x, y, w, hh, col, o) => { s.e.fillStyle = rgba(col, o); s.e.fillRect(x, y, w, hh); };
  s.done = (bump) => ({ map: toTex(a), emissiveMap: toTex(e), normalMap: heightToNormal(hc, bump || 2.2) });
  return s;
}

/* teaching / lab buildings: dense brick fins with recessed glazing. tile = 4 bays x 2 floors */
function texFin(seed, litRatio) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 128, fl = 256, sp = 76, fin = 36;
  for (let f = 0; f < 2; f++) {
    const y0 = S.H - (f + 1) * fl, yw = y0, hw = fl - sp;              // window zone on top, spandrel at bottom of the floor
    paintBrick(S.a, 0, y0 + hw, S.W, sp, PAL.brick, rng, 16, 4, 0.14); // spandrel
    for (let b = 0; b < 4; b++) {
      const gx = b * bay + fin / 2, gw = bay - fin;
      paintGlass(S.a, gx, yw, gw, hw, rng, 0);
      S.depth(gx, yw, gw, hw, 40);
      // blinds / curtain in some windows
      const r = rng();
      if (r < 0.3) { S.a.fillStyle = rgba([196, 190, 176], 0.55); S.a.fillRect(gx, yw, gw, hw * (0.25 + rng() * 0.45)); }
      // frame + mullions
      S.a.fillStyle = rgb(PAL.frame); S.a.fillRect(gx, yw + hw * 0.36, gw, 3); S.a.fillRect(gx + gw / 2 - 1, yw, 3, hw);
      // baked shadow: under the spandrel above and beside the fin
      let g = S.a.createLinearGradient(0, yw, 0, yw + 46); g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      S.a.fillStyle = g; S.a.fillRect(gx, yw, gw, 46);
      g = S.a.createLinearGradient(gx, 0, gx + 26, 0); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      S.a.fillStyle = g; S.a.fillRect(gx, yw, 26, hw);
      if (rng() < litRatio) {
        const warm = rng() < 0.85 ? PAL.lit : PAL.litCool;
        S.light(gx, yw + 6, gw, hw - 6, warm, 0.75 + rng() * 0.25);
        S.e.fillStyle = 'rgba(0,0,0,0.35)'; S.e.fillRect(gx, yw + hw * 0.36, gw, 3); S.e.fillRect(gx + gw / 2 - 1, yw, 3, hw);
      }
    }
    for (let b = 0; b <= 4; b++) {                                      // fins centred on bay lines
      const fx = b * bay - fin / 2;
      paintBrick(S.a, fx, yw, fin, hw, PAL.brickLight, rng, 12, 4, 0.12);
      S.a.fillStyle = 'rgba(0,0,0,0.25)'; S.a.fillRect(fx + fin - 3, yw, 3, hw);
    }
    S.a.fillStyle = 'rgba(0,0,0,0.28)'; S.a.fillRect(0, y0 + hw, S.W, 3);  // sill line
    S.a.fillStyle = 'rgba(255,235,220,0.10)'; S.a.fillRect(0, y0 + fl - 4, S.W, 4);
  }
  return S.done(2.6);
}

/* recessed classroom corridor interior wall (sits 2.4-2.8 m inside real 3D open corridors on Teaching 1-4, Lab & Keyi).
   tile = 2 bays (7.2 m) x 2 floors (7.8 m): warm pale plaster dado + wide corridor transom windows + wooden classroom doors */
function texCorrIn(seed, litRatio) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 256, fl = 256;
  for (let f = 0; f < 2; f++) {
    const y0 = S.H - (f + 1) * fl;
    // warm pale off-white corridor interior plaster (distinct from outer red brick, glows warmly under corridor soffit)
    S.a.fillStyle = rgb([206, 198, 188]); S.a.fillRect(0, y0, S.W, fl);
    S.a.fillStyle = rgb([182, 174, 164]); S.a.fillRect(0, y0 + fl - 84, S.W, 84); // lower corridor wainscot dado
    S.a.fillStyle = rgb([128, 118, 110]); S.a.fillRect(0, y0 + fl - 12, S.W, 12); // skirting baseboard
    S.a.fillStyle = 'rgba(0,0,0,0.12)'; S.a.fillRect(0, y0 + fl - 85, S.W, 3);
    for (let b = 0; b < 2; b++) {
      const bx = b * bay, lit = rng() < litRatio, warm = rng() < 0.88 ? PAL.lit : PAL.litCool;
      const hasDoor = ((b + f) & 1) === 0;
      // classroom corridor high transom windows
      const wx0 = hasDoor ? bx + 98 : bx + 18, wx1 = bx + bay - 18, wy = y0 + 38, wh = 128;
      paintGlass(S.a, wx0, wy, wx1 - wx0, wh, rng, 0.04);
      S.depth(wx0, wy, wx1 - wx0, wh, 55);
      S.a.fillStyle = rgb([66, 70, 76]);
      S.a.fillRect(wx0 - 4, wy - 4, wx1 - wx0 + 8, 5); S.a.fillRect(wx0 - 4, wy + wh, wx1 - wx0 + 8, 6);
      const nw = hasDoor ? 2 : 3;
      for (let k = 0; k <= nw; k++) S.a.fillRect(lerp(wx0, wx1, k / nw) - 2, wy, 4, wh);
      S.a.fillRect(wx0, wy + wh * 0.34, wx1 - wx0, 3);
      if (lit) {
        S.light(wx0 + 2, wy + 2, wx1 - wx0 - 4, wh - 4, warm, 0.72 + rng() * 0.24);
        for (let k = 0; k <= nw; k++) { S.e.fillStyle = 'rgba(0,0,0,0.45)'; S.e.fillRect(lerp(wx0, wx1, k / nw) - 2, wy, 4, wh); }
      }
      // wooden classroom door with upper glass vision pane
      if (hasDoor) {
        const dx = bx + 18, dw = 68, dy = y0 + 86, dh = fl - 96;
        S.a.fillStyle = rgb([58, 50, 44]); S.a.fillRect(dx - 4, dy - 4, dw + 8, dh + 4);
        S.a.fillStyle = rgb(shade([148, 96, 54], (rng() - 0.5) * 0.14)); S.a.fillRect(dx, dy, dw, dh);
        S.depth(dx, dy, dw, dh, 90);
        paintGlass(S.a, dx + 14, dy + 14, dw - 28, 46, rng, 0.05);
        if (lit) S.light(dx + 14, dy + 14, dw - 28, 46, warm, 0.65);
        // narrow transom pane above door
        paintGlass(S.a, dx, y0 + 38, dw, 38, rng, 0.04);
        if (lit) S.light(dx, y0 + 38, dw, 38, warm, 0.65);
      }
    }
    // soft ceiling soffit ambient occlusion along top of each corridor floor
    const g = S.a.createLinearGradient(0, y0, 0, y0 + 54);
    g.addColorStop(0, 'rgba(0,0,0,0.52)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    S.a.fillStyle = g; S.a.fillRect(0, y0, S.W, 54);
  }
  return S.done(1.6);
}

/* dormitories: recessed balcony back wall (sits 1.65 m inside real 3D brick party walls, slabs & balustrades).
   tile = 2 rooms (7.2 m) x 2 floors (6.6 m): warm pale balcony plaster + full-height sliding glass balcony door + room window */
function texDorm(seed, litRatio) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 256, fl = 256;
  for (let f = 0; f < 2; f++) {
    const y0 = S.H - (f + 1) * fl;
    // warm pale plastered interior balcony wall (contrasts crisply inside the 3D red-brick balcony alcoves)
    S.a.fillStyle = rgb([198, 184, 172]); S.a.fillRect(0, y0, S.W, fl);
    S.a.fillStyle = rgb([174, 158, 146]); S.a.fillRect(0, y0 + fl - 26, S.W, 26); // tiled balcony plinth
    for (let b = 0; b < 2; b++) {
      const bx = b * bay, lit = rng() < litRatio, warm = rng() < 0.72 ? PAL.lit : PAL.litCool;
      // subtle dark seam behind 3D brick party wall lines
      S.a.fillStyle = 'rgba(40,26,22,0.34)'; S.a.fillRect(bx, y0, 14, fl); S.a.fillRect(bx + bay - 14, y0, 14, fl);
      // full-height sliding glass balcony door (left half of room bay)
      const dx = bx + 28, dw = 104, dy = y0 + 34, dh = fl - 46;
      S.a.fillStyle = rgb([64, 68, 74]); S.a.fillRect(dx - 4, dy - 4, dw + 8, dh + 4);
      paintGlass(S.a, dx, dy, dw, dh, rng, -0.06); S.depth(dx, dy, dw, dh, 45);
      // paired dorm window (right half of room bay)
      const wx = bx + 146, ww = 84, wy = y0 + 38, wh = 128;
      S.a.fillStyle = rgb([64, 68, 74]); S.a.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
      paintGlass(S.a, wx, wy, ww, wh, rng, -0.06); S.depth(wx, wy, ww, wh, 45);
      // occasional light curtains inside door/window
      if (rng() < 0.45) {
        S.a.fillStyle = rgba([220, 212, 198], 0.48);
        S.a.fillRect(dx, dy, dw * (0.28 + rng() * 0.35), dh);
        S.a.fillRect(wx + ww * 0.55, wy, ww * 0.45, wh);
      }
      // crisp aluminium door & window mullions
      S.a.fillStyle = rgb([188, 192, 196]);
      S.a.fillRect(dx + dw / 2 - 2, dy, 4, dh); S.a.fillRect(dx, dy + dh * 0.24, dw, 3);
      S.a.fillRect(wx + ww / 2 - 2, wy, 4, wh); S.a.fillRect(wx, wy + wh * 0.34, ww, 3);
      if (lit) {
        const o = 0.65 + rng() * 0.35;
        S.light(dx + 3, dy + 3, dw - 6, dh - 6, warm, o);
        S.light(wx + 3, wy + 3, ww - 6, wh - 6, warm, o);
        S.e.fillStyle = 'rgba(0,0,0,0.45)';
        S.e.fillRect(dx + dw / 2 - 2, dy, 4, dh); S.e.fillRect(wx + ww / 2 - 2, wy, 4, wh);
        S.light(bx + 16, y0 + 28, bay - 32, fl - 38, warm, 0.14); // soft warm bounce on balcony back plaster
      }
    }
    // deep soffit ambient-occlusion shadow under the balcony ceiling slab above
    const g = S.a.createLinearGradient(0, y0, 0, y0 + 68);
    g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    S.a.fillStyle = g; S.a.fillRect(0, y0, S.W, 68);
  }
  return S.done(1.8);
}

/* library upper floors (as filmed): an even grid of narrow punched windows, four rows above the colonnade.
   tile = 4 bays x 2 floors */
function texSlit(seed, litRatio) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 128, fl = 256;
  for (let f = 0; f < 2; f++) {
    const y0 = S.H - (f + 1) * fl;
    paintBrick(S.a, 0, y0, S.W, fl, PAL.brick, rng, 16, 4, 0.13);
    for (let b = 0; b < 4; b++) {
      const gx = b * bay + 30, gw = 68, gy = y0 + 58, gh = 150;
      paintGlass(S.a, gx, gy, gw, gh, rng, -0.02); S.depth(gx, gy, gw, gh, 40);
      S.a.fillStyle = rgb(PAL.frame); S.a.fillRect(gx, gy + gh * 0.32, gw, 3); S.a.fillRect(gx + gw / 2 - 1, gy, 3, gh);
      let g = S.a.createLinearGradient(0, gy, 0, gy + 40); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      S.a.fillStyle = g; S.a.fillRect(gx, gy, gw, 40);
      S.a.fillStyle = 'rgba(0,0,0,0.35)'; S.a.fillRect(gx, gy, 7, gh);
      S.a.fillStyle = 'rgba(255,236,224,0.16)'; S.a.fillRect(gx - 4, gy + gh, gw + 8, 5);          // sill
      if (rng() < litRatio) S.light(gx, gy + 4, gw, gh - 4, PAL.lit, 0.7 + rng() * 0.3);
    }
  }
  return S.done(2.4);
}

/* curtain wall of the library's reading hall: teal glass on a diagonal (diamond) steel grid. tile = 6 m x 6 m */
function texCurtain(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  const g = S.a.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, rgb([92, 150, 150])); g.addColorStop(0.5, rgb([70, 128, 132])); g.addColorStop(1, rgb([96, 156, 156]));
  S.a.fillStyle = g; S.a.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 40; k++) { S.a.fillStyle = 'rgba(220,245,245,' + (0.03 + rng() * 0.06) + ')'; S.a.fillRect(rng() * 256, rng() * 256, 30 + rng() * 60, 8 + rng() * 30); }
  S.depth(0, 0, 256, 256, 110);
  S.a.strokeStyle = rgb([196, 206, 206]); S.a.lineWidth = 4; S.e.strokeStyle = '#000'; S.e.lineWidth = 6;
  for (let k = -2; k <= 2; k++) {
    for (const ctx of [S.a, S.e]) {
      ctx.beginPath(); ctx.moveTo(k * 128, 0); ctx.lineTo(k * 128 + 256, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(k * 128 + 256, 0); ctx.lineTo(k * 128, 256); ctx.stroke();
    }
  }
  S.a.lineWidth = 2; S.a.strokeStyle = rgba([180, 192, 192], 0.8);
  for (let y = 0; y <= 256; y += 64) { S.a.beginPath(); S.a.moveTo(0, y); S.a.lineTo(256, y); S.a.stroke(); }
  S.light(0, 0, 256, 256, PAL.lit, 0.5);
  for (let k = -2; k <= 2; k++) { S.e.beginPath(); S.e.moveTo(k * 128, 0); S.e.lineTo(k * 128 + 256, 256); S.e.stroke(); S.e.beginPath(); S.e.moveTo(k * 128 + 256, 0); S.e.lineTo(k * 128, 256); S.e.stroke(); }
  return S.done(1.2);
}

/* the grey-brick, red-windowed single-storey house in the west garden. tile = one 3.2 m bay x 4.2 m */
function texOldHouse(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 336);
  paintBrick(S.a, 0, 0, 256, 336, [152, 156, 160], rng, 16, 5, 0.16);
  S.a.fillStyle = rgb([112, 118, 126]); S.a.fillRect(0, 294, 256, 42);                      // stepped grey stone plinth
  S.a.fillStyle = rgb([188, 190, 192]); S.a.fillRect(0, 290, 256, 6);                       // pale plinth coping
  S.a.fillStyle = 'rgba(0,0,0,0.22)'; S.a.fillRect(0, 0, 256, 16);                          // eaves shadow
  const x = 84, y = 92, w = 88, h = 152;
  S.a.fillStyle = rgb([206, 208, 206]); S.a.fillRect(x - 10, y - 13, w + 20, 8);            // pale stone lintel
  S.a.fillStyle = rgb([148, 30, 32]); S.a.fillRect(x - 7, y - 6, w + 14, h + 12);           // deep red wood frame
  paintGlass(S.a, x, y, w, h, rng, -0.1); S.depth(x, y, w, h, 60);
  S.a.fillStyle = rgb([148, 30, 32]); S.a.fillRect(x + w / 2 - 3, y, 6, h); S.a.fillRect(x, y + h * 0.38, w, 6);
  S.a.fillStyle = rgb([210, 212, 208]); S.a.fillRect(x - 10, y + h + 6, w + 20, 9);         // crisp white stone sill
  S.light(x, y, w, h, PAL.lit, 0.52);
  return S.done(1.4);
}

/* white neo-classical blocks across 日丽东路: arched windows, string courses. tile = 2 bays x 2 floors */
function texEuro(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  S.a.fillStyle = rgb([236, 232, 222]); S.a.fillRect(0, 0, 256, 256);
  for (let f = 0; f < 2; f++) {
    const y0 = f * 128;
    S.a.fillStyle = rgb([214, 208, 196]); S.a.fillRect(0, y0 + 118, 256, 10);                  // string course
    for (let b = 0; b < 2; b++) {
      const x = b * 128 + 40, w = 48, top = y0 + 26, h = 78, r = w / 2;
      S.a.fillStyle = rgb([198, 190, 176]); S.a.beginPath(); S.a.moveTo(x - 6, top + h + 4); S.a.lineTo(x - 6, top + r); S.a.arc(x + r, top + r, r + 6, Math.PI, 0); S.a.lineTo(x + w + 6, top + h + 4); S.a.closePath(); S.a.fill();
      const gg = S.a.createLinearGradient(0, top, 0, top + h); gg.addColorStop(0, rgb([70, 86, 100])); gg.addColorStop(1, rgb([40, 50, 62]));
      S.a.fillStyle = gg; S.a.beginPath(); S.a.moveTo(x, top + h); S.a.lineTo(x, top + r); S.a.arc(x + r, top + r, r, Math.PI, 0); S.a.lineTo(x + w, top + h); S.a.closePath(); S.a.fill();
      S.h.fillStyle = 'rgb(60,60,60)'; S.h.fillRect(x, top + 4, w, h - 4);
      S.a.fillStyle = rgb([232, 230, 224]); S.a.fillRect(x + w / 2 - 2, top + 6, 4, h - 6); S.a.fillRect(x, top + h * 0.55, w, 4);
      if (rng() < 0.45) S.light(x, top + 8, w, h - 8, rng() < 0.6 ? PAL.lit : PAL.litCool, 0.55 + rng() * 0.4);
    }
  }
  return S.done(1.0);
}

/* plain brick with a few punched square openings. tile = 8 m x 7.8 m */
function texBrick(seed) {
  const rng = mulberry32(seed), S = facadeSet(512, 512);
  paintBrick(S.a, 0, 0, 512, 512, PAL.brick, rng, 16, 4, 0.15);
  const hole = (x, y, s) => { S.a.fillStyle = rgb([38, 30, 28]); S.a.fillRect(x, y, s, s); S.depth(x, y, s, s, 30); S.a.fillStyle = 'rgba(0,0,0,0.3)'; S.a.fillRect(x - 1, y - 1, s + 2, 2); };
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) hole(223 + i * 44, 82 + j * 44, 22);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) hole(223 + i * 44, 338 + j * 44, 22);
  // soft weathering streaks
  for (let k = 0; k < 14; k++) { S.a.fillStyle = 'rgba(40,20,14,' + (0.03 + rng() * 0.05) + ')'; S.a.fillRect(rng() * 512, 0, 6 + rng() * 30, 512); }
  return S.done(1.6);
}
/* seamless brick without openings (tower shaft, piers, bridge sides) */
function texBrickPlain(seed, base) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  paintBrick(S.a, 0, 0, 256, 256, base || PAL.brick, rng, 16, 4, 0.16);
  for (let k = 0; k < 8; k++) { S.a.fillStyle = 'rgba(40,20,14,' + (0.03 + rng() * 0.05) + ')'; S.a.fillRect(rng() * 256, 0, 6 + rng() * 26, 256); }
  return S.done(1.2);
}
/* perforated brick screen of the 演播厅 drum: small upright openings in staggered rows. tile = 4 m x 4 m */
function texPerf(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  paintBrick(S.a, 0, 0, 256, 256, PAL.brick, rng, 16, 4, 0.15);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const x = Math.round(c * 42.67 + ((r & 1) ? 21 : 0) + 6), y = Math.round(r * 42.67 + 8);
    S.a.fillStyle = rgb([44, 32, 30]); S.a.fillRect(x, y, 13, 26); S.depth(x, y, 13, 26, 20);
    S.a.fillStyle = 'rgba(0,0,0,0.3)'; S.a.fillRect(x - 1, y - 2, 15, 3);
  }
  return S.done(1.8);
}
/* brick wall pierced by small deep square windows in a staggered grid (the passage between 小卖部 and the canteen, the canteen
   annex; DJI_20261130 0043@9–15s, 0052). tile = 4 m x 4 m */
function texPunch(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  paintBrick(S.a, 0, 0, 256, 256, PAL.brick, rng, 16, 4, 0.15);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    if ((r + c) & 1) continue;
    const s = 26, x = c * 64 + 19, y = r * 64 + 19;
    S.a.fillStyle = rgb(shade(PAL.brick, -0.32)); S.a.fillRect(x - 6, y - 6, s + 12, s + 12);   // deep brick reveal
    paintGlass(S.a, x, y, s, s, rng, -0.15);
    S.a.fillStyle = rgb([176, 178, 176]); S.a.fillRect(x, y, s, 2); S.a.fillRect(x, y + s - 2, s, 2); S.a.fillRect(x, y, 2, s); S.a.fillRect(x + s - 2, y, 2, s);
    S.a.fillStyle = 'rgba(0,0,0,0.35)'; S.a.fillRect(x - 6, y - 6, s + 12, 5);
    S.depth(x - 6, y - 6, s + 12, s + 12, 70); S.depth(x, y, s, s, 25);
    if (rng() < 0.35) S.light(x, y, s, s, PAL.lit, 0.75);
  }
  return S.done(2.0);
}
/* diamond brick lattice screen (花格墙): bricks laid on the diagonal, the openings are see-through (alpha). tile = 1.6 m x 1.6 m */
function texLattice(seed) {
  const rng = mulberry32(seed), N = 256, c = makeCanvas(N, N), x = c.getContext('2d'), n = 5, step = N / n;
  x.lineCap = 'butt';
  for (const dir of [1, -1]) for (let k = -n; k <= 2 * n; k++) {
    x.strokeStyle = rgb(shade(PAL.brick, (rng() - 0.5) * 0.18)); x.lineWidth = 15;
    x.beginPath(); x.moveTo(k * step, 0); x.lineTo(k * step + dir * N, N); x.stroke();
  }
  // mortar joints along the bars
  x.strokeStyle = 'rgba(70,40,30,0.35)'; x.lineWidth = 1.2;
  for (const dir of [1, -1]) for (let k = -n; k <= 2 * n; k++) { x.beginPath(); x.moveTo(k * step, 0); x.lineTo(k * step + dir * N, N); x.stroke(); }
  return toTex(c);
}
/* clock-tower shaft: a row of four small openings per 2.6 m course. tile = 8 m x 2.6 m */
function texTower(seed) {
  const rng = mulberry32(seed), S = facadeSet(512, 168);
  paintBrick(S.a, 0, 0, 512, 168, PAL.brick, rng, 16, 4, 0.15);
  for (let i = 0; i < 4; i++) {
    const x = 102 + i * 96, y = 70, s = 22;
    S.a.fillStyle = rgb([34, 27, 26]); S.a.fillRect(x, y, s, s); S.depth(x, y, s, s, 20);
    S.a.fillStyle = 'rgba(0,0,0,0.3)'; S.a.fillRect(x - 1, y - 2, s + 2, 3);
  }
  return S.done(1.6);
}

/* smooth terracotta rain-screen panels in staggered courses with thin dark joints (the 体育中心 halls; DJI_20261130 0045, 0049) */
const TERRA = [184, 112, 84];
function paintTerra(ctx, x, y, w, h, rng, ph, pw) {
  ctx.fillStyle = rgb(TERRA); ctx.fillRect(x, y, w, h);
  for (let yy = y, r = 0; yy < y + h; yy += ph, r++) for (let xx = x - ((r & 1) ? pw / 2 : 0); xx < x + w; xx += pw) {
    ctx.fillStyle = rgb(shade(TERRA, (rng() - 0.5) * 0.08)); ctx.fillRect(Math.max(x, xx) + 1, yy + 1, Math.min(pw, x + w - xx) - 2, ph - 2);
  }
  ctx.fillStyle = 'rgba(70,36,24,0.35)';
  for (let yy = y; yy < y + h; yy += ph) ctx.fillRect(x, yy, w, 1);
}
function texTerra(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  paintTerra(S.a, 0, 0, 256, 256, rng, 32, 128);
  for (let k = 0; k < 6; k++) { S.a.fillStyle = 'rgba(60,30,20,' + (0.02 + rng() * 0.04) + ')'; S.a.fillRect(rng() * 256, 0, 10 + rng() * 30, 256); }
  return S.done(0.6);
}
/* gymnasium: terracotta-panel base, band of tall fins above. tile = 4 bays (1.6 m) x full height */
function texGym(seed) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 128;
  paintTerra(S.a, 0, 0, 512, 512, rng, 16, 96);
  const y0 = 44, hh = 228;                                  // fin band (upper part)
  S.a.fillStyle = rgb([40, 44, 52]); S.a.fillRect(0, y0, 512, hh); S.depth(0, y0, 512, hh, 30);
  S.light(0, y0 + 10, 512, hh - 10, PAL.lit, 0.5);
  for (let b = 0; b <= 4; b++) {
    const fx = b * bay - 24;
    S.a.fillStyle = rgb(shade([196, 132, 112], (rng() - 0.5) * 0.06)); S.a.fillRect(fx, y0, 48, hh);
    S.depth(fx, y0, 48, hh, 255); S.e.fillStyle = '#000'; S.e.fillRect(fx, y0, 48, hh);
    S.a.fillStyle = 'rgba(0,0,0,0.3)'; S.a.fillRect(fx + 44, y0, 4, hh);
  }
  let g = S.a.createLinearGradient(0, y0, 0, y0 + 50); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  S.a.fillStyle = g; S.a.fillRect(0, y0, 512, 50);
  // a row of pale square blocks under the fins, as on the 体育中心
  for (let x = 6; x < 512; x += 32) { S.a.fillStyle = rgb([226, 208, 182]); S.a.fillRect(x, 280, 19, 19); S.a.fillStyle = 'rgba(0,0,0,0.28)'; S.a.fillRect(x, 299, 19, 3); }
  // horizontal brick banding low down
  S.a.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 300; y < 512; y += 54) S.a.fillRect(0, y, 512, 4);
  return S.done(2.4);
}

/* glazed link corridors. tile = 2 bays (2 m) x 2 floors (4 m) */
function texGlass(seed) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  for (let f = 0; f < 2; f++) for (let b = 0; b < 2; b++) {
    const x = b * 128, y = f * 128;
    paintGlass(S.a, x, y, 128, 128, rng, 0.25); S.depth(x, y, 128, 128, 120);
    if (rng() < 0.6) S.light(x + 4, y + 4, 120, 96, PAL.lit, 0.55 + rng() * 0.3);
  }
  S.a.fillStyle = rgb(PAL.brickDark);
  for (let f = 0; f < 2; f++) { S.a.fillRect(0, f * 128 + 100, 256, 28); S.depth(0, f * 128 + 100, 256, 28, 255); S.e.fillStyle = '#000'; S.e.fillRect(0, f * 128 + 100, 256, 28); }
  S.a.fillStyle = rgb([58, 62, 70]); for (let b = 0; b < 2; b++) S.a.fillRect(b * 128 - 2, 0, 4, 256);
  return S.done(1.4);
}

/* neighbouring apartment towers. tile = 4 bays x 4 floors */
function texApartment(seed, wall, accent) {
  const rng = mulberry32(seed), S = facadeSet(512, 512), bay = 128, fl = 128;
  S.a.fillStyle = rgb(wall); S.a.fillRect(0, 0, 512, 512);
  for (let b = 0; b < 4; b++) {
    const balcony = (b % 2 === 0);
    if (balcony) { S.a.fillStyle = rgb(accent); S.a.fillRect(b * bay + 8, 0, bay - 16, 512); }
    for (let f = 0; f < 4; f++) {
      const x = b * bay + (balcony ? 20 : 34), w = bay - (balcony ? 40 : 68), y = f * fl + 26, h = balcony ? 78 : 62;
      paintGlass(S.a, x, y, w, h, rng, -0.05); S.depth(x, y, w, h, 60);
      if (balcony) { S.a.fillStyle = rgba(accent, 0.9); S.a.fillRect(b * bay + 8, y + h - 20, bay - 16, 24); }
      if (rng() < 0.42) S.light(x, y, w, h - (balcony ? 20 : 0), rng() < 0.6 ? PAL.lit : PAL.litCool, 0.5 + rng() * 0.5);
    }
  }
  S.a.fillStyle = 'rgba(0,0,0,0.10)'; for (let f = 0; f < 4; f++) S.a.fillRect(0, f * fl, 512, 3);
  return S.done(1.2);
}
/* generic mid-rise block (offices, factories' street fronts). tile = 4 bays x 4 floors */
function texBlock(seed, wall) {
  const rng = mulberry32(seed), S = facadeSet(256, 256);
  S.a.fillStyle = rgb(wall); S.a.fillRect(0, 0, 256, 256);
  for (let b = 0; b < 4; b++) for (let f = 0; f < 4; f++) {
    const x = b * 64 + 10, y = f * 64 + 16;
    paintGlass(S.a, x, y, 44, 30, rng, 0); S.depth(x, y, 44, 30, 90);
    if (rng() < 0.3) S.light(x, y, 44, 30, rng() < 0.5 ? PAL.lit : PAL.litCool, 0.5 + rng() * 0.5);
  }
  return S.done(1.0);
}

/* roofing membrane, 16 m tile */
function texRoof(seed, base) {
  const rng = mulberry32(seed), c = makeCanvas(256, 256), x = c.getContext('2d');
  x.fillStyle = rgb(base); x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { x.fillStyle = rgba(shade(base, (rng() - 0.5) * 0.5), 0.25); x.fillRect(rng() * 256, rng() * 256, 1 + rng() * 5, 1 + rng() * 3); }
  x.strokeStyle = rgba(shade(base, -0.3), 0.35); x.lineWidth = 1;
  for (let i = 0; i <= 256; i += 32) { x.beginPath(); x.moveTo(i + 0.5, 0); x.lineTo(i + 0.5, 256); x.stroke(); }
  for (let k = 0; k < 6; k++) { x.fillStyle = rgba(shade(base, 0.35), 0.10); x.beginPath(); x.ellipse(rng() * 256, rng() * 256, 20 + rng() * 40, 10 + rng() * 20, rng() * 3, 0, TAU); x.fill(); }
  return toTex(c);
}
/* one photovoltaic table seen from above: four modules across (4.54 m) by two up the slope.
   The tables themselves are separate pieces of geometry (see buildRoofs), so this is only the module surface:
   dark slate-blue glass with a faint cell grid and thin aluminium frames, as in the school's own aerial stills. */
function texPV(seed) {
  const rng = mulberry32(seed), c = makeCanvas(256, 256), x = c.getContext('2d');
  x.fillStyle = rgb([216, 224, 232]); x.fillRect(0, 0, 256, 256);                          // crisp bright aluminum module framing
  for (let r = 0; r < 2; r++) for (let p = 0; p < 4; p++) {
    const px = p * 64 + 2.5, py = r * 128 + 3, pw = 59, ph = 122, k = (rng() - 0.5) * 0.08;
    const g = x.createLinearGradient(0, py, 0, py + ph);
    g.addColorStop(0, rgb(shade([96, 122, 156], k))); g.addColorStop(1, rgb(shade([74, 98, 132], k)));
    x.fillStyle = g; x.fillRect(px, py, pw, ph);
    x.strokeStyle = 'rgba(218,230,244,0.44)'; x.lineWidth = 1;
    for (let i = 1; i < 6; i++) { const X = Math.round(px + i * pw / 6) + 0.5; x.beginPath(); x.moveTo(X, py); x.lineTo(X, py + ph); x.stroke(); }
    for (let j = 1; j < 12; j++) { const Y = Math.round(py + j * ph / 12) + 0.5; x.beginPath(); x.moveTo(px, Y); x.lineTo(px + pw, Y); x.stroke(); }
  }
  return toTex(c);
}
/* chain-link perimeter fence for the sports courts. tile = 2 m x 2 m */
function texFence() {
  const c = makeCanvas(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(42,88,62,0.92)'; x.lineWidth = 3.2;
  for (let i = -128; i <= 256; i += 16) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 128, 128); x.stroke();
    x.beginPath(); x.moveTo(i + 128, 0); x.lineTo(i, 128); x.stroke();
  }
  return toTex(c);
}
/* black steel bars of the campus boundary railing (0050@26–32s). tile = 1 m x 1 m: seven bars */
function texBars() {
  const c = makeCanvas(64, 64), x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  x.fillStyle = 'rgba(38,40,44,0.98)';
  for (let i = 0; i < 7; i++) x.fillRect(Math.round(i * 64 / 7) + 2, 0, 3, 64);
  return toTex(c);
}
/* white/dark sports net mesh for tennis, volleyball and goals. tile = 1 m x 1 m */
function texNet(col) {
  const c = makeCanvas(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  x.strokeStyle = col || 'rgba(46,50,56,0.88)'; x.lineWidth = 3.5;
  for (let i = 0; i <= 128; i += 16) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke();
    x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke();
  }
  return toTex(c);
}

/* high-resolution seamless multi-octave organic wave normal map (periodic cubic fBm, zero grid seams) */
function texWaterNormal() {
  const N = 512, hc = makeCanvas(N, N), x = hc.getContext('2d'), img = x.createImageData(N, N), d = img.data;
  const r = mulberry32(417);
  const makeGrid = m => { const g = new Float32Array(m * m); for (let i = 0; i < g.length; i++) g[i] = r(); return g; };
  const sample = (g, m, u, v) => {
    const fx = ((u % m) + m) % m, fy = ((v % m) + m) % m;
    const x0 = fx | 0, y0 = fy | 0, x1 = (x0 + 1) % m, y1 = (y0 + 1) % m;
    const tx = fx - x0, ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const a = lerp(g[y0 * m + x0], g[y0 * m + x1], sx), b = lerp(g[y1 * m + x0], g[y1 * m + x1], sx);
    return lerp(a, b, sy);
  };
  const octs = [[8, 0.44], [16, 0.28], [32, 0.17], [64, 0.11]].map(([m, w]) => [makeGrid(m), m, w]);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N;
    const wu = u + Math.sin(v * TAU * 2) * 0.035, wv = v + Math.cos(u * TAU * 2) * 0.028;
    let h = 0;
    for (let k = 0; k < octs.length; k++) {
      const [g, m, w] = octs[k];
      h += sample(g, m, wu * m, wv * m * 1.0) * w;
    }
    // subtle wind-aligned secondary capillary ripple
    h = h * 0.82 + (Math.sin((u * 6 + v * 3) * TAU + h * 3.6) * 0.5 + 0.5) * 0.18;
    const val = clamp(h * 255, 0, 255) | 0, o = (j * N + i) * 4;
    d[o] = d[o + 1] = d[o + 2] = val; d[o + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const tex = heightToNormal(hc, 5.2);
  tex.anisotropy = MAX_ANISO;
  return tex;
}

const FONT_SERIF = '"Noto Serif SC","Songti SC","STSong","SimSun","Source Han Serif SC",serif';
const FONT_SANS = '"Sarasa UI SC","PingFang SC","HarmonyOS Sans SC","MiSans","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC",sans-serif';

/* the tower's emblem panels (DJI_0140 2023-12 close fly-round): a square of pale pink stone carrying, in low relief of the same
   stone, a thin ring around the school's seal glyph (an upturned bowl, a framed block, a cross-bar, nested arches with flared
   feet) and "1952" — no dark medallion behind it; the relief reads by its lit upper edges and soft shadows */
const TOWER_STONE = [228, 202, 190];
const TOWER_DIAL = [238, 232, 224];
function drawEmblem(c) {
  /* the crest on the tower as photographed (DJI_0140@13s/22s): a near-white stone panel carrying a pale rose relief — a thick
     ring, and inside it a stylised 「甬」: a heavy top stroke whose ends sweep up to points, a box of two square cells, a long
     cross-bar, two legs splaying out below with an inner inverted V and a short centre stroke, and 「1952」 at the foot */
  const x = c.getContext('2d'), W = c.width, u = W / 100, panel = [240, 232, 230], relief = [226, 186, 186];
  x.fillStyle = rgb(panel); x.fillRect(0, 0, W, W);
  const r = mulberry32(7);
  for (let k = 0; k < 900; k++) { x.fillStyle = rgba(shade(panel, (r() - 0.5) * 0.08), 0.35); x.fillRect(r() * W, r() * W, 1 + r() * 2, 1 + r() * 2); }
  x.strokeStyle = rgba(shade(panel, -0.2), 0.6); x.lineWidth = W * 0.01; x.strokeRect(W * 0.01, W * 0.01, W * 0.98, W * 0.98);
  const poly = pts => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0] * u, p[1] * u) : x.moveTo(p[0] * u, p[1] * u)); x.closePath(); };
  const glyph = col => {
    x.strokeStyle = col; x.fillStyle = col; x.lineJoin = 'miter'; x.lineCap = 'butt';
    x.lineWidth = 4.6 * u; x.beginPath(); x.arc(50 * u, 51 * u, 43 * u, 0, TAU); x.stroke();                   // the ring
    poly([[17, 21], [21, 18.5], [28, 29.5], [72, 29.5], [80, 15.5], [84, 18], [76, 36.5], [24, 36.5]]); x.fill();   // top stroke, ends swept up
    x.beginPath(); x.rect(30 * u, 40 * u, 40 * u, 19 * u); x.rect(36 * u, 45 * u, 11.5 * u, 9 * u); x.rect(52.5 * u, 45 * u, 11.5 * u, 9 * u); x.fill('evenodd');  // box of two cells
    x.fillRect(21 * u, 61.5 * u, 58 * u, 6 * u);                                                                 // cross-bar
    poly([[30, 67.5], [35.5, 67.5], [31.5, 83], [25, 83]]); x.fill();                                           // legs splaying out
    poly([[64.5, 67.5], [70, 67.5], [75, 83], [68.5, 83]]); x.fill();
    x.fillRect(47.6 * u, 67.5 * u, 4.8 * u, 7 * u);                                                             // centre stroke
    x.lineWidth = 4.4 * u; x.beginPath(); x.moveTo(37.5 * u, 83 * u); x.lineTo(50 * u, 73.5 * u); x.lineTo(62.5 * u, 83 * u); x.stroke();   // inner inverted V
    x.font = '700 ' + (6 * u) + 'px ' + FONT_SERIF; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('1952', 50 * u, 89.5 * u);
  };
  x.save(); x.translate(1.2 * u, 1.4 * u); glyph('rgba(140,96,92,0.5)'); x.restore();                  // relief shadow
  x.save(); x.translate(-0.45 * u, -0.5 * u); glyph('rgba(255,248,246,0.9)'); x.restore();           // lit upper edges
  glyph(rgb(relief));
}
/* clock dial matching the real tower (DJI_0373 / DJI_0374): crisp pale ivory-stone square, carved double rings, 12 dark-framed sage glass hour bars */
function drawClockDial(c) {
  const x = c.getContext('2d'), W = c.width, cx = W / 2, cy = W / 2, R = W * 0.44, base = TOWER_DIAL;
  x.fillStyle = rgb(base); x.fillRect(0, 0, W, W);
  // outer recessed stone border
  x.strokeStyle = rgba([136, 118, 108], 0.92); x.lineWidth = W * 0.022; x.strokeRect(W * 0.015, W * 0.015, W * 0.97, W * 0.97);
  // bright ivory-stone dial face with subtle radial depth
  const dg = x.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  dg.addColorStop(0, rgb([246, 242, 236])); dg.addColorStop(1, rgb([232, 226, 218]));
  x.fillStyle = dg; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill();
  // carved concentric bas-relief stone rings (outer ring + inner ring)
  for (const [rad, lw] of [[R, W * 0.018], [R * 0.62, W * 0.014]]) {
    x.save(); x.translate(W * 0.004, W * 0.005);
    x.strokeStyle = 'rgba(104,90,82,0.58)'; x.lineWidth = lw; x.beginPath(); x.arc(cx, cy, rad, 0, TAU); x.stroke(); x.restore();
    x.save(); x.translate(-W * 0.003, -W * 0.003);
    x.strokeStyle = 'rgba(255,254,250,0.82)'; x.lineWidth = lw * 0.7; x.beginPath(); x.arc(cx, cy, rad, 0, TAU); x.stroke(); x.restore();
    x.strokeStyle = rgb([216, 208, 198]); x.lineWidth = lw * 0.65; x.beginPath(); x.arc(cx, cy, rad, 0, TAU); x.stroke();
  }
  // 12 framed dark-rimmed sage glass-block hour markers (cardinals wider, matching DJI_0373)
  for (let i = 0; i < 12; i++) {
    const q = (i % 3 === 0), hw = W * (q ? 0.032 : 0.022), y0 = -R * 0.945, hl = R * 0.27;
    x.save(); x.translate(cx, cy); x.rotate(i * TAU / 12);
    x.fillStyle = 'rgba(34,28,24,0.42)'; x.fillRect(-hw - W * 0.004, y0 + W * 0.005, hw * 2 + W * 0.012, hl + W * 0.008);
    x.fillStyle = rgb([38, 44, 42]); x.fillRect(-hw - W * 0.007, y0 - W * 0.007, hw * 2 + W * 0.014, hl + W * 0.014);
    const g = x.createLinearGradient(-hw, 0, hw, 0);
    g.addColorStop(0, rgb([106, 126, 108])); g.addColorStop(0.5, rgb([138, 158, 136])); g.addColorStop(1, rgb([98, 118, 100]));
    x.fillStyle = g; x.fillRect(-hw, y0, hw * 2, hl);
    x.fillStyle = 'rgba(42,54,46,0.26)';
    for (let k = 1; k < 5; k++) x.fillRect(-hw, y0 + hl * k / 5, hw * 2, Math.max(1, W * 0.003));
    x.restore();
  }
}
/* night glow of the dial: only the 12 hour bars light up (the stone face stays dark; the hands glow through their own material) */
function drawClockGlow(c) {
  const x = c.getContext('2d'), W = c.width, cx = W / 2, cy = W / 2, R = W * 0.44;
  x.fillStyle = '#000'; x.fillRect(0, 0, W, W);
  for (let i = 0; i < 12; i++) {
    const q = (i % 3 === 0), hw = W * (q ? 0.032 : 0.022), y0 = -R * 0.945, hl = R * 0.27;
    x.save(); x.translate(cx, cy); x.rotate(i * TAU / 12);
    x.fillStyle = rgb([252, 238, 204]); x.fillRect(-hw, y0, hw * 2, hl);
    x.restore();
  }
}
/* circular school crest mounted on the South Gate pier (DSC00299): silver-white double ring & seal glyph on transparent background */
function drawGateEmblem(c) {
  const x = c.getContext('2d'), W = c.width, u = W / 100;
  x.clearRect(0, 0, W, W);
  x.fillStyle = 'rgba(232,235,230,0.96)'; x.beginPath(); x.arc(50 * u, 50 * u, 46 * u, 0, TAU); x.fill();
  x.fillStyle = 'rgba(84,98,86,0.94)'; x.beginPath(); x.arc(50 * u, 50 * u, 39 * u, 0, TAU); x.fill();
  x.strokeStyle = '#f2f4f0'; x.fillStyle = '#f2f4f0'; x.lineJoin = 'miter'; x.lineCap = 'butt';
  x.lineWidth = 2.6 * u; x.beginPath(); x.arc(50 * u, 50 * u, 35 * u, 0, TAU); x.stroke();
  x.lineWidth = 3.6 * u;
  const pl = pts => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0] * u, p[1] * u) : x.moveTo(p[0] * u, p[1] * u)); x.stroke(); };
  pl([[28, 25], [38, 35], [62, 35], [72, 25]]); pl([[33, 25], [67, 25]]);
  x.strokeRect(34 * u, 40 * u, 32 * u, 11 * u); pl([[50, 40], [50, 51]]);
  pl([[28, 56], [72, 56]]);
  pl([[33, 73], [33, 60], [67, 60], [67, 73]]); pl([[41, 73], [41, 65], [59, 65], [59, 73]]);
  x.font = '700 ' + (7.5 * u) + 'px ' + FONT_SERIF; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('1952', 50 * u, 80 * u);
}
/* text decal on a transparent canvas; vertical = one glyph per line; rotate90 = sideways English reading top-to-bottom */
function textTexture(text, o) {
  o = o || {};
  const size = o.size || 96, pad = size * 0.2, chars = Array.from(text);
  const c = makeCanvas(2, 2), x0 = c.getContext('2d'), font = (o.weight || 700) + ' ' + size + 'px ' + (o.serif ? FONT_SERIF : FONT_SANS);
  x0.font = font;
  let W, H;
  if (o.rotate90) { H = Math.ceil(x0.measureText(text).width) + pad * 2; W = size * 1.25 + pad * 2; }
  else if (o.vertical) { W = size + pad * 2; H = chars.length * size * 1.08 + pad * 2; }
  else { W = Math.ceil(x0.measureText(text).width) + pad * 2; H = size * 1.25 + pad * 2; }
  c.width = Math.ceil(W); c.height = Math.ceil(H);
  const x = c.getContext('2d'); x.font = font; x.fillStyle = o.color || '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center';
  if (o.shadow) { x.shadowColor = 'rgba(0,0,0,0.45)'; x.shadowBlur = size * 0.08; x.shadowOffsetY = size * 0.03; }
  if (o.rotate90) { x.translate(W / 2, H / 2); x.rotate(Math.PI / 2); x.fillText(text, 0, 0); }
  else if (o.vertical) chars.forEach((ch, i) => x.fillText(ch, W / 2, pad + size * 0.54 + i * size * 1.08));
  else x.fillText(text, W / 2, H / 2);
  const t = toTex(c, { repeat: false }); t.userData = { aspect: c.width / c.height };
  return t;
}
