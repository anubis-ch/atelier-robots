// Les images calculées dans Blender (dossier rendus/) : construire.mjs les glisse dans la page.
import P from 'virtuel:photos';
const CARTE = { esp: 'carte-esp32', nano: 'carte-nano', pico: 'carte-pico', pi5: 'carte-pi5' };
export const src = n => P[n] || '';
export const srcDe = t => P[CARTE[t] || 'comp-' + t] || '';
export const photoDe = (t, nom = '') => `<img class="image-piece" src="${srcDe(t)}" alt="${nom}" width="520" height="390" loading="lazy">`;
export const serie = (debut, id) => { const l = []; for (let i = 0; P[`${debut}-${id}-${i}`]; i++) l.push(P[`${debut}-${id}-${i}`]); return l; };
