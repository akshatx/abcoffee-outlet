// Everything around the outlet: slab, road, street furniture, vehicles and characters.
function buildStreet(scene, tappable, ticks) {
  const s = group(scene), black = M(C.black, { r: .55 }), white = M(C.white), lime = M(C.lime), steel = M('#2f7d78', { r: .5 });
  const tap = (g, say, extra) => { g.userData.tap = { say, ...extra }; tappable.push(g); };

  /* ---- floating slab ---- */
  box(s, M(C.soil), 10.9, .62, 10.9, 0, -1.02, 1.05, { r: .1 }); box(s, M('#5d3a4a'), 10.3, .3, 10.3, 0, -1.24, 1.05, { r: .12 });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) box(s, M(['#f0c3ac', '#eab59d', '#f6cfb8'][(i * 2 + j * 5) % 3]), 1.785, .5, 1.96, -4.5 + i * 1.8, -.5 + ((i * 7 + j * 3) % 4) * .006, -3.4 + j * 1.98, { r: .05 });
  for (let i = 0; i < 12; i++) box(s, i % 2 ? white : black, .885, .5, .28, -4.95 + i * .9, -.48, 3.72, { r: .06 });
  box(s, M(C.road), 10.8, .36, 2.66, 0, -.62, 5.17, { r: .06 });
  for (let i = 0; i < 5; i++) if (i !== 3) box(s, M(C.yellow), 1.3, .02, .16, -4.3 + i * 2.15, -.265, 5.95, { r: .005, cast: false });
  for (let i = 0; i < 5; i++) box(s, white, .34, .02, 1.9, 2.75 + i * .56, -.268, 5.1, { r: .005, cast: false });
  box(s, black, .95, .03, .5, .6, -.27, 4.22); for (let i = 0; i < 6; i++) box(s, M('#6b6888'), .06, .03, .42, .24 + i * .145, -.25, 4.22, { r: .01 });

  /* ---- soft contact shadows ---- */
  const smudge = tex(128, 128, g => { const f = g.createRadialGradient(64, 64, 6, 64, 64, 64); f.addColorStop(0, 'rgba(50,15,60,.6)'); f.addColorStop(1, 'rgba(50,15,60,0)'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); });
  const smudgeMat = new T.MeshBasicMaterial({ map: smudge, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  const under = (x, z, w, d = w, y = .024) => put(s, new T.PlaneGeometry(w, d), smudgeMat, x, y, z, { rx: -PI / 2, cast: false });
  under(0, -.7, 9.3, 8);

  /* ---- street lamp with signs ---- */
  { const g = group(s, -4.55, 0, 2.2); cyl(g, steel, .13, .2, .5, 0, 0, 0); cyl(g, steel, .065, .1, 6, 0, .4, 0); [.5, 2.6, 5.4].forEach(y => cyl(g, steel, .13, .13, .1, 0, y, 0)); put(g, new T.ConeGeometry(.12, .5, 12), steel, 0, 6.7, 0); tube(g, steel, [[0, 5.9, 0], [.4, 6.15, .1], [.95, 6.1, .2], [1.15, 5.75, .25]], .045); tube(g, steel, [[0, 5.3, 0], [.35, 5.55, .06], [.6, 6.05, .14]], .03); cyl(g, black, .08, .27, .3, 1.15, 5.45, .25); ball(g, Glow('#ffe2a0', .6, 1.6), .16, 1.15, 5.42, .25, { cast: false });
    const sign = tex(640, 200, (c, w, h) => { c.fillStyle = '#17161c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 10; c.strokeRect(12, 12, w - 24, h - 24); inkLogo(c, 46, 72, 340, C.brand); c.fillStyle = '#fff'; c.beginPath(); [[420, 78], [500, 78], [500, 44], [598, 100], [500, 156], [500, 122], [420, 122]].forEach(q => c.lineTo(...q)); c.fill(); });
    const a = group(g, .1, 3.75, .1, .15); box(a, black, 1.5, .46, .05, .2, 0, 0); decal(a, sign, 1.46, .45, .2, .23, .03);
    const r = group(g, 0, 3.0, .1, .15); put(r, new T.CylinderGeometry(.38, .38, .05, 36), white, 0, .25, 0, { rx: PI / 2 }); decal(r, tex(256, 256, c => { c.strokeStyle = C.red; c.lineWidth = 26; c.beginPath(); c.arc(128, 128, 108, 0, 7); c.stroke(); c.strokeStyle = '#17161c'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(98, 92); c.lineTo(98, 112); c.moveTo(158, 92); c.lineTo(158, 112); c.stroke(); c.beginPath(); c.arc(128, 128, 52, .3, PI - .3); c.stroke(); }), .74, .74, 0, .25, .03); under(-4.55, 2.2, 1); }
  // bulbs from the lamp to the shop
  { const A = [-4.5, 5.1, 2.2], B = [-3.4, 3.75, 2.1], q = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - Math.sin(t * PI) * .35, A[2]]; tube(s, black, [0, .25, .5, .75, 1].map(q), .012); for (let i = 1; i < 6; i++) { const p = q(i / 6); ball(s, Glow('#ffd58a', .55, 1.3), .06, p[0], p[1] - .06, p[2], { cast: false }); } }

  /* ---- post box, cone, easel, bins ---- */
  { const g = group(s, -4.55, 0, 3.15, .3), red = M(C.red, { r: .45 }); cyl(g, black, .34, .36, .2, 0, 0, 0); cyl(g, red, .3, .3, 1, 0, .2, 0, { n: 28 }); cyl(g, red, .36, .36, .1, 0, 1.2, 0, { n: 28 }); ball(g, red, .33, 0, 1.28, 0, { s: [1, .55, 1] }); box(g, black, .34, .06, .06, 0, 1.03, .28); decal(g, tex(256, 256, c => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = wide(850, 60); c.fillText('POST', 128, 100); c.font = hand(80); c.fillText('love notes', 128, 175); }), .4, .4, 0, .72, .306); under(-4.55, 3.15, 1.2); }
  { const g = group(s, 2.05, -.26, 6.05); box(g, M('#ff7a2e'), .5, .05, .5, 0, 0, 0); cyl(g, M('#ff7a2e'), .05, .19, .62, 0, .05, 0); cyl(g, white, .108, .148, .16, 0, .28, 0); }
  { const g = group(s, 3.75, 0, 2.85, .5), w = M(C.wood); [[-1, .18, -.16], [1, .18, -.16]].forEach(([k]) => { bar(g, w, [k * .46, 0, .22], [k * .3, 1.75, -.12], .06); }); bar(g, w, [0, 0, -.55], [0, 1.6, -.14], .05); box(g, black, 1.0, 1.32, .05, 0, .36, .07, { rx: -.19 });
    decal(g, tex(500, 660, (c, W, Hh) => { c.fillStyle = C.brand; c.fillRect(0, 0, W, Hh); inkLogo(c, 120, 34, 260, '#0b0b10'); c.fillStyle = '#0b0b10'; c.font = wide(900, 58); c.fillText('Now brewing', 24, 158, 452); c.font = hand(100); c.fillText('at your corner', 30, 232, 440); paintCup(c, 330, 440, 165); c.fillRect(24, 330, 160, 160); c.fillStyle = '#fff'; c.font = wide(850, 44); c.fillText('hot', 46, 384); c.fillText('iced', 46, 430); c.fillText('boba', 46, 474); c.strokeStyle = '#0b0b10'; c.lineWidth = 8; c.save(); c.translate(90, 570); doodle.spark(c, 40); c.restore(); }), .92, 1.22, 0, 1.02, .1, 0, { rx: -.19 }); under(3.75, 2.8, 1.6, 1.3); }
  { const g = group(s, 4.4, 0, -3.35, PI / 2); box(g, M('#2f8f86'), 1.7, .95, 1.05, 0, .12, 0, { r: .06 }); box(g, M('#267a73'), 1.82, .1, 1.16, 0, 1.05, 0); box(g, M('#267a73'), 1.76, .06, 1.1, 0, 1.38, -.3, { rx: .7 }); [-.4, .4].forEach(x => box(g, M('#267a73'), .08, .8, 1.12, x, .2, 0)); [[.4, 1.12, .15], [-.3, 1.15, .1], [.1, 1.2, .25]].forEach((q, i) => ball(g, i ? black : M('#3e3b50'), .27, ...q, { s: [1, .7, 1] })); under(4.4, -3.35, 2, 2.4);
    decal(g, tex(700, 300, c => { c.fillStyle = '#fff'; c.font = hand(200); c.fillText('trash talk', 40, 190); }), 1.3, .56, 0, .62, -.532, PI); }
  { const j = M('#d8a56a'); [[.15, -3.85, .3], [.75, -3.95, -.2], [.45, -3.9, .1, .48]].forEach(([x, z, ry, y = 0], i) => { const g = group(s, x, y, z, ry); box(g, j, .52, .48, .46, 0, 0, 0, { r: .15 }); decal(g, roundel, .28, .28, 0, .24, .235); decal(g, roundel, .28, .28, .265, .24, 0, PI / 2); }); under(.45, -3.9, 1.8, 1.3); }
  [[-4.3, -2.9, 0], [-4.3, -2.9, .34], [-3.7, -3.1, 0]].forEach(([x, z, y], i) => { box(s, i % 2 ? M(C.cobalt) : lime, .55, .32, .42, x, y, z, { r: .04, ry: i * .2 }); }); under(-4, -3, 1.8, 1.2);
  [[3.55, 1.45, .72], [4.95, 1.6, .85], [-4.7, -1.4, .95]].forEach(([x, z, k]) => { plant(s, x, 0, z, k); under(x, z, 1.1); });
  [[1.7, 2.9, C.brand], [-1.2, 3.2, '#fff'], [4.4, 2.0, '#ff9db0']].forEach(([x, z, c], i) => box(s, M(c), .24, .012, .17, x, .02, z, { ry: i, r: .004, cast: false }));
  // stools and table
  { const g = group(s, -4.15, 0, .55); cyl(g, black, .3, .34, .05, 0, 0, 0); cyl(g, black, .04, .04, .72, 0, 0, 0); cyl(g, lime, .42, .42, .07, 0, .72, 0, { n: 32 }); miniCup(g, .1, .79, .05, '#7a4526', 1.3); [[0, .85], [0, -.85]].forEach(([x, z]) => { cyl(g, black, .22, .22, .08, x, .48, z, { n: 24 }); [0, 1, 2, 3].forEach(i => bar(g, black, [x + Math.cos(i * PI / 2) * .24, 0, z + Math.sin(i * PI / 2) * .24], [x + Math.cos(i * PI / 2) * .13, .5, z + Math.sin(i * PI / 2) * .13], .035)); }); under(-4.15, .55, 1.6, 2.6); }

  /* ---- people ---- */
  function person(p, x, z, ry, o) {
    const g = group(p, x, o.y || 0, z, ry, true), skin = M(o.skin, { r: .6 }), top = M(o.top), leg = M(o.leg), hair = M(o.hair || '#1d1418'), sit = o.sit, base = sit ? .56 : .78;
    [-1, 1].forEach(k => { if (sit) { cap(g, leg, .1, .3, k * .13, base, .2, { rx: PI / 2 }); cap(g, leg, .09, .28, k * .13, .32, .4); box(g, M(o.shoe), .17, .12, .34, k * .13, .02, .46, { r: .05 }); } else { cap(g, leg, .115, .5, k * .13, .47, 0); box(g, M(o.shoe), .2, .14, .36, k * .13, 0, .05, { r: .06 }); } });
    const b = group(g, 0, base, 0, 0, true); box(b, top, .56, .66, .36, 0, -.08, 0, { r: .15 }); cyl(b, skin, .08, .08, .12, 0, .54, 0);
    const h = group(b, 0, .82, 0, 0, true); ball(h, skin, .25, 0, 0, 0, { s: [.95, 1.02, .95] }); ball(h, hair, .268, 0, .06, -.045, { s: [1, .95, 1] }); [-1, 1].forEach(k => ball(h, M('#17161c', { flat: 1 }), .028, k * .085, 0, .232, { cast: false })); put(h, new T.TorusGeometry(.055, .013, 6, 12, PI), M('#5b2320', { flat: 1 }), 0, -.075, .222, { rz: PI, cast: false });
    const arm = k => { const a = group(b, k * .31, .42, 0, 0, true); cap(a, top, .1, .2, 0, -.13, 0); cap(a, skin, .07, .2, 0, -.36, 0); return a; };
    return { g, b, h, L: arm(-1), R: arm(1) };
  }
  const phase = (fn) => ticks.push(fn);
  { // customer on the phone, headphones on
    const c = person(s, -.82, 2.95, 2.75, { skin: C.skin, top: '#ff7fb0', leg: '#5f74e8', shoe: '#ffffff' }); [-1, 1].forEach(k => put(c.h, new T.CylinderGeometry(.1, .1, .09, 18), black, k * .26, 0, 0, { rz: PI / 2 })); put(c.h, new T.TorusGeometry(.275, .025, 8, 24, PI), black, 0, .02, 0);
    c.R.rotation.x = -1.25; c.L.rotation.x = -.15; const ph = group(c.R, 0, -.52, .05); box(ph, black, .14, .26, .03, 0, -.05, 0, { r: .02, rx: 1.2 }); decal(c.b, roundel, .3, .3, 0, .24, -.186, PI); tap(c.g, 'one iced mocha boba pls', { hop: 1 }); under(-.82, 2.95, .9); phase(t => { c.h.rotation.x = .16 + Math.sin(t * 5) * .07; c.b.position.y = .78 + Math.abs(Math.sin(t * 2.5)) * .02; }); }
  { // regular at the table
    const c = person(s, -4.15, -.3, 0, { skin: '#d79a6b', top: C.cobalt, leg: C.black, shoe: C.brand, hair: '#4a1f2c', sit: true }); ball(c.h, M('#4a1f2c'), .13, 0, .3, -.1); c.R.rotation.x = -1.4; c.L.rotation.x = -.9; miniCup(c.R, 0, -.6, .05, '#a9c766').rotation.x = 1.4; box(c.h, black, .4, .08, .03, 0, -.01, .235, { r: .02 }); tap(c.g, 'main character energy', { hop: .4 }); phase(t => { c.h.rotation.z = Math.sin(t * 1.4) * .08; c.R.rotation.x = -1.5 - Math.max(0, Math.sin(t * .7)) * .5; }); }
  { // barista
    const c = person(s, .12, .62, 0, { y: .1, skin: '#b8774c', top: C.black, leg: '#2b2938', shoe: '#ffffff' }); box(c.b, lime, .42, .5, .05, 0, -.1, .17, { r: .02 }); decal(c.b, logoTex('#0b0b10'), .34, .066, 0, .28, .2); ball(c.h, black, .275, 0, .1, -.02, { s: [1, .75, 1] }); box(c.h, lime, .34, .035, .24, 0, .1, .3, { r: .015 }); c.L.rotation.x = -1.2; const mc = miniCup(c.L, 0, -.55, .04, '#7a4526', 1.2); mc.rotation.x = 1.2; tap(c.g, 'grab here!', { hop: .6 }); phase(t => { c.R.rotation.z = .5 + Math.sin(t * 6) * .35 * (Math.sin(t * .6) > 0); c.R.rotation.x = -2.6 * (Math.sin(t * .6) > 0 ? 1 : .35); c.h.rotation.y = Math.sin(t * .8) * .35; }); }

  /* ---- street dog ---- */
  { const g = group(s, 2.55, 0, 3.15, .55, true), tan = M('#d9954f'), pale = M('#ffe6c2'); cap(g, tan, .17, .36, 0, .4, 0, { rx: PI / 2 }); [[-.1, .2], [.1, .2], [-.1, -.2], [.1, -.2]].forEach(q => cap(g, tan, .05, .2, q[0], .17, q[1])); const h = group(g, 0, .66, .32, 0, true); ball(h, tan, .18, 0, 0, 0); ball(h, pale, .09, 0, -.05, .16, { s: [1, .8, 1.2] }); ball(h, black, .035, 0, -.01, .26); [-1, 1].forEach(k => { ball(h, M('#17161c', { flat: 1 }), .024, k * .075, .04, .155); put(h, new T.ConeGeometry(.07, .17, 8), M('#a8642d'), k * .11, .19, -.02, { rz: -k * .25 }); }); put(g, new T.TorusGeometry(.14, .045, 8, 18), lime, 0, .54, .24, { rx: .9 }); const tail = group(g, 0, .5, -.32, 0, true); cap(tail, tan, .04, .24, 0, .12, -.08, { rx: -.6 }); under(2.55, 3.15, .9, 1.1); tap(g, 'certified good boy', { hop: 1.4 }); phase(t => { tail.rotation.z = Math.sin(t * 14) * .6; h.rotation.z = Math.sin(t * 1.1) * .18; }); }

  /* ---- auto-rickshaw ---- */
  { const g = group(s, -2.75, -.26, 5.0, 0, true), b = group(g, 0, 0, 0, 0, true), yel = M(C.yellow, { r: .45 }), blk = M('#1e1d26', { r: .4 }), W = 1.16;
    const slab = (m, pts, d, y = 0) => extrude(b, m, poly(pts), d - .08, 0, y, -d / 2 + .04, { b: .04 });
    slab(blk, [[-1.15, .28], [.55, .28], [.6, .42], [-.18, .46], [-.22, .92], [-1.2, .95], [-1.27, .6]], W); slab(yel, [[-1.2, .93], [-.24, .9], [-.24, 1.0], [-1.0, 1.04], [-.93, 1.55], [.62, 1.55], [.66, 1.63], [.5, 1.72], [-.8, 1.74], [-1.05, 1.62]], W + .04);
    slab(blk, [[.62, .34], [1.02, .42], [1.1, .62], [.9, .96], [.78, .96]], W * .78); [-1, 1].forEach(k => { bar(b, blk, [.86, .92, k * .42], [.62, 1.56, k * .52], .05); bar(b, blk, [-.25, .9, k * .55], [-.25, 1.58, k * .55], .045); }); const ws = put(b, new T.PlaneGeometry(.92, .66), glass, .75, 1.25, 0, { ry: PI / 2, cast: false }); ws.rotation.order = 'YXZ'; ws.rotation.set(-.35, PI / 2, 0);
    box(b, M('#7b3b2a'), .42, .16, .9, -.55, .62, 0, { r: .06 }); box(b, M('#7b3b2a'), .14, .5, .9, -.86, .72, 0, { r: .06 }); box(b, M('#7b3b2a'), .3, .14, .5, .1, .62, 0, { r: .05 }); bar(b, blk, [.72, .9, 0], [.5, 1.08, 0], .04); bar(b, blk, [.5, 1.08, -.28], [.5, 1.08, .28], .04);
    ball(b, Glow('#fff2c0', .6, 1.6), .12, 1.08, .74, 0, { s: [.5, 1, 1], cast: false }); [-1, 1].forEach(k => { put(b, new T.CylinderGeometry(.07, .07, .04, 14), M(C.steel, { m: .4, r: .3 }), .72, 1.12, k * .66, { rx: PI / 2 }); decal(b, roundel, .42, .42, -.7, .67, k * (W / 2 + .012), k > 0 ? 0 : PI); }); decal(b, tex(500, 140, c => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = wide(800, 58); c.fillText('HORN OK', 250, 60); c.font = hand(80); c.fillText('coffee pls', 250, 122); }), .9, .25, -1.275, .76, 0, -PI / 2);
    [[.86, 0], [-.78, .5], [-.78, -.5]].forEach(([x, z]) => { put(g, new T.CylinderGeometry(.22, .22, .13, 22), black, x, .22, z, { rx: PI / 2 }); put(g, new T.CylinderGeometry(.1, .1, .14, 16), M(C.steel, { m: .4, r: .35 }), x, .22, z, { rx: PI / 2 }); }); under(-2.75, 5, 3, 1.9, -.245); tap(g, 'beep beep, coffee run', { hop: .7 }); phase(t => { b.position.y = Math.sin(t * 28) * .006; b.rotation.z = Math.sin(t * 3) * .006; }); }

  /* ---- delivery scooter ---- */
  { const g = group(s, 1.35, -.26, 4.95, .25, true), body = M(C.lime, { r: .4 }); [.62, -.55].forEach(x => { put(g, new T.TorusGeometry(.19, .07, 10, 22), black, x, .25, 0); put(g, new T.CylinderGeometry(.1, .1, .08, 14), M(C.steel, { m: .4, r: .3 }), x, .25, 0, { rx: PI / 2 }); });
    extrude(g, body, poly([[-.85, .4], [-.3, .3], [.35, .22], [.42, .32], [-.05, .38], [-.12, .7], [-.8, .74]]), .22, 0, 0, -.11); box(g, body, .09, .62, .36, .45, .3, 0, { rz: .25, r: .04 }); bar(g, black, [.62, .28, 0], [.36, 1.08, 0], .06); box(g, body, .2, .2, .24, .36, .98, 0, { r: .07 }); bar(g, black, [.32, 1.1, -.32], [.32, 1.1, .32], .045); ball(g, Glow('#fff2c0', .6, 1.6), .075, .47, 1.08, 0, { cast: false }); box(g, black, .66, .1, .28, -.42, .73, 0, { r: .05 });
    box(g, black, .56, .54, .56, -.68, .84, 0, { r: .05 }); box(g, lime, .58, .1, .58, -.68, 1.34, 0, { r: .04 }); [1, -1].forEach(k => decal(g, logoTex('#c9db42'), .5, .098, -.68, 1.1, k * .284, k > 0 ? 0 : PI)); decal(g, roundel, .34, .34, -.965, 1.08, 0, -PI / 2); under(1.35, 4.95, 2.1, 1, -.245); tap(g, 'your order is 2 mins away', { hop: .8 }); }
  bake(s); 
  return s;
}
