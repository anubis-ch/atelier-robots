// Calcul des tensions et des courants par la méthode des nœuds, puis traduction en messages simples.
import { VIR } from './langue.js';
const TROP = 'Tension trop forte';
import { TYPES, piece, base, NOMS_FICHES } from './composants.js';
export const brocheDe = (circ, id) => { const [q, ...n] = id.split('.'), k = circ.pieces[q]; return k && k.def.pins.find(p => p.n === n.join('.')); };
const cle = id => { const i = id.indexOf('.'); return id.slice(0, i + 1) + base(id.slice(i + 1)); };
export function nouveauCircuit(mission) {
  const pieces = {}; mission.pieces.forEach(([id, type, col, o = {}]) => { const opt = { ...(TYPES[type].init || {}), ...o }; pieces[id] = { id, type, col, o: opt, voulu: { ...opt }, def: piece(type, opt), nom: o.nom || TYPES[type].nom }; if (mission.depart?.[id]) Object.assign(pieces[id].o, mission.depart[id]); });
  return { pieces, fils: [], grilles: new Set(), fusibles: new Set() };
}
class Union { constructor() { this.p = {}; } t(a) { this.p[a] ??= a; while (this.p[a] !== a) a = this.p[a] = this.p[this.p[a]]; return a; } u(a, b) { this.p[this.t(a)] = this.t(b); } }

