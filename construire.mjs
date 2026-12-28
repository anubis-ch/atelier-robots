// Assemble tout dans un seul fichier « L'Établi.html », qui s'ouvre d'un double-clic, sans Internet.
import { build } from 'esbuild'; import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const photos = { name: 'photos', setup(b) { b.onResolve({ filter: /^virtuel:photos$/ }, () => ({ path: 'photos', namespace: 'photos' })); b.onLoad({ filter: /.*/, namespace: 'photos' }, () => ({ loader: 'json', contents: JSON.stringify(Object.fromEntries(readdirSync('src/photos').filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), 'data:image/webp;base64,' + readFileSync('src/photos/' + f, 'base64')]))) })); } };
const r = await build({ entryPoints: ['src/main.js'], bundle: true, plugins: [photos], minify: true, format: 'iife', target: 'es2022', write: false, loader: { '.css': 'text', '.json': 'json' }, logLevel: 'warning' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
const page = readFileSync('src/page.html', 'utf8').replace('/*CODE*/', () => js);
writeFileSync("L'Établi.html", page); writeFileSync('index.html', page); // index.html : la même page, pour GitHub Pages
console.log("L'Établi.html :", (js.length / 1024 | 0) + ' Ko');
