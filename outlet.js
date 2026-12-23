// The outlet itself: `shop` is the ground floor, `upper` is everything that lifts off.
const PI = Math.PI;
function buildOutlet(scene, tappable, ticks) {
  const shop = group(scene), upper = group(scene);
  const F = 1.8, lime = M(C.lime), black = M(C.black, { r: .55 }), white = M(C.white), cream = M(C.cream);
  const limeWall = new T.MeshStandardMaterial({ color: C.lime, map: wallTex(0), roughness: .8 }), coralWall = new T.MeshStandardMaterial({ color: C.coral, map: wallTex(6), roughness: .85 });
  const letter = Glow('#fffdf2', .85, 1), led = Glow('#eaff6a', .7, 1.25), warm = Glow('#ffd58a', .55, 1.1), neon = Glow('#dcff3c', .8, 1.5);

  /* ---- ground floor shell ---- */
  const checker = tex(1024, 1024, (g, w) => { const n = 12, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#1b1a20' : (i * 5 + j * 3) % 7 === 0 ? C.brand : '#fbf8ef'; g.fillRect(i * s, j * s, s, s); } strokes(g, w, w, 200, .06); });
  const floor = new T.MeshStandardMaterial({ map: checker, roughness: .35 });
  put(shop, new T.BoxGeometry(6.3, .1, 5.7), floor, 0, .05, -.35);
  box(shop, limeWall, 6, 3.6, .2, 0, 0, -3.1); box(shop, limeWall, .2, 3.6, 5, -2.9, 0, -.7); box(shop, limeWall, .2, 3.6, 5, 2.9, 0, -.7);
  box(shop, cream, 5.6, 3.5, .04, 0, .05, -2.97, { r: .01 }); box(shop, cream, .04, 3.5, 4.7, -2.78, .05, -.7, { r: .01 }); box(shop, cream, .04, 3.5, 4.7, 2.78, .05, -.7, { r: .01 });
  [[-2.86, .3], [-.86, .28], [2.82, .38]].forEach(([x, w]) => box(shop, lime, w, 2.6, .3, x, 0, F - .1));
  box(shop, limeWall, 6, 1.2, .2, 0, 2.4, F - .1);
  box(shop, black, 6.1, .14, .08, 0, 0, -3.22); [-3.02, 3.02].forEach(x => box(shop, black, .06, .14, 5, x, 0, -.7));

  /* ---- fascia, strip and 3D sign ---- */
  box(shop, limeWall, 6.5, 1, .4, 0, 2.66, F + .16, { r: .05 }); box(shop, limeWall, .3, 1, 4.9, 3.1, 2.66, -.72, { r: .05 }); box(shop, limeWall, .3, 1, 4.9, -3.1, 2.66, -.72, { r: .05 });
  box(shop, black, 6.6, .08, .5, 0, 3.6, F + .16); [-3.1, 3.1].forEach(x => box(shop, black, .4, .08, 5, x, 3.6, -.72));
  logo3d(shop, 4.1, .13, 0, 3.17, F + .37, letter, black);
  box(shop, black, 6.42, .3, .36, 0, 2.37, F + .15, { r: .02 });
  decal(shop, tex(1400, 72, (g, w, h) => { g.fillStyle = '#fff'; g.font = wide(700, 45); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Built for daily habit. Download the app now.', w / 2, h / 2 + 2); }), 5.4, .278, 0, 2.52, F + .345);
  const hindi = tex(900, 260, g => { g.font = deva(190); g.textBaseline = 'middle'; g.textAlign = 'center'; for (let i = 12; i; i--) { g.fillStyle = '#17161c'; g.fillText('अबकॉफी', 450 + i, 142 + i); } g.fillStyle = '#fffdf2'; g.fillText('अबकॉफी', 450, 142); });
  decal(shop, hindi, 2.9, .84, 3.262, 3.12, -.5, PI / 2); decal(shop, hindi, 2.9, .84, -3.262, 3.12, -.5, -PI / 2);
  [-2.3, 0, 2.3].forEach(x => { tube(shop, black, [[x, 3.62, F + .1], [x, 3.95, F + .2], [x, 4, F + .55], [x, 3.86, F + .68]], .025); cyl(shop, black, .05, .13, .14, x, 3.72, F + .68); ball(shop, warm, .07, x, 3.72, F + .68); });

  /* ---- pickup window: fluted counter ---- */
  box(shop, lime, 3.4, 1.05, .22, .98, 0, F - .08);
  for (let x = -.66; x < 2.64; x += .1) box(shop, lime, .078, .98, .08, x, .05, F + .05, { r: .035 });
  box(shop, black, 3.4, .1, .16, .98, 0, F + .08);
  decal(shop, tex(900, 360, g => { g.fillStyle = '#111'; g.textAlign = 'center'; g.font = wide(800, 84); g.fillText('Order on the app,', 450, 130); g.font = hand(170); g.fillText('Grab here', 450, 275); }), 2.1, .84, 1, .56, F + .102);
  box(shop, white, 3.62, .09, 1.35, .98, 1.05, F - .3, { r: .04 }); box(shop, led, 3.4, .03, .04, .98, 1.015, F + .26, { cast: false });
  [[-.68, .1], [1.62, .07], [2.6, .1]].forEach(([x, w]) => box(shop, black, w, 1.24, .1, x, 1.14, F - .02)); box(shop, black, 3.38, .08, .1, .98, 2.32, F - .02);
  put(shop, new T.PlaneGeometry(.95, 1.2), glass, 2.1, 1.74, F, { cast: false });
  decal(shop, tex(400, 400, g => { g.fillStyle = '#fff'; g.font = wide(800, 54); g.fillText('PICKUP', 30, 90); g.fillText('FOR', 30, 150); g.font = hand(130); g.fillText('the culture', 24, 260); }), .8, .8, 2.13, 1.62, F + .02);

  /* ---- door and awning ---- */
  box(shop, black, .09, 2.36, .12, -2.68, .1, F - .02); box(shop, black, .09, 2.36, .12, -1.04, .1, F - .02);
  const door = group(shop, -2.62, .1, F - .02, -.75);
  [[.04], [1.46]].forEach(([x]) => box(door, black, .08, 2.2, .07, x, 0, 0)); [0, 2.12].forEach(y => box(door, black, 1.5, .1, .07, .75, y, 0));
  put(door, new T.PlaneGeometry(1.4, 2), glass, .75, 1.1, 0, { cast: false }); box(door, led, .04, .7, .05, 1.36, .8, .08, { cast: false });
  decal(door, tex(500, 600, g => { g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.save(); g.translate(250, 210); doodle.cup(g, 110); g.restore(); g.textAlign = 'center'; g.font = wide(800, 46); g.fillText('The real find', 250, 440); g.font = hand(100); g.fillText('on this corner', 250, 520); }), 1.1, 1.32, .75, 1.15, .02);
  for (let i = 0; i < 8; i++) { const m = i % 2 ? white : black, w = .245, x = -2.72 + i * w; box(shop, m, w, .05, 1.02, x, 2.06, F + .77, { r: .01, rx: .42 }); const y = 1.875, z = F + 1.235;
    box(shop, m, w, .1, .04, x, y - .03, z, { r: .005 }); put(shop, new T.CylinderGeometry(w / 2, w / 2, .04, 16, 1, false, -PI / 2, PI), m, x, y - .03, z, { rx: PI / 2 }); }
  [-2.84, -.9].forEach(x => bar(shop, black, [x, 1.9, F + .1], [x, 1.93, F + 1.2], .03));

  /* ---- inside ---- */
  const inside = tex(1024, 576, (g, w, h) => { g.fillStyle = '#0b0b10'; g.fillRect(0, 0, w, h); inkLogo(g, 40, 32, 300, C.brand); g.font = wide(700, 30);
    [['Coffee', ['Americano', 'Cappuccino', 'Flat White', 'Iced Latte', 'Cold Brew']], ['Matcha', ['Iced Matcha', 'Matcha Latte', 'Mango Matcha']], ['Protein', ['Procaff', 'Procaff Mocha', 'Choco Shake']]].forEach(([t, l], i) => { const x = 40 + i * 330; g.fillStyle = C.brand; g.fillRect(x, 120, 290, 50); g.fillStyle = '#0b0b10'; g.fillText(t, x + 14, 156); g.fillStyle = '#fff'; l.forEach((s, j) => g.fillText(s, x + 8, 226 + j * 58)); }); });
  const promo = tex(1024, 576, (g, w, h) => { g.fillStyle = C.brand; g.fillRect(0, 0, w, h); g.fillStyle = '#0b0b10'; g.font = wide(850, 92); g.fillText('Iced', 60, 170); g.fillText('Mocha', 60, 270); g.font = hand(210); g.fillText('Boba', 60, 440); paintCup(g, 770, 300, 200); g.strokeStyle = '#0b0b10'; g.lineWidth = 8; [[540, 110], [960, 90], [520, 480]].forEach(q => { g.save(); g.translate(...q); doodle.spark(g, 34); g.restore(); }); });
  [[.25, inside], [1.95, promo]].forEach(([x, t]) => { box(shop, black, 1.66, .98, .08, x, 1.62, -2.86); decal(shop, t, 1.58, .9, x, 2.11, -2.81, 0, { glow: [.85, 1] }); });
  box(shop, lime, 3.5, .95, .6, 1, .1, -2.6); box(shop, white, 3.55, .07, .66, 1, 1.05, -2.58); [-.3, .1, .5].forEach(x => { for (let j = 0; j < 3; j++) cyl(shop, j % 2 ? black : lime, .075, .055, .16, x, 1.12 + j * .1, -2.6); });
  box(shop, M(C.steel, { r: .3, m: .4 }), .7, .75, .5, 1.6, 1.12, -2.6); box(shop, black, .45, .6, .4, 2.35, 1.12, -2.6);
  // espresso machine, facing the street
  const em = group(shop, 1.55, 1.14, 1.32); box(em, white, 1.06, .5, .56, 0, .06, 0, { r: .1 }); box(em, lime, .86, .3, .03, 0, .18, .285); decal(em, logoTex('#0b0b10'), .8, .156, 0, .33, .305); box(em, M(C.steel, { r: .3, m: .4 }), 1, .04, .5, 0, .57, 0); [-.35, -.2, -.05, .1, .25, .4].forEach((x, i) => cyl(em, i % 2 ? lime : black, .06, .045, .12, x, .61, 0)); [-.4, .4].forEach(x => box(em, black, .1, .08, .4, x, 0, 0));
  // grinder with a hopper of beans
  const gr = group(shop, .72, 1.14, 1.35); box(gr, white, .26, .48, .3, 0, 0, 0, { r: .06 }); cyl(gr, M('#4b2a1c'), .15, .08, .22, 0, .5, 0); cyl(gr, glass, .19, .09, .34, 0, .48, 0); cyl(gr, black, .2, .2, .04, 0, .82, 0); const rd = decal(gr, roundel, .17, .17, 0, .3, .155);
  // pastry case and beans shelf on the customer side
  box(shop, black, .9, .9, .5, -.38, .1, -.9); box(shop, warm, .8, .03, .42, -.38, 1.03, -.9, { cast: false }); put(shop, new T.BoxGeometry(.88, .55, .48), glass, -.38, 1.32, -.9, { cast: false }); [-.6, -.36, -.14].forEach(x => ball(shop, M('#d98a3d'), .1, x, 1.12, -.9, { s: [1, .7, 1.2] }));
  [1.1, 1.6, 2.1].forEach((y, j) => { box(shop, M(C.wood), .28, .05, 1.8, -2.62, y, -1.4); for (let i = 0; i < 6; i++) box(shop, (i + j) % 2 ? lime : black, .16, .3, .2, -2.62, y + .05, -2.15 + i * .3, { r: .03 }); });
  box(shop, lime, .4, .42, 1.5, -2.55, .1, .5, { r: .08 }); cyl(shop, M('#d9f1ff', { r: .1, flat: 1 }), .42, .42, .04, -2.73, 1.55, .5, { rz: PI / 2, n: 32 });
  // self-ordering station
  const so = group(shop, -.98, .1, .55, -PI / 2); box(so, white, .46, 1.0, .28, 0, 0, 0, { r: .05 }); box(so, black, .5, .82, .08, 0, .98, .06, { rx: -.14 });
  decal(so, tex(300, 500, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = C.brand; g.fillRect(0, 0, w, 110); inkLogo(g, 40, 40, 220, '#0b0b10'); for (let i = 0; i < 6; i++) { g.fillStyle = ['#ffd6c9', '#d8e0ff', '#eaf3a8'][i % 3]; g.fillRect(20 + (i % 2) * 135, 130 + (i >> 1) * 115, 125, 100); paintCup(g, 82 + (i % 2) * 135, 186 + (i >> 1) * 115, 34); } }), .43, .74, 0, 1.39, .107, 0, { rx: -.14, glow: [.8, .95] });
  [-1.9, .2, 1.2, 2.2].forEach(x => { cyl(shop, black, .07, .07, .16, x, 2.95, .5); ball(shop, warm, .06, x, 2.94, .5); }); box(shop, black, 5, .05, .05, 0, 3.12, .5);

  /* ---- mural side: doodles, arch hatch, circles ---- */
  const X = 3.012;
  decal(shop, tex(1536, 760, (g, w, h) => { scatter(g, w, h, 150, 46, '#16151b', (x, y) => (x > 250 && x < 770 && y > 60) || (x > 730 && y > 190 && y < 600 && x < 1290) || y > h - 60); g.fillStyle = '#16151b'; g.textAlign = 'center'; g.font = wide(800, 50); g.fillText('Let your hand', 1010, 450); g.fillText('take you to', 1010, 508); g.font = hand(120); g.fillText('Euphoria', 1010, 590); g.font = wide(700, 30); g.fillText('Takeaway', 890, 376); g.fillText('Delivery', 1130, 376); }), 4.9, 2.42, X, 1.36, -.72, PI / 2);
  const arch = (w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, PI, 0, true); s.lineTo(w / 2, 0); return s; };
  const hatch = group(shop, X, .1, .07, PI / 2); extrude(hatch, black, arch(1.24, 2.16), .05, 0, 0, 0); put(hatch, new T.ShapeGeometry(arch(1.02, 2.02)), M('#2c2a38', { r: .3 }), 0, .04, .086, { cast: false });
  { const p = []; for (let i = 0; i <= 5; i++) p.push([-.66, i * .3, .12]); for (let i = 1; i < 14; i++) { const a = PI - i * PI / 14; p.push([Math.cos(a) * .66, 1.54 + Math.sin(a) * .66, .12]); } for (let i = 5; i >= 0; i--) p.push([.66, i * .3, .12]); tube(hatch, neon, p, .028, { n: 60, cast: false }); }
  decal(hatch, tex(400, 700, g => { g.fillStyle = g.strokeStyle = C.brand; g.textAlign = 'center'; g.lineWidth = 10; g.lineCap = 'round'; g.save(); g.translate(200, 200); doodle.smile(g, 95); g.restore(); g.font = wide(850, 62); g.fillText('Grab', 200, 380); g.font = hand(140); g.fillText('and go', 200, 465); }), .86, 1.5, 0, 1.02, .1, 0, { glow: [.7, 1] }); box(hatch, white, 1.05, .07, .3, 0, .42, .16); [-.25, .1].forEach((x, i) => miniCup(hatch, x, .49, .2, i ? '#7a4526' : '#a9c766'));
  [[-1.11, 'bag'], [-1.88, 'go']].forEach(([z, k]) => { put(shop, new T.CylinderGeometry(.27, .27, .05, 32), black, X + .02, 1.72, z, { rz: PI / 2 }); const c = decal(shop, tex(256, 256, g => { g.fillStyle = '#fbf8ef'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); if (k === 'bag') paintCup(g, 128, 140, 62); else { g.strokeStyle = '#16151b'; g.lineWidth = 12; g.lineCap = 'round'; g.translate(128, 128); doodle.bolt(g, 76); } }), .48, .48, X + .055, 1.72, z, PI / 2); });
  ac(shop, 3.28, 1.9, -2.55, PI / 2); tube(shop, black, [[3.06, 2.1, -2.1], [3.06, 1.6, -2.05], [3.06, .9, -2.08], [3.06, .2, -2.05]], .025); box(shop, white, .12, .42, .3, 3.07, .8, -2.72); 

  /* ---- left side: bill posters, drainpipe, blade sign ---- */
  posters(shop); tube(shop, M(C.cobalt), [[-3.12, 3.5, -2.9], [-3.12, 2, -2.9], [-3.12, .25, -2.9], [-3.3, .1, -2.9]], .06); ac(shop, -3.3, 1.7, -2.2, -PI / 2);
  const blade = group(shop, -3.62, 3.72, F - .1); box(blade, black, .74, 1.5, .16, 0, .1, 0, { r: .06 }); [1, -1].forEach(s => decal(blade, tex(256, 520, (g, w, h) => { g.fillStyle = '#17161c'; g.fillRect(0, 0, w, h); g.fillStyle = C.brand; g.font = wide(850, 92); g.textAlign = 'center'; inkLogo(g, 28, 52, 200, C.brand, AB, 0, 482); ['HOT', 'ICED', 'NOW'].forEach((t, i) => { g.font = wide(850, 66); g.fillStyle = i === 1 ? '#fff' : C.brand; g.fillText(t, w / 2, 268 + i * 92); }); }), .66, 1.36, 0, .85, s * .084, s > 0 ? 0 : PI, { glow: [.85, 1.1] })); box(blade, black, .5, .06, .06, .45, 1.3, 0); box(blade, black, .5, .06, .06, .45, .4, 0);

  /* ---- back wall ---- */
  decal(shop, tex(1536, 420, (g, w, h) => { g.fillStyle = '#121118'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = wide(650, 170); g.fillText('·kaw·fee/', 1010, 225); g.fillText('/', 90, 225); g.font = deva(220); g.fillText('अब', 300, 240); }), 3.7, 1.01, -.85, 1.75, -3.215, PI);
  const bd = group(shop, 1.9, .05, -3.2, PI); box(bd, black, 1.2, 2.3, .08, 0, 0, 0); box(bd, M(C.cobalt), 1.02, 2.15, .08, 0, .05, .04); ball(bd, M(C.steel), .05, .38, 1.1, .12); decal(bd, tex(400, 160, g => { g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = wide(800, 64); g.fillText('Crew', 200, 70); g.font = hand(90); g.fillText('only (sorry)', 200, 136); }), .8, .32, 0, 1.65, .085); box(shop, black, 1.5, .08, .6, 1.9, 2.42, -3.45);
  tube(shop, M(C.yellow), [[-2.8, .1, -3.3], [-2.8, 1, -3.3], [-2.8, 2.6, -3.3], [-2.6, 2.75, -3.3], [-1, 2.75, -3.3], [.6, 2.75, -3.3]], .04);

  /* ================= upper floor ================= */
  const Y = 3.7;
  box(upper, coralWall, 5.9, 3, 4.9, 0, Y, -.7, { r: .04 }); box(upper, cream, 6.2, .16, 5.2, 0, Y - .02, -.7);
  [[-2.92, 1.72], [2.92, 1.72], [2.92, -3.12], [-2.92, -3.12]].forEach(([x, z]) => { for (let i = 0; i < 7; i++) { const s = i % 2 ? .42 : .6; box(upper, i % 3 ? cream : M('#ffd9a8'), s, .37, s, x - Math.sign(x) * (s / 2 - .12), Y + .17 + i * .385, z - Math.sign(z + .7) * (s / 2 - .12), { r: .05 }); } });
  const lit = Glow('#ffcf7a', .5, 1.15), dark = M('#2b3a78', { r: .15, flat: 1 });
  const win = (x, y, z, ry, w, h, on, shut) => { const g = group(upper, x, y, z, ry); box(g, cream, w + .24, h + .2, .12, 0, -.1, 0); box(g, on ? lit : dark, w, h, .06, 0, 0, .05, { cast: false, r: .01 }); if (on) box(g, M(C.limeHi), w, h * .3, .03, 0, h * .7, .09, { r: .01 }); box(g, cream, .05, h, .08, 0, 0, .07); box(g, cream, w, .05, .08, 0, h * .52, .07); box(g, cream, w + .44, .13, .3, 0, -.2, .1); box(g, cream, w + .46, .1, .26, 0, h + .1, .08); box(g, cream, w + .3, .1, .2, 0, h + .19, .06);
    if (shut) [-1, 1].forEach(s => { const q = group(g, s * (w / 2 + .1), 0, .08, s * -.5 + (s < 0 ? PI : 0)); box(q, M(C.cobalt), w * .5, h, .06, w * .25, 0, 0); for (let i = 0; i < 7; i++) box(q, M('#5566f5'), w * .38, .05, .03, w * .25, .12 + i * (h - .2) / 7, s * .045, { r: .01 }); }); return g; };
  win(-1.6, Y + .85, 1.76, 0, .82, 1.5, false, true); win(3.0 - .04, Y + .85, .85, PI / 2, .82, 1.5, true, true); win(-2.96, Y + .85, .5, -PI / 2, .8, 1.5, true, true); win(-2.96, Y + .85, -1.8, -PI / 2, .8, 1.5, false, true); win(-1.3, Y + .85, -3.16, PI, .85, 1.4, true, false); win(1.3, Y + .85, -3.16, PI, .85, 1.4, false, false);
  ac(upper, -.35, Y + .5, 2.05, 0);
  // balcony with plants and washing
  win(1.5, Y + .3, 1.76, 0, 1.05, 2, true, true); box(upper, cream, 2.3, .14, .95, 1.5, Y + .1, 2.2); [.6, 2.4].forEach(x => extrude(upper, cream, poly([[0, 0], [.6, 0], [0, -.4]]), .1, x + .05, Y + .1, 1.76, { ry: -PI / 2 }));
  for (let i = 0; i <= 12; i++) box(upper, black, .035, .62, .035, .42 + i * .18, Y + .22, 2.62, { r: .01 }); [.42, 2.58].forEach(x => { for (let i = 0; i < 4; i++) box(upper, black, .035, .62, .035, x, Y + .22, 1.9 + i * .2, { r: .01 }); box(upper, black, .06, .06, .85, x, Y + .82, 2.2); }); box(upper, black, 2.24, .06, .07, 1.5, Y + .82, 2.62);
  [.62, 2.38].forEach((x, i) => plant(upper, x, Y + .24, 2.4, .5 + i * .1)); 
  const tee = poly([[-.2, 0], [.2, 0], [.2, .36], [.33, .26], [.42, .38], [.2, .56], [-.2, .56], [-.42, .38], [-.33, .26], [-.2, .36]]); [[1.15, black, C.brand], [1.85, lime, '#0b0b10']].forEach(([x, m, k]) => { extrude(upper, m, tee, .03, x, Y + .32, 2.68, { b: .012, rx: .05 }); decal(upper, tex(256, 128, g => inkLogo(g, 20, 14, 216, k, AB, 0, 482)), .3, .15, x, Y + .66, 2.745); });
  // big mural
  decal(upper, tex(1024, 1024, mural), 2.7, 2.7, 2.962, Y + 1.55, -1.55, PI / 2);
  // cornice
  box(upper, cream, 6.3, .16, .5, 0, Y + 2.72, 1.9); box(upper, cream, 6.6, .16, .72, 0, Y + 3.02, 1.95); for (let i = 0; i < 9; i++) box(upper, i % 2 ? cream : M('#ffd9a8'), .16, .34, .36, -2.88 + i * .72, Y + 2.66, 1.98, { r: .05 });
  extrude(upper, cream, poly([[-1.5, 0], [1.5, 0], [.9, .28], [0, .72], [-.9, .28]]), .3, 0, Y + 3.16, 1.86); put(upper, new T.CylinderGeometry(.3, .3, .06, 32), black, 0, Y + 3.46, 2.21, { rx: PI / 2 }); decal(upper, roundel, .54, .54, 0, Y + 3.46, 2.246);
  [[2.95, .3, 5.1], [-2.95, .3, 5.1]].forEach(([x, w, d]) => box(upper, M(C.coral), w, .5, d, x, Y + 2.95, -.7, { r: .08 })); box(upper, M(C.coral), 6.2, .5, .3, 0, Y + 2.95, -3.15, { r: .08 }); box(upper, M('#d9a6a0'), 5.7, .06, 4.7, 0, Y + 2.99, -.7);

  /* ---- roof: trestle, giant iced coffee, water tank ---- */
  const R = Y + 3.05, cx = .5, cz = -.7, steel = M('#33304a', { r: .5 }), H = 1.5;
  const foot = [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], head = foot.map(q => q.map(v => v * .62)); foot.forEach((a, i) => { const b = foot[(i + 1) % 4], h = head[i], k = head[(i + 1) % 4], P = (q, y) => [cx + q[0], R + y, cz + q[1]]; bar(upper, steel, P(a, 0), P(h, H), .11); bar(upper, steel, P(a, .1), P(k, H - .1), .06); bar(upper, steel, P(b, .1), P(h, H - .1), .06); box(upper, black, .26, .08, .26, cx + a[0], R, cz + a[1]); });
  cyl(upper, lime, 1.12, 1.02, .16, cx, R + H, cz, { n: 40 }); cyl(upper, black, 1.16, 1.16, .05, cx, R + H + .16, cz, { n: 40 });
  const cup = group(upper, cx, R + H + .21, cz, .3, true); cup.scale.setScalar(1.12); bigCup(cup); cup.userData.tap = { say: 'extra boba, no regrets', kick: 1 }; tappable.push(cup);
  { const x = -1.95, z = -2.1; box(upper, M('#d98d7f'), 1.1, .3, 1.1, x, R, z); cyl(upper, M('#24222c', { r: .45 }), .5, .5, .95, x, R + .3, z, { n: 28 }); [.45, .7, .95].forEach(y => cyl(upper, black, .53, .53, .05, x, R + y, z, { n: 28 })); cyl(upper, M('#24222c', { r: .45 }), .2, .5, .2, x, R + 1.25, z, { n: 28 }); cyl(upper, black, .2, .2, .08, x, R + 1.45, z); decal(upper, logoTex('#c9db42'), .62, .12, x, R + .84, z + .512); }
  { const d = group(upper, 2.3, R, -2.5, .7); cyl(d, steel, .03, .03, .6, 0, 0, 0); const s = put(d, new T.SphereGeometry(.42, 20, 10, 0, 7, 0, .9), M('#dfe2f2'), 0, .55, .1, { rx: -2.2 }); s.material = M('#dfe2f2').clone(); s.material.side = T.DoubleSide; ball(d, black, .05, 0, .78, .3); }
  [[-2.4, 1.2, .55], [-2.45, .6, .42], [2.45, 1.3, .5]].forEach(q => plant(upper, q[0], R, q[1], q[2])); 
  { const s = group(upper, -1.55, R, .75, .5); box(s, lime, .5, .08, .95, 0, .24, 0, { rx: .06 }); box(s, lime, .5, .08, .7, 0, .42, -.62, { rx: 1 }); [[-.2, .35], [.2, .35], [-.2, -.35], [.2, -.35]].forEach(q => box(s, black, .05, .26, .05, q[0], 0, q[1])); }
  // festoon bulbs above the roof
  const poles = [[-2.75, 1.55], [2.75, 1.55], [2.75, -2.95], [-2.75, -2.95]]; poles.forEach(([x, z], i) => { box(upper, black, .06, 1.35, .06, x, R + .3, z); const [u, v] = poles[(i + 1) % 4], pt = t => [x + (u - x) * t, R + 1.6 - Math.sin(t * PI) * .4, z + (v - z) * t]; tube(upper, black, [0, .25, .5, .75, 1].map(pt), .012); for (let k = 1; k < 9; k++) { const q = pt(k / 9); ball(upper, warm, .055, q[0], q[1] - .06, q[2], { cast: false }); } });
  // pigeons
  [[-1.9, 2.05, .4], [-1.5, 2.1, -.5], [2.2, 2.05, .2]].forEach(([x, z, ry], i) => { const b = group(upper, x * 1.13, Y + 3.18, z * 1.13, ry, true); const grey = M(i === 1 ? '#f4eee6' : '#8086a8'); ball(b, grey, .13, 0, .15, 0, { s: [.8, .85, 1.25] }); ball(b, M('#4f8a7c'), .075, 0, .29, .12); put(b, new T.ConeGeometry(.02, .06, 6), M(C.yellow), 0, .28, .21, { rx: PI / 2 }); box(b, grey, .1, .03, .2, 0, .13, -.2); b.userData.tap = { say: 'coo coo', hop: 1 }; tappable.push(b); ticks.push(t => { b.children[1].position.z = .12 + Math.max(0, Math.sin(t * 5 + i * 2)) * .03 * (Math.sin(t * .8 + i) > 0); }); });

  const warp = (x, y, z) => { const k = 1 + Math.max(0, y) * .019; return [x * k, y, (z + .7) * k - .7]; };
  bake(shop, warp); bake(upper, warp); cup.position.x *= 1.15; 
  return { shop, upper, cup };
}

function paintCup(g, x, y, r) { // flat iced-coffee illustration
  g.save(); g.translate(x, y); const s = new Path2D(`M${-r * .55} ${-r * .6}L${-r * .4} ${r}L${r * .4} ${r}L${r * .55} ${-r * .6}Z`); const f = g.createLinearGradient(0, -r * .6, 0, r); f.addColorStop(0, '#5b2f1c'); f.addColorStop(.4, '#a8673d'); f.addColorStop(.75, '#f7e6d2'); f.addColorStop(1, '#fff'); g.fillStyle = f; g.fill(s);
  g.save(); g.clip(s); g.fillStyle = '#1d1113'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc((i % 7 - 3) * r * .15, r * (.9 - (i / 7 | 0) * .15), r * .08, 0, 7); g.fill(); } g.restore();
  g.fillStyle = '#fff'; g.fillRect(-r * .62, -r * .72, r * 1.24, r * .14); g.strokeStyle = '#17161c'; g.lineWidth = r * .05; g.stroke(s); g.strokeRect(-r * .62, -r * .72, r * 1.24, r * .14); g.lineWidth = r * .11; g.beginPath(); g.moveTo(r * .06, -r * .72); g.lineTo(r * .3, -r * 1.3); g.stroke(); g.restore();
}
function mural(g, w) { // melting iced coffee in shades, painted straight on the plaster
  g.lineJoin = g.lineCap = 'round'; g.save(); g.translate(w / 2, 480);
  g.fillStyle = C.brand; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 2, r = 350 + Math.sin(a * 7) * 38 + Math.sin(a * 3 + 1) * 26; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill();
  [[-210, 150], [-120, 80], [40, 140], [150, 95], [230, 175]].forEach(([x, l]) => { g.lineWidth = 44; g.strokeStyle = C.brand; g.beginPath(); g.moveTo(x, 230); g.lineTo(x, 300 + l); g.stroke(); });
  g.rotate(-.1); const s = new Path2D('M-190 -190L-140 300Q0 340 140 300L190 -190Z'), f = g.createLinearGradient(0, -190, 0, 300); f.addColorStop(0, '#4d2517'); f.addColorStop(.45, '#9b5a33'); f.addColorStop(.8, '#ffeedb'); f.addColorStop(1, '#fff'); g.fillStyle = f; g.fill(s);
  g.fillStyle = '#17161c'; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc((i % 8 - 3.5) * 33, 280 - (i >> 3) * 34, 17, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff55'; [[-90, -120, .3], [40, -90, -.4], [110, -140, .6]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-36, -36, 72, 72); g.restore(); });
  g.strokeStyle = '#17161c'; g.lineWidth = 16; g.stroke(s); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, -198, 214, 40, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 40; g.beginPath(); g.moveTo(40, -210); g.lineTo(110, -420); g.stroke(); g.strokeStyle = '#3142d6'; g.lineWidth = 22; g.stroke();
  g.fillStyle = '#17161c'; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(k * 14, -20); g.lineTo(k * 128, -26); g.lineTo(k * 112, 52); g.quadraticCurveTo(k * 60, 82, k * 24, 44); g.closePath(); g.fill(); }); g.fillRect(-24, -20, 48, 14); g.fillStyle = '#fff'; [-90, 48].forEach(x => { g.beginPath(); g.moveTo(x, -10); g.lineTo(x + 22, -10); g.lineTo(x + 6, 28); g.lineTo(x - 12, 28); g.fill(); });
  g.strokeStyle = '#17161c'; g.lineWidth = 14; g.beginPath(); g.moveTo(-52, 108); g.quadraticCurveTo(10, 165, 70, 96); g.stroke(); g.restore();
  g.strokeStyle = '#fff'; g.lineWidth = 14; [[130, 160, 60], [900, 230, 74], [860, 830, 44]].forEach(([x, y, r]) => { g.save(); g.translate(x, y); doodle.spark(g, r); g.restore(); });
  g.save(); g.translate(180, 930); g.rotate(-.08); g.font = deva(170); g.lineWidth = 22; g.strokeStyle = '#17161c'; g.strokeText('अब', -90, 20); g.fillStyle = '#fff'; g.fillText('अब', -90, 20); g.restore();
}
function bigCup(p) {
  const layers = tex(64, 512, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); [[0, '#4a2113'], [.3, '#7d4426'], [.55, '#c98f63'], [.75, '#ffe9d2'], [1, '#fff6ea']].forEach(q => f.addColorStop(...q)); g.fillStyle = f; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,240,220,${rnd(.18)})`; g.beginPath(); g.ellipse(rnd(w), rnd(80, 380), rnd(4, 18), rnd(10, 70), 0, 0, 7); g.fill(); } });
  cyl(p, new T.MeshStandardMaterial({ map: layers, roughness: .35 }), .84, .62, 1.75, 0, .06, 0, { n: 40 });
  const shell = new T.MeshStandardMaterial({ color: '#eaf4ff', transparent: true, opacity: .26, roughness: .05, depthWrite: false }); cyl(p, shell, .97, .68, 2.12, 0, 0, 0, { n: 40, open: true });
  for (let i = 0; i < 46; i++) { const a = i * 2.4, y = .14 + (i % 4) * .13; ball(p, M('#1c0f12', { r: .25, flat: 1 }), .085, Math.cos(a) * (.6 + y * .11), y, Math.sin(a) * (.6 + y * .11), { cast: false }); }
  for (let i = 0; i < 9; i++) { const a = i * .7; box(p, M('#fff4e6', { r: .15, flat: 1 }), .3, .3, .3, Math.cos(a) * .52, 1.62 + rnd(.18), Math.sin(a) * .52, { rx: rnd(2), ry: rnd(2), r: .05 }); }
  const band = tex(2048, 400, (g, w, h) => { g.fillStyle = C.brand; g.fillRect(0, 0, w, h); g.fillStyle = '#17161c'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); for (let i = 0; i < 2; i++) { inkLogo(g, 90 + i * 1024, 130, 720, '#0b0b10'); g.strokeStyle = '#0b0b10'; g.lineWidth = 12; g.lineCap = 'round'; g.save(); g.translate(920 + i * 1024, 200); doodle.smile(g, 74); g.restore(); } });
  cyl(p, new T.MeshStandardMaterial({ map: band, roughness: .7 }), .905, .815, .72, 0, .78, 0, { n: 48, open: true });
  cyl(p, M(C.white), 1.02, 1.02, .12, 0, 2.08, 0, { n: 40 }); cyl(p, M(C.white), .8, .96, .16, 0, 2.2, 0, { n: 40 }); cyl(p, M(C.white), .74, .78, .05, 0, 2.36, 0, { n: 40 });
  const straw = cyl(p, new T.MeshStandardMaterial({ map: tex(64, 256, (g, w, h) => { g.fillStyle = '#17161c'; g.fillRect(0, 0, w, h); g.fillStyle = C.brand; for (let i = -2; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 40); g.lineTo(w, i * 40 + 40); g.lineTo(w, i * 40 + 60); g.lineTo(0, i * 40 + 20); g.fill(); } }), roughness: .5 }), .11, .11, 1.5, .28, 2.1, 0, { rz: -.2 });
}
function miniCup(p, x, y, z, colour, s = 1) { const g = group(p, x, y, z); g.scale.setScalar(s); cyl(g, M(colour), .07, .05, .17, 0, 0, 0); cyl(g, M(C.white), .078, .078, .025, 0, .17, 0); cyl(g, M(C.black), .012, .012, .14, .02, .17, 0, { rz: -.2 }); return g; }
function plant(p, x, y, z, s) { const g = group(p, x, y, z, rnd(6)); g.scale.setScalar(s); cyl(g, M(C.black), .3, .22, .42, 0, 0, 0); for (let i = 0; i < 11; i++) { const a = i * 2.4, l = rnd(.7, 1.25); const leaf = extrude(g, M(i % 3 ? '#2f9e5b' : '#7fc242'), poly([[-.02, 0], [.13, l * .4], [.09, l * .75], [0, l], [-.09, l * .75], [-.13, l * .4]]), .015, 0, .36, 0, { b: .01 }); leaf.rotation.order = 'YXZ'; leaf.rotation.set(rnd(.25, .85), a, 0); } }
function ac(p, x, y, z, ry) { const g = group(p, x, y, z, ry); box(g, M(C.white), .86, .6, .36, 0, 0, 0, { r: .05 }); put(g, new T.CylinderGeometry(.23, .23, .03, 28), M(C.black), -.14, .3, .18, { rx: PI / 2 }); [-.12, -.04, .04, .12].forEach(k => box(g, M(C.white), .4, .03, .03, -.14, .285 + k, .2, { r: .01 })); decal(g, roundel, .15, .15, .29, .43, .185); [-.3, .3].forEach(k => { box(g, M(C.black), .04, .05, .4, k, -.05, -.05); bar(g, M(C.black), [k, -.03, .12], [k, -.35, -.2], .04); }); }
function posters(p) {
  const art = [(g, w, h) => { g.fillStyle = '#17161c'; g.fillRect(0, 0, w, h); g.fillStyle = C.brand; g.font = wide(900, 84); g.fillText('3 taps', 30, 120); g.fillText('NO', 30, 215); g.fillText('traps', 30, 310); g.strokeStyle = C.brand; g.lineWidth = 10; g.save(); g.translate(280, 440); doodle.bolt(g, 100); g.restore(); },
    (g, w, h) => { g.fillStyle = C.coral; g.fillRect(0, 0, w, h); paintCup(g, w / 2, 300, 170); g.fillStyle = '#17161c'; g.textAlign = 'center'; g.font = hand(120); g.fillText('sip happens', w / 2, 570); },
    (g, w, h) => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#17161c'; g.font = wide(850, 58); ['No drama,', 'just great', 'coffee.'].forEach((s, i) => g.fillText(s, 28, 110 + i * 70)); g.strokeStyle = '#3142d6'; g.lineWidth = 12; g.lineCap = 'round'; g.save(); g.translate(200, 440); doodle.mug(g, 110); g.restore(); }];
  [[1.05, 1.5, 0], [.1, 1.45, 1], [-.85, 1.52, 2]].forEach(([z, y, i]) => decal(p, tex(400, 600, art[i]), .84, 1.26, -3.012, y, z, -PI / 2, { rz: [.03, -.03, .02][i] }));
}
