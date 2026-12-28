// Décompression des STL embarqués, archive ZIP, schéma électrique et calculs de couple.
import { MODELES } from './montages.js';
export async function stl(b64) { const o = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); return new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }
const TAB = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = d => { let c = ~0; for (const x of d) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function zip(fichiers) { // fichiers : [[nom, Uint8Array]], sans compression
  const e = new TextEncoder(), corps = [], centre = []; let pos = 0;
  for (const [nom, d] of fichiers) {
    const n = e.encode(nom), h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46)), k = crc(d);
    const commun = (v, o) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, 0, true); v.setUint16(o + 8, 0x5C21, true); v.setUint32(o + 10, k, true); v.setUint32(o + 14, d.length, true); v.setUint32(o + 18, d.length, true); v.setUint16(o + 22, n.length, true); };
    h.setUint32(0, 0x04034b50, true); commun(h, 4); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); commun(c, 6); c.setUint32(42, pos, true);
    corps.push(new Uint8Array(h.buffer), n, d); centre.push(new Uint8Array(c.buffer), n); pos += 30 + n.length + d.length;
  }
  const t = centre.reduce((s, x) => s + x.length, 0), f = new DataView(new ArrayBuffer(22)); f.setUint32(0, 0x06054b50, true); f.setUint16(8, fichiers.length, true); f.setUint16(10, fichiers.length, true); f.setUint32(12, t, true); f.setUint32(16, pos, true);
  return new Blob([...corps, ...centre, new Uint8Array(f.buffer)], { type: 'application/zip' });
}
export const enregistrer = (blob, nom) => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: nom }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };

export const couple = ch => ch.reduce((s, [g, cm]) => s + g * cm / 1000, 0);
export const marge = (modele, c) => MODELES[modele].couple / c;
export const avis = m => m >= 2 ? ['ok', 'à l’aise'] : m >= 1.4 ? ['juste', 'juste, à soulager'] : ['non', 'trop faible'];

// Schéma en quatre colonnes ; les fils passent dans les couloirs, jamais derrière une boîte.
export function dessinerSchema(cols, liens, esc) {
  const L = 172, H = 54, G = 84, E = 20, n = Math.max(...cols.map(c => c.length)), CW = L + G, pos = {}, haut = 34;
  cols.forEach((c, i) => c.forEach((_, j) => pos[`${i}${j}`] = { x: 8 + i * CW, y: haut + j * (H + E) + (n - c.length) * (H + E) / 2, g: [], d: [] }));
  const l = liens.split(' ').map(s => { const [, a, b, t] = s.match(/^(\d\d)-(\d\d)([psd])$/), [A, B] = +a[0] <= +b[0] ? [a, b] : [b, a]; return { a: A, b: B, t, ca: +A[0], cb: +B[0] }; });
  l.forEach(k => { pos[k.a].d.push(k); (k.ca === k.cb ? pos[k.b].d : pos[k.b].g).push(k); });
  Object.values(pos).forEach(p => { const y = (k, c) => pos[c === k.a ? k.b : k.a].y; const moi = Object.keys(pos).find(q => pos[q] === p); for (const s of [p.g, p.d]) s.sort((u, v) => y(u, moi) - y(v, moi)); });
  // Deux fils d'un même couloir ne partagent jamais la même hauteur : sinon on les croirait reliés.
  const pris = cols.map(() => []), ports = new Map();
  Object.entries(pos).forEach(([id, p]) => ['g', 'd'].forEach(c => { const q = pris[+id[0] - (c === 'g' ? 1 : 0)]; p[c].forEach((k, i) => { const v = p.y + H * (i + 1) / (p[c].length + 1); let y = v; for (let e = 1; e < 60 && (q.some(z => Math.abs(z - y) < 7) || y < p.y + 4 || y > p.y + H - 4); e++) y = v + (e % 2 ? 1 : -1) * Math.ceil(e / 2) * 1.5; q.push(y); ports.set(id + c + l.indexOf(k), y); }); }));
  const port = (p, cote, k) => ports.get(Object.keys(pos).find(q => pos[q] === p) + cote + l.indexOf(k));
  const voie = cols.map(() => 0), total = cols.map((_, i) => l.filter(k => k.ca === i || (k.cb === i + 1 && k.cb - k.ca > 1)).length); const couloir = i => 8 + i * CW + L + G * (++voie[i]) / (total[i] + 1);
  let bas = haut + n * (H + E) + 2; const COUL = { p: '#c23a26', s: '#2468b4', d: '#7b45bb' }; let f = '';
  for (const k of l) { const A = pos[k.a], B = pos[k.b], ya = port(A, 'd', k), x1 = couloir(k.ca); let d;
    if (k.ca === k.cb) d = `M${A.x + L} ${ya}H${x1}V${port(B, 'd', k)}H${B.x + L}`; else if (k.cb === k.ca + 1) d = `M${A.x + L} ${ya}H${x1}V${port(B, 'g', k)}H${B.x}`; else { const x2 = couloir(k.cb - 1); d = `M${A.x + L} ${ya}H${x1}V${bas}H${x2}V${port(B, 'g', k)}H${B.x}`; bas += 9; }
    f += `<path d="${d}" fill="none" stroke="#fafbf7" stroke-width="6"/><path d="${d}" fill="none" stroke="${COUL[k.t]}" stroke-width="${k.t === 'p' ? 3.2 : 2}"${k.t === 'd' ? ' stroke-dasharray="7 4"' : ''}/>`; }
  const titres = ['Alimentation', 'Cerveau et capteurs', 'Pilotes', 'Ce qui agit'], W = 16 + 3 * CW + L; let b = '';
  cols.forEach((c, i) => { b += `<text x="${8 + i * CW}" y="18" class="petit">${titres[i]}</text>`; c.forEach((nom, j) => { const p = pos[`${i}${j}`], mots = nom.replace(/(\d) (?=[VAW]\b)/g, '$1\u00a0').split(' '), li = ['']; mots.forEach(m => (li.at(-1) + ' ' + m).length > 21 && li.at(-1) ? li.push(m) : li[li.length - 1] = (li.at(-1) + ' ' + m).trim()); b += `<rect x="${p.x}" y="${p.y}" width="${L}" height="${H}" rx="5" fill="#fff" stroke="#16241d" stroke-width="1.4"/>` + li.map((t, q) => `<text x="${p.x + L / 2}" y="${p.y + H / 2 + 5 + (q - (li.length - 1) / 2) * 17}" text-anchor="middle">${esc(t)}</text>`).join(''); }); });
  return `<svg viewBox="0 0 ${W} ${bas + 6}" class="schema" role="img" aria-label="Schéma de branchement, détaillé dans le tableau">${f}${b}</svg><p class="legende"><span class="p">Alimentation</span><span class="s">Signal</span><span class="d">Données</span></p>`;
}
