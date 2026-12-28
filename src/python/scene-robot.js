// Le terrain des exercices de robot : il rejoue les pas notés par robot.py.
import { terrain, lire } from '../blocs.js'; import { son, sonActif } from '../mascotte.js'; import MODULE from './robot.py'; import { ORDRES } from './robot-exos.js';
export const fichiersRobot = g => ({ 'robot.py': MODULE, 'terrain.json': JSON.stringify(g) });
const dors = ms => new Promise(r => setTimeout(r, ms));
export function creerScene(el, terrains) {
  let n = 0, jeton = 0; el.innerHTML = `<div class="scene-robot"><div>${terrains.length > 1 ? `<div class="actions onglets-robot" role="group" aria-label="Terrains">${terrains.map((_, i) => `<button type="button" data-terrain="${i}">Terrain ${i + 1}</button>`).join('')}</div>` : ''}<div data-monde></div></div><details class="ordres-robot" open><summary>Ce que le robot sait faire</summary><dl>${ORDRES.map(([c, t]) => `<div><dt><code>${c}</code></dt><dd>${t}</dd></div>`).join('')}</dl></details></div>`;
  const monde = el.querySelector('[data-monde]'), raz = () => { const m = lire({ g: terrains[n] }); monde.innerHTML = terrain(m, m); el.querySelectorAll('[data-terrain]').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); return m; };
  const S = { get n() { return n; }, va(i) { jeton++; n = i; raz(); }, fin() { jeton++; },
    async joue(r) { const j = ++jeton, m = raz(); if (!r) return; await dors(250); let av = m.d, tour = m.d; const ms = Math.max(70, Math.min(360, 9000 / r.pas.length)); for (const [x, y, d, quoi] of r.pas) { if (j !== jeton || !el.isConnected) return; const s = monde.querySelector('.robot-grille'); s.style.transitionDuration = ms * .85 + 'ms'; if (d !== av) { tour += (d - av + 4) % 4 === 1 ? 1 : -1; av = d; } s.style.transform = `translate(${x * 60 + 30}px,${y * 60 + 30}px) rotate(${tour * 90 - 90}deg)`; if (quoi === 'etoile') { monde.querySelector(`[data-etoile="${x},${y}"]`)?.classList.add('prise'); if (sonActif()) son('fil'); } if (quoi === 'choc') { s.classList.add('choc'); son('non'); } await dors(ms); } } };
  el.onclick = e => { const b = e.target.closest('[data-terrain]'); if (b) S.va(+b.dataset.terrain); }; raz(); return S;
}
