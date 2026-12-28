// Dans le navigateur : exporte les robots et les cartes du site en fichiers GLB, pour Blender.
import * as T from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { construireRobot } from '../src/robots3d.js';
import { construireCarte } from '../src/modeles.js';
import { CARTES } from '../src/cartes.js';
import { ASSEMBLAGE } from '../src/assemblage.js';
import P from '../src/pieces.json';
const dit = x => document.body.append(x, document.createElement('br')), env = (n, b) => fetch('/recu?n=' + n, { method: 'POST', body: b });
const ex = new GLTFExporter(), glb = g => ex.parseAsync(g, { binary: true, onlyVisible: false });
const nettoie = g => { const s = []; g.traverse(o => { if (o.isLight || o.isSprite || o.isPoints || o.isLine || (o.isMesh && o.material.visible === false) || (o.isMesh && o.material.transparent && o.material.opacity === 0)) s.push(o); }); s.forEach(o => o.removeFromParent()); };
(async () => {
  const info = {};
  for (const id of Object.keys(ASSEMBLAGE)) { const r = construireRobot(id); r.detente(); for (let i = 0; i < 40; i++) r.anime(.4, .05, { rx: .15, ry: -.05, humeur: 'content', present: true }); 
    r.g.traverse(o => { if (o.isMesh) { const i = r.pieces.findIndex(p => p.nom === o.userData.p); o.name = 'p' + (i < 0 ? 'x' : i) + '_'; if (o.material.isMeshBasicMaterial) { const m = o.material; o.material = new T.MeshStandardMaterial({ color: m.map ? '#000' : m.color, emissive: m.map ? '#fff' : m.color, emissiveMap: m.map, map: null, roughness: .25, name: 'ecran' }); } o.userData = {}; } });
    nettoie(r.g); info[id] = { n: r.pieces.length, etapes: ASSEMBLAGE[id].etapes.filter(x => typeof x === 'number') };
    try { await env(id + '.glb', await glb(r.g)); dit(id); } catch (e) { dit('ERREUR ' + id + ' ' + e.message); } }
  for (const c of CARTES) try { const r = construireCarte(c), g = r.g || r.groupe || r; nettoie(g); await env('carte-' + c.id + '.glb', await glb(g)); dit(c.id); } catch (e) { dit('ERREUR ' + c.id + ' ' + e.message); }
  info.stl = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, Array.isArray(v) ? v.map(x => x.stl?.length) : typeof v]));
  await env('info.json', JSON.stringify(info)); dit('FINI');
})();
