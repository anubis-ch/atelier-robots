// Assemble tout dans un seul fichier « L'Établi.html », qui s'ouvre d'un double-clic, sans Internet.
import { build } from 'esbuild'; import { greffon, LANGUES, unites, pageUnites, lireLangue, table, DEPART } from './traduction.mjs'; import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const photos = { name: 'photos', setup(b) { b.onResolve({ filter: /^virtuel:photos$/ }, () => ({ path: 'photos', namespace: 'photos' })); b.onLoad({ filter: /.*/, namespace: 'photos' }, () => ({ loader: 'json', contents: JSON.stringify(Object.fromEntries(readdirSync('src/photos').filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), 'data:image/webp;base64,' + readFileSync('src/photos/' + f, 'base64')]))) })); } };
const r = await build({ entryPoints: ['src/main.js'], bundle: true, plugins: [photos, greffon], minify: true, format: 'iife', target: 'es2022', write: false, loader: { '.css': 'text', '.json': 'json', '.py': 'text', '.txt': 'text' }, logLevel: 'warning' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
let page = readFileSync('src/page.html', 'utf8'); const ids = new Set(pageUnites(page)), cles = [...unites.keys()];
const tables = ['fr', ...LANGUES].map(l => { const d = l === 'fr' ? {} : lireLangue(l), n = l === 'fr' ? 0 : cles.filter(k => !d[k]).length; if (n) console.log(`${l} : ${n} textes pas encore traduits, affichés en français`); return `<script type="application/json" id="t-${l}">${table(d)}</script>`; }).join('\n');
page = page.replace('/*LANGUES*/', () => `${tables}\n<script>${DEPART([...ids].map(i => [cles[i], i]))}</script>\n`).replace('/*CODE*/', () => js);
writeFileSync("L'Établi.html", page); writeFileSync('index.html', page); // index.html : la même page, pour GitHub Pages
console.log("L'Établi.html :", (page.length / 1024 | 0) + ' Ko');
