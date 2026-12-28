import { build } from 'esbuild'; import { readFileSync } from 'node:fs';
const r = await build({ stdin: { contents: `export * from './src/blocs.js'; export * from './src/lecons.js'; export { ANIMS } from './src/anims.js'; export { LECONS } from './src/missions.js';`, resolveDir: '.' }, bundle: true, write: false, format: 'esm', plugins: [{ name: 'p', setup(b) { b.onResolve({ filter: /^virtuel:photos$/ }, () => ({ path: 'p', namespace: 'p' })); b.onLoad({ filter: /.*/, namespace: 'p' }, () => ({ contents: 'export default {}', loader: 'js' })); } }] });
const M = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
for (const [k, d] of Object.entries(M.DEFIS)) d.niveaux.forEach((n, i) => { const v = n.verifie(M.construire(d.solutions[i])); console.log(k, i + 1, v.join(' | '), '// vide:', n.verifie([])[1]); });
const T = (k, i, l) => console.log('  faux', k, M.DEFIS[k].niveaux[i].verifie(M.construire(l)).slice(0, 2).join(' '));
T('clignote', 0, ['allume', 'eteint']); T('clignote', 0, ['allume', 'attend', 'eteint']); T('clignote', 0, ['allume', 'eteint', 'attend']); T('clignote', 0, ['allume', 'attend']);
T('bouton', 0, [['sibouton', {}, ['allume']]]); T('nombres', 0, [['silum', { s: 4000 }, [['allume', { q: 'orange' }]], [['eteint', { q: 'orange' }]]]]);
T('servo', 0, [['angle', { a: 0 }], ['angle', { a: 180 }]]); T('servo', 0, [['angle', { a: 0 }], ['attend', { ms: 100 }], ['angle', { a: 180 }], ['attend', { ms: 100 }]]);
T('eviter', 0, ['roule']); for (const s of [5, 10, 20, 30, 60]) T('eviter', 0, [['sidist', { s }, ['pivote'], ['roule']]]); T('ordres', 0, ['avance', 'gauche', 'avance', 'avance']); T('repete', 0, ['avance', 'avance', 'avance', 'avance', 'avance']);
for (const p of M.PROGRAMME) { if (!p.prog && !M.ANIMS[p.id]) console.log('SANS JEU', p.id); if (p.labo && !M.LECONS.some(m => m.id === p.labo && m.ecole === p.id)) console.log('LABO ?', p.id, p.labo); }
for (const m of M.LECONS) if (m.ecole && !M.PROGRAMME.some(p => p.id === m.ecole)) console.log('ORPHELIN', m.id);
