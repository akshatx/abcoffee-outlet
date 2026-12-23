// Building blocks: colours, materials, painted textures, shapes, and the bake step that merges and warps them.
const T = THREE;
T.ColorManagement.legacyMode = false;
const C = { lime:'#cbe534', limeHi:'#d3e85a', brand:'#c9db42', black:'#17161c', white:'#fbf8ef', cream:'#ffe9c4', coral:'#ff6a55',
  cobalt:'#3142d6', pave:'#f0c3ac', road:'#4b4768', soil:'#7d4f52', yellow:'#ffc21f', steel:'#a9adbd', wood:'#c07a45', skin:'#a8653f', red:'#e8322f' };
let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };

/* ---------- painted textures ---------- */
function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
}
const strokes = (g, w, h, n, a, len = 60) => { for (let i = 0; i < n; i++) {
  g.strokeStyle = rnd() < .5 ? `rgba(255,255,255,${rnd(a)})` : `rgba(70,20,70,${rnd(a)})`;
  g.lineWidth = rnd(2, 16); g.lineCap = 'round'; const x = rnd(w), y = rnd(h);
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-len, len), y + rnd(-len / 3, len / 3)); g.stroke(); } };
const brush = tex(256, 256, (g, w, h) => { g.fillStyle = '#f4f1f1'; g.fillRect(0, 0, w, h); strokes(g, w, h, 170, .085);
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, 'rgba(255,255,255,.4)'); e.addColorStop(.3, 'rgba(255,255,255,0)'); e.addColorStop(.75, 'rgba(60,20,80,0)'); e.addColorStop(1, 'rgba(60,20,80,.2)'); g.fillStyle = e; g.fillRect(0, 0, w, h); });
// Large wall: brushy paint, darker at the foot and under the eaves, a few chips showing old plaster.
const wallTex = (chips, chip = '#e8d9c9') => tex(1024, 512, (g, w, h) => { g.fillStyle = '#f6f3f3'; g.fillRect(0, 0, w, h); strokes(g, w, h, 520, .075, 90);
  for (let i = 0; i < chips; i++) { const x = rnd() < .5 ? rnd(0, 200) : rnd(w - 200, w), y = rnd(40, h - 40), r = rnd(18, 52), p = []; for (let k = 0; k < 9; k++) p.push([x + Math.cos(k * .7) * r * rnd(.6, 1.2), y + Math.sin(k * .7) * r * rnd(.5, 1)]);
    const blob = (dx, dy, f) => { g.fillStyle = f; g.beginPath(); p.forEach(q => g.lineTo(q[0] + dx, q[1] + dy)); g.fill(); }; blob(-3, -4, 'rgba(60,10,50,.45)'); blob(0, 0, chip); }
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, 'rgba(70,10,90,.34)'); e.addColorStop(.2, 'rgba(70,10,90,0)'); e.addColorStop(.62, 'rgba(70,10,90,0)'); e.addColorStop(1, 'rgba(70,10,90,.3)'); g.fillStyle = e; g.fillRect(0, 0, w, h); });

/* ---------- materials ---------- */
const cache = {}, glows = [];
function M(color, o = {}) {
  const k = color + JSON.stringify(o); if (cache[k]) return cache[k];
  return cache[k] = new T.MeshStandardMaterial({ color, roughness: o.r ?? .75, metalness: o.m ?? 0, map: o.flat ? null : brush });
}
// Emissive material whose strength follows the time of day.
function Glow(color, day, night, map) {
  const m = new T.MeshStandardMaterial({ color: map ? '#000' : color, emissive: map ? '#fff' : color, emissiveMap: map || null, roughness: .5 });
  glows.push({ m, day, night }); return m;
}
const glass = new T.MeshStandardMaterial({ color: '#cfe4ff', transparent: true, opacity: .22, roughness: .08, depthWrite: false });

