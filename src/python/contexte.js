// Les fichiers voisins dont certains programmes du guide ont besoin.
const codes = c => { const L = []; const va = l => l.forEach(b => { if (b[0] === 'code' && b[1] === 'py') L.push(b[2]); else for (const x of b.slice(1)) if (Array.isArray(x) && Array.isArray(x[0])) va(x); }); va(c.b); return L; };
export function contexte(G, n) {
  const f = {}, c = k => codes(G.chapitres[k - 1]); if (n === 21) { const l = c(21); Object.assign(f, { 'aire.py': l[0], 'cout.py': l[5], 'conversions.py': l[7] }); }
  if (n > 20) { const [calculs, stockage, , test] = c(40); Object.assign(f, { 'calculs.py': calculs, 'stockage.py': stockage, 'test_calculateur.py': test }); }
  if (n < 38 || n > 39) return { fichiers: f }; f['stats.py'] = c(38)[1]; return { fichiers: f, prepare: c(37)[0] };
}
