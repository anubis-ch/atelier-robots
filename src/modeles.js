// Fabrique les cartes en 3D à partir des cotes de cartes.js. Repère d'une carte : x à droite, y au fond, z vers le haut, en mm.
import * as T from 'three';
import { broche, GENRES } from './cartes.js';

const mats = {};
export const M = (c, r = .6, m = 0, o = {}) => mats[c + r + m + JSON.stringify(o)] ??= new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
const acier = () => M('#c9cdd0', .3, .95), or = () => M('#e2b04a', .3, .95), noir = () => M('#17181a', .55), etain = () => M('#c4c8c9', .35, .9);
const geo = {};
const bx = (w, d, h) => geo[`b${w},${d},${h}`] ??= new T.BoxGeometry(w, d, h);
const cy = (r, h, n = 24) => geo[`c${r},${h},${n}`] ??= new T.CylinderGeometry(r, r, h, n).rotateX(Math.PI / 2);
const add = (g, ge, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(ge, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const boite = (g, m, w, d, h, x = 0, y = 0, z = 0) => add(g, bx(w, d, h), m, x, y, z + h / 2);

const textes = {};
function texte(t, w, d) {
  const k = t + w + d; if (textes[k]) return textes[k];
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.max(32, Math.round(256 * d / w));
  const x = c.getContext('2d'); let s = 60; x.font = `600 ${s}px Bahnschrift, Arial`;
  s = Math.min(s * 200 / x.measureText(t).width, c.height * .5, 64); x.font = `600 ${s}px Bahnschrift, Arial`;
  x.fillStyle = '#d5d8d6'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 128, c.height / 2);
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  return textes[k] = new T.MeshStandardMaterial({ map: tx, transparent: true, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 });
}
const marque = (g, t, w, d, z) => { if (!t) return; const m = add(g, new T.PlaneGeometry(w, d), texte(t, w, d), 0, 0, z + .03); m.castShadow = false; };

const FORMES = {
  puce(g, { w, d, h, txt }) {
    boite(g, noir(), w, d, h, 0, 0, .1); marque(g, txt, w * .85, d * .5, h + .1);
    const n = Math.max(3, Math.round(w / 1.1)), nb = 4 * n, inst = new T.InstancedMesh(bx(.35, 1.1, .2), etain(), nb), m = new T.Matrix4(); let k = 0;
    for (let c = 0; c < 4; c++) for (let i = 0; i < n; i++) {
      const a = c * Math.PI / 2, u = (i - (n - 1) / 2) * (w - .8) / (n - 1), v = (c % 2 ? w : d) / 2 + .3;
      m.makeRotationZ(a); m.setPosition(u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a), .15); inst.setMatrixAt(k++, m);
    }
    g.add(inst); add(g, cy(.35, .05), M('#3a3c3f', .8), -w / 2 + .9, d / 2 - .9, h + .11);
  },
  dip(g, { w, d, h, txt }) {
    boite(g, noir(), w, d, h - 1, 0, 0, 1); marque(g, txt, w * .6, d * .7, h); add(g, cy(1, .1), M('#2b2d30', .9), -w / 2 + .6, 0, h);
    for (let i = 0; i < 14; i++) for (const s of [-1, 1]) boite(g, etain(), 1.1, .3, 2.6, (i - 6.5) * 2.54, s * (d / 2 + .15), 0);
  },
  soc(g, { w, d, h, txt }) { boite(g, M('#0e5a34', .5), w, d, .8); boite(g, acier(), w * .82, d * .82, h - .8, 0, 0, .8); marque(g, txt, w * .7, d * .4, h); },
  module(g, { w, d, h, txt }) {
    boite(g, M('#121416', .6), w, d, .8); const cap = w > 15 ? w * .68 : w * .92;
    boite(g, acier(), cap, d * .88, h - .8, w > 15 ? -w * .1 : 0, 0, .8);
    const s = new T.Group(); s.position.x = w > 15 ? -w * .1 : 0; g.add(s); marqueSombre(s, txt, cap * .7, d * .4, h);
  },
  antenne(g, { w, d, h }) {
    const n = 6, p = d / n; for (let i = 0; i < n; i++) { boite(g, or(), w * .8, .5, .1, 0, (i - n / 2 + .5) * p); if (i < n - 1) boite(g, or(), .5, p, .1, (i % 2 ? -1 : 1) * w * .37, (i - n / 2 + 1) * p); }
  },
  usbB(g, { w, d, h }) { boite(g, acier(), w, d, h); boite(g, M('#0c0d0e', .9), .2, d * .7, h * .7, -w / 2, 0, h * .15); boite(g, M('#e8e8e4'), 1, d * .4, h * .35, -w / 2 - .1, 0, h * .3); },
  usb(g, { w, d, h }) { const e = d < w - 1 ? 0 : 1; boite(g, acier(), w, d, h); if (g.userData.yMin) boite(g, M('#0c0d0e', .9), w * .75, .2, h * .55, 0, -d / 2, h * .22); else boite(g, M('#0c0d0e', .9), .2, d * .75, h * .55, -w / 2, 0, h * .22); },
  usbA(g, { w, d, h, c }) { boite(g, acier(), w, d, h); for (const k of [0, 1]) { boite(g, M('#0a0b0c', .9), .2, d * .86, h * .38, w / 2, 0, h * (.07 + .48 * k)); boite(g, M(c), .4, d * .7, h * .12, w / 2, 0, h * (.24 + .48 * k)); } },
  eth(g, { w, d, h }) { boite(g, acier(), w, d, h); boite(g, M('#0a0b0c', .9), .2, d * .75, h * .6, w / 2, 0, h * .12); for (const s of [-1, 1]) boite(g, M(s > 0 ? '#ffb02e' : '#5dff7a', .4), .4, 2, 1.4, w / 2, s * d * .3, h * .8); },
  jack(g, { w, d, h }) { boite(g, noir(), w * .75, d, h * .7, w * .12); const t = add(g, new T.CylinderGeometry(d / 2, d / 2, w, 28).rotateZ(Math.PI / 2), noir(), 0, 0, h * .56); boite(g, noir(), 3.4, d, h, -w / 2 + 1.7); add(g, new T.CylinderGeometry(3, 3, .3, 24).rotateZ(Math.PI / 2), M('#050505', 1), -w / 2 - .02, 0, h * .56); add(g, new T.CylinderGeometry(.9, .9, .6, 12).rotateZ(Math.PI / 2), acier(), -w / 2 - .1, 0, h * .56); },
  audio(g, { w, d, h }) { boite(g, noir(), w, d * .8, h, 0, d * .1); add(g, new T.CylinderGeometry(2.7, 2.7, d * .25, 24), noir(), 0, -d * .4, h / 2); add(g, new T.CylinderGeometry(1.7, 1.7, .2, 20), M('#000', 1), 0, -d * .53, h / 2); },
  sot(g, { w, d, h }) { boite(g, noir(), w, d, h); const l = w > d; for (const i of [-1, 0, 1]) l ? boite(g, etain(), .8, 1.6, .3, i * 2.2, -d / 2 - .6) : boite(g, etain(), 1.6, .8, .3, -w / 2 - .6, i * 2.2); l ? boite(g, etain(), 3, 1.6, .3, 0, d / 2 + .6) : boite(g, etain(), 1.6, 3, .3, w / 2 + .6, 0); },
  condo(g, { w, h }) { boite(g, noir(), w, w, 1); add(g, cy(w / 2 - .1, h - 1, 32), M('#cfd3d6', .35, .7), 0, 0, (h + 1) / 2); const n = add(g, new T.CylinderGeometry(w / 2 - .08, w / 2 - .08, .1, 24, 1, false, 0, 1.8).rotateX(Math.PI / 2), M('#1b1c1e'), 0, 0, h + .02); n.rotation.z = 2; },
  led(g, { w, d, h, c }) { boite(g, M('#e9e6dc'), w, d, h * .5); const l = boite(g, new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .5, roughness: .3 }), w * .6, d * .8, h * .5, 0, 0, h * .5); l.userData.led = true; },
  bouton(g, { w, d, h }) { boite(g, acier(), w, d, h * .6); const r = Math.min(w, d) * .3; add(g, cy(r, h * .5), M('#2a2c2f'), 0, 0, h * .8); },
  quartz(g, { w, d, h }) { const r = Math.min(w, d) / 2; const s = new T.Shape(); const L = w >= d; const a = (L ? w : d) / 2 - r; s.absarc(a, 0, r, -Math.PI / 2, Math.PI / 2); s.absarc(-a, 0, r, Math.PI / 2, Math.PI * 1.5); const m = add(g, new T.ExtrudeGeometry(s, { depth: h - .3, bevelSize: .15, bevelThickness: .15, bevelSegments: 2 }), acier(), 0, 0, .1); if (!L) m.rotation.z = Math.PI / 2; },
  nappe(g, { w, d, h }) { boite(g, M('#ece7d8', .7), w, d, h * .7); boite(g, M('#3b3632', .6), w * .9, d * .98, h * .3, 0, 0, h * .7); },
  pins(g, { h, nx, ny }) { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = (i - (nx - 1) / 2) * (nx > 3 ? 1.2 : 2.54), y = (j - (ny - 1) / 2) * 2.54; boite(g, noir(), nx > 3 ? 1.3 : 2.5, 2.5, 2.4, x, y); boite(g, or(), .6, .6, h, x, y); } },
  cavaliers(g, o) { FORMES.pins(g, { h: o.h, nx: 3, ny: 2 }); for (const s of [-1, 1]) boite(g, M('#f0c420', .5), 5, 2.3, 4.4, 1.27, s * 1.27, 2.5); },
  sd(g, { w, d, h }) { boite(g, noir(), w, d, h); boite(g, M('#b8322a', .5), 5, d * .8, .6, -w / 2 - 1, 0, .3); },
};
function marqueSombre(g, t, w, d, z) { if (!t) return; const m = add(g, new T.PlaneGeometry(w, d), texte(t, w, d).clone(), 0, 0, z + .03); m.material.color.set('#26292b'); m.castShadow = false; }