/* ---------- shapes: y is the base of every solid ---------- */
function put(p, geo, mat, x = 0, y = 0, z = 0, o = {}) {
  const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
  m.castShadow = o.cast !== false && !mat.transparent; m.receiveShadow = true; p.add(m); return m;
}
function box(p, mat, w, h, d, x, y, z, o = {}) {
  const r = Math.min(o.r ?? .035, w / 2.01, h / 2.01, d / 2.01);
  return put(p, new T.RoundedBoxGeometry(w, h, d, Math.max(w, h, d) > 1 || r > .06 ? 2 : 1, r), mat, x, y + h / 2, z, o);
}
const cyl = (p, mat, rt, rb, h, x, y, z, o = {}) => put(p, new T.CylinderGeometry(rt, rb, h, o.n || 20, 1, !!o.open), mat, x, y + h / 2, z, o);
const ball = (p, mat, r, x, y, z, o = {}) => { const m = put(p, new T.SphereGeometry(r, 18, 14), mat, x, y, z, o); if (o.s) m.scale.set(...o.s); return m; };
const cap = (p, mat, r, len, x, y, z, o = {}) => put(p, new T.CapsuleGeometry(r, len, 5, 12), mat, x, y, z, o);
const tube = (p, mat, pts, r, o = {}) => put(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q => new T.Vector3(...q)), false, 'catmullrom', o.t ?? .5), o.n || 28, r, 7), mat, 0, 0, 0, o);
// Straight bar between two points.
function bar(p, mat, a, b, r) { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A);
  const m = put(p, new T.BoxGeometry(r, d.length(), r), mat, 0, 0, 0); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; }
function extrude(p, mat, shape, depth, x, y, z, o = {}) { const b = o.b ?? .03;
  return put(p, new T.ExtrudeGeometry(shape, { depth, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 10 }), mat, x, y, z, o); }
const poly = pts => { const s = new T.Shape(); pts.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return s; };
// Flat artwork on a surface; y is the centre.
function decal(p, t, w, h, x, y, z, ry = 0, o = {}) {
  const m = o.glow ? Glow('#fff', o.glow[0], o.glow[1], t) : new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  return put(p, new T.PlaneGeometry(w, h), m, x, y, z, { ry, rx: o.rx, rz: o.rz, cast: false });
}
const group = (p, x = 0, y = 0, z = 0, ry = 0, live = false) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.userData.live = live; p.add(g); return g; };

/* ---------- lettering ---------- */
const wide = (w, px) => `${w} expanded ${px}px Archivo, Arial, sans-serif`, hand = px => `${px}px "Reenie Beanie", cursive`, deva = px => `800 expanded ${px}px "Anek Devanagari", "Kohinoor Devanagari", sans-serif`;
function inkLogo(g, x, y, w, fill, part = LOGO, off = 0, span = 1513) {
  g.save(); g.translate(x, y); g.scale(w / span, w / span); g.translate(-off, 0); g.fillStyle = fill; g.fill(new Path2D(LOGO_PATH(part)), 'evenodd'); g.restore(); }
const AB = LOGO.slice(0, 3), COFFEE = LOGO.slice(3);
const roundel = tex(256, 256, g => { g.fillStyle = C.brand; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); inkLogo(g, 42, 66, 172, '#0b0b10', AB, 0, 482); inkLogo(g, 82, 164, 104, '#0b0b10', COFFEE, 497, 1016); });
const logoTex = (fill, bg) => tex(1024, 200, (g, w, h) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } inkLogo(g, 60, 28, 904, fill); });
function logo3d(p, width, depth, x, y, z, face, side) {
  const k = width / 1513, shapes = LOGO.map(l => { const s = poly(l[0].map(q => [q[0] * k, -q[1] * k])); s.holes = l.slice(1).map(h => new T.Path(h.map(q => new T.Vector2(q[0] * k, -q[1] * k)))); return s; });
  put(p, new T.ExtrudeGeometry(shapes, { depth, bevelEnabled: false }), side, x - width / 2, y + 120 * k, z);
  put(p, new T.ShapeGeometry(shapes), face, x - width / 2, y + 120 * k, z + depth + .004, { cast: false });
}