export function simuler(circ, { effort = false, sorties = [] } = {}) {
  const U = new Union(), els = [];
  for (const [a, b] of circ.fils) { const p = brocheDe(circ, a), q = brocheDe(circ, b), ia = a.split('.')[0], ib = b.split('.')[0]; if (p.f) p.m.forEach((n, i) => U.u(`${ia}.${n}`, `${ib}.${q.m[i]}`)); else U.u(cle(a), cle(b)); }
  for (const k of Object.values(circ.pieces)) { if (circ.grilles.has(k.id)) continue; for (const [t, ...x] of TYPES[k.type].el(k.o, effort)) { const N = i => `${k.id}.${x[i]}`; const e = { t, k: k.id };
    if (t === 'reg') Object.assign(e, { a: N(0), n: N(1), s: N(2), V: x[3], imax: x[4], genre: x[5], vmin: x[6], vmax: x[7], actif: false, gin: 0 }); else Object.assign(e, { a: N(0), b: N(1), v: x.slice(2) }); if (t === 'fus' && circ.fusibles.has(k.id)) continue; if (t === 'dio' || t === 'led') e.passe = true; if (t === 'base' || t === 'canal') e.passe = false; els.push(e); } }
  for (const [s, V] of sorties) els.push({ t: 'gpio', k: s.split('.')[0], a: cle(s), b: s.split('.')[0] + '.GND', v: [V] });
  // une broche de signal est rappelée en douceur vers la masse de sa propre carte
  for (const k of Object.values(circ.pieces)) if (!circ.grilles.has(k.id)) { const m = k.def.pins.find(p => p.k === 'gnd'); if (m) for (const p of k.def.pins) if (['gpio', 'in', 'sda', 'scl', 'tx', 'rx', 'sig', 'so'].includes(p.k)) els.push({ t: 'fuite', k: k.id, a: `${k.id}.${base(p.n)}`, b: `${k.id}.${base(m.n)}`, v: [] }); }
  const idx = {}, ids = []; const nd = a => { const r = U.t(a); if (!(r in idx)) { idx[r] = ids.length; ids.push(r); } return idx[r]; };
  for (const e of els) { e.ia = nd(e.a); if (e.b) e.ib = nd(e.b); if (e.t === 'reg') { e.in = nd(e.n); e.is = nd(e.s); } }
  for (const k of Object.values(circ.pieces)) for (const p of k.def.pins) (p.m || [base(p.n)]).forEach(n => nd(`${k.id}.${n}`));
  const n = ids.length; let V = new Float64Array(n);
  const resoudre = () => {
    const A = Array.from({ length: n }, (_, i) => { const l = new Float64Array(n + 1); l[i] = 1e-9; return l; });
    const G = (i, j, g) => { A[i][i] += g; A[j][j] += g; A[i][j] -= g; A[j][i] -= g; }, I = (i, j, c) => { A[i][n] += c; A[j][n] -= c; };
    for (const e of els) { const [x, y] = e.v || [];
      if (e.t === 'src') { G(e.ia, e.ib, 1 / y); I(e.ia, e.ib, x / y); } else if (e.t === 'res' || e.t === 'lampe') G(e.ia, e.ib, 1 / x); else if (e.t === 'canal') { if (e.passe) G(e.ia, e.ib, 20); } else if (e.t === 'base') { if (e.passe) { G(e.ia, e.ib, .05); I(e.ia, e.ib, .7 * .05); } } else if (e.t === 'gpio') { G(e.ia, e.ib, 1 / 30); I(e.ia, e.ib, x / 30); }
      else if (e.t === 'sw') { if (x) G(e.ia, e.ib, 200); } else if (e.t === 'fus') G(e.ia, e.ib, 100); else if (e.t === 'load') G(e.ia, e.ib, x / y); else if (e.t === 'mot') G(e.ia, e.ib, 1 / 20); else if (e.t === 'fuite') G(e.ia, e.ib, 1e-6); else if (e.t === 'cap' || e.t === 'sortie') G(e.ia, e.ib, 1e-5);
      else if (e.t === 'led') { if (e.passe) { G(e.ia, e.ib, 1 / 12); I(e.ia, e.ib, x / 12); } } else if (e.t === 'dio') { if (e.passe) { G(e.ia, e.ib, 10); I(e.ia, e.ib, .25 * 10); } }
      else if (e.t === 'reg') { if (e.gin) G(e.ia, e.in, e.gin); if (e.actif) { G(e.is, e.in, 40); I(e.is, e.in, e.Vs * 40); } } }
    for (let c = 0; c < n; c++) { let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; [A[c], A[p]] = [A[p], A[c]]; const L = A[c]; for (let i = c + 1; i < n; i++) { const f = A[i][c] / L[c]; if (f) for (let j = c; j <= n; j++) A[i][j] -= f * L[j]; } }
    for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * V[j]; V[i] = s / A[i][i]; }
  };
  for (let tour = 0; tour < 40; tour++) { resoudre(); let bouge = false;
    for (const e of els) { const u = e.t === 'reg' ? V[e.ia] - V[e.in] : V[e.ia] - V[e.ib];
      if (e.t === 'led' || e.t === 'dio') { const vf = e.t === 'led' ? e.v[0] : .25, i = e.passe ? (u - vf) * (e.t === 'led' ? 1 / 12 : 10) : 0, p = e.passe ? i > -1e-6 : u > vf + 1e-3; if (p !== e.passe) { e.passe = p; bouge = true; } }
      if (e.t === 'base') { e.i = e.passe ? (u - .7) * .05 : 0; const p = e.passe ? e.i > -1e-6 : u > .701; if (p !== e.passe) { e.passe = p; bouge = true; } }
      if (e.t === 'canal') { const b = els.find(z => z.t === 'base' && z.k === e.k), p = b.passe && (V[b.ia] - V[b.ib] - .7) * .05 > 5e-4; if (p !== e.passe) { e.passe = p; bouge = true; } }
      if (e.t === 'reg') { const act = u >= e.vmin - (e.actif ? .15 : 0), Vs = Math.min(e.V, u - (e.genre === 'lin' ? .3 : .2)); const io = e.actif ? Math.max(0, (e.Vs - (V[e.is] - V[e.in])) * 40) : 0, g = act && u > .5 ? (e.genre === 'lin' ? io / u : io * Math.max(Vs, .1) / (u * u * .9)) : 0; if (act !== e.actif || Math.abs((e.Vs ?? 0) - Vs) > .002 || Math.abs(g - e.gin) > 1e-3 + g * .01) bouge = true; e.actif = act; e.Vs = Vs; e.gin = (e.gin + g) / 2; e.io = io; } }
    if (!bouge) break; }
  const tension = id => { const p = brocheDe(circ, id), q = id.split('.')[0]; const i = idx[U.t(p?.f ? `${q}.${p.m[1] === 'GND' || p.m[1] === '-' ? p.m[0] : p.m[1]}` : cle(id))]; return i == null ? 0 : V[i]; };
  const noeud = a => V[idx[U.t(a)]] ?? 0, meme = (a, b) => U.t(a) === U.t(b);
  // deux points font-ils partie du même circuit ? (sinon la mesure n'a pas de sens)
  const ilots = new Union(); els.forEach(e => { if (e.t === 'fuite' || e.t === 'sw' && !e.v[0]) return; ilots.u(U.t(e.a), U.t(e.b || e.n)); if (e.t === 'reg') ilots.u(U.t(e.s), U.t(e.n)); });
  const evts = [], ajoute = (g, titre, texte, k, x = {}) => evts.push({ g, titre, texte, k, ...x }); const vf = v => Math.abs(v).toFixed(Math.abs(v) < 10 ? 1 : 0).replace('.', VIR) + ' V', af = a => a.toFixed(a < 1 ? 2 : 1).replace('.', VIR) + ' A';
  const sources = [], etats = {}, nomk = k => circ.pieces[k].nom;
  let court = false;
  for (const e of els) { const u = V[e.ia] - V[e.ib ?? e.in];
    if (e.t === 'src') { const i = (e.v[0] - u) / e.v[1]; const cc = u < e.v[0] * .5; sources.push({ k: e.k, V: u, I: i, max: e.v[2], court: cc }); if (cc) { court = true; ajoute(3, 'Court-circuit', `Le plus et le moins de « ${nomk(e.k)} » se touchent presque directement. Tout le courant passe d’un coup : le fil chauffe et peut prendre feu. Éteins et retire le fil en cause.`, e.k, { coupe: true }); } else if (i > e.v[2] * 1.02) ajoute(2, 'Alimentation trop faible', `Le montage demande ${af(i)}, mais « ${nomk(e.k)} » donne ${af(e.v[2])} au plus. La tension s’écroule et la carte redémarre sans cesse.`, e.k); else if (i < -.05) ajoute(2, 'Courant à l’envers', `Du courant rentre dans « ${nomk(e.k)} ». Une autre alimentation, plus forte, lui est reliée. Ne relie jamais deux plus différents.`, e.k); }
    if (e.t === 'reg') { if (u < -.7) ajoute(3, 'Plus et moins inversés', `L’entrée de « ${nomk(e.k)} » est à l’envers.`, e.k, { grille: true }); else if (u > e.vmax) ajoute(3, TROP, `« ${nomk(e.k)} » reçoit ${vf(u)}, mais ne supporte que ${vf(e.vmax)}.`, e.k, { grille: true }); else if (e.io > e.imax * 1.05) ajoute(2, 'Trop de courant demandé', e.genre === 'lin' ? `On demande ${af(e.io)} à la sortie 3,3 V de « ${nomk(e.k)} ». Elle n’en donne que ${af(e.imax)}. Un moteur ne se branche jamais là.` : `« ${nomk(e.k)} » doit fournir ${af(e.io)}, pour ${af(e.imax)} au plus.`, e.k); if (e.genre === 'buck') { sources.push({ k: e.k, V: e.actif ? V[e.is] - V[e.in] : 0, I: e.io || 0, max: e.imax }); if (e.actif && V[e.is] - V[e.in] < e.Vs * .5 && e.io > e.imax) { ajoute(3, 'Court-circuit', `La sortie de « ${nomk(e.k)} » est en court-circuit.`, e.k, { coupe: true }); court = true; } } }
    if (e.t === 'load') { const [, , min, max] = e.v; const p = brochePour(circ, e.a), s = etats[e.k] ??= 'ok';
      if (u < -.7) { etats[e.k] = 'grille'; ajoute(3, 'Plus et moins inversés', `« ${nomk(e.k)} » reçoit le courant à l’envers. La plupart des cartes grillent en un instant.`, e.k, { grille: true }); }
      else if (u > max) { etats[e.k] = 'grille'; ajoute(3, TROP, `« ${nomk(e.k)} » reçoit ${vf(u)} sur ${p}. Son maximum est ${vf(max)}. Il grille.`, e.k, { grille: true }); }
      else if (u < min) { const eteint = u < .4; if (s === 'ok') etats[e.k] = eteint ? 'eteint' : 'faible'; if (!eteint && !court) ajoute(2, 'Tension trop basse', `« ${nomk(e.k)} » reçoit ${vf(u)} sur ${p}. Il lui faut au moins ${vf(min)}.`, e.k); } }
    if (e.t === 'led') { const i = e.passe ? (u - e.v[0]) / 12 : 0; if (i > e.v[1]) { ajoute(3, 'LED grillée', `${Math.round(i * 1000)} mA traversent la LED. Elle en supporte environ 20. Il faut une résistance plus grande sur son chemin.`, e.k, { grille: true }); etats[e.k] = 'grille'; } else if (i > .0008) { etats[e.k] = 'ok'; e.i = i; e.eclat = Math.min(1, .15 + i / .011); if (i < .003) ajoute(1, 'LED très faible', `Seulement ${(i * 1000).toFixed(1).replace('.', VIR)} mA passent. Choisis une résistance plus petite, vers 330 Ω.`, e.k); } else { etats[e.k] = 'eteint'; e.i = Math.max(0, i); if (u < -1) ajoute(2, 'LED à l’envers', 'Le courant n’entre que par la patte longue, marquée +. Échange les deux fils.', e.k); } }
    if (e.t === 'lampe') { const a = Math.abs(u), lampe = circ.pieces[e.k].type === 'ampoule'; if (a > e.v[2]) { etats[e.k] = 'grille'; ajoute(3, lampe ? 'Ampoule grillée' : TROP, `« ${nomk(e.k)} » reçoit ${vf(u)}. C’est trop : elle est faite pour ${String(e.v[3] || 5).replace('.', VIR)} V.`, e.k, { grille: true }); } else { etats[e.k] = a > e.v[1] ? 'ok' : 'eteint'; e.eclat = Math.min(1, (a / (e.v[3] || 3)) ** 1.6); } }
    if (e.t === 'base' && e.passe && (u - .7) * .05 > .06) ajoute(3, 'Transistor grillé', 'Trop de courant entre dans sa base. Mets une résistance de 1000 Ω sur ce fil.', e.k, { grille: true });
    if (e.t === 'canal') etats[e.k] = e.passe ? 'ok' : 'eteint';
    if (e.t === 'cap') { if (u < -.7) ajoute(3, 'Condensateur à l’envers', 'Sa bande claire doit aller vers le moins. À l’envers, il chauffe, gonfle et éclate.', e.k, { grille: true }); else if (u > e.v[0]) ajoute(3, 'Condensateur dépassé', `Il reçoit ${vf(u)} et ne supporte que ${vf(e.v[0])}.`, e.k, { grille: true }); }
    if (e.t === 'mot' && Math.abs(u) > .5) { etats[e.k] = 'ok'; if (!Object.values(circ.pieces).some(k => k.type === 'trans')) ajoute(1, 'Moteur sans commande', `« ${nomk(e.k)} » est relié directement au courant : il tourne sans jamais s’arrêter.`, e.k); }
    if (e.t === 'fus') { const i = Math.abs(u) * 100; if (i > e.v[0] * 1.1) ajoute(3, 'Fusible fondu', `${i > 100 ? 'Plus de 100 A' : af(i)} dans un fusible de ${e.v[0]} A. Il a fondu pour protéger le reste. Trouve la cause avant de le remplacer.`, e.k, { fond: true }); } }
  // broches de signal : trop de volts ?
  for (const k of Object.values(circ.pieces)) { const lim = TYPES[k.type].lim; if (!lim || circ.grilles.has(k.id)) continue; const m = noeud(`${k.id}.GND`); for (const p of k.def.pins) if (['gpio', 'in', 'sda', 'scl', 'tx', 'rx'].includes(p.k)) { const u = noeud(`${k.id}.${base(p.n)}`) - m; if (u > lim) { if (!circ.fils.some(f => f.some(z => cle(z) === `${k.id}.${base(p.n)}`))) continue; etats[k.id] = 'grille'; ajoute(3, 'Trop de volts sur une broche', `La broche ${base(p.n)} de « ${k.nom} » reçoit ${vf(u)}. Elle ne supporte que ${lim > 4 ? '5' : '3,3'} V.`, k.id, { grille: true }); break; } } }
  for (const k of circ.grilles) etats[k] = 'grille';
  const fond = evts.some(e => e.fond || e.coupe), vus = new Set(), tri = evts.filter(e => !fond || e.g === 3).sort((a, b) => b.g - a.g).filter(e => { const c = e.titre + (e.g === 3 && e.titre === TROP ? '' : e.k + e.texte); if (vus.has(c)) { e.muet = true; } vus.add(c); return true; });
  return { tension, noeud, evts: tri, sources, etats, court, els, relie: (a, b) => { const f = i => { const p = brocheDe(circ, i), q = i.split('.')[0]; return p?.f ? `${q}.${p.m[0]}` : cle(i); }; return meme(f(a), f(b)); }, commun: (a, b) => { const f = i => { const p = brocheDe(circ, i), q = i.split('.')[0]; return U.t(p?.f ? `${q}.${p.m[0]}` : cle(i)); }; return ilots.t(f(a)) === ilots.t(f(b)); } };
}
const brochePour = (circ, n) => base(n.slice(n.indexOf('.') + 1));

