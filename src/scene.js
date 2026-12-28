import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { construireCarte } from './modeles.js';
import { construireRobot } from './robots3d.js';

export function creerScene(hote) {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rendu = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2)); rendu.shadowMap.enabled = true; rendu.shadowMap.type = T.PCFShadowMap; rendu.toneMapping = T.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.05;
  hote.prepend(rendu.domElement); rendu.domElement.setAttribute('aria-label', 'Modèle 3D. Les pièces sont aussi dans la liste.'); rendu.domElement.setAttribute('role', 'img');
  const sc = new T.Scene(); sc.background = new T.Color('#b9c4bd'); sc.fog = new T.Fog('#b9c4bd', 320, 760);
  sc.environment = new T.PMREMGenerator(rendu).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .55;
  const cam = new T.PerspectiveCamera(34, 1, 1, 1500), ctl = new OrbitControls(cam, rendu.domElement);
  ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 35; ctl.maxDistance = 420;
  ctl.enableZoom = false; // la molette fait défiler la page ; Ctrl + molette zoome
  rendu.domElement.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoomer(e.deltaY > 0 ? 1.1 : .9); }, { passive: false });
  const soleil = new T.DirectionalLight('#fff3e0', 2.6); soleil.position.set(-70, 150, 80); soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.radius = 5; soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .4;
  Object.assign(soleil.shadow.camera, { left: -130, right: 130, top: 130, bottom: -130, near: 10, far: 400 }); sc.add(soleil);
  // tapis de découpe gradué
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'); x.fillStyle = '#2f6156'; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i <= 50; i++) { x.strokeStyle = i % 5 ? 'rgba(226,240,226,.09)' : 'rgba(226,240,226,.3)'; x.lineWidth = i % 5 ? 1 : 1.8; const p = 12 + i * 20; x.beginPath(); x.moveTo(p, 12); x.lineTo(p, 1012); x.moveTo(12, p); x.lineTo(1012, p); x.stroke(); }
  const tt = new T.CanvasTexture(cv); tt.colorSpace = T.SRGBColorSpace; tt.anisotropy = 16;
  const tapis = new T.Mesh(new T.BoxGeometry(520, 3, 520), new T.MeshStandardMaterial({ map: tt, roughness: .92 })); tapis.position.y = -1.5; tapis.receiveShadow = true; sc.add(tapis);

  let sujet = null, genre = '', etat = {}, tourne = false, vol = null, seul = null, cbBroche = null, cbPiece = null, sauf = 0;
  const contour = new T.Group(); contour.visible = false;
  const boiteC = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1, 1, 1)), new T.LineBasicMaterial({ color: '#ffd23c', depthTest: false })), boiteP = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: '#ffd23c', transparent: true, opacity: .2, depthWrite: false })); contour.add(boiteC, boiteP); boiteC.renderOrder = 9;
  const etiq = document.createElement('div'); etiq.className = 'etiquettes'; hote.append(etiq);

  const vider = () => { if (!sujet) return; contour.removeFromParent(); sc.remove(sujet.racine || sujet.g); (sujet.racine || sujet.g).traverse(o => { if (genre === 'piece') o.geometry?.dispose(); if (o.material?.map) { o.material.map.dispose(); } }); sujet = null; etiq.replaceChildren(); };
  const zoomer = k => { const d = cam.position.clone().sub(ctl.target); d.setLength(T.MathUtils.clamp(d.length() * k, ctl.minDistance, ctl.maxDistance)); vol = null; cam.position.copy(ctl.target).add(d); };
  const cadrer = (dir, cible, taille, vite) => {
    const f = T.MathUtils.degToRad(cam.fov / 2), a = cam.aspect, d = Math.max(taille.h / 2 / Math.tan(f), taille.l / 2 / Math.tan(f) / a) * 1.18;
    const fin = cible.clone().add(dir.clone().normalize().multiplyScalar(d)); if (vite || calme) { cam.position.copy(fin); ctl.target.copy(cible); vol = null; } else vol = { p0: cam.position.clone(), c0: ctl.target.clone(), p1: fin, c1: cible.clone(), k: 0 };
  };
  const VUES = { trois: [-.42, .95, .85], dessus: [0, 1, .001], dessous: [0, -1, .001], face: [0, .16, 1] };
  function vue(n, vite) {
    if (!sujet) return; api.vueActive = n;
    if (genre === 'carte') { const c = sujet.carte; tapis.visible = n !== 'dessous'; sujet.racine.position.y = 11.8; cadrer(new T.Vector3(...VUES[n]), new T.Vector3(0, 13, 0), { l: c.W * 1.22, h: n === 'face' ? 40 : c.H * 1.3 }, vite); }
    else if (genre === 'piece') { const [x, y, z] = sujet.dim; tapis.visible = true; cadrer(new T.Vector3(.5, .75, 1), new T.Vector3(0, z * .4, 0), { l: Math.hypot(x, y) * 1.15, h: z * 1.3 + y * .75 + 8 }, vite); }
    else { tapis.visible = true; const q = 1 + (sujet.cible || 0), h = sujet.cadre * q; cadrer(new T.Vector3(.55, .36, 1), new T.Vector3(0, sujet.cibleY ? sujet.cibleY * q : h * .45, sujet.decale || 6), { l: h * 1.05, h: h * 1.18 }, vite); }
  }
  function montrerCarte(c) { vider(); genre = 'carte'; sujet = construireCarte(c); sc.add(sujet.racine); sujet.g.add(contour); contour.visible = false; ctl.maxPolarAngle = Math.PI; seul = null;
    sujet.badges = sujet.pieces.map((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'badge'; b.textContent = i + 1; b.title = q.userData.piece.nom; b.tabIndex = -1; b.onclick = () => cbPiece?.(q.userData.piece.id); etiq.append(b); return b; }); vue('trois', true); }
  function montrerRobot(id) { vider(); genre = 'robot'; sujet = construireRobot(id); sc.add(sujet.g); sujet.badges = (sujet.arts || []).map((o, i) => { const b = document.createElement('span'); b.className = 'badge'; b.textContent = i + 1; b.hidden = true; etiq.append(b); return b; }); ctl.maxPolarAngle = Math.PI / 2 - .03; etat = { rx: 0, ry: 0, humeur: 'normal', present: false, parle: false }; vue('trois', true); }
  function montrerPiece(o) { // STL binaire, déjà posé à plat
    vider(); genre = 'piece'; const d = new DataView(o.buffer, o.byteOffset), n = d.getUint32(80, true), p = new Float32Array(n * 9); for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) p[i * 9 + j] = d.getFloat32(96 + i * 50 + j * 4, true);
    const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(p, 3)); ge.computeVertexNormals(); ge.computeBoundingBox(); const m = new T.Mesh(ge, new T.MeshStandardMaterial({ color: '#f0b91f', roughness: .55 })); m.castShadow = m.receiveShadow = true;
    const g = new T.Group(); m.rotation.x = -Math.PI / 2; g.add(m, new T.LineSegments(new T.EdgesGeometry(ge, 32).rotateX(-Math.PI / 2), new T.LineBasicMaterial({ color: '#5a430a' }))); sujet = { g, dim: ge.boundingBox.getSize(new T.Vector3()).toArray() }; sc.add(g); ctl.maxPolarAngle = Math.PI / 2 - .03; vue('trois', true); }
  const surligner = id => { const q = sujet?.pieces?.find(q => q.userData.piece.id === id); contour.visible = !!q; if (!q) return; const [w, d, h] = q.userData.taille, p = q.userData.repos, bas = q.userData.piece.dessous; contour.position.set(p.x, p.y, bas ? -1.6 - h / 2 : p.z + h / 2); contour.rotation.z = q.rotation.z; contour.scale.set(w + 1.2, d + 1.2, h + .8); };

  // pointeur
  const ray = new T.Raycaster(), v2 = new T.Vector2(); let appui = null;
  const viser = e => { const r = rendu.domElement.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); return ray.intersectObject(sujet.racine, true).filter(h => h.object !== boiteP && h.object !== boiteC && visible(h.object)); };
  const visible = o => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
  rendu.domElement.addEventListener('pointerdown', e => { appui = [e.clientX, e.clientY]; vol = null; });
  rendu.domElement.addEventListener('pointerup', e => { if (!appui || genre !== 'carte' || Math.hypot(e.clientX - appui[0], e.clientY - appui[1]) > 6) return; const hs = viser(e); if (!hs.length) return cbPiece?.(null); const f = hs.find(h => h.object.userData.empreinte); if (f) return cbPiece?.(f.object.userData.empreinte, true); let o = hs[0].object; while (o && !o.userData.piece) o = o.parent; cbPiece?.(o?.userData.piece.nom ? o.userData.piece.id : null); if (hs[0].object.userData.broche && !api.jeu) cbBroche?.(hs[0].object.userData.broche, e); });
  rendu.domElement.addEventListener('pointermove', e => { if (genre !== 'carte' || e.buttons || e.timeStamp - sauf < 30) return; sauf = e.timeStamp; const h = viser(e)[0]; const b = h?.object.userData.broche; cbBroche?.(api.jeu ? null : b || null, e); rendu.domElement.style.cursor = h ? 'pointer' : 'grab'; });
  rendu.domElement.addEventListener('pointerleave', () => cbBroche?.(null));
  addEventListener('pointermove', e => { if (genre !== 'robot') return; const r = hote.getBoundingClientRect(); etat.rx = T.MathUtils.clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1.3, 1.3); etat.ry = T.MathUtils.clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1.2, 1.2); });

  const taille = () => { const w = hote.clientWidth, h = hote.clientHeight; if (!w || !h) return; rendu.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, 0, 28, w, h); if (sujet) vue(api.vueActive || 'trois', true); };
  new ResizeObserver(taille).observe(hote);
  let vuE = true; new IntersectionObserver(([e]) => vuE = e.isIntersecting).observe(hote);
  const horl = new T.Clock(), v = new T.Vector3(); let temps = 0;
  function image() {
    requestAnimationFrame(image); const dt = Math.min(horl.getDelta(), .05); if (!vuE || !sujet || api.pause) return; temps += dt;
    if (vol) { vol.k = Math.min(1, vol.k + dt * 1.7); const k = 1 - (1 - vol.k) ** 3; const a = vol.p0.clone().sub(vol.c0), b = vol.p1.clone().sub(vol.c1), l = T.MathUtils.lerp(a.length(), b.length(), k); ctl.target.lerpVectors(vol.c0, vol.c1, k); cam.position.copy(a.normalize().lerp(b.normalize(), k).normalize().multiplyScalar(l)).add(ctl.target); if (vol.k === 1) vol = null; }
    ctl.autoRotate = tourne; ctl.autoRotateSpeed = 1.6; ctl.update();
    if (genre === 'robot') { const k = sujet.k ?? 0, c = k + ((sujet.cible ?? 0) - k) * (1 - Math.exp(-9 * dt)); if (Math.abs(c - k) > 1e-4) { sujet.k = c; sujet.eclater(c); }
      if (!gerer(dt)) sujet.anime(calme && !etat.parle ? 1 : temps, dt, etat);
      if (sujet.numeros) sujet.g.updateMatrixWorld(true); sujet.badges.forEach((b, i) => { b.hidden = !sujet.numeros; if (b.hidden) return; sujet.arts[i].getWorldPosition(v).project(cam); b.style.transform = `translate(${(v.x + 1) / 2 * hote.clientWidth}px,${(1 - v.y) / 2 * hote.clientHeight}px) translate(-50%,-50%)`; }); }
    else if (genre === 'piece') { /* rien à animer */ }
    else {
      for (const q of sujet.pieces) if (q.userData.chute) { q.userData.chute = Math.max(0, q.userData.chute - dt * 60); q.position.z = q.userData.repos.z + q.userData.chute; }
      const dessous = cam.position.y < sujet.racine.position.y; sujet.badges.forEach((b, i) => { const q = sujet.pieces[i], bas = !!q.userData.piece.dessous, on = api.etiquettes && !api.jeu && q.visible && bas === dessous; b.hidden = !on; if (!on) return; v.copy(q.userData.repos); v.z = bas ? -3 : v.z + q.userData.taille[2] + 2; sujet.g.localToWorld(v).project(cam); b.style.transform = `translate(${(v.x + 1) / 2 * hote.clientWidth}px,${(1 - v.y) / 2 * hote.clientHeight}px) translate(-50%,-100%)`; });
    }
    rendu.render(sc, cam);
  }
  /* ---------- montage et essais des robots ---------- */
  const fant = new T.MeshBasicMaterial({ color: '#ffb400', transparent: true, opacity: .55, depthWrite: false }); let cbFantome = null;
  const mont = {
    debut(id) { montrerRobot(id); sujet.mode = 'montage'; sujet.detente(); sujet.g.traverse(o => { if (o.isMesh) o.visible = false; }); sujet.poses = new Set(); sujet.fant = null; },
    fantome(i) { mont.lever(); if (i == null) return; sujet.fant = i; sujet.pieces[i].objs.forEach(o => { o.userData.mat ??= o.material; o.material = fant; o.visible = true; }); },
    lever() { if (sujet.fant == null) return; sujet.pieces[sujet.fant].objs.forEach(o => { o.material = o.userData.mat; o.visible = sujet.poses.has(sujet.fant); }); sujet.fant = null; },
    poser(i, net) { mont.lever(); sujet.poses.add(i); sujet.chute = net || calme ? null : { k: 1, l: [] }; sujet.g.updateMatrixWorld(true); const q = new T.Quaternion(); sujet.pieces[i].objs.forEach(o => { o.visible = true; if (sujet.chute) { o.parent.getWorldQuaternion(q).invert(); sujet.chute.l.push([o, o.position.clone(), new T.Vector3(0, 42, 0).applyQuaternion(q)]); } }); },
    essai(id) { montrerRobot(id); sujet.mode = 'essai'; sujet.detente(); sujet.angles = sujet.arts?.map(() => null) || []; sujet.vit = [0, 0]; if (['quatro', 'tisse', 'bipo', 'roulo', 'dandy', 'filou'].includes(id)) sujet.g.position.y += 12; },
    angle(i, deg, repos, tremble) { sujet.angles[i] = [deg, repos, tremble]; }, vitesse(i, v) { sujet.vit[i] = v; }, surFantome(f) { cbFantome = f; },
  };
  rendu.domElement.addEventListener('pointerup', e => { if (genre !== 'robot' || sujet.mode !== 'montage' || sujet.fant == null || !appui || Math.hypot(e.clientX - appui[0], e.clientY - appui[1]) > 6) return; const r = rendu.domElement.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); if (ray.intersectObjects(sujet.pieces[sujet.fant].objs, false).length) cbFantome?.(sujet.fant); });
  function gerer(dt) { // renvoie vrai si le robot ne doit pas s'animer tout seul
    if (sujet.mode === 'montage') { fant.opacity = .6 + .2 * Math.sin(temps * 5); const c = sujet.chute; if (c) { c.k = Math.max(0, c.k - dt * 2.2); const k = c.k * c.k; c.l.forEach(([o, p, u]) => o.position.copy(p).addScaledVector(u, k)); if (!c.k) sujet.chute = null; } return true; }
    if (sujet.mode === 'essai') { sujet.angles.forEach((a, i) => { if (!a) return; const s = sujet.suit ??= []; s[i] ??= a[1]; s[i] += T.MathUtils.clamp(a[0] - s[i], -220 * dt, 220 * dt); sujet.regler(i, s[i] + (a[2] ? Math.sin(temps * 47 + i) * a[2] : 0), a[1]); }); sujet.vit.forEach((v, i) => v && sujet.arts[i] && sujet.rouler(i, v * dt * 9)); return true; }
  }
  function geoSTL(o) { const d = new DataView(o.buffer, o.byteOffset), n = d.getUint32(80, true), p = new Float32Array(n * 9); for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) p[i * 9 + j] = d.getFloat32(96 + i * 50 + j * 4, true); const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(p, 3)); ge.computeVertexNormals(); return ge.rotateX(-Math.PI / 2); }
  const api = { mont, pause: false,
    montrerCarte, montrerRobot, montrerPiece, eclater(k) { if (sujet) { sujet.cible = k; vue('trois'); } }, numeros(b) { if (sujet) sujet.numeros = b; }, vue, surligner, zoomer, etiquettes: true, jeu: false, vueActive: 'trois',
    get etat() { return etat; }, get sujet() { return sujet; }, tourner(b) { tourne = b; },
    surBroche(f) { cbBroche = f; }, surPiece(f) { cbPiece = f; },
    points(b) { sujet?.broches?.forEach(q => q.point.visible = b); },
    empreintes(ids) { // zones à remplir pendant l'assemblage
      sujet.g.children.filter(o => o.userData.empreinte).forEach(o => o.removeFromParent());
      for (const q of sujet.pieces) if (ids.includes(q.userData.piece.id)) { const [w, d] = q.userData.taille, m = new T.Mesh(new T.BoxGeometry(w, d, .5), new T.MeshBasicMaterial({ color: '#ffd23c', transparent: true, opacity: .62, depthWrite: false })); m.position.set(q.userData.repos.x, q.userData.repos.y, .4); m.rotation.z = q.rotation.z; m.userData.empreinte = q.userData.piece.id; sujet.g.add(m); }
    },
  };
  image(); return api;
}
