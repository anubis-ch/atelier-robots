// Fabrique python-moteur.js à partir du paquet npm « pyodide » (Python 3.14 pour navigateur, licence MPL 2.0) : node moteur-python.mjs
import { readFileSync as lit, writeFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
const d = 'node_modules/pyodide/', v = JSON.parse(lit(d + 'package.json')).version; let mjs = lit(d + 'pyodide.mjs', 'utf8').replace(/\/\/# sourceMappingURL.*$/m, ''), n = 0;
mjs = mjs.replace(/`\$\{(\w+)\.indexURL\}pyodide\.asm\.mjs`/, (_, x) => { n++; return x + '.asmURL'; }); if (n !== 1) throw new Error('Pyodide a changé : asmURL à revoir');
const lock = JSON.parse(lit(d + 'pyodide-lock.json')); lock.packages = {};
const P = { v, mjs, lock: JSON.stringify(lock), asm: gzipSync(lit(d + 'pyodide.asm.mjs'), { level: 9 }).toString('base64'), wasm: gzipSync(lit(d + 'pyodide.asm.wasm'), { level: 9 }).toString('base64'), stdlib: lit(d + 'python_stdlib.zip', 'base64') };
writeFileSync('python-moteur.js', `/* Pyodide ${v}, Python 3.14. Licence MPL 2.0, https://github.com/pyodide/pyodide. Seul changement : l'adresse de pyodide.asm.mjs. */\nglobalThis.MOTEUR_PYTHON=${JSON.stringify(P)};\n`); console.log('python-moteur.js', (lit('python-moteur.js').length / 1048576).toFixed(1), 'Mo');