function serigraphie(c, dessous) {
  const e = c.W > 80 ? 20 : 28, cv = document.createElement('canvas'); cv.width = c.W * e; cv.height = c.H * e;
  const x = cv.getContext('2d'); x.scale(e, -e); x.translate(0, -c.H);
  x.fillStyle = c.pcb; x.fillRect(0, 0, c.W, c.H);
  let s = 7; const al = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // pistes : fils à angles de 45°, un ton plus clair que le vernis
  x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.075)';
  for (let i = 0; i < c.W * 1.3; i++) { x.lineWidth = al() < .15 ? .7 : .25; let a = al() * c.W, b = al() * c.H; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 3; k++) { const l = 2 + al() * 9, d = Math.floor(al() * 8) * Math.PI / 4; a += l * Math.cos(d); b += l * Math.sin(d); x.lineTo(a, b); } x.stroke(); x.beginPath(); x.arc(a, b, .35, 0, 7); x.fillStyle = 'rgba(230,200,120,.35)'; x.fill(); }
  const pastille = (a, b, r = .85) => { x.fillStyle = dessous ? '#cfd2d0' : '#dfb150'; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  for (const [a, b] of c.trous) pastille(a, b, 2.6);
  const ecrire = (t, a, b, h, rot = 0) => { x.save(); x.translate(a, b); x.scale(1, -1); x.rotate(-rot); x.font = `600 ${h * 10}px Bahnschrift, Arial`; x.scale(.1, .1); x.fillStyle = '#f3f5f0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 0, 0); x.restore(); };
  for (const p of c.parts) {
    if (p.rangs) for (const r of p.rangs) r.pins.forEach((n, i) => {
      const a = r.x + i * r.dx, b = r.y + i * r.dy; pastille(a, b);
      if (!dessous && r.lab) r.dx ? ecrire(n, a, b + r.lab, n.length > 4 ? .95 : 1.25, n.length > 2 ? Math.PI / 2 * 0 + (n.length > 3 ? 1.1 : .9) : 0) : ecrire(n, a + r.lab, b, 1.15);
    });
    else if (!dessous && !p.dessous) { x.strokeStyle = 'rgba(243,245,240,.85)'; x.lineWidth = .18; x.save(); x.translate(p.x, p.y); if (p.rot) x.rotate(p.rot * Math.PI / 180); x.strokeRect(-p.w / 2 - .5, -p.d / 2 - .5, p.w + 1, p.d + 1); x.restore(); }
  }
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / c.W, 1 / c.H);
  return new T.MeshStandardMaterial({ map: t, roughness: .42, metalness: .05, side: dessous ? T.BackSide : T.FrontSide });
}

