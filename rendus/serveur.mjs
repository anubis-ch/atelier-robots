// À lancer depuis le dossier du projet : node rendus/serveur.mjs, puis ouvrir http://127.0.0.1:8792
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { build } from 'esbuild';
const r = await build({ entryPoints: ['rendus/export.js'], bundle: true, write: false, format: 'iife', loader: { '.json': 'json' } });
http.createServer((q, s) => { if (q.method === 'POST') { const n = path.basename(new URL(q.url, 'http://x').searchParams.get('n')), b = []; q.on('data', d => b.push(d)).on('end', () => { fs.writeFileSync('rendus/glb/' + n, Buffer.concat(b)); s.end('ok'); }); } else { s.setHeader('content-type', 'text/html;charset=utf-8'); s.end('<body><script>' + r.outputFiles[0].text.replace(/<\/script/g, '<\\/script') + '</script>'); } }).listen(8792, '127.0.0.1', () => console.log('pret'));
fs.mkdirSync('rendus/glb', { recursive: true });
