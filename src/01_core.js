/* ---------- core helpers: math, colour, geometry accumulator ---------- */
const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = t => t * t * (3 - 2 * t);
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
/* sRGB hex / [r,g,b] -> linear THREE.Color (renderer outputs sRGB) */
function C(v) {
  const c = Array.isArray(v) ? new THREE.Color(v[0] / 255, v[1] / 255, v[2] / 255) : new THREE.Color(v);
  return c.convertSRGBToLinear();
}
const rgb = a => 'rgb(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ')';
const rgba = (a, o) => 'rgba(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ',' + o + ')';
const shade = (a, k) => [clamp(a[0] * (1 + k), 0, 255), clamp(a[1] * (1 + k), 0, 255), clamp(a[2] * (1 + k), 0, 255)];
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/* Geometry accumulator. Quads are given counter-clockwise as seen from the front. */
class Geo {
  constructor(withColor) {
    this.p = []; this.n = []; this.uv = []; this.c = withColor ? [] : null; this.i = []; this.count = 0;
  }
  _v(p, n, u, v, col) {
    this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.uv.push(u, v);
    if (this.c) this.c.push(col.r, col.g, col.b);
    return this.count++;
  }
  static normal(a, b, c) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    return [nx / l, ny / l, nz / l];
  }
  quad(a, b, c, d, uv, col) {
    const n = Geo.normal(a, b, c);
    uv = uv || [0, 0, 1, 0, 1, 1, 0, 1];
    const i0 = this._v(a, n, uv[0], uv[1], col), i1 = this._v(b, n, uv[2], uv[3], col),
      i2 = this._v(c, n, uv[4], uv[5], col), i3 = this._v(d, n, uv[6], uv[7], col);
    this.i.push(i0, i1, i2, i0, i2, i3);
  }
  tri(a, b, c, uv, col) {
    const n = Geo.normal(a, b, c);
    uv = uv || [0, 0, 1, 0, 0.5, 1];
    const i0 = this._v(a, n, uv[0], uv[1], col), i1 = this._v(b, n, uv[2], uv[3], col), i2 = this._v(c, n, uv[4], uv[5], col);
    this.i.push(i0, i1, i2);
  }
  /* vertical wall from A(x,z) to B(x,z), left→right as seen from outside */
  wall(ax, az, bx, bz, y0, y1, u0, u1, v0, v1, col) {
    this.quad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [u0, v0, u1, v0, u1, v1, u0, v1], col);
  }
  /* horizontal quad facing up, uv from world coords */
  top(x0, z0, x1, z1, y, su, sv, col, rot) {
    su = su || 1; sv = sv || su;
    const uv = rot
      ? [z1 / su, x0 / sv, z1 / su, x1 / sv, z0 / su, x1 / sv, z0 / su, x0 / sv]
      : [x0 / su, -z1 / sv, x1 / su, -z1 / sv, x1 / su, -z0 / sv, x0 / su, -z0 / sv];
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], uv, col);
  }
  bottom(x0, z0, x1, z1, y, col) {
    this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], null, col);
  }
  /* plain coloured box (for the vertex-colour "misc" geometry) */
  box(x0, y0, z0, x1, y1, z1, col, topCol, noBottom) {
    this.wall(x0, z1, x1, z1, y0, y1, 0, 1, 0, 1, col);
    this.wall(x1, z0, x0, z0, y0, y1, 0, 1, 0, 1, col);
    this.wall(x1, z1, x1, z0, y0, y1, 0, 1, 0, 1, col);
    this.wall(x0, z0, x0, z1, y0, y1, 0, 1, 0, 1, col);
    this.top(x0, z0, x1, z1, y1, 1, 1, topCol || col);
    if (!noBottom) this.bottom(x0, z0, x1, z1, y0, col);
  }
  /* box rotated about the vertical axis through (cx,cz); half sizes hw (along local x) and hd */
  rbox(cx, cz, hw, hd, y0, y1, ang, col, topCol) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const P = (lx, lz) => [cx + lx * ca - lz * sa, cz + lx * sa + lz * ca];
    const a = P(-hw, hd), b = P(hw, hd), c = P(hw, -hd), d = P(-hw, -hd);
    const ws = [[a, b], [b, c], [c, d], [d, a]];
    for (const [s, e] of ws) this.wall(s[0], s[1], e[0], e[1], y0, y1, 0, 1, 0, 1, col);
    this.quad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], null, topCol || col);
    return [a, b, c, d];
  }
  /* vertical cylinder / cone frustum */
  cyl(cx, cz, r0, r1, y0, y1, seg, col, capCol, a0, a1) {
    a0 = a0 === undefined ? 0 : a0; a1 = a1 === undefined ? TAU : a1;
    for (let k = 0; k < seg; k++) {
      const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      // outward facing: going clockwise seen from above keeps normals out with z = south
      this.quad([cx + r0 * c1, y0, cz + r0 * s1], [cx + r0 * c0, y0, cz + r0 * s0], [cx + r1 * c0, y1, cz + r1 * s0], [cx + r1 * c1, y1, cz + r1 * s1],
        [k / seg + 1 / seg, 0, k / seg, 0, k / seg, 1, k / seg + 1 / seg, 1], col);
      if (capCol && r1 > 0.01) this.tri([cx, y1, cz], [cx + r1 * c1, y1, cz + r1 * s1], [cx + r1 * c0, y1, cz + r1 * s0], null, capCol);
    }
  }
  /* cylinder between points a and b (any direction), optional end caps */
  tube(a, b, r, seg, col, caps) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]) || 1, w = [d[0] / L, d[1] / L, d[2] / L];
    const ref = Math.abs(w[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    let u = [w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]];
    const lu = Math.hypot(u[0], u[1], u[2]); u = [u[0] / lu, u[1] / lu, u[2] / lu];
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const P = (o, t) => { const c = Math.cos(t) * r, s = Math.sin(t) * r; return [o[0] + u[0] * c + v[0] * s, o[1] + u[1] * c + v[1] * s, o[2] + u[2] * c + v[2] * s]; };
    for (let k = 0; k < seg; k++) {
      const t0 = TAU * k / seg, t1 = TAU * (k + 1) / seg;
      this.quad(P(a, t0), P(a, t1), P(b, t1), P(b, t0), null, col);
      if (caps) { this.tri(a, P(a, t1), P(a, t0), null, col); this.tri(b, P(b, t0), P(b, t1), null, col); }
    }
  }
  /* the four outer walls of an axis-aligned block, UVs in bays of `bay` metres and floors of `fh` metres */
  walls(x0, z0, x1, z1, y0, y1, bay, fh, col) {
    const W = x1 - x0, D = z1 - z0, V0 = y0 / fh, V1 = y1 / fh;
    this.wall(x0, z1, x1, z1, y0, y1, 0, W / bay, V0, V1, col);
    this.wall(x1, z0, x0, z0, y0, y1, 0, W / bay, V0, V1, col);
    this.wall(x1, z1, x1, z0, y0, y1, 0, D / bay, V0, V1, col);
    this.wall(x0, z0, x0, z1, y0, y1, 0, D / bay, V0, V1, col);
  }
  /* walls() cut at the heights ys (ascending; the first and last are its bottom and top), mapped exactly as walls(), so
     slabs, balustrades and fascias that meet it part-way up share whole edges with it instead of opening hairline cracks */
  wallsAt(x0, z0, x1, z1, ys, bay, fh, col) {
    for (let k = 0; k + 1 < ys.length; k++) if (ys[k + 1] - ys[k] > 1e-4) this.walls(x0, z0, x1, z1, ys[k], ys[k + 1], bay, fh, col);
  }
  /* walls() with options o, all optional:
       R: [X0, Z0, X1, Z1], a larger block this one is a piece of. The faces listed in o.of (all four when omitted; 0 is the
          z1 face, 1 the z0 face, 2 the x1 face, 3 the x0 face, as walls() emits them) take their texture from R, so a wall
          split into pieces, or a pier standing in its plane, keeps the brick bond it had as one block instead of restarting
          it (and drawing a mortar line) at every cut; the other faces are mapped as walls() maps them.
       skip: faces left out, such as the ends of a piece that butts against a pier: an end face meets the pier's face
          edge-on, at the same depth, and shows through it as a line of specks; only the pier's own face covers it cleanly.
       cx, cz: where the faces running along x (0, 1) and along z (2, 3) are cut, so slabs and parapets that meet them
          part-way across share whole edges with them. */
  wallsIn(x0, z0, x1, z1, y0, y1, bay, fh, col, o) {
    const V0 = y0 / fh, V1 = y1 / fh, on = k => o.R && (!o.of || o.of.includes(k));
    const face = (k, fixed, alongX, tA, tB, u0) => {                // from tA to tB, u = u0 + |t - tA| / bay, as walls() maps it
      if (o.skip && o.skip.includes(k)) return;
      const lo = Math.min(tA, tB), hi = Math.max(tA, tB), ts = [tA, tB];
      for (const t of (alongX ? o.cx : o.cz) || []) if (t > lo + 1e-4 && t < hi - 1e-4) ts.push(t);
      ts.sort((p, q) => tA < tB ? p - q : q - p);
      for (let i = 0; i + 1 < ts.length; i++) {
        const ta = ts[i], tb = ts[i + 1], ua = u0 + Math.abs(ta - tA) / bay, ub = u0 + Math.abs(tb - tA) / bay;
        if (alongX) this.wall(ta, fixed, tb, fixed, y0, y1, ua, ub, V0, V1, col); else this.wall(fixed, ta, fixed, tb, y0, y1, ua, ub, V0, V1, col);
      }
    };
    face(0, z1, true, x0, x1, on(0) ? (x0 - o.R[0]) / bay : 0);
    face(1, z0, true, x1, x0, on(1) ? (o.R[2] - x1) / bay : 0);
    face(2, x1, false, z1, z0, on(2) ? (o.R[3] - z1) / bay : 0);
    face(3, x0, false, z0, z1, on(3) ? (z0 - o.R[1]) / bay : 0);
  }
  /* a level top laid out on the grid xs × zs (cell colour from colAt(i, j)) with its four side walls broken at the same
     grid lines, so every edge is shared whole by the faces on either side and no crack can open along it */
  gridBlock(xs, zs, y0, y1, wallCol, colAt) {
    const nx = xs.length - 1, nz = zs.length - 1, X0 = xs[0], X1 = xs[nx], Z0 = zs[0], Z1 = zs[nz];
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) this.top(xs[i], zs[j], xs[i + 1], zs[j + 1], y1, 1, 1, colAt(i, j));
    for (let i = 0; i < nx; i++) { this.wall(xs[i], Z1, xs[i + 1], Z1, y0, y1, 0, 1, 0, 1, wallCol); this.wall(xs[i + 1], Z0, xs[i], Z0, y0, y1, 0, 1, 0, 1, wallCol); }
    for (let j = 0; j < nz; j++) { this.wall(X1, zs[j + 1], X1, zs[j], y0, y1, 0, 1, 0, 1, wallCol); this.wall(X0, zs[j], X0, zs[j + 1], y0, y1, 0, 1, 0, 1, wallCol); }
  }
  mesh(material, opts) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (this.c) g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.count > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, material);
    opts = opts || {};
    m.castShadow = opts.cast !== false; m.receiveShadow = opts.receive !== false;
    m.matrixAutoUpdate = false;
    return m;
  }
}

/* point in polygon (array of [x,z]) */
function inPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) inside = !inside;
  }
  return inside;
}
/* distance from point to polyline */
function distToPolyline(x, z, pts) {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) best = d;
  }
  return best;
}
/* offset a polyline sideways by d (positive = to the right of travel direction, with z = south) */
function offsetLine(pts, d) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    out.push([pts[i][0] - dz / l * d, pts[i][1] + dx / l * d]);
  }
  return out;
}
