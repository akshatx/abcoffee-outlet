// Renderer, light, camera, controls and the clock.
{
  const $ = id => document.getElementById(id), root = document.documentElement, load = $('load'), canvas = $('view');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fonts = Promise.all([['800 expanded 40px Archivo', 'ab'], ['40px "Reenie Beanie"', 'ab'], ['800 expanded 40px "Anek Devanagari"', 'अब']].map(f => document.fonts.load(...f))).catch(() => {});
  Promise.race([fonts, new Promise(r => setTimeout(r, 3000))]).then(start).catch(e => { console.error(e); load.textContent = 'This model needs WebGL, and the browser would not start it. Try another browser.'; });

  function start() {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.outputEncoding = T.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(33, 1, .5, 200), tappable = [], ticks = [];
    const { upper, shop, cup } = buildOutlet(scene, tappable, ticks), street = buildStreet(scene, tappable, ticks);

    /* light */
    const sun = new T.DirectionalLight('#fff0d2', 1), hemi = new T.HemisphereLight('#dfe4ff', '#c78a9a', .5), fill = new T.DirectionalLight('#9fb0ff', .3);
    sun.position.set(7, 15, 13); fill.position.set(-10, 6, -9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 13, bottom: -9, near: 1, far: 45 }); sun.shadow.normalBias = .035; sun.shadow.bias = -.0004; sun.shadow.radius = 3; scene.add(sun, hemi, fill);
    const lamp = (c, d, x, y, z, day, night) => { const l = new T.PointLight(c, day, d, 1.6); l.position.set(x, y, z); scene.add(l); return { l, day, night }; };
    const lamps = [lamp('#ffd9a0', 7, .8, 2.7, -.6, .75, 1.7), lamp('#ffe0a0', 6, 0, 3.6, 4.2, 0, 1.3), lamp('#d8ff50', 5, 4.4, 1.5, .1, 0, 1.3), lamp('#ffd58a', 8, -3.3, 5, 2.6, 0, 1.4), lamp('#ffcf8a', 9, .5, 9, 2.4, 0, 1.2)];
    const halo = tex(128, 128, g => { const f = g.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, 'rgba(255,255,255,.75)'); f.addColorStop(.35, 'rgba(255,255,255,.22)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); });
    const halos = [[-3.4, 5.42, 2.45, 2.6, '#ffd58a', scene], [3.35, 1.5, .1, 3, '#cfff30', scene], [-1.55, .5, 5, 1.7, '#fff0b0', scene], [0, 3.25, 2.7, 5, '#f4ffb0', scene]].map(([x, y, z, k, c]) => { const m = new T.Sprite(new T.SpriteMaterial({ map: halo, color: c, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, depthWrite: false, transparent: true, opacity: 0 })); m.position.set(x, y, z); m.scale.setScalar(k); scene.add(m); return m; });

    /* steam from the pickup counter */
    const puff = tex(64, 64, g => { const f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, 'rgba(255,255,255,.8)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); });
    const steam = calm ? [] : [...Array(7)].map((_, i) => { const m = new T.Sprite(new T.SpriteMaterial({ map: puff, transparent: true, depthWrite: false })); scene.add(m); return { m, i }; });
    const beans = [...Array(26)].map(() => { const m = new T.Mesh(new T.SphereGeometry(.11, 8, 6), M('#4b2a1c')); m.scale.set(.7, 1, .6); m.visible = false; scene.add(m); return { m, v: new T.Vector3() }; }); let beanT = 9;

    /* camera */
    const ctl = new T.OrbitControls(cam, canvas); ctl.enableDamping = !calm; ctl.dampingFactor = .07; ctl.enablePan = false; ctl.maxPolarAngle = 1.66; ctl.minPolarAngle = .12; ctl.rotateSpeed = .75; ctl.autoRotateSpeed = 1.1;
    let fit = 26, lift = 0, liftTo = 0, night = 0, nightTo = 0, move = null, spin = !calm;
    const CY = 4.65, views = { corner: [.62, 1.3], front: [0, 1.42], side: [1.5, 1.38], back: [PI + .45, 1.3], top: [.55, .5] };
    const go = (az, pol, dist, y = CY) => { const s = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)); let d = (az - s.theta) % (PI * 2); if (d > PI) d -= PI * 2; if (d < -PI) d += PI * 2; move = { t: calm ? 1 : 0, a: [s.theta, s.phi, s.radius, ctl.target.y], b: [s.theta + d, pol, dist, y] }; };
    function size() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); cam.aspect = w / h; const v = Math.tan(cam.fov * PI / 360), old = fit; fit = Math.max(8.7 / v, 8.2 / (v * cam.aspect)) ; ctl.minDistance = fit * .22; ctl.maxDistance = fit * 1.7; cam.updateProjectionMatrix(); cam.position.sub(ctl.target).multiplyScalar(fit / old).add(ctl.target); }
    ctl.target.set(0, CY, .6); cam.position.setFromSphericalCoords(fit, views.corner[1], views.corner[0]).add(ctl.target); size(); addEventListener('resize', size);

    /* controls */
    const press = (id, on) => $(id).setAttribute('aria-pressed', on), setSpin = on => { spin = on; press('t-spin', on); };
    for (const k in views) $('v-' + k).onclick = () => { setSpin(false); go(views[k][0], views[k][1], fit * (liftTo ? 1.25 : 1), liftTo ? 7 : CY); };
    const setLift = on => { liftTo = +on; press('t-lift', on); $('hint').style.opacity = 0; if (on) { setSpin(false); go(.42, .84, fit * .74, 2.7); } else go(...views.corner, fit); };
    const setNight = on => { nightTo = +on; root.classList.toggle('night', on); press('t-night', on); };
    $('t-lift').onclick = () => setLift(!liftTo); $('t-night').onclick = () => setNight(!nightTo); $('t-spin').onclick = () => setSpin(!spin);
    const theme = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); if (theme() === 'dark') { setNight(true); night = 1; }
    canvas.onkeydown = e => { const s = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), k = { ArrowLeft: [-.35, 0, 1], ArrowRight: [.35, 0, 1], ArrowUp: [0, -.2, 1], ArrowDown: [0, .2, 1], '+': [0, 0, .85], '=': [0, 0, .85], '-': [0, 0, 1.18] }[e.key]; if (!k) return; e.preventDefault(); go(s.theta + k[0], T.MathUtils.clamp(s.phi + k[1], .15, 1.62), T.MathUtils.clamp(s.radius * k[2], ctl.minDistance, ctl.maxDistance), ctl.target.y); };
    ctl.addEventListener('start', () => { move = null; $('hint').style.opacity = 0; });

    /* tapping things */
    const ray = new T.Raycaster(), say = $('say'); let down = null, talk = null, talkT = 0;
    canvas.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
    canvas.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam);
      const hit = ray.intersectObjects([shop, upper, street], true).find(h => h.object.isMesh && !h.object.material.transparent); let o = hit && hit.object; while (o && !o.userData.tap) o = o.parent; if (!o) return;
      const a = o.userData.tap; say.textContent = a.say; talk = o; talkT = 0; a.at = 0; a.y ??= o.position.y; if (a.kick) { beanT = 0; const p = cup.getWorldPosition(new T.Vector3()); beans.forEach((b, i) => { b.m.position.copy(p).add(new T.Vector3(0, 2.6, 0)); b.v.set(Math.cos(i * 2.4) * rnd(1.5, 4), rnd(4, 8), Math.sin(i * 2.4) * rnd(1.5, 4)); b.m.visible = !calm; }); } });

    /* clock */
    const ease = t => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2, box3 = new T.Box3(), v = new T.Vector3(); let last = performance.now(), t = 0, cupSpin = 0;
    function frame(now) {
      const dt = Math.min(.1, (now - last) / 1000); last = now; t += dt; const k = calm ? 1 : 1 - Math.exp(-dt * 4);
      night += (nightTo - night) * k; lift += (liftTo - lift) * k; upper.position.y = lift * 5.8; upper.rotation.y = lift * .12;
      sun.intensity = 1.02 - night * .86; sun.color.set('#fff0d2').lerp(v2c, night); hemi.intensity = .52 - night * .27; fill.intensity = .32 - night * .05; glows.forEach(g => g.m.emissiveIntensity = g.day + (g.night - g.day) * night); lamps.forEach(g => g.l.intensity = g.day + (g.night - g.day) * night); halos.forEach(h => h.material.opacity = night * .55);
      if (!calm) { ticks.forEach(f => f(t)); cupSpin += (0 - cupSpin) * dt * 1.2; if (tappedCup()) cupSpin = 9; cup.rotation.y += dt * (.35 + cupSpin); cup.position.y = cupY + Math.sin(t * 1.3) * .03;
        steam.forEach(({ m, i }) => { const p = (t * .22 + i / 7) % 1; m.position.set(1.5 + Math.sin(p * 6 + i) * .12, 1.85 + p * .5, 1.5 + p * .5); m.scale.setScalar(.12 + p * .35); m.material.opacity = Math.sin(p * PI) * .3; });
        if (beanT < 2.5) { beanT += dt; beans.forEach(b => { b.v.y -= 11 * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += dt * 9; b.m.visible = beanT < 2.4; }); } }
      tappable.forEach(o => { const a = o.userData.tap; if (a.hop && a.at < .5 && !calm) { a.at += dt; o.position.y = a.y + Math.max(0, Math.sin(a.at / .5 * PI)) * .28 * a.hop; } });
      if (move) { move.t = Math.min(1, move.t + dt / 1.0); const e = ease(move.t), q = move.a.map((x, i) => x + (move.b[i] - x) * e); ctl.target.y = q[3]; cam.position.setFromSphericalCoords(q[2], q[1], q[0]).add(ctl.target); if (move.t === 1) move = null; }
      ctl.autoRotate = spin && !move; ctl.update(); renderer.render(scene, cam);
      if (talk) { talkT += dt; box3.setFromObject(talk); v.set((box3.min.x + box3.max.x) / 2, box3.max.y + .1, (box3.min.z + box3.max.z) / 2).project(cam); const w = say.offsetWidth; say.style.transform = `translate(${T.MathUtils.clamp((v.x + 1) / 2 * innerWidth, 10, innerWidth - w - 10)}px,${Math.max(10, (1 - v.y) / 2 * innerHeight - 44)}px)`; say.classList.toggle('up', talkT < 2.4); if (talkT > 2.7) talk = null; }
      requestAnimationFrame(frame);
    }
    const v2c = new T.Color('#7d8cff'), cupY = cup.position.y, tappedCup = () => talk === cup && talkT < .06;
    load.remove(); requestAnimationFrame(frame);
    window.outlet = { go, setLift, setNight, setSpin, renderer }; 
  }
}
