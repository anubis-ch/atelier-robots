// Traduction à la construction. Le code reste écrit en français ; ici, chaque texte visible devient $t(numéro).
// langues/en.json, es.json, it.json et de.json associent la phrase française à sa traduction.
import { parse } from 'acorn'; import { readFileSync, existsSync } from 'node:fs';
export const LANGUES = ['en', 'es', 'it', 'de'];
const A = '\uE000', Z = '\uE001', TROU = /\uE000(\d+)\uE001/g, INLINE = /^<\/?(b|i|em|strong|code|a|sup|sub|kbd)[\s>]/i;
export const unites = new Map(), refus = new Set(), logique = new Set(), OU = new Map(); let fichier = '';
const unite = t => { if (!unites.has(t)) unites.set(t, unites.size); if (!OU.has(t)) OU.set(t, fichier); return unites.get(t); };
// Mots seuls, sans accent ni majuscule : ils ressemblent à des noms techniques, on les nomme ici.
const SEULS = { 'blocs.js': ['fois'], 'anims.js': ['noir', 'brun', 'rouge', 'orange', 'jaune', 'vert', 'bleu', 'violet', 'gris', 'blanc'], 'electricite.js': ['trop faible'], 'monter.js': ['trop faible'], 'fiche.js': ['trop faible'], 'main.js': ['trop faible'], 'labo.js': ['fils'], 'page.html': ['IA'] }; let force = false;
const JAMAIS = new Set(['Français', 'English', 'Español', 'Italiano', 'Deutsch', 'Luma', 'Bouille', 'Roulo', 'Pince', 'Quatro', 'Pousse', 'Filou', 'Plume', 'Lueur', 'Vigie', 'Mirette', 'Bipo', 'Poigne', 'Dandy', 'Tisse', 'Arduino', 'Thor', 'Sprout', 'Sesame', 'L’Établi', 'Segoe UI', 'Bahnschrift', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Escape', 'Enter', 'Backspace', 'Delete', 'Tab', 'Space', 'Consolas']);
const CODE = t => /#include|void (setup|loop)|^import \w|^from \w+ import|\bdef \w+\(|^pip |^sudo |^#!\/|\bconst int\b|\bServo \w+;/m.test(t) && /[;(){}=]|^import |^from /m.test(t);
const VIDES = /^[\w. =]+\([^)]*\);$|^le la les un une des|^\d+ \d+px |^[A-Z0-9+\-.]+( [A-Z0-9+\-.]+)+$|^(\w+\.[\w+-]+ )+\w+\.[\w+-]+$/; // mots ignorés, polices, noms de broches
export function texte(t, html) {
  if (VIDES.test(t.trim())) return false;
  if (SEULS[fichier]?.includes(t.trim())) return true; const s = t.replace(TROU, ' ').replace(/<[^>]*>/g, ' ').replace(/&\w+;/g, ' ').trim(); if (/^\d+,\d+\s?(V|A|mA|W|s|kg|mm|cm|GHz)$/.test(s)) return true; if (!/\p{L}{2}/u.test(s) || JAMAIS.has(s)) return false; if (force && !/[;(){}=]/.test(s)) return true;
  if (/^\s*[.#[][\w-]|=>|^[Mm]-?\d|rgba?\(|url\(|^https?:|^data:|translate\(|rotate\(|scale\(|!important|^\w+\/[\w.+-]+$|sans-serif|^\(|^#ecole/.test(s) && !/\p{L}{3,}\s\p{L}{2,}\s\p{L}{2,}|veut dire/u.test(s)) return false;
  if (CODE(t) || /digital(Read|Write)\(|^(lumiere|distance) <|\bint i\b|while \(true\)|\} else|\.stl$|^[\w-]+="[^"]*("|$)|_blank/.test(s)) return false;
  if (SEULS[fichier]?.includes(s)) return true;
  if (/^[\w.\-/:%~+@=,]+$/.test(s)) { if (html && /^[a-z]{3,}$/.test(s)) return true; if (/^[A-Z][a-z]{2,}$/.test(s)) return true; if (/^[a-z]{3,}$/.test(s)) refus.add(s); return false; }
  if (/^[a-z][\w-]*( [a-z][\w-]*)*$/.test(s) && !/[a-z]{3,} (de|du|des|la|le|les|un|une|en|au|et|ou|est|sur|par|pour|pas|avec|sans|dans|ce|se|ne|qui|que)\b|^(de|du|la|le|les|un|une|en|au|et|ou|sur|par|pour|pas|avec|sans|dans|ce) /.test(s)) { refus.add(s); return html && s.length > 6; }
  return true;
}
// Découpe un texte (avec ses trous) en morceaux fixes et en phrases à traduire.
export function decoupe(brut) {
  if (CODE(brut)) return [brut];
  const out = [], html = /<[a-zA-Z/!]/.test(brut), pousse = (s, h) => {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); let c = m[2], av = m[1], ap = m[3], r;
    while ((r = /^(<(b|i|em|strong|code|a|sup|sub|kbd)\b[^>]*>)((?:(?!<\/?\2\b)[\s\S])*)(<\/\2>)$/i.exec(c))) { av += r[1]; ap = r[4] + ap; c = r[3]; }
    if (!texte(c, h)) return out.push(s); const nus = c.replace(/<[^>]*>/g, '\u0001').split('\u0001').filter(x => /\p{L}/u.test(x.replace(TROU, '')));
    if (/<[a-z]/i.test(c) && nus.length < 2) { c.split(/(<[^>]*>)/).forEach((x, i) => { if (!i) x = av + x; i % 2 ? out.push(x) : pousse(x, true); }); return out.push(ap); }
    const trous = []; const cle = c.replace(TROU, (_, n) => { trous.push(+n); return `{${trous.length - 1}}`; }); out.push(av, { id: unite(cle), trous }, ap); };
  if (!html) { pousse(brut, false); return out; }
  let tampon = ''; const vide = () => { if (tampon) pousse(tampon, true); tampon = ''; };
  for (const p of brut.split(/(<[a-zA-Z/!](?:[^>"]|"[^"]*")*>)/)) { if (!/^<[a-zA-Z/!]/.test(p)) { tampon += p; continue; }
    if (INLINE.test(p) && !/aria-label|alt="|title="/.test(p)) { tampon += p; continue; } vide();
    p.split(/((?:aria-label|alt|title|placeholder)="[^"]*")/).forEach((x, i) => { const m = i % 2 && /^([\w-]+=")([\s\S]*)(")$/.exec(x); if (m) { out.push(m[1]); pousse(m[2], true); out.push(m[3]); } else out.push(x); }); }
  vide(); return out;
}
const ech = s => s.replace(/[\\`]|\$\{/g, '\\$&'), BLOQUE = /^(querySelector|querySelectorAll|\$|\$\$|closest|matches|addEventListener|removeEventListener|getElementById|setAttribute|removeAttribute|toggleAttribute|getAttribute|hasAttribute|add|remove|toggle|contains|lire|ecrire|createElement|getContext|dispatchEvent|removeEventListener|RegExp|Error|includes|startsWith|endsWith|indexOf|test|exec|split|join|photoDe|src|serie|affiche|cherche|getPropertyValue|setProperty|import|importScripts)$/;
export function transforme(code, nom) {
  fichier = nom; const ast = parse(code, { ecmaVersion: 'latest', sourceType: 'module' }), edits = [];
  const src = (a, b) => { let o = '', p = a; for (const e of edits.filter(e => e.a >= a && e.b <= b).sort((x, y) => x.a - y.a || y.b - x.b)) { if (e.a < p) continue; o += code.slice(p, e.a) + e.t; p = e.b; } return o + code.slice(p, b); };
  const rendu = (morceaux, expr) => { const u = morceaux.filter(m => typeof m === 'object'), h = m => m.trous.length ? `$t(${m.id},[${m.trous.map(n => expr[n]).join(',')}])` : `$t(${m.id})`; if (u.length === 1 && morceaux.every(m => typeof m === 'object' || !m)) return h(u[0]); return '`' + morceaux.map(m => typeof m === 'object' ? '${' + h(m) + '}' : m.split(/(\uE000\d+\uE001)/).map(x => { const n = /^\uE000(\d+)\uE001$/.exec(x); return n ? '${' + expr[n[1]] + '}' : ech(x); }).join('')).join('') + '`'; };
  const va = (n, bloque = false) => {
    if (!n || typeof n.type !== 'string') return;
    switch (n.type) {
      case 'ImportDeclaration': case 'ExportAllDeclaration': return;
      case 'ExportNamedDeclaration': return va(n.declaration);
      case 'VariableDeclarator': if (n.id.name === 'MOTS' && n.init?.type === 'ObjectExpression') { for (const p of n.init.properties) { if (p.key.type === 'Literal') { edits.push({ a: p.key.start, b: p.key.end, t: `[$t(${unite(p.key.value)})]` }); va(p.value); } } return; } va(n.id); return va(n.init);
      case 'Property': if (n.computed) va(n.key, true); if (n.key.name === 'tests' && n.value.type === 'ArrayExpression') return n.value.elements.forEach(x => va(x.elements[1])); if (/^(entrees|depart|sol|id)$/.test(n.key.name)) return; { const f = force; if (fichier === 'lecons.js' && n.key.name === 'quiz') force = true; va(n.value, bloque); force = f; } return;
      case 'MemberExpression': va(n.object, bloque); if (n.computed) va(n.property, true); return;
      case 'BinaryExpression': { const c = /^[!=]==?$|^in$/.test(n.operator); va(n.left, bloque || c); return va(n.right, bloque || c); }
      case 'SwitchCase': va(n.test, true); n.consequent.forEach(x => va(x)); return;
      case 'TaggedTemplateExpression': return;
      case 'CallExpression': case 'NewExpression': { const f = n.callee.property?.name || n.callee.name || '', b = BLOQUE.test(f); va(n.callee); n.arguments.forEach((x, i) => va(x, b && !(f === 'setAttribute' && i === 1 && /aria-label|title|alt/.test(n.arguments[0].value)) && !(f === 'photoDe' && i === 1) && !(f === 'ecrire' && i) && !(f === 'lire' && i))); if (b && ['includes', 'startsWith', 'indexOf'].includes(f)) va(n.callee.object, true); return; }
      case 'Literal': if (typeof n.value !== 'string') return; if (bloque) { if (texte(n.value)) logique.add(n.value); return; } { const m = decoupe(n.value); if (m.some(x => typeof x === 'object')) edits.push({ a: n.start, b: n.end, t: rendu(m, []) }); } return;
      case 'TemplateLiteral': { n.expressions.forEach(x => va(x)); if (bloque) return; const brut = n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? A + i + Z : '')).join(''), m = decoupe(brut); if (!m.some(x => typeof x === 'object')) return; const e = n.expressions.map(x => src(x.start, x.end)); edits.push({ a: n.start, b: n.end, t: rendu(m, e) }); return; }
    }
    for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => va(x)); else if (v && typeof v === 'object') va(v); }
  };
  va(ast); return src(0, code.length);
}
// Le guide Python : tout est du texte, sauf les blocs de code.
const TABLE_CODE = s => /^(`[^`]*`|[\d\s.,:×+\-*/=<>]*|[A-Z]{1,4}\d*)$/.test(s.trim());
export function guideEnJs(json) { fichier = 'guide'; const u = s => TABLE_CODE(s) ? JSON.stringify(s) : `$t(${unite(s)})`, b = x => { const [k, ...r] = x; if (k === 'code') return JSON.stringify(x); if (k === 'table') return `["table",[${r[0].map(l => '[' + l.map(u).join(',') + ']').join(',')}]]`; if (k === 'quiz') return `["quiz",[${r[0].map(l => '[' + l.map(u).join(',') + ']').join(',')}]]`; return `["${k}",${r.map(v => typeof v === 'string' ? u(v) : '[' + v.map(b).join(',') + ']').join(',')}]`; };
  return `export default {parties:[${json.parties.map(p => `[${u(p[0])},${p[1]},${p[2]}]`)}],glossaire:[${json.glossaire.map(g => `[${u(g[0])},${JSON.stringify(g[1])},${u(g[2])}]`)}],chapitres:[${json.chapitres.map(c => `{n:${c.n},t:${u(c.t)},niveau:${c.niveau ? u(c.niveau) : 'null'},min:${c.min},b:[${c.b.map(b)}]}`)}]}`; }
// Les pièces à imprimer : seule la note se traduit, le nom reste celui du fichier.
export function piecesEnJs(P) { fichier = 'pieces'; return '{' + Object.entries(P).map(([r, l]) => JSON.stringify(r) + ':[' + l.map(({ note, ...x }) => JSON.stringify(x).slice(0, -1) + `,"note":${note ? `$t(${unite(note)})` : '""'}` + '}').join(',') + ']').join(',') + '}'; }
export const greffon = { name: 'traduction', setup(b) {
  b.onLoad({ filter: /[\\/]src[\\/].*\.js$/ }, a => ({ contents: transforme(readFileSync(a.path, 'utf8'), a.path.split(/[\\/]/).pop()), loader: 'js' }));
  b.onLoad({ filter: /guide\.json$/ }, a => ({ contents: guideEnJs(JSON.parse(readFileSync(a.path, 'utf8'))), loader: 'js' })); } };
// Les textes fixes de page.html sont traduits nœud par nœud (voir DEPART) : on les relève donc un par un.
export const pageUnites = html => { fichier = 'page.html'; const o = []; for (const m of html.slice(html.indexOf('<body')).replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/\/\*[A-Z]+\*\//g, '').matchAll(/aria-label="([^"]+)"|>([^<>]+)</g)) { const t = (m[1] || m[2]).trim(); if (texte(t, true)) o.push(unite(t)); } return o; };
// Un guillemet droit ajouté par la traduction casserait un attribut HTML : on le remplace par un guillemet courbe.
const Q = { en: ['“', '”'], de: ['«', '»'], es: ['«', '»'], it: ['«', '»'] };
// Une carte électronique n'est pas une carte à jouer : le mot remplacé garde son genre, la phrase reste juste.
const CARTE = { de: [/(?<![-\w])Karte(n?)\b/g, 'Platine$1'], en: [/(?<!SD |[-\w])([Cc])ard(s?)\b/g, (_, c, s) => (c === 'C' ? 'B' : 'b') + 'oard' + s], es: [/(?<![-\w])([Tt])arjeta(s?)\b(?! (?:micro)?SD| de memoria)/g, (_, c, s) => (c === 'T' ? 'P' : 'p') + 'laca' + s] };
const sur = (fr, t, l) => { let n = 0; const [o, f] = Q[l]; t = t.split('`').map((x, i) => i % 2 ? x : x.replace(/([\p{L}\d)}”»>])[ \u00a0\u202f]([?!;:])(?=\s|$|<)/gu, '$1$2')).join('`'); // pas d’espace avant ? ! : ; hors du français
  if (CARTE[l] && /\bcartes?\b/i.test(fr) && !/carte (mémoire|bancaire)/i.test(fr)) t = t.replace(...CARTE[l]); if (l === 'de') t = t.replace(/ß/g, 'ss'); t = t.replace(/«\s*/g, o).replace(/\s*»/g, f); if (/ · L’Établi$/.test(fr)) t = t.replace(/ · [^·]*$/, ' · L’Établi'); return fr.includes('"') || !t.includes('"') ? t : t.replace(/"/g, () => n++ % 2 ? f : o); };
export const lireLangue = l => { const d = existsSync(`langues/${l}.json`) ? JSON.parse(readFileSync(`langues/${l}.json`, 'utf8')) : {}; Object.assign(d, JSON.parse(readFileSync('langues/corrections.json', 'utf8'))[l]); for (const k in d) d[k] = sur(k, d[k], l); return d; };
export const table = d => JSON.stringify([...unites.keys()].map(k => d[k] || k)).replace(/</g, '\\u003c');
// Placé avant le programme. CHOIX retient la langue ; DEPART définit $t et traduit les quelques textes fixes de la page.
export const CHOIX = `globalThis.LANGUE=(()=>{const L=${JSON.stringify(['fr', ...LANGUES])},ok=x=>L.includes(x);let l=new URLSearchParams(location.search).get('lang');if(!ok(l))try{l=JSON.parse(localStorage.getItem('etabli.langue'))}catch{}if(!ok(l))l=(navigator.language||'fr').slice(0,2);return document.documentElement.lang=ok(l)?l:'en'})();`;
export const DEPART = (pages, textes) => `(()=>{const T=${textes};globalThis.$t=(i,h)=>h?T[i].replace(/\\{(\\d+)\\}/g,(_,n)=>h[n]):T[i];const P=new Map(${JSON.stringify(pages)});const w=document.createTreeWalker(document.body,1);let e;while(e=w.nextNode()){if(e.tagName==='SCRIPT')continue;const a=P.get(e.getAttribute('aria-label'));if(a!=null)e.setAttribute('aria-label',T[a]);for(const n of e.childNodes)if(n.nodeType===3&&P.has(n.data.trim()))n.data=T[P.get(n.data.trim())]}})();`;