export function construireCarte(c) {
  const racine = new T.Group(), g = new T.Group(); racine.add(g); racine.rotation.x = -Math.PI / 2; g.position.set(-c.W / 2, -c.H / 2, 0);
  const s = new T.Shape(), r = c.W > 80 && c.H > 55 ? 3 : 1.2, { W, H } = c;
  s.moveTo(r, 0); s.lineTo(W - r, 0); s.absarc(W - r, r, r, -Math.PI / 2, 0); s.lineTo(W, H - r); s.absarc(W - r, H - r, r, 0, Math.PI / 2); s.lineTo(r, H); s.absarc(r, H - r, r, Math.PI / 2, Math.PI); s.lineTo(0, r); s.absarc(r, r, r, Math.PI, Math.PI * 1.5);
  for (const [a, b] of c.trous) { const h = new T.Path(); h.absarc(a, b, W > 80 ? 1.4 : 1.1, 0, Math.PI * 2); s.holes.push(h); }
  const bord = new T.Color(c.pcb).multiplyScalar(.7).getStyle();
  add(g, new T.ExtrudeGeometry(s, { depth: 1.58, bevelEnabled: false, curveSegments: 20 }), M(bord, .7), 0, 0, -1.59);
  add(g, new T.ShapeGeometry(s, 20), serigraphie(c, false)).castShadow = false;
  add(g, new T.ShapeGeometry(s, 20), serigraphie(c, true), 0, 0, -1.6).castShadow = false;
  const pieces = [], broches = [], leds = [];
  for (const p of c.parts) {
    const q = new T.Group(); q.userData = { piece: p };
    if (p.rangs) {
      const [r0] = p.rangs; let X = 0, Y = 0, n = 0, a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; const zh = r0.genre === 'F' ? 8.5 : r0.genre === 'M' ? 8.6 : .9;
      for (const r of p.rangs) r.pins.forEach((_, i) => { const a = r.x + i * r.dx, b = r.y + i * r.dy; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); });
      X = (a0 + a1) / 2; Y = (b0 + b1) / 2; q.position.set(X, Y, 0); q.userData.taille = [a1 - a0 + 2.54, b1 - b0 + 2.54, zh];
      for (const r of p.rangs) {
        const l = (r.pins.length - 1), cx = r.x + l * r.dx / 2 - X, cyy = r.y + l * r.dy / 2 - Y, lw = Math.abs(l * r.dx) + 2.5, ld = Math.abs(l * r.dy) + 2.5;
        if (r.genre === 'F') boite(q, noir(), lw, ld, 8.4, cx, cyy); else if (r.genre === 'M') boite(q, noir(), lw, ld, 2.5, cx, cyy); else boite(q, noir(), lw, ld, 2.4, cx, cyy, -4.1);
        r.pins.forEach((nom, i) => {
          const a = r.x + i * r.dx - X, b = r.y + i * r.dy - Y, [genre] = broche(c, nom);
          const m = r.genre === 'F' ? boite(q, M('#6d5a2c', .4, .8), 1.1, 1.1, .1, a, b, 8.36) : r.genre === 'M' ? boite(q, or(), .64, .64, 8.6, a, b) : boite(q, or(), .64, .64, 11, a, b, -10.1);
          // zone de survol plus large que la broche
          const z = new T.Mesh(bx(2.4, 2.4, r.genre === 'T' ? 1.2 : r.genre === 'F' ? 1 : 6), INVISIBLE); z.position.set(a, b, r.genre === 'T' ? .7 : r.genre === 'F' ? 8.2 : 6); z.userData.broche = { nom, genre, x: r.x + i * r.dx, y: r.y + i * r.dy }; q.add(z);
          const pt = new T.Mesh(cy(.75, .12, 16), new T.MeshBasicMaterial({ color: GENRES[genre][1] })); pt.position.set(a, b, r.genre === 'F' ? 8.52 : r.genre === 'M' ? 8.7 : 1); pt.visible = false; pt.userData.point = true; q.add(pt);
          broches.push({ nom, genre, zone: z, point: pt });
        });
      }
    } else {
      q.userData.yMin = p.type === 'usb' && p.y < 5 && c.H > 50;
      FORMES[p.type](q, p); q.position.set(p.x, p.y, p.z || 0); if (p.rot) q.rotation.z = p.rot * Math.PI / 180;
      q.userData.taille = [p.w, p.d, p.h];
      if (p.dessous) { q.rotation.x = Math.PI; q.position.z = -1.6; }
    }
    q.traverse(o => { if (o.userData.led) leds.push(o); });
    q.userData.repos = q.position.clone(); g.add(q); if (p.nom) pieces.push(q);
  }
  return { racine, g, pieces, broches, leds, carte: c };
}
export const INVISIBLE = new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });

