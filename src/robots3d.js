// Les six robots en 3D, animés. Ici y est vers le haut ; un robot mesure 60 à 110 unités.
import * as T from 'three';
import { M } from './modeles.js';
import { ASSEMBLAGE } from './assemblage.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let cour = 'hors'; const P = n => { cour = n; }; // la pièce en cours de construction
const add = (g, ge, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(ge, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; o.userData.p = cour; g.add(o); return o; };
const grp = (g, x = 0, y = 0, z = 0) => { const o = new T.Group(); o.position.set(x, y, z); g.add(o); return o; };
const cyl = (r1, r2, h, n = 40) => new T.CylinderGeometry(r1, r2, h, n);
const cylX = (r, h, n = 32) => cyl(r, r, h, n).rotateZ(Math.PI / 2);
const cylZ = (r, h, n = 32) => cyl(r, r, h, n).rotateX(Math.PI / 2);
const box = (w, h, d, r = 2) => new RoundedBoxGeometry(w, h, d, 4, r);
const creme = () => M('#ece8dc', .45), sombre = () => M('#24282b', .5), cuivre = () => M('#c9652c', .4, .15), jaune = () => M('#f0b91f', .42), alu = () => M('#c3c8cb', .35, .85), gomme = () => M('#141516', .9), bois = () => M('#a8733f', .65), vert = () => M('#127a43', .5);
const amortir = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const born = (v, a, b) => Math.max(a, Math.min(b, v));
const lueur = (c = '#ffd9a0', i = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .4 });

function visage(w, h) { // écran avec deux yeux et une bouche
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const x = c.getContext('2d');
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false }));
  let cligne = 2;
  m.dessine = (temps, e, rx, ry) => {
    const H = c.height; x.fillStyle = '#0b1210'; x.fillRect(0, 0, 256, H); x.fillStyle = x.strokeStyle = e.humeur === 'mefiant' ? '#ffb02e' : '#8df0c4';
    if (temps > cligne + .14) cligne = temps + 2 + Math.random() * 3; const ferme = temps > cligne || e.humeur === 'dort';
    for (const s of [-1, 1]) { const X = 128 + s * 52 + rx * 22, Y = H * .42 + ry * 16, oh = ferme ? 5 : e.humeur === 'mefiant' ? 24 : 46; x.beginPath(); x.roundRect(X - 19, Y - oh / 2, 38, oh, Math.min(19, oh / 2)); x.fill(); }
    x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); const Y = H * .78;
    if (e.parle) { x.ellipse(128 + rx * 14, Y, 20, 3 + 13 * Math.abs(Math.sin(temps * 13) * Math.sin(temps * 5.3)), 0, 0, 7); x.fill(); }
    else if (e.humeur === 'content') { x.arc(128 + rx * 14, Y - 14, 24, .5, Math.PI - .5); x.stroke(); } else { x.moveTo(114 + rx * 14, Y); x.lineTo(142 + rx * 14, Y); x.stroke(); }
    t.needsUpdate = true;
  };
  return m;
}
const servo = (g, x, y, z, rot = 0) => { const s = grp(g, x, y, z); s.rotation.y = rot; add(s, box(7, 9, 14, .6), sombre()); add(s, box(1, 9, 19, .3), sombre(), 1.6, 0, 0); add(s, box(1.2, 8.4, 13.4, .3), M('#3a4044', .5), 3, 0, 0); add(s, cylX(2.9, 1.6), sombre(), 3.9, 0, -3); add(s, cylX(1.3, 2.6), M('#d9a441', .3, .9), 4.7, 0, -3); add(s, box(.7, 3.2, 11, .3), M('#efece2', .45), 5.7, 0, -3); add(s, cylX(.7, .4), alu(), 6.2, 0, -3); for (const y of [-3, 3]) for (const z of [-8.4, 8.4]) add(s, cylX(.8, .7), alu(), 2.3, y, z); add(s, box(.3, 5, 9, .1), M('#d8432f', .5), -3.6, 0, 0); return s; };