/* ---------- doodles ---------- */
const doodle = {
  spark(g, r) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.quadraticCurveTo(0, 0, Math.cos(a + Math.PI / 2) * r, Math.sin(a + Math.PI / 2) * r); } g.stroke(); },
  cup(g, r) { g.beginPath(); g.moveTo(-r * .6, -r * .5); g.lineTo(-r * .42, r); g.lineTo(r * .42, r); g.lineTo(r * .6, -r * .5); g.closePath(); g.moveTo(-r * .72, -r * .5); g.lineTo(r * .72, -r * .5); g.moveTo(-r * .55, -r * .5); g.quadraticCurveTo(0, -r * 1.2, r * .55, -r * .5); g.moveTo(r * .08, -r * .85); g.lineTo(r * .32, -r * 1.5);
    g.moveTo(-r * .2, r * .1); g.lineTo(-r * .2, r * .2); g.moveTo(r * .2, r * .1); g.lineTo(r * .2, r * .2); g.moveTo(-r * .2, r * .42); g.quadraticCurveTo(0, r * .68, r * .2, r * .42); g.stroke(); },
  mug(g, r) { g.beginPath(); g.moveTo(-r, -r * .2); g.quadraticCurveTo(-r, r * .9, 0, r * .9); g.quadraticCurveTo(r * .8, r * .9, r * .8, -r * .2); g.closePath(); g.moveTo(r * .8, 0); g.quadraticCurveTo(r * 1.5, 0, r * .62, r * .6); [-.45, 0, .45].forEach(k => { g.moveTo(r * k, -r * .4); g.quadraticCurveTo(r * (k + .25), -r * .7, r * k, -r); }); g.stroke(); },
  bean(g, r) { g.save(); g.rotate(.6); g.beginPath(); g.ellipse(0, 0, r * .62, r * .9, 0, 0, 7); g.moveTo(0, -r * .9); g.bezierCurveTo(r * .4, -r * .3, -r * .4, r * .3, 0, r * .9); g.stroke(); g.restore(); },
  smile(g, r) { g.beginPath(); g.arc(0, 0, r * .85, 0, 7); g.moveTo(-r * .3, -r * .3); g.lineTo(-r * .3, -r * .08); g.moveTo(r * .3, -r * .3); g.lineTo(r * .3, -r * .08); g.moveTo(r * .5, r * .15); g.arc(0, r * .1, r * .5, .1, Math.PI - .1); g.stroke(); },
  bolt(g, r) { g.beginPath(); [[.2, -1], [-.5, .15], [0, .15], [-.2, 1], [.5, -.2], [.02, -.2]].forEach(q => g.lineTo(q[0] * r, q[1] * r)); g.closePath(); g.stroke(); },
  wave(g, r) { g.beginPath(); g.moveTo(-r, 0); for (let i = 0; i < 4; i++) g.quadraticCurveTo(-r + (i + .5) * r / 2, i % 2 ? r * .5 : -r * .5, -r + (i + 1) * r / 2, 0); g.stroke(); }
};
function scatter(g, w, h, step, size, colour, skip = () => false) {
  const names = Object.keys(doodle); let i = 0; g.strokeStyle = colour; g.lineCap = g.lineJoin = 'round'; g.lineWidth = size * .13;
  for (let y = step * .5; y < h; y += step * .92) for (let x = step * (.5 + (Math.round(y / step) % 2) * .4); x < w; x += step) { const n = names[(i++ * 3) % names.length]; if (skip(x, y)) continue;
    g.save(); g.translate(x + rnd(-10, 10), y + rnd(-8, 8)); g.rotate(rnd(-.35, .35)); doodle[n](g, size * (n === 'spark' ? .55 : n === 'bean' ? .6 : 1) * rnd(.85, 1.1)); g.restore(); }
}

/* ---------- bake: merge still meshes by material, with a cartoon taper ---------- */
function bake(root, warp) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), sets = new Map(), gone = [];
  (function walk(o) { if (o !== root && o.userData.live) return; if (o.isMesh) { const k = o.material.uuid + o.castShadow; (sets.get(k) || sets.set(k, []).get(k)).push(o); gone.push(o); } o.children.forEach(walk); })(root);
  for (const list of sets.values()) {
    const parts = list.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); return g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld)); });
    const geo = new T.BufferGeometry();
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) {
      const out = new Float32Array(parts.reduce((n, g) => n + g.attributes.position.count, 0) * size); let at = 0;
      parts.forEach(g => { out.set(g.attributes[name].array, at); at += g.attributes[name].array.length; }); geo.setAttribute(name, new T.BufferAttribute(out, size)); }
    if (warp) { const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const q = warp(a.getX(i), a.getY(i), a.getZ(i)); a.setXYZ(i, ...q); } }
    const m = new T.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true; root.add(m);
  }
  gone.forEach(o => o.removeFromParent());
}
