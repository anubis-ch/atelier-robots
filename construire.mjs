// Assemble le site de deux façons :
// « L'Établi.html » : tout dans un seul fichier, qui s'ouvre d'un double-clic, sans Internet.
// « index.html » : la même page pour Internet. Légère au départ, elle prend ses images, ses textes et ses pièces 3D quand il les faut.
import { build } from 'esbuild'; import { greffon, LANGUES, unites, pageUnites, lireLangue, table, CHOIX, DEPART, piecesEnJs } from './traduction.mjs'; import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from 'node:fs'; import { createHash } from 'node:crypto';
const PIECES = JSON.parse(readFileSync('src/pieces.json', 'utf8')), empreinte = t => createHash('sha256').update(t).digest('hex').slice(0, 8), sansFin = js => js.replace(/<\/script/g, '<\\/script'), octets = f => 'data:image/webp;base64,' + readFileSync('src/photos/' + f, 'base64');
rmSync('site', { recursive: true, force: true }); mkdirSync('site');
const stl = Object.fromEntries(Object.entries(PIECES).map(([r, l]) => { const t = `(globalThis.STL??={})[${JSON.stringify(r)}]=${JSON.stringify(l.map(x => x.stl))};`; writeFileSync(`site/stl-${r}.js`, t); return [r, empreinte(t)]; }));
const DEDANS = ['hero-luma']; // le diplôme dessine cette image : elle doit rester dans la page
const contenu = leger => ({ name: 'contenu', setup(b) {
  b.onResolve({ filter: /^virtuel:/ }, a => ({ path: a.path, namespace: 'virtuel' }));
  b.onLoad({ filter: /photos/, namespace: 'virtuel' }, () => ({ loader: 'json', contents: JSON.stringify(Object.fromEntries(readdirSync('src/photos').filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), leger && !DEDANS.includes(f.slice(0, -5)) ? 'src/photos/' + f : octets(f)]))) }));
  b.onLoad({ filter: /pieces/, namespace: 'virtuel' }, () => ({ loader: 'js', contents: leger
    ? `const P=${piecesEnJs(Object.fromEntries(Object.entries(PIECES).map(([r, l]) => [r, l.map(({ stl, ...x }, i) => ({ ...x, ou: [r, i] }))])))},H=${JSON.stringify(stl)},EN={};export default P;export const stlDe=({ou:[r,i]})=>(EN[r]??=new Promise((ok,non)=>{const s=document.createElement('script');s.src='site/stl-'+r+'.js?v='+H[r];s.onload=()=>ok(globalThis.STL[r]);s.onerror=()=>{delete EN[r];non(new Error('stl'))};document.head.append(s)})).then(l=>l[i]);`
    : `const P=${piecesEnJs(PIECES)};export default P;export const stlDe=async x=>x.stl;` })); } });
const assemble = async leger => sansFin((await build({ entryPoints: ['src/main.js'], bundle: true, plugins: [contenu(leger), greffon], minify: true, format: 'iife', target: 'es2022', write: false, loader: { '.css': 'text', '.json': 'json', '.py': 'text', '.txt': 'text' }, logLevel: 'warning' })).outputFiles[0].text);
const entier = await assemble(false), leger = await assemble(true), page = readFileSync('src/page.html', 'utf8'), ids = [...new Set(pageUnites(page))], cles = [...unites.keys()], fixes = ids.map(i => [cles[i], i]);
const tables = ['fr', ...LANGUES].map(l => { const d = l === 'fr' ? {} : lireLangue(l), n = l === 'fr' ? 0 : cles.filter(k => !d[k]).length; if (n) console.log(`${l} : ${n} textes pas encore traduits, affichés en français`); return [l, table(d)]; });
const ecrit = (nom, tete, fin) => { const t = page.replace('/*LANGUES*/', () => tete).replace('<script>/*CODE*/</script>', () => fin); writeFileSync(nom, t); console.log(nom + ' :', (Buffer.byteLength(t) / 1024 | 0) + ' Ko'); };
ecrit("L'Établi.html", tables.map(([l, t]) => `<script type="application/json" id="t-${l}">${t}</script>`).join('\n') + `\n<script>${CHOIX}${DEPART(fixes, "JSON.parse(document.getElementById('t-'+LANGUE).textContent)")}</script>\n`, `<script>${entier}</script>`);
const H = Object.fromEntries(tables.map(([l, t]) => { const js = `globalThis.TEXTES=${t};`; writeFileSync(`site/textes-${l}.js`, js); return [l, empreinte(js)]; })); writeFileSync('site/etabli.js', leger);
ecrit('index.html', `<script>${CHOIX}document.write('<script src="site/textes-'+LANGUE+'.js?v='+(${JSON.stringify(H)})[LANGUE]+'"><\\/script>')</script>\n<script>${DEPART(fixes, 'globalThis.TEXTES')}</script>\n`, `<script src="site/etabli.js?v=${empreinte(leger)}"></script>`);
console.log('site/etabli.js :', (Buffer.byteLength(leger) / 1024 | 0) + ' Ko, textes :', (Buffer.byteLength(tables[0][1]) / 1024 | 0) + ' Ko');