const R = {
  lueur() {
    const g = new T.Group(); P('Socle'); add(g, cyl(24, 26, 10, 60), bois(), 0, 5); add(g, cyl(24.4, 24.4, 1, 60), cuivre(), 0, 10.4);
    P('Globe'); const vm = new T.MeshPhysicalMaterial({ color: '#fff6e6', emissive: '#ffb56b', emissiveIntensity: .6, roughness: .55, transparent: true, opacity: .93 });
    const pts = [[0, 62], [10, 61], [20, 56], [27, 47], [29, 37], [26, 26], [20, 17], [17, 11]].map(p => new T.Vector2(...p)); add(g, new T.LatheGeometry(new T.SplineCurve(pts).getPoints(40), 64), vm).castShadow = false;
    P('Radar'); add(g, new T.SphereGeometry(4, 24, 16), M('#f4f2ea', .5), 0, 5.4, 24.5); P('Haut-parleur'); for (let i = 0; i < 9; i++) add(g, cylZ(.5, .4, 8), gomme(), 12 + (i % 3) * 2, 3 + (i / 3 | 0) * 2, 22.2 - (i % 3) * 1.1);
    const l = new T.PointLight('#ffb56b', 0, 220, 1.4); l.position.y = 36; g.add(l); let f = .3; const col = new T.Color();
    return { g, cadre: 66, anime(t, dt, e) { const b = e.humeur === 'dort' ? .05 : e.present ? 1.25 : .45; f = amortir(f, b, 2.5, dt); const v = f * (e.parle ? .8 + .35 * Math.abs(Math.sin(t * 9)) : .94 + .06 * Math.sin(t * 1.4)); col.set(e.humeur === 'mefiant' ? '#ff6a3c' : e.humeur === 'content' ? '#ffc06b' : '#ffb56b'); vm.emissive.copy(col); l.color.copy(col); vm.emissiveIntensity = v; l.intensity = v * 900; } };
  },
  bouille() {
    const g = new T.Group(); P('Socle'); add(g, box(44, 13, 38, 4), sombre(), 0, 6.5); P('Raspberry Pi'); add(g, box(20, 1, 15, .4), vert(), 0, 13.2, -8);
    P('Socle'); for (let i = 0; i < 5; i++) add(g, box(2, 6, .8, .3), M('#0d0f10'), -12 + i * 4, 6.5, 19);
    P('Cou'); const p = grp(g, 0, 13); add(p, cyl(8, 9, 5), alu(), 0, 2.5); servo(p, 0, 9, 0); const c = grp(p, 0, 18); P('Nuque'); add(c, cylX(3, 18), cuivre());
    P('Coque'); add(c, box(58, 42, 34, 11), creme(), 0, 20); P('Écran'); add(c, box(49, 31, 3, 1.4), sombre(), 0, 21, 16.4); const v = visage(45, 27); v.position.set(0, 21, 18.1); c.add(v);
    P('Caméra'); add(c, cylZ(2, 1.4, 20), gomme(), 0, 39, 16.2); P('Oreilles'); for (const s of [-1, 1]) { add(c, cylX(8, 4), cuivre(), s * 30, 20); add(c, cylX(5, 1), sombre(), s * 32.3, 20); } let a = 0, b = 0;
    return { g, arts: [p, c], cadre: 84, anime(t, dt, e) { const d = e.humeur === 'dort'; a = amortir(a, d ? 0 : born(e.rx, -.9, .9), 5, dt); b = amortir(b, d ? .35 : born(e.ry, -.35, .3), 5, dt); p.rotation.y = a; c.rotation.x = b + (e.parle ? Math.sin(t * 6) * .035 : 0); c.rotation.z = e.humeur === 'mefiant' ? .14 : Math.sin(t * .7) * .025; v.dessine(t, e, d ? 0 : e.rx * .5, d ? .2 : e.ry); } };
  },
  luma() {
    const g = new T.Group(); P('Base'); add(g, cyl(23, 26, 9, 60), sombre(), 0, 4.5); add(g, cyl(23.3, 23.3, 1, 60), cuivre(), 0, 9.4);
    for (let i = 0; i < 11; i++) add(g, box(1.1, 4, .8, .3), gomme(), Math.sin((i - 5) * .1) * 25, 4.5, Math.cos((i - 5) * .1) * 25);
    P('Plateau tournant'); const yaw = grp(g, 0, 10); add(yaw, cyl(10, 12, 5), creme(), 0, 2.5); servo(yaw, 0, 8, 0);
    P('Bras'); const bras = grp(yaw, 0, 9); add(bras, cylX(4.2, 17), cuivre()); for (const s of [-1, 1]) add(bras, box(2.4, 46, 5, 1), creme(), s * 6.5, 22);
    const ressort = (p, y) => { const pts = []; for (let i = 0; i <= 160; i++) pts.push(new T.Vector3(Math.cos(i * .75) * 1.5, y + i * .13, 3.4 + Math.sin(i * .75) * 1.5)); add(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 260, .3, 5), alu()); }; P('Ressorts'); ressort(bras, 10);
    P('Avant-bras'); const av = grp(bras, 0, 44); add(av, cylX(4.2, 17), cuivre()); servo(av, 0, 0, 0); for (const s of [-1, 1]) add(av, box(2.2, 44, 4.6, 1), creme(), s * 4.6, 21); P('Ressorts'); ressort(av, 9);
    P('Rotule'); const cou = grp(av, 0, 42); add(cou, cylX(3.6, 14), cuivre()); const roul = grp(cou);
    const prof = [[5, 0], [8, 2], [10, 8], [18, 20], [21.5, 26], [22, 27], [20.6, 27], [17, 20], [8.6, 8.6]].map(p => new T.Vector2(...p));
    P('Abat-jour'); const ab = add(roul, new T.LatheGeometry(prof, 64).rotateX(Math.PI / 2), M('#c9652c', .4, .15, { side: T.DoubleSide }), 0, 0, -3); add(roul, cylZ(8, 9), sombre(), 0, 0, -4);
    P('LED et caméra'); const lm = lueur('#ffe2b4', 1); add(roul, new T.TorusGeometry(12, 2.4, 14, 48), lm, 0, 0, 18).castShadow = false; add(roul, cylZ(9, 5), sombre(), 0, 0, 15.5); add(roul, cylZ(4, 2), gomme(), 0, 0, 18.4); add(roul, new T.SphereGeometry(3, 24, 16), M('#1b2b3a', .08, .4), 0, 0, 18.6);
    const sp = new T.SpotLight('#ffdca6', 0, 320, .62, .6, 1.2); sp.position.set(0, 0, 14); const ci = grp(roul, 0, 0, 90); sp.target = ci; roul.add(sp);
    const q = [0, -.45, 1, .2, 0, 0], b = [0, 0, 0, 0, 0, 0]; let f = 1;
    return { g, arts: [yaw, bras, av, cou, roul.children.find(o => o.position.lengthSq() > 40) || roul], cadre: 118, anime(t, dt, e) {
      const d = e.humeur === 'dort', r = Math.sin(t * .9) * .02; b[0] = d ? 0 : born(e.rx * 1.1, -1.2, 1.2); b[1] = d ? -.95 : -.42 + r; b[2] = d ? 2.35 : 1.0 - r * 2 + (e.humeur === 'content' ? Math.sin(t * 5) * .06 : 0); b[3] = d ? .1 : born(-.5 + e.ry * .8, -1, .5); b[4] = e.humeur === 'mefiant' ? .35 : e.parle ? Math.sin(t * 3.2) * .1 : 0;
      for (let i = 0; i < 5; i++) q[i] = amortir(q[i], b[i], i ? 4 : 5.5, dt);
      yaw.rotation.y = q[0]; bras.rotation.x = q[1]; av.rotation.x = q[2]; cou.rotation.x = q[3]; roul.rotation.z = q[4];
      f = amortir(f, d ? .03 : e.present ? 1.5 : .8, 4, dt); const v = f * (e.parle ? .65 + .5 * Math.abs(Math.sin(t * 8)) : 1); lm.emissiveIntensity = v; lm.emissive.set(e.humeur === 'mefiant' ? '#ff9a4a' : '#ffe2b4'); sp.intensity = v * 1500;
    } };
  },
  roulo() {
    const s = new T.Group(), g = grp(s), roues = []; P('Roues'); for (const k of [-1, 1]) { const r = grp(g, k * 27, 19); add(r, cylX(19, 8, 48), gomme()); add(r, cylX(13, 8.6), jaune()); add(r, cylX(4, 10), alu()); for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4; add(r, cylX(2.4, 9), sombre(), 0, Math.cos(a) * 8.4, Math.sin(a) * 8.4); } roues.push(r); }
    P('Châssis'); const c = grp(g, 0, 17); add(c, box(42, 26, 44, 8), creme(), 0, 9); add(c, box(43, 4, 45, 2), jaune(), 0, 3); P('Roue folle'); add(c, new T.SphereGeometry(5, 24, 16), alu(), 0, -12, -17);
    P('Capteurs'); for (const k of [-1, 1]) { add(c, cylZ(3.2, 2), alu(), k * 6, 10, 22.4); add(c, cylZ(2.6, 2.2), gomme(), k * 6, 10, 22.5); }
    P('Cou'); const cou = grp(c, 0, 22); add(cou, cyl(5, 7, 8), sombre(), 0, 3); const t2 = grp(cou, 0, 8); P('Tête'); add(t2, box(46, 31, 20, 7), creme(), 0, 14); const v = visage(36, 21); v.position.set(0, 14, 10.2); t2.add(v); add(t2, box(39, 24, 1, .4), sombre(), 0, 14, 9.6); add(t2, cylZ(1.6, 1, 16), gomme(), 0, 27.4, 9.7);
    P('Antenne'); add(t2, cyl(.6, .6, 12, 8), alu(), 14, 34); const an = lueur('#ff6a3c', .6); add(t2, new T.SphereGeometry(2, 16, 12), an, 14, 41);
    let a = 0, b = 0, h = 0, x = 0;
    return { g: s, arts: [roues[1], roues[0]], cadre: 84, anime(t, dt, e) { const d = e.humeur === 'dort'; a = amortir(a, d ? 0 : born(e.rx * .8, -.8, .8), 6, dt); b = amortir(b, d ? .3 : born(e.ry * .7, -.35, .3), 6, dt); const h0 = h; h = amortir(h, d ? 0 : born(e.rx * .9, -.9, .9), 1.6, dt); const x0 = x; x = amortir(x, d ? 0 : e.present ? 22 : Math.sin(t * .5) * 9, 2, dt); g.rotation.y = h; g.position.set(Math.sin(h) * x, 0, Math.cos(h) * x); roues[0].rotation.x += (x - x0) / 19 + (h - h0) * 1.4; roues[1].rotation.x += (x - x0) / 19 - (h - h0) * 1.4; cou.rotation.y = a - h * .7; t2.rotation.x = b + (e.parle ? Math.sin(t * 7) * .04 : 0); c.rotation.x = -(x - x0) / Math.max(dt, .008) * .003; an.emissiveIntensity = e.parle ? 1.6 : .4; v.dessine(t, e, d ? 0 : e.rx * .4, d ? .2 : e.ry); } };
  },
  pince() {
    const g = new T.Group(); P('Socle'); add(g, box(46, 5, 46, 2), sombre(), 0, 2.5); P('Base tournante'); const y = grp(g, 0, 5); add(y, cyl(13, 15, 8), jaune(), 0, 4); servo(y, 0, 13, 0);
    P('Bras'); const a = grp(y, 0, 14); add(a, cylX(5, 18), sombre()); for (const k of [-1, 1]) add(a, box(3, 46, 9, 1.2), jaune(), k * 7, 19); add(a, box(12, 3, 7, 1), jaune(), 0, 24);
    P('Avant-bras'); const b = grp(a, 0, 38); add(b, cylX(4.6, 18), sombre()); servo(b, 0, 0, 0); for (const k of [-1, 1]) add(b, box(2.6, 42, 8, 1.1), jaune(), k * 4.8, 17);
    P('Poignet'); const c = grp(b, 0, 36); add(c, cylX(4, 14), sombre()); servo(c, 0, 4, 0); P('Main'); const r = grp(c, 0, 10); add(r, cyl(5, 5, 4), alu(), 0, 1); add(r, box(20, 6, 9, 1.5), sombre(), 0, 5);
    P('Doigts'); const d1 = grp(r, -6, 8), d2 = grp(r, 6, 8); for (const [d, s] of [[d1, 1], [d2, -1]]) { add(d, box(3, 16, 7, 1), jaune(), 0, 8); add(d, box(1.4, 10, 6, .4), gomme(), s * 1.8, 10); }
    P('hors'); const cube = add(g, box(10, 10, 10, 1), cuivre(), 0, 5, 53.9); const q = [0, .3, 1.4, 1, 0]; const wp = new T.Vector3(); let tenu = false, ouv = 3;
    return { g, arts: [y, a, b, c, r, d1], cadre: 92, cibleY: 28, decale: 22, anime(t, dt, e) {
      // cycle : s'approche, serre, lève, repose de l'autre côté ; le cycle suivant fait le chemin inverse
      const dort = e.humeur === 'dort', n = Math.floor(t * .16), p = (t * .16) % 1, A = n % 2 ? .9 : 0, C = .9 - A;
      const bas = p > .18 && p < .36 || p > .7 && p < .86, serre = !dort && p > .28 && p < .8, cote = p < .48 ? A : C;
      const but = dort ? [0, -1.0, 2.5, .8] : bas ? [cote, .6, 1.42, 1.12] : [cote, .1, 1.3, 1.5]; but.forEach((v, i) => q[i] = amortir(q[i], v, 4.5, dt));
      y.rotation.y = q[0]; a.rotation.x = q[1]; b.rotation.x = q[2]; c.rotation.x = q[3]; ouv = amortir(ouv, serre ? 1.4 : 4.4, 9, dt); d1.position.x = -5.2 - ouv; d2.position.x = 5.2 + ouv;
      g.updateMatrixWorld(true); r.localToWorld(wp.set(0, 19, 0)); g.worldToLocal(wp);
      if (serre && p > .32 && (tenu || wp.distanceTo(cube.position) < 14)) { tenu = true; cube.position.copy(wp); cube.position.y = Math.max(5, wp.y); cube.rotation.set(q[1] + q[2] + q[3] - Math.PI, 0, 0).reorder('YXZ'); cube.rotation.y = q[0]; }
      else { tenu = false; cube.position.y = Math.max(5, cube.position.y - 60 * dt); cube.rotation.x = 0; }
    } };
  },
  quatro() {
    const s = new T.Group(), g = grp(s, 0, 44); P('Corps'); add(g, box(34, 13, 62, 5), creme(), 0, 3); add(g, box(24, 3, 40, 1.4), cuivre(), 0, 10.5); P('Électronique'); add(g, box(14, 1, 24, .3), vert(), 0, 12.3);
    P('Tête'); const te = grp(g, 0, 7, 33); add(te, box(24, 17, 17, 5), creme(), 0, 3, 6); add(te, box(20, 11, 1.4, .6), sombre(), 0, 3.6, 14.3); const v = visage(18, 9.4); v.position.set(0, 3.6, 15.1); te.add(v); for (const k of [-1, 1]) { const o = add(te, box(3, 11, 7, 1.2), cuivre(), k * 9, 14, 3); o.rotation.z = -k * .2; }
    P('Queue'); const qu = grp(g, 0, 8, -31); add(qu, cyl(1.2, 2, 18, 14), cuivre(), 0, 9).rotation.x = -.35;
    const pattes = []; for (const [x, z, ph] of [[-1, 1, 0], [1, 1, .5], [-1, -1, .5], [1, -1, 0]]) { P(`Patte ${z > 0 ? 'avant' : 'arrière'} ${x > 0 ? 'gauche' : 'droite'}`); const h = grp(g, x * 21, 0, z * 23); add(h, cylX(6.4, 7), sombre()); add(h, box(5, 27, 8, 2), creme(), x * 3, -12); const k = grp(h, x * 3, -25); add(k, cylX(4.2, 7), cuivre()); add(k, box(4, 24, 5.4, 1.8), creme(), 0, -11); add(k, new T.SphereGeometry(3.6, 20, 14), gomme(), 0, -24); pattes.push([h, k, ph]); }
    let H = 38, a = 0, b = 0, amp = 0; const L1 = 25, L2 = 24;
    return { g: s, arts: [1, 0, 3, 2].flatMap(i => pattes[i].slice(0, 2)), cadre: 82, anime(t, dt, e) {
      const d = e.humeur === 'dort'; H = amortir(H, d ? 17 : 38, 3, dt); amp = amortir(amp, d ? 0 : 1, 3, dt); g.position.y = H + 3.6 + Math.sin(t * 6) * .5 * amp;
      for (const [h, k, ph] of pattes) { const p = (t * .8 + ph) % 1; const px = (p < .5 ? 1 - 4 * p : -3 + 4 * p) * -7 * amp, py = H - (p < .5 ? Math.sin(p * 2 * Math.PI) * 7 * amp : 0); // cinématique inverse à deux segments
        const D = born((px * px + py * py - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1), ge = Math.acos(D), ha = Math.atan2(px, py) - Math.atan2(L2 * Math.sin(ge), L1 + L2 * Math.cos(ge)); h.rotation.x = -(ha); k.rotation.x = -ge; }
      a = amortir(a, d ? 0 : born(e.rx, -.7, .7), 5, dt); b = amortir(b, d ? .5 : born(e.ry, -.3, .3), 5, dt); te.rotation.set(b, a, e.humeur === 'mefiant' ? .2 : 0); qu.rotation.z = Math.sin(t * (e.present ? 13 : 3)) * (d ? 0 : e.present ? .5 : .16); v.dessine(t, e, e.rx * .4, d ? 0 : e.ry);
    } };
  },
  pousse() {
    const s = new T.Group(); P('Plateau'); add(s, cyl(30, 30, 3, 60), bois(), 0, 1.5); P('Cache-pot'); const g = grp(s, 0, 3); add(g, cyl(33, 25, 46, 60), creme(), 0, 23); add(g, cyl(34, 34, 5, 60), cuivre(), 0, 45); P('Terre et plante'); add(g, cyl(31, 31, 1, 48), M('#4a3322', .95), 0, 47.6);
    P('Façade'); add(g, box(40, 24, 5, 2), sombre(), 0, 22, 28); const v = visage(35, 19); v.position.set(0, 22, 30.7); g.add(v);
    const feu = () => M('#3f9a52', .6, 0, { side: T.DoubleSide }), fe = []; for (let i = 0; i < 7; i++) { P(i ? 'Terre et plante' : 'Feuille mobile'); const f = grp(g, 0, 47); f.rotation.y = i * .9; const h = 34 + (i % 3) * 10; const c = new T.QuadraticBezierCurve3(new T.Vector3(0, 0, 3), new T.Vector3(0, h * .8, 5), new T.Vector3(0, h, 18)); add(f, new T.TubeGeometry(c, 12, .9, 6), M('#2f7a40', .7)); const l = add(f, new T.SphereGeometry(9, 20, 12), feu(), 0, h + 3, 25); l.scale.set(.8, .1, 1.4); l.rotation.x = .25; fe.push(f); }
    P('Capteur d’humidité'); add(g, box(3, 24, 1.4, .3), alu(), 18, 52, 6); let a = 0;
    return { g: s, arts: [g, fe[0]], cadre: 122, anime(t, dt, e) { const d = e.humeur === 'dort'; a = amortir(a, d ? 0 : born(e.rx * .6, -.5, .5), 2.5, dt); g.rotation.y = a; fe.forEach((f, i) => f.rotation.x = d ? .35 : Math.sin(t * 1.1 + i) * .03 + (i === 0 && (e.parle || e.present) ? Math.sin(t * 9) * .22 : 0)); v.dessine(t, e, d ? 0 : e.rx * .5, d ? .2 : e.ry); } };
  },
  filou() {
    const s = new T.Group(), piste = new T.Mesh(new T.RingGeometry(52, 58, 90), M('#101211', .95)); piste.rotation.x = -Math.PI / 2; piste.position.y = .15; piste.receiveShadow = true; s.add(piste);
    const g = grp(s); P('Châssis'); add(g, box(34, 2, 46, .9), jaune(), 0, 7); P('Moteurs et roues'); const ro = [-1, 1].map(k => { const r = grp(g, k * 19, 7, -10); add(r, cylX(7, 4, 32), gomme()); add(r, cylX(4.6, 4.4), creme()); add(r, cylX(1.4, 5), alu()); add(g, box(9, 5, 5, .6), alu(), k * 11, 5, -10); return r; });
    P('Piles'); add(g, box(26, 6, 14, 1), sombre(), 0, 11, -10); for (let i = 0; i < 4; i++) add(g, cylZ(2.6, 13), M(i % 2 ? '#c9652c' : '#d9d5c8', .5), -9 + i * 6, 14.5, -10); P('Arduino'); add(g, box(8, 1.4, 19, .3), M('#14549a', .5), 0, 9.6, 8); P('Capteurs'); add(g, box(30, 1.4, 6, .3), vert(), 0, 3.4, 23); for (let i = 0; i < 5; i++) add(g, box(2.4, 1, 2.4, .2), gomme(), -10 + i * 5, 2.2, 23); P('Bille'); add(g, new T.SphereGeometry(2.6, 16, 12), alu(), 0, 2.6, 17);
    P('Yeux'); for (const k of [-1, 1]) { add(g, new T.SphereGeometry(3.4, 20, 14), creme(), k * 6, 12, 21); add(g, new T.SphereGeometry(1.7, 14, 10), gomme(), k * 6, 12.4, 23.8); }
    let a = 0, v = 0; return { g: s, arts: [ro[1], ro[0]], cadre: 104, cibleY: 8, decale: .1, anime(t, dt, e) { v = amortir(v, e.humeur === 'dort' ? 0 : e.present ? 1.5 : .75, 2, dt); a += v * dt; const w = Math.sin(t * 7) * .05 * v; g.position.set(Math.sin(a) * 55, 0, Math.cos(a) * 55); g.rotation.y = a + Math.PI / 2 + w; ro.forEach(r => r.rotation.x += v * dt * 8); } };
  },
  plume() {
    const g = new T.Group(); P('Planche'); add(g, box(120, 3, 100, 1), bois(), 0, 1.5, 22); const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); const pt = new T.CanvasTexture(cv); pt.colorSpace = T.SRGBColorSpace; const blanc = () => { x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, 512, 512); pt.needsUpdate = true; }; blanc();
    const f = new T.Mesh(new T.PlaneGeometry(64, 64), new T.MeshStandardMaterial({ map: pt, roughness: .9 })); f.rotation.x = -Math.PI / 2; f.position.set(0, 3.1, 34); f.receiveShadow = true; g.add(f);
    P('Socle'); add(g, box(24, 10, 24, 1.6), sombre(), 0, 8, -20); P('Bras'); const a = grp(g, 0, 15, -20); add(a, cyl(5, 5, 3), alu()); add(a, box(7, 2.6, 46, 1), creme(), 0, 1, 22); P('Avant-bras'); const b = grp(a, 0, 3, 44); add(b, cyl(4.4, 4.4, 5), cuivre()); add(b, box(7, 7, 13, .6), sombre(), 0, -4, 2); add(b, box(6, 2.4, 46, 1), creme(), 0, 1.6, 22); P('Porte-stylo'); const c = grp(b, 0, 0, 44); add(c, box(9, 7, 7, 1), cuivre(), 0, 1); P('Stylo'); const st = grp(c); add(st, cyl(1.7, 1.7, 34, 20), M('#2456a6', .4), 0, 5); add(st, cyl(1.7, .2, 5, 20), M('#14171a', .4), 0, -14.4);
    let av = null, debut = null; const L = 44; const viser = (X, Z) => { const z = Z + 20, d2 = X * X + z * z, D = born((d2 - 2 * L * L) / (2 * L * L), -1, 1), k = Math.acos(D); b.rotation.y = -k; a.rotation.y = Math.atan2(X, z) + Math.atan2(L * Math.sin(k), L + L * Math.cos(k)); };
    return { g, arts: [a, b, c], cadre: 96, cibleY: 10, decale: 18, anime(t, dt, e) { const dort = e.humeur === 'dort'; debut ??= t; let u = ((t - debut) * .11) % 1; if (dort) { st.position.y = 7; av = null; return; } const q = Math.min(1, u / .86) * Math.PI * 2; if (u < .01 && av) { blanc(); av = null; } const X = 16 * Math.sin(q) ** 3 * 1.25, Z = 33 - (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) * 1.25; viser(X, Z); const haut = u > .86; st.position.y = amortir(st.position.y, haut ? 5 : 0, 12, dt); if (!haut) { const P = [(X + 32) * 8, (Z - 2) * 8]; if (av && Math.hypot(P[0] - av[0], P[1] - av[1]) < 60) { x.strokeStyle = '#2456a6'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(...av); x.lineTo(...P); x.stroke(); pt.needsUpdate = true; } av = P; } } };
  },
  vigie() {
    const g = new T.Group(); P('Socle'); add(g, box(56, 20, 44, 4), sombre(), 0, 10); add(g, box(57, 2, 45, 1), cuivre(), 0, 19); for (const k of [-1, 1]) add(g, box(12, 10, 1, .3), alu(), k * 14, 9, 22); P('Pivot'); const p = grp(g, 0, 21); add(p, cyl(11, 12, 5), alu(), 0, 2.5); servo(p, 0, 10, 0); P('Étrier'); const b = grp(p, 0, 26); for (const k of [-1, 1]) add(p, box(3, 26, 12, 1), creme(), k * 17, 17); add(p, box(37, 3, 14, 1), creme(), 0, 5.6); P('Caméra'); add(b, cylX(3, 40), cuivre());
    add(b, box(30, 26, 14, 4), creme()); add(b, cylZ(9, 9, 40), sombre(), 0, 1, 9); add(b, cylZ(7, 1), gomme(), 0, 1, 13.6); add(b, new T.SphereGeometry(5.4, 32, 20), M('#1b2b3a', .06, .4), 0, 1, 10.6); const l = lueur('#ff5a3c', 1); add(b, new T.SphereGeometry(1.3, 12, 8), l, 11, 9, 7); let a = 0, c = 0;
    return { g, arts: [p, b], cadre: 74, anime(t, dt, e) { const d = e.humeur === 'dort'; const X = e.humeur === 'mefiant' || e.present ? e.rx : e.rx * .7 + Math.sin(t * .6) * .35; a = amortir(a, d ? 0 : born(X * 1.2, -1.3, 1.3), 5, dt); c = amortir(c, d ? .7 : born(e.ry * .7, -.6, .6), 5, dt); p.rotation.y = a; b.rotation.x = c; l.emissiveIntensity = d ? 0 : Math.sin(t * 5) > 0 ? 2 : .2; } };
  },
  mirette() {
    const g = new T.Group(); P('Pied'); add(g, box(60, 5, 34, 2), sombre(), 0, 2.5); for (const k of [-1, 1]) add(g, box(4, 22, 6, 1), alu(), k * 24, 14, -10); P('Plaque'); add(g, box(104, 50, 4, 6), creme(), 0, 48, -14); P('Servos'); for (const [x, y] of [[-36, -8], [0, -8], [36, -8], [-18, 14], [18, 14], [0, 30]]) servo(g, x, 40 + y * .8, -24, Math.PI / 2);
    const yeux = [], pau = []; for (const k of [-1, 1]) { P('Globes'); const o = grp(g, k * 26, 48, 8); add(g, cylZ(3, 20), alu(), k * 26, 48, -4); add(o, new T.SphereGeometry(17, 48, 32), M('#fbfaf4', .12)); const ir = add(o, new T.SphereGeometry(17.15, 48, 16, 0, Math.PI * 2, 0, .5).rotateX(Math.PI / 2), M('#2f7f8c', .15)); add(o, new T.SphereGeometry(17.3, 32, 12, 0, Math.PI * 2, 0, .22).rotateX(Math.PI / 2), M('#070808', .05)); ir.castShadow = false; yeux.push(o); for (const h of [1, -1]) { P('Paupières'); const q = grp(g, k * 26, 48, 8); add(q, new T.SphereGeometry(18.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), M('#c9652c', .5, .1, { side: T.DoubleSide })); q.userData.h = h; if (h < 0) q.children[0].rotation.x = Math.PI; pau.push(q); } }
    P('Sourcils'); const br = [-1, 1].map(k => { const b = grp(g, k * 26, 72, 14); add(b, box(30, 4.4, 5, 2), sombre()); return b; }); let x = 0, y = 0, o = 1, cl = 2;
    return { g, arts: [yeux[1], yeux[0], pau[2], pau[3], pau[0], pau[1]], cadre: 88, cibleY: 42, anime(t, dt, e) { const d = e.humeur === 'dort'; if (t > cl + .16) cl = t + 2 + Math.random() * 3.5; const f = d || t > cl; o = amortir(o, f ? 0 : e.humeur === 'mefiant' ? .45 : e.humeur === 'content' ? 1 : .92, 22, dt); x = amortir(x, d ? 0 : born(e.rx * .8, -.55, .55), 12, dt); y = amortir(y, d ? 0 : born(e.ry * .6, -.4, .4), 12, dt); yeux.forEach(q => q.rotation.set(y, x, 0)); pau.forEach(q => q.rotation.x = q.userData.h * (Math.PI / 2 * .98 * (1 - o) - .95 * o + .12) + (q.userData.h > 0 ? y * .4 : 0)); br.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * (e.humeur === 'mefiant' ? .28 : -.1); b.position.y = 72 + (e.humeur === 'content' ? 4 : 0) + (e.parle ? Math.sin(t * 6) * 1.5 : 0); }); } };
  },
  bipo() {
    const s = new T.Group(), g = grp(s); P('Corps'); const c = grp(g, 0, 34); add(c, box(44, 42, 40, 6), creme(), 0, 22); add(c, box(45, 3, 41, 1.4), cuivre(), 0, 20); P('Yeux à ultrasons'); for (const k of [-1, 1]) { add(c, cylZ(8, 6), alu(), k * 10, 30, 21); add(c, cylZ(6.6, 6.4), gomme(), k * 10, 30, 21.1); } P('Corps'); const bo = add(c, box(14, 2.4, 1, .4), sombre(), 0, 13, 20.4);
    const ja = [-1, 1].map(k => { P(`Jambe ${k > 0 ? 'gauche' : 'droite'}`); const h = grp(g, k * 12, 34); add(h, box(9, 6, 14, 1), sombre(), 0, 1); add(h, box(12, 24, 8, 2), jaune(), 0, -12); P(`Pied ${k > 0 ? 'gauche' : 'droit'}`); const p = grp(h, 0, -26, 0); add(p, cylZ(4, 13), sombre()); add(p, box(22, 5, 34, 2.4), cuivre(), k * 2.5, -5, 3); return [h, p]; });
    return { g: s, arts: [ja[1][0], ja[0][0], ja[1][1], ja[0][1]], cadre: 88, anime(t, dt, e) { const d = e.humeur === 'dort', w = d ? 0 : e.present || e.parle ? 1.4 : 1, f = t * 5 * w, A = d ? 0 : .26, H = d || e.parle ? 0 : .38; const r = A * Math.sin(f), y = H * Math.sin(f - Math.PI / 2); g.rotation.z = r * .75; g.position.set(0, Math.abs(r) * 10, 0); g.rotation.y = -y * .5; ja.forEach(([h, p], i) => { h.rotation.y = y; p.rotation.z = -r * .75 + (i ? 1 : -1) * Math.max(0, (i ? 1 : -1) * r) * .5; }); bo.scale.y = e.parle ? 1 + 2.5 * Math.abs(Math.sin(t * 14)) : 1; } };
  },
  poigne() {
    const g = new T.Group(); P('Avant-bras'); add(g, box(54, 5, 54, 2), sombre(), 0, 2.5); add(g, box(34, 44, 26, 5), creme(), 0, 26); P('Servos'); for (let i = 0; i < 3; i++) servo(g, 0, 14 + i * 11, 13, Math.PI / 2); P('Poignet'); const po = grp(g, 0, 50); add(po, cyl(10, 12, 6), alu(), 0, 0); P('Paume'); add(po, box(42, 38, 14, 5), creme(), 0, 21); add(po, box(34, 28, 1, .4), cuivre(), 0, 21, 7);
    let nd = 0; const doigt = (p, x, y, rz, L, e) => { P(['Pouce', 'Index', 'Majeur', 'Annulaire', 'Auriculaire'][nd++]); const d = grp(p, x, y); d.rotation.z = rz; const j = []; let q = d; for (let i = 0; i < 3; i++) { const l = L * [.42, .32, .26][i]; const n = grp(q, 0, i ? L * [.42, .42, .32][i] : 0); add(n, cylX(3.8, e + 1), cuivre()); add(n, box(e, l - 1, 8, 2.4), creme(), 0, l / 2); if (i === 2) add(n, box(e - 1, l * .7, 1, .4), gomme(), 0, l * .55, 4); j.push(n); q = n; } return [d, j]; };
    const ds = [doigt(po, -21, 13, 1.0, 38, 9), doigt(po, -15.5, 41, .09, 46, 8), doigt(po, -5, 42, .02, 52, 8), doigt(po, 5.5, 41, -.04, 47, 8), doigt(po, 15.5, 39, -.13, 38, 7.5)]; const q = [0, 0, 0, 0, 0];
    return { g, arts: ds.map(d => d[0]), ds, cadre: 128, cibleY: 60, anime(t, dt, e) { const n = Math.floor(t * .9) % 6, d = e.humeur === 'dort'; ds.forEach(([, j], i) => { let b = d ? .9 : e.humeur === 'content' ? .06 + .1 * Math.sin(t * 9 - i) : e.humeur === 'mefiant' ? (i === 1 ? .05 : 1) : e.parle ? .3 + .3 * Math.sin(t * 5 - i * .8) : i < n ? .05 : .95; q[i] = amortir(q[i], b, 7, dt); j.forEach((s, k) => s.rotation.x = q[i] * (i ? [1.35, 1.5, 1][k] : [.5, .8, .9][k])); }); po.rotation.y = e.humeur === 'content' ? Math.sin(t * 6) * .3 : 0; } };
  },
  dandy() {
    const s = new T.Group(), g = grp(s, 0, 17); const ro = [-1, 1].map(k => { P('Roues'); const r = grp(g, k * 27); add(r, cylX(17, 6, 48), gomme()); add(r, cylX(13, 6.6), creme()); for (let i = 0; i < 6; i++) add(r, cylX(2.6, 7), sombre(), 0, Math.cos(i * 1.047) * 8, Math.sin(i * 1.047) * 8); P('Moteurs'); add(g, box(17, 17, 17, 1.4), sombre(), k * 12); add(g, cylX(4, 6), alu(), k * 22); return r; });
    for (const y of [10, 34, 58]) { P(`Plateau${y === 10 ? ' du bas' : 'x'}`); add(g, box(50, 2.4, 28, 1), y === 58 ? cuivre() : bois(), 0, y); } P('Tiges'); for (const a of [-1, 1]) for (const b of [-1, 1]) add(g, cyl(1.3, 1.3, 52, 12), alu(), a * 21, 35, b * 11); P('Électronique'); add(g, box(28, 2, 18, .4), vert(), 0, 13); add(g, box(18, 3, 12, .4), sombre(), 0, 37); P('Batterie'); add(g, box(34, 12, 18, 2), jaune(), 0, 65.4); P('Visage'); add(g, box(32, 18, 4, 2), sombre(), 0, 47, 15); const v = visage(28, 14.5); v.position.set(0, 47, 17.2); g.add(v);
    let x = 0, vx = 0, th = 0; return { g: s, arts: [ro[1], ro[0]], cadre: 98, anime(t, dt, e) { const d = e.humeur === 'dort'; if (d) { th = amortir(th, .62, 4, dt); g.rotation.x = th; g.position.y = 17; v.dessine(t, e, 0, .2); return; } const but = e.present ? 14 : Math.sin(t * .7) * 9, a = (but - x) * 9 - vx * 5; vx += a * dt; x += vx * dt; th = amortir(th, born(a * .0045, -.3, .3) + Math.sin(t * 5.3) * .012, 9, dt); g.rotation.x = th; g.position.z = x; ro.forEach(r => r.rotation.x = x / 17 - th); v.dessine(t, e, e.rx * .5, e.ry); } };
  },
  tisse() {
    const s = new T.Group(), g = grp(s, 0, 30); const sh = new T.Shape(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 25, Math.sin(a) * 31); } const pl = (y, m, h) => add(g, new T.ExtrudeGeometry(sh, { depth: h, bevelSize: 1, bevelThickness: 1, bevelSegments: 2 }).rotateX(Math.PI / 2), m, 0, y, 0); P('Plaque du bas'); pl(4, sombre(), 3); P('Plaque du haut'); pl(13, cuivre(), 3); P('Batterie'); add(g, box(24, 7, 34, 2), jaune(), 0, 5.4); P('Électronique'); add(g, box(18, 2, 26, .4), vert(), 0, 15.6);
    P('Tête'); const te = grp(g, 0, 9, 30); add(te, box(26, 13, 10, 4), creme(), 0, 1, 2); const v = visage(20, 8.6); v.position.set(0, 1, 7.2); te.add(v); const H = 10, F = 24, Ti = 38, cap = [[-1, 1, 50], [-1, 0, 90], [-1, -1, 130], [1, 1, 50], [1, 0, 90], [1, -1, 130]], pat = cap.map(([k, z, a], i) => { P(`Patte ${k > 0 ? 'gauche' : 'droite'} ${z > 0 ? 'avant' : z < 0 ? 'arrière' : 'milieu'}`); const o = grp(g, k * (z ? 19 : 25), 6, z * 21); o.rotation.y = k * a * Math.PI / 180; const h = grp(o); add(h, cyl(4.6, 4.6, 9), sombre()); add(h, box(6, 6, H + 4, 1.4), creme(), 0, 0, H / 2); const c = grp(h, 0, 0, H); add(c, cylX(4, 10), sombre()); add(c, box(6, 6.4, F, 2), cuivre(), 0, 0, F / 2); const j = grp(c, 0, 0, F); add(j, cylX(3.8, 9), sombre()); add(j, cyl(2.8, 1.1, Ti, 16).rotateX(-Math.PI / 2), creme(), 0, 0, Ti / 2); add(j, new T.SphereGeometry(1.7, 12, 8), gomme(), 0, 0, Ti); return [h, c, j, o.rotation.y, i % 2 ^ (k > 0 ? 0 : 0)]; });
    let haut = 30, amp = 1; return { g: s, arts: pat[0].slice(0, 3), pat, cadre: 118, cibleY: 22, decale: .1, anime(t, dt, e) { const d = e.humeur === 'dort'; haut = amortir(haut, d ? 5 : e.humeur === 'mefiant' ? 38 : 27, 3, dt); amp = amortir(amp, d || e.parle ? 0 : 1, 4, dt); g.position.y = haut; const y0 = haut + 6; pat.forEach(([h, c, j, cp, ph], i) => { const f = (t * (e.present ? 1.3 : .8) + ph * .5) % 1; let k = f < .5 ? -1 + 4 * f : 3 - 4 * f, up = f < .5 ? Math.sin(f * 2 * Math.PI) * 11 * amp : 0; k *= 8 * amp; let r = 38 + k * Math.cos(cp), l = -k * Math.sin(cp); if (e.humeur === 'content' && i === 0) { up = 34; r = 46 + Math.sin(t * 10) * 7; l = 0; } h.rotation.y = Math.atan2(l, r); const D = Math.hypot(r, l) - H, z = up - y0 + 1.7, L2 = D * D + z * z, K = Math.acos(born((L2 - F * F - Ti * Ti) / (2 * F * Ti), -1, 1)), A = Math.atan2(z, D) + Math.atan2(Ti * Math.sin(K), F + Ti * Math.cos(K)); c.rotation.x = -A; j.rotation.x = K; }); te.rotation.y = d ? 0 : born(e.rx * .5, -.5, .5); v.dessine(t, e, e.rx * .4, d ? 0 : e.ry); } };
  },
};
// Vue éclatée : on écarte chaque élément fixe de son point d'attache.
export function construireRobot(id) {
  cour = 'hors'; const r = R[id](), l = []; r.anime(.4, .016, { rx: 0, ry: 0, humeur: 'normal' });
  r.g.traverse(o => { if (o !== r.g && o.position.lengthSq() > 1) l.push([o, o.position.clone()]); });
  r.eclater = k => l.forEach(([o, p]) => o.position.copy(p).multiplyScalar(1 + k)); 
  // pièces à monter : les écrans suivent la pièce qui les précède
  const m = {}; r.g.traverse(o => { if (!o.isMesh) return; if (!o.userData.p) { const f = o.parent.children, k = f.indexOf(o); o.userData.p = f.slice(0, k).reverse().find(q => q.userData.p)?.userData.p || 'hors'; } (m[o.userData.p] ??= []).push(o); });
  r.pieces = ASSEMBLAGE[id].ordre.map(([nom, aide, servo]) => ({ nom, aide, servo, objs: m[nom] || [] })); r.oubli = [...Object.keys(m).filter(n => n !== 'hors' && !r.pieces.some(p => p.nom === n)), ...r.pieces.filter(p => !p.objs.length).map(p => '∅ ' + p.nom)];
  // essai des moteurs : regler(i, angle, repos) tourne l'articulation i, en degrés, autour de sa position de montage
  const AX = { bouille: 'yx', luma: 'yxxxz', pince: 'yxxxyp', quatro: 'xxxxxxxx', pousse: 'yx', plume: 'yys', vigie: 'yx', mirette: 'YXxxxx', bipo: 'yyzz', poigne: 'ddddd', tisse: '012' }[id] || '';
  let n0 = null; r.detente = () => { for (let i = 0; i < 60; i++) r.anime(.4, .05, { rx: 0, ry: 0, humeur: id === 'poigne' ? 'content' : 'normal' }); n0 = new Map(); r.g.traverse(o => n0.set(o, [o.rotation.clone(), o.position.clone()])); };
  r.regler = (i, deg, repos) => { const a = AX[i], d = (deg - repos) * Math.PI / 180, tour = (o, x, v = d) => { o.rotation[x] = n0.get(o)[0][x] + v; }, o = r.arts[i]; if (!a) return;
    if ('xyz'.includes(a)) tour(o, a); else if (a === 'X' || a === 'Y') [r.arts[0], r.arts[1]].forEach(q => tour(q, a.toLowerCase())); else if (a === 'd') r.ds[i][1].forEach((q, k) => q.rotation.x = Math.max(0, (deg - 30) / 110) * (i ? [1.35, 1.5, 1][k] : [.5, .8, .9][k])); else if (a === 's') o.position.y = n0.get(o)[1].y + (90 - deg) * .2; else if (a === 'p') { const m = o.parent.children.filter(q => q.isGroup); m.forEach(q => q.position.x = n0.get(q)[1].x + Math.sign(n0.get(q)[1].x) * (deg - repos) * .06); } else r.pat.forEach(q => tour(q[+a], +a ? 'x' : 'y')); };
  r.rouler = (i, v) => { r.arts[i].rotation.x += v; }; return r;
}