/* ---------- comparaison avec le bon montage ---------- */
export function comparer(circ, mission) { // plusieurs câblages justes ? on garde celui dont l'élève est le plus proche
  let best = null; for (const liens of [mission.liens, ...(mission.variantes || [])]) { const q = comparerUn(circ, { ...mission, liens }); q.liens = liens; if (!best || q.mauvais.length < best.mauvais.length || q.mauvais.length === best.mauvais.length && q.manque.length < best.manque.length) best = q; } return best;
}
function comparerUn(circ, mission) {
  const sol = {}; mission.liens.forEach((l, i) => l.split(' ').forEach(p => sol[cle(p)] = i));
  // un composant symétrique peut être branché dans les deux sens
  const tourne = {}; const tr = id => { const [k] = id.split('.'), c = cle(id), s = circ.pieces[k].def.sym; if (!tourne[k] || !s) return c; const n = c.slice(k.length + 1); return `${k}.${n === s[0] ? s[1] : n === s[1] ? s[0] : n}`; };
  const faux = () => circ.fils.filter(([a, b]) => sol[tr(a)] == null || sol[tr(a)] !== sol[tr(b)]);
  for (let z = 0; z < 3; z++) for (const k of Object.values(circ.pieces)) if (k.def.sym) { const a = faux().length; tourne[k.id] = !tourne[k.id]; if (faux().length >= a) tourne[k.id] = !tourne[k.id]; }
  const mauvais = faux(), bons = circ.fils.filter(f => !mauvais.includes(f)); const U = new Union(); bons.forEach(([a, b]) => U.u(tr(a), tr(b)));
  const manque = []; mission.liens.forEach((l, i) => { const ps = l.split(' ').map(cle), gr = {}; ps.forEach(p => (gr[U.t(p)] ??= []).push(p)); const g = Object.values(gr).sort((a, b) => b.length - a.length); for (let j = 1; j < g.length; j++) manque.push({ net: i, a: g[0], b: g[j], poids: ps.length }); });
  const total = mission.liens.reduce((s, l) => s + l.split(' ').length - 1, 0);
  return { mauvais, manque, total, fait: total - manque.length, sol, tr };
}
const GENRE = { gnd: 'moins', plus: 'plus', vout: 'plus' };
export const nomBroche = (circ, id) => { const [k, ...n] = id.split('.'), b = base(n.join('.')); const p = brocheDe(circ, id) || circ.pieces[k].def.pins.find(q => base(q.n) === b); return `${circ.pieces[k].nom}, ${p?.f ? NOMS_FICHES[p.f] + (/^\d/.test(b) ? ' ' + b : '') : b === '-' ? 'moins' : b === '+' ? 'plus' : b === 'S' ? 'signal' : b}`; };
export function expliquerFil(circ, mission, cmp, [a, b]) {
  const pa = brocheDe(circ, a), pb = brocheDe(circ, b), gen = (p, id) => p.k === 'x' && ['fusible', 'inter', 'urgence'].includes(circ.pieces[id.split('.')[0]].type) ? 'vout' : p.k, ks = [gen(pa, a), gen(pb, b)], ty = [a, b].map(i => circ.pieces[i.split('.')[0]].type), a2 = cmp.tr(a), b2 = cmp.tr(b), A = nomBroche(circ, a), B = nomBroche(circ, b), est = (x, y) => ks[0] === x && ks[1] === y || ks[0] === y && ks[1] === x, un = (...l) => ks.some(k => l.includes(k)), sigs = ['gpio', 'in', 'sda', 'scl', 'tx', 'rx', 'sig', 'so'];
  const autre = (id, hors) => cmp.sol[id] == null ? null : (cmp.liens || mission.liens)[cmp.sol[id]].split(' ').filter(p => cle(p) !== id && !p.startsWith(hors)).map(p => nomBroche(circ, p))[0], but = autre(a2, '§') || autre(b2, '§');
  if (ty.includes('condo') && un('gnd') && un('plus', 'vout')) return ['Condensateur à l’envers', 'Sa bande claire marque le moins. À l’envers, il gonfle et éclate. Échange ses deux fils.', 3];
  if (ty.includes('trans')) return ['Mauvaise patte du transistor', `B reçoit le petit courant de commande, C vient du moteur, E va au moins. ${but ? 'Attendu : ' + but + '.' : ''}`, 2];
  if (ty.includes('led')) return ['LED à l’envers ou mal placée', `La patte longue, marquée +, va du côté du plus. ${but ? 'Attendu : ' + but + '.' : ''}`, 2];
  if (un('gnd') && un('plus', 'vout')) return ['Court-circuit en vue', `Ce fil relie un plus (${ks[0] === 'gnd' ? B : A}) à un moins. N’allume pas : retire-le.`, 3];
  if (un('plus', 'vout') && ks.some(k => sigs.includes(k))) return ['Du courant sur une broche de signal', `${sigs.includes(pa.k) ? A : B} attend un message, pas une alimentation. La carte peut griller.`, 3];
  if (est('sda', 'scl')) return ['SDA et SCL inversés', 'SDA va avec SDA, et SCL avec SCL. Échange les deux fils : rien n’est abîmé.', 2];
  if (est('tx', 'so') || est('rx', 'sig')) return ['TX et RX inversés', 'Celui qui parle (TX) va vers celui qui écoute (RX). Croise les deux fils.', 2];
  if (est('vout', 'vout')) return ['Deux plus reliés', `${A} et ${B} ne doivent pas se toucher : la tension la plus forte abîmerait l’autre côté.`, 3];
  if (un('gnd') && ks.some(k => sigs.includes(k))) return ['Signal relié au moins', `${sigs.includes(pa.k) ? A : B} reste bloqué à zéro et ne transmet rien.`, 2];
  if (est('in', 'sig')) return ['Cette broche ne sait qu’écouter', `${pa.k === 'in' ? A : B} est une entrée : elle ne peut pas donner d’ordre. ${but ? 'Le programme utilise : ' + but + '.' : ''}`, 2];
  if (un('plus') && un('plus', 'vout')) return ['Pas la bonne source', `${pa.k === 'plus' ? A : B} doit venir d’ailleurs${autre(pa.k === 'plus' ? a2 : b2, '§') ? ' : ' + autre(pa.k === 'plus' ? a2 : b2, '§') : ''}. Vérifie les volts demandés.`, 2];
  if (pa.f) return ['Mauvaise prise', `La fiche entre, mais le programme attend ce branchement ailleurs${but ? ' : ' + but : ''}.`, 2];
  if (ks.every(k => sigs.includes(k))) { const [m, id] = TYPES[circ.pieces[a.split('.')[0]].type].lim ? [B, b2] : [A, a2], v = autre(id, '§'); return ['Pas la broche prévue', `${m} arrive sur une autre broche que celle du programme${v ? ` : il attend ${v}` : ''}. Déplace le fil, ou change le numéro dans le code.`, 2]; }
  return ['Ce fil n’a pas sa place ici', `${A} n’a rien à faire avec ${B}.${but ? ' Attendu : ' + but + '.' : ''}`, 2];
}
export function expliquerManque(circ, m) {
  const id = m.b[0], k = circ.pieces[id.split('.')[0]], p = k.def.pins.find(q => base(q.n) === id.slice(k.id.length + 1)) || {}, vers = nomBroche(circ, m.a[0]);
  if (p.k === 'gnd') return [`${k.nom} : pas de moins`, 'Sans chemin de retour, le courant ne circule pas et les signaux n’ont plus de repère. Relie toutes les masses ensemble.'];
  if (p.k === 'plus') return [`${k.nom} : pas de courant`, `Sa broche ${base(p.n)} attend : ${vers}.`];
  if (p.k === 'vout') return [`${k.nom} : rien au bout`, `Son plus doit aller vers : ${vers}.`];
  if (p.f) return [`${k.nom} : pas branché`, `Sa ${NOMS_FICHES[p.f]} va vers : ${vers}.`];
  return [`${k.nom} : fil manquant`, `Relie ${base(p.n)} à : ${vers}.`];
}
// broche précise à proposer : la plus proche parmi les équivalentes
export function meilleurePaire(circ, cmp, m, pos) {
  const pins = l => l.flatMap(id => { const k = circ.pieces[id.split('.')[0]], n = cmp.tr(id).slice(k.id.length + 1); return k.def.pins.filter(p => base(p.n) === n).map(p => ({ id: `${k.id}.${p.n}`, p: pos ? pos(`${k.id}.${p.n}`) : [0, 0], pris: circ.fils.some(f => f.includes(`${k.id}.${p.n}`)) })); }); let best = null;
  for (const a of pins(m.a)) for (const b of pins(m.b)) { const pa = brocheDe(circ, a.id), pb = brocheDe(circ, b.id); if (!!pa.f !== !!pb.f) continue; const d = Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1]) + (a.pris ? 40 : 0) + (pa.k === 'vout' || pb.k === 'vout' ? -60 : 0); if (!best || d < best[0]) best = [d, a.id, b.id]; } return best && [best[1], best[2]];
}
export const reglagesFaux = circ => Object.values(circ.pieces).filter(k => (k.type === 'conv' || k.type === 'alim') && Math.abs(k.o.v - k.voulu.v) > .25 || k.type === 'res' && k.o.v !== k.voulu.v && !(k.voulu.libre && k.o.v >= 220 && k.o.v <= 1000) || k.type === 'pca' && k.o.v !== k.voulu.v);
export function memesAdresses(circ, sim) { const l = Object.values(circ.pieces).filter(k => TYPES[k.type].adr); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (TYPES[l[i].type].adr(l[i].o) === TYPES[l[j].type].adr(l[j].o) && sim.relie(l[i].id + '.SDA', l[j].id + '.SDA')) return [l[i], l[j]]; return null; }