export function apercu(c) { // vignette vectorielle, dessinée avec les mêmes cotes
  const f = { usb: '#c3c8ca', usbB: '#c3c8ca', usbA: '#c3c8ca', eth: '#c3c8ca', module: '#c3c8ca', soc: '#c3c8ca', quartz: '#c3c8ca', nappe: '#e9e3d3', condo: '#d5d8da', led: '#ffb02e', antenne: '#e2b04a' };
  const s = c.parts.filter(p => !p.dessous).map(p => p.rangs ? p.rangs.map(r => { const n = r.pins.length - 1; const x = Math.min(r.x, r.x + n * r.dx) - 1.2, y = Math.max(r.y, r.y + n * r.dy) + 1.2; return `<rect x="${x}" y="${c.H - y}" width="${Math.abs(n * r.dx) + 2.4}" height="${Math.abs(n * r.dy) + 2.4}" fill="${r.genre === 'T' ? '#dfb150' : '#17181a'}"/>`; }).join('') : `<rect x="${p.x - p.w / 2}" y="${c.H - p.y - p.d / 2}" width="${p.w}" height="${p.d}" fill="${f[p.type] || '#17181a'}"${p.rot ? ` transform="rotate(45 ${p.x} ${c.H - p.y})"` : ''}/>`).join('');
  return `<svg viewBox="-5 -3 110 62" aria-hidden="true"><g transform="translate(${(100 - c.W) / 2} ${(56 - c.H) / 2})"><rect width="${c.W}" height="${c.H}" rx="1.5" fill="${c.pcb}"/>${s}</g></svg>`;
}
