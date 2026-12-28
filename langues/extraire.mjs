// Liste tous les textes visibles, à traduire ensuite avec traduire.py : node langues/extraire.mjs unites.json
import { build } from 'esbuild'; import { greffon, unites, refus, logique, OU, pageUnites } from '../traduction.mjs'; import { readFileSync, writeFileSync } from 'node:fs';
const ph = { name: 'p', setup(b) { b.onResolve({ filter: /^virtuel:photos$/ }, () => ({ path: 'p', namespace: 'p' })); b.onLoad({ filter: /.*/, namespace: 'p' }, () => ({ contents: 'export default {}', loader: 'js' })); } };
await build({ stdin: { contents: `import './src/main.js'`, resolveDir: '.' }, bundle: true, write: false, plugins: [ph, greffon], loader: { '.css': 'text', '.py': 'text', '.txt': 'text' }, format: 'iife' });
pageUnites(readFileSync('src/page.html', 'utf8')); const U = [...unites.keys()], par = {}; U.forEach(u => (par[OU.get(u)] ??= []).push(u)); for (const k in par) console.log(k, par[k].length, par[k].join('').length);
console.log('total', U.length, U.join('').length); console.log('LOGIQUE', [...logique].filter(x => unites.has(x))); console.log('REFUS', [...refus].join(', ').slice(0, 5500));
writeFileSync(process.argv[2], JSON.stringify(U.map(u => [OU.get(u), u]), null, 0));
