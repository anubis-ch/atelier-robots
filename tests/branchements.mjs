import { build } from 'esbuild';
const r = await build({ stdin: { contents: `export * from './src/missions.js'; export * from './src/electricite.js';`, resolveDir: '.' }, bundle: true, write: false, format: 'esm' });
const M = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
for (const m of [...M.LECONS, ...Object.values(M.ROBOTS)]) for (const [vi, liens] of [m.liens, ...(m.variantes || [])].entries()) {
  const c = M.nouveauCircuit(m); for (const k of Object.values(c.pieces)) { Object.assign(k.o, k.voulu); if (k.type === 'bouton') k.o.on = true; }
  const mm = { ...m, liens, variantes: [] }; for (let i = 0; i < 200; i++) { const q = M.comparer(c, mm); if (!q.manque.length) break; const p = M.meilleurePaire(c, q, q.manque[0]); if (!p) { console.log('bloqué', m.id); break; } c.fils.push(p); }
  const q = M.comparer(c, m), s = M.simuler(c, { sorties: Object.entries(m.actif || {}) }), e = s.evts.filter(e => e.g > 1);
  if (q.mauvais.length || q.manque.length || e.length) console.log('PROBLÈME', m.id, vi, q.mauvais, q.manque.length, e.map(x => x.titre));
  if (m.ecole && vi < 1 && c.fils.length < 12) console.log(m.id, 'variantes', (m.variantes || []).length, JSON.stringify(s.etats), s.els.filter(x => x.eclat != null).map(x => x.k + ':' + x.eclat.toFixed(2)).join(' '));
}
