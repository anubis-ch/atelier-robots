// Chaque solution doit passer, chaque programme de départ doit échouer avec une explication : node tests/python-exercices.mjs
import { loadPyodide } from 'pyodide'; import { readFileSync } from 'node:fs'; import { EXOS } from '../src/python/exos.js'; import { expliquer } from '../src/python/erreurs.js';
const py = await loadPyodide(); py.runPython(readFileSync('src/python/lanceur.py', 'utf8')); const lance = py.globals.get('lance'), va = (e, code) => JSON.parse(lance(JSON.stringify({ code, entrees: e.entrees || [], tests: (e.tests || []).map(t => t[0]) }))); let bon = 0;
const norme = s => s.split('\n').map(l => l.trimEnd()).join('\n').trim();
for (const e of EXOS) { const s = va(e, e.sol), ok = !s.erreur && s.attend == null && (s.test ?? -1) === -1 && (!e.attendu || norme(s.sortie) === e.attendu); if (!ok) console.log('SOLUTION', e.id, JSON.stringify(s).slice(0, 300)); else bon++;
  if (e.id === 'infinie') continue; const d = va(e, e.depart), pass = !d.erreur && d.attend == null && (d.test ?? -1) === -1 && (!e.attendu || norme(d.sortie) === e.attendu); console.log(pass ? '!! DÉPART DÉJÀ JUSTE' : '  ', e.id.padEnd(14), d.erreur ? `${d.erreur.type} l.${d.erreur.ligne} → ${expliquer(d.erreur).titre}` : d.test >= 0 ? (d.teste ? '(' + d.teste[0] + ') ' : '') + e.tests[d.test][1] : 'sortie différente'); }
console.log(bon, '/', EXOS.length); process.exit(0);
