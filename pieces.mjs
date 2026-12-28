// Dessine toutes les pièces à imprimer et les écrit dans impression-3d/<robot>/<pièce>.stl
// Cotes en millimètres. Chaque pièce est posée à plat, dans le sens où elle s'imprime.
import Module from 'manifold-3d'; import { mkdirSync, writeFileSync, rmSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
const w = await Module(); w.setup(); const { Manifold: M, CrossSection: C } = w;
const N = 64, JEU = .3;
const boite = (x, y, z, px = 0, py = 0, pz = 0) => M.cube([x, y, z], false).translate([px - x / 2, py - y / 2, pz]);
const cyl = (d, h, x = 0, y = 0, z = 0, d2 = d) => M.cylinder(h, d / 2, d2 / 2, d > 60 ? 128 : N).translate([x, y, z]);
const arrondi = (x, y, r) => C.square([Math.max(x - 2 * r, .01), Math.max(y - 2 * r, .01)], true).offset(r, 'Round', 2, 48);
const plaque = (x, y, h, r = 4, px = 0, py = 0, pz = 0) => arrondi(x, y, r).extrude(h).translate([px, py, pz]);
const union = (...a) => M.union(a.flat()), moins = (a, ...b) => a.subtract(M.union(b.flat()));
const barre = (l, d, h) => M.hull([cyl(d, h), cyl(d, h, l)]);
const T = 200; // longueur des outils qui traversent
const trou = (d, x, y) => cyl(d + JEU, T, x, y, -T / 2);

// Servos : fenêtre du corps, trous des oreilles, décalage de l'axe par rapport au centre du corps
const SERVO = { petit: { l: 23, p: 12.5, vis: [[14, 0], [-14, 0]], dv: 1.8, axe: 5.5, h: 22 }, grand: { l: 40.8, p: 20.2, vis: [[24.75, 5], [24.75, -5], [-24.75, 5], [-24.75, -5]], dv: 4, axe: 10.2, h: 36 } };
// découpe pour un servo dont l'axe tombe en (0,0), corps vers -x
const fenetre = t => { const s = SERVO[t]; return union(boite(s.l + JEU, s.p + JEU, T, 0, 0, -T / 2), s.vis.map(([x, y]) => cyl(s.dv, T, x, y, -T / 2))).translate([-s.axe, 0, 0]); };
// palonnier : trou central et quatre fentes, pour visser n'importe quel palonnier fourni avec le servo
const palonnier = t => { const g = t === 'grand', r0 = g ? 6 : 4.5, r1 = g ? 11 : 8.5, f = g ? 3.2 : 1.8; return union(cyl(g ? 9 : 7.4, T, 0, 0, -T / 2), [0, 90, 180, 270].map(a => M.hull([cyl(f, T, r0 + 1.5, 0, -T / 2), cyl(f, T, r1, 0, -T / 2)]).rotate([0, 0, a]))); };
const dPal = t => t === 'grand' ? 32 : 24;

// bras plat : palonnier à une extrémité, servo suivant à l'autre
const bras = (L, tp, ts, h = 5) => { const s = SERVO[ts], larg = s.p + 12, long = s.l + 18; return moins(union(cyl(dPal(tp), h), M.hull([cyl(Math.min(dPal(tp), larg), h), plaque(12, larg, h, 4, L - s.axe - 6)]), plaque(long, larg, h, 5, L - s.axe)), palonnier(tp), fenetre(ts).translate([L, 0, 0])); };
const flasque = (L, d, ax, h = 5) => moins(barre(L, d, h), trou(ax, 0, 0), trou(ax, L, 0));
// équerre : tourne sur un palonnier, porte le servo suivant à angle droit
const equerre = (portee, tp, ts, dr = 1) => { const s = SERVO[ts], b = dPal(tp) + 4, e = 4, hz = s.p + 12, x1 = portee - s.axe + s.l / 2 + 9, x0 = Math.min(-b / 2, portee - s.axe - s.l / 2 - 9);
  const p = union(plaque(x1 - x0, b, e, 4, (x0 + x1) / 2), boite(x1 - x0, e, hz + e, (x0 + x1) / 2, b / 2 - e / 2), M.hull([boite(3, 1, 12, x1 - 1.5, b / 2 - e, e - .01), boite(3, 13, 1, x1 - 1.5, b / 2 - e - 6, e - .01)]));
  const q = moins(p, palonnier(tp), fenetre(ts).rotate([90, 0, 0]).translate([portee, 0, e + hz / 2 + 1]).intersect(boite(400, 30, 400, 0, b / 2, -200))); return dr > 0 ? q : q.mirror([0, 1, 0]); };
const bac = (x, y, h, e = 3, r = 6) => moins(plaque(x, y, h, r), plaque(x - 2 * e, y - 2 * e, h, Math.max(r - e, 1), 0, 0, e));
const plots = (l, h, d = 7, v = 2.6, z = 0) => l.map(([a, b]) => moins(cyl(d, h, a, b, z), cyl(v, h, a, b, z + 1.5)));
const coins = (x, y, m = 7) => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * (x / 2 - m), b * (y / 2 - m)]);
const couvercle = (x, y, m = 7, h = 3, r = 6) => moins(plaque(x, y, h, r), coins(x, y, m).map(([a, b]) => trou(3, a, b)));
const PI = [[-29, -24.5], [29, -24.5], [-29, 24.5], [29, 24.5]]; // trous d'un Raspberry Pi 4 ou 5
const revol = p => new C([p]).revolve(128);
const grille = (n, pas, d) => { const o = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = (i - (n - 1) / 2) * pas, b = (j - (n - 1) / 2) * pas; if (Math.hypot(a, b) <= n * pas / 2) o.push(cyl(d, T, a, b, -T / 2)); } return o; };

const f = (nom, piece, nb, note = '', o = {}) => ({ nom, piece, nb, note, ...o });
const PIECES = {
  _essai: [f('piece-temoin', moins(plaque(90, 46, 5, 4), fenetre('petit').translate([-20, 8, 0]), [[2, 0], [3, 10], [4, 21], [5, 33]].map(([d, x]) => trou(d, 5 + x, 12)), palonnier('petit').translate([10, -8, 0]), cyl(8 + JEU, T, 30, -8, -T / 2)), 1, 'À imprimer en premier. Un MG90S doit entrer sans forcer.')],
  lueur: [
    f('socle', moins(union(moins(cyl(130, 45), cyl(124, 45, 0, 0, 3)), plots([[45, 0], [-45, 0], [0, 45], [0, -45]], 42.5, 9, 2.6, 2.5)), grille(5, 6, 3).map(g => g.rotate([90, 0, 0]).translate([0, 0, 24]).intersect(boite(60, 20, 45, 0, -63))), cyl(10, 30, 0, 0, 0).rotate([-90, 0, 0]).translate([0, 50, 12]), [-20, -10, 10, 20].map(x => boite(5, 22, 1, x, 0, -.5).scale([1, 1, 12]))), 1, 'Fond vers le bas. Grille devant, trou du câble derrière.'),
    f('plateau-led', moins(plaque(110, 110, 3, 54.9), [[45, 0], [-45, 0], [0, 45], [0, -45]].map(([a, b]) => trou(3, a, b)), cyl(18, T, 0, 0, -T / 2), [0, 120, 240].map(a => cyl(3.2, T, 25, 0, -T / 2).rotate([0, 0, a]))), 1, 'Se visse sur le socle. L’anneau de LED se colle dessus.'),
    f('globe', revol([[0, 0], ...Array.from({ length: 49 }, (_, i) => { const a = -.86 + (Math.PI / 2 + .86) * i / 48; return i === 48 ? [0, 162] : [70 * Math.cos(a) + (a < 0 ? 14 * (a / .86) ** 2 : 0), 70 + (a < 0 ? 92.4 : 92) * Math.sin(a)]; })]), 1, 'Active le « mode vase » : l’imprimante n’en fait que la peau. Filament blanc.', { vase: true })],
  bouille: [
    f('facade', moins(union(plaque(150, 110, 3, 14), moins(plaque(150, 110, 18, 14), plaque(144.4, 104.4, 18, 11))), plaque(110, 66, T, 2, 0, 2, -T / 2), cyl(9, T, 0, 44, -T / 2), coins(150, 110, 9).map(([a, b]) => trou(3, a, b))), 1, 'Ouverture de 110 × 66 mm : mesure ton écran avant d’imprimer.'),
    f('coque', moins(union(bac(150, 110, 70, 2.8, 14), plots(coins(150, 110, 9), 70, 10, 2.6)), boite(60, 40, 12, 0, -55, 28), [-30, -15, 0, 15, 30].map(x => plaque(4, 40, T, 1.9, x, 10, -T / 2)), [-1, 1].map(s => cyl(3.4, 30, 0, 0, 0).rotate([0, 90, 0]).translate([s * 75 - 15, -40, 35]))), 1, 'Dos vers le bas.'),
    f('etrier', equerre(0, 'petit', 'petit'), 1, 'Entre le cou et la nuque.'),
    f('attache-nuque', moins(union(plaque(46, 40, 4, 3), boite(4, 32, 34, 21, 0, 0), M.hull([boite(1, 3, 14, 18.6, -14.5, 3.9), boite(14, 3, 1, 12, -14.5, 3.9)])), palonnier('petit').rotate([0, 90, 0]).translate([0, 0, 20]).intersect(boite(12, 60, 60, 21)), [[-16, -14], [-16, 14], [6, -9], [6, 14]].map(([a, b]) => trou(3, a, b))), 1, 'Se visse dans la coque : son trou rond reçoit le palonnier du servo de nuque.'),
    f('socle', moins(union(bac(140, 120, 45), plots(PI, 9, 7, 2.2), plots(coins(140, 120), 45, 9, 2.6)), boite(60, 30, 18, 0, -60, 8), boite(30, 60, 18, 70, 0, 8), [-24, -12, 0, 12, 24].map(x => plaque(4, 30, T, 1.9, x, 0, -T / 2))), 1, 'Le Raspberry Pi se visse au fond.'),
    f('couvercle', moins(couvercle(140, 120), fenetre('petit'), cyl(12, T, 35, 0, -T / 2)), 1, 'Le servo du cou passe au centre.')],
  luma: [
    f('base', moins(union(moins(cyl(180, 45), cyl(172, 45, 0, 0, 4)), plots([0, 60, 120, 180, 240, 300].map(a => [78 * Math.cos(a * Math.PI / 180), 78 * Math.sin(a * Math.PI / 180)]), 45, 10, 2.6)), cyl(14, 40).rotate([-90, 0, 0]).translate([0, 70, 16])), 1, 'Colle 1,2 kg de lest au fond.'),
    f('dessus-base', moins(cyl(180, 4), fenetre('grand'), [0, 60, 120, 180, 240, 300].map(a => trou(3, 78 * Math.cos(a * Math.PI / 180), 78 * Math.sin(a * Math.PI / 180))), cyl(16, T, 45, 0, -T / 2)), 1, 'Porte le servo de base.'),
    f('plateau-tournant', moins(cyl(110, 5), palonnier('grand'), cyl(16, T, 38, 0, -T / 2), [45, 135, 225, 315].map(a => trou(3, 44 * Math.cos(a * Math.PI / 180), 44 * Math.sin(a * Math.PI / 180)))), 1, ''),
    f('equerre-epaule', moins(equerre(0, 'grand', 'grand'), [[14, 13], [-14, 13], [14, -13], [-14, -13]].map(([a, b]) => trou(3, a, b - 2))), 1, 'Quatre vis M3 dans le plateau tournant : perce-le à travers l’équerre.'),
    f('bras', bras(180, 'grand', 'grand', 7).rotate([0, 0, 45]), 1, 'PETG, remplissage 60 %. Posé en diagonale.'), f('avant-bras', bras(180, 'grand', 'petit', 6).rotate([0, 0, 45]), 1, 'PETG, remplissage 60 %. Posé en diagonale.'),
    f('equerre-tete', equerre(0, 'petit', 'petit'), 1, 'Entre les deux servos de la tête.'),
    f('abat-jour', union(moins(revol([[0, 0], [60, 0], [60, 4], [30, 70], [20, 85], [0, 85]]), revol([[0, -1], [58, -1], [58, 4], [28.2, 69], [18.5, 82.5], [0, 82.5]]), [0, 60, 120, 180, 240, 300].map(a => boite(3, 30, 12, 0, 26, 66).rotate([0, 0, a]))), moins(cyl(36, 5, 0, 0, 80), palonnier('petit'))), 1, 'Grande ouverture vers le bas. PETG : le PLA ramollit.'),
    f('support-camera', moins(union(cyl(100, 2.5), moins(cyl(46, 9), cyl(42, 9, 0, 0, 2.5))), cyl(9, T, 0, 0, -T / 2), [[-10.5, 0], [10.5, 0], [-10.5, 12.5], [10.5, 12.5]].map(([a, b]) => trou(1.8, a, b)), [0, 90, 180, 270].map(a => trou(3, 45 * Math.cos(a * Math.PI / 180), 45 * Math.sin(a * Math.PI / 180))), boite(20, 3, T, 0, 17, -T / 2)), 1, 'La caméra au centre, l’anneau de LED autour.')],
  roulo: [
    f('plateau-bas', moins(plaque(200, 180, 5, 14), [-1, 1].map(s => boite(28, 72, T, s * 90, -30, -T / 2)), [[-60, 75], [60, 75], [-60, 0], [60, 0], [-60, -80], [60, -80]].map(([a, b]) => trou(3, a, b)), [-1, 1].flatMap(s => [-40, -20].map(y => trou(3, s * 62, y))), [-60 + 18, 60 - 18].flatMap(c => [-8, 8].map(x => trou(3, c + x, 82))), [-40, 40].map(x => plaque(4, 25, T, 1.9, x, 30, -T / 2))), 1, 'Diagonale de 27 cm : vérifie que ton plateau d’impression mesure 220 mm.'),
    f('plateau-haut', moins(plaque(200, 180, 4, 14), [[-60, 75], [60, 75], [-60, 0], [60, 0], [-60, -80], [60, -80]].map(([a, b]) => trou(3, a, b)), PI.map(([a, b]) => trou(2.5, a, b - 38)), cyl(30, T, 0, 30, -T / 2)), 1, 'Le Raspberry Pi derrière, la tête devant.'),
    f('equerre-moteur', moins(union(plaque(36, 34, 4, 3), boite(36, 4, 36, 0, 15)), cyl(8, T, 0, 0, -T / 2).rotate([90, 0, 0]).translate([0, 0, 20]).intersect(boite(60, 20, 60, 0, 15)), [-8.5, 8.5].map(x => cyl(3.3, 30).rotate([90, 0, 0]).translate([x, 30, 20])), [[-10, -8], [10, -8]].map(([a, b]) => trou(3, a, b))), 2, 'Pour moteurs Ø 25 mm, deux vis M3 écartées de 17 mm.'),
    f('support-vide', moins(union(plaque(30, 20, 3, 3), boite(30, 3, 32, 0, 8.5)), [-8, 8].map(x => trou(3, x, -3)), M.hull([cyl(3.2, 30, 0, 0, 0).rotate([90, 0, 0]).translate([0, 20, 12]), cyl(3.2, 30).rotate([90, 0, 0]).translate([0, 20, 26])])), 2, 'La fente règle la hauteur du capteur.')],
  quatro: [
    f('corps', moins(union(bac(150, 80, 35, 3, 6), plots(coins(150, 80, 8), 35, 8, 2.6)), [-1, 1].flatMap(s => [-1, 1].map(k => fenetre('petit').rotate([90, 0, 0]).scale([k, 1, 1]).translate([k * 50, 0, 18]).intersect(boite(300, 20, 300, 0, s * 40, -150)))), cyl(9, T, 0, 0, -T / 2).rotate([0, 90, 0]).translate([-75, 0, 18]).intersect(boite(20, 80, 80, -75))), 1, 'Les quatre servos de hanche traversent les côtés.'),
    f('couvercle', couvercle(150, 80, 8), 1, ''), f('cuisse', bras(50, 'petit', 'petit', 6), 4, 'PETG de préférence. Retourne-la pour l’autre côté.'),
    f('tibia', moins(union(cyl(24, 6), M.hull([cyl(16, 6), cyl(9, 6, 50)])), palonnier('petit')), 4, 'Glisse un bout de gaine caoutchouc sur la pointe.')],
  pousse: [
    f('facade', moins(union(plaque(70, 60, 3, 6), moins(plaque(70, 60, 14, 6), plaque(65, 55, 14, 4))), boite(33, 18, T, 0, 4, -T / 2), [[-14.5, -12.5], [14.5, -12.5], [-14.5, 16.5], [14.5, 16.5]].map(([a, b]) => trou(2, a, b)), boite(14, 40, 6, 0, -30, 6)), 1, 'Pour un écran 1,3 pouce courant : compare les trous au tien.'),
    f('disque-fixe', moins(cyl(150, 4), fenetre('petit').translate([48, 0, 0]), cyl(50, T, 0, 0, -T / 2), [45, 135, 225, 315].map(a => trou(3, 44 * Math.cos(a * Math.PI / 180), 44 * Math.sin(a * Math.PI / 180)))), 1, ''),
    f('disque-mobile', moins(cyl(150, 4), cyl(20, T, 0, 0, -T / 2), [45, 135, 225, 315].map(a => trou(3, 44 * Math.cos(a * Math.PI / 180), 44 * Math.sin(a * Math.PI / 180))), trou(2, 62, 0)), 1, 'Le petit trou reçoit la biellette.'),
    f('feuille', moins(union(cyl(20, 2), M.hull([cyl(8, 2), cyl(26, 2, 40)]), M.hull([cyl(26, 2, 40), cyl(3, 2, 78)])), palonnier('petit')), 1, 'En vert.')],
  filou: [
    f('chassis', moins(plaque(120, 90, 3, 10), [-1, 1].map(s => boite(36, 9, T, -30, s * 42, -T / 2)), [-1, 1].flatMap(s => [-39, -21].map(x => trou(2, x, s * 27))), [[45, -30], [45, 30]].map(([a, b]) => trou(3, a, b)), [[20, 0], [20, 20], [20, -20]].map(([a, b]) => plaque(18, 4, T, 1.9, a, b, -T / 2)), [-8, 8].map(y => trou(3, 38, y))), 1, ''),
    f('bride-moteur', moins(boite(18, 24, 11), boite(20, 12.4, 10.2, 0, 0, -.1), [-9, 9].map(y => trou(2, 0, y))).rotate([180, 0, 0]).translate([0, 0, 11]), 2, 'Serre un moteur N20 contre le châssis.'),
    f('entretoise', moins(cyl(8, 12), cyl(3.3, 30, 0, 0, -5)), 2, 'Raccourcis ou empile pour placer les capteurs à 4 mm du sol.')],
  plume: [
    f('socle', moins(union(plaque(100, 100, 4, 6), moins(plaque(52, 34, 30, 4), plaque(46, 28, 30, 2, 0, 0, 4)), plaque(52, 34, 4, 4, 0, 0, 26)), fenetre('petit').intersect(boite(200, 200, 40, 0, 0, 20)), boite(12, 40, 12, 0, 17, 5), coins(100, 100, 8).map(([a, b]) => trou(4, a, b))), 1, 'Active les supports sous le toit du boîtier.'),
    f('bras', bras(80, 'petit', 'petit', 5), 1, '80 mm entre axes, comme dans le programme.'),
    f('avant-bras', moins(union(cyl(24, 5), M.hull([cyl(16, 5), cyl(20, 5, 80)]), cyl(20, 14, 80)), palonnier('petit'), cyl(11, T, 80, 0, -T / 2), cyl(2.6, 40).rotate([90, 0, 0]).translate([80, 0, 10]).rotate([0, 0, 0])), 1, 'Stylo de 11 mm au plus, bloqué par une vis M3.')],
  vigie: [
    f('socle', moins(union(bac(100, 80, 40), plots(coins(100, 80), 40, 9, 2.6)), boite(12, 20, 8, 0, 40, 6)), 1, 'Mets un lest dedans.'), f('couvercle', moins(couvercle(100, 80), fenetre('petit')), 1, ''), f('etrier', equerre(0, 'petit', 'petit'), 1, ''),
    f('support-camera', moins(union(plaque(36, 40, 3, 3), boite(3, 28, 28, 16.5, 0, 0)), palonnier('petit').rotate([0, 90, 0]).translate([0, 0, 15.5]).intersect(boite(10, 60, 60, 17)), [[-10.5, -6], [10.5, -6], [-10.5, 6.5], [10.5, 6.5]].map(([a, b]) => trou(1.8, a - 3, b)), cyl(9, T, -3, -6 + 6.2, -T / 2)), 1, 'Trous de la caméra officielle.')],
  mirette: [
    f('plaque', moins(union(plaque(130, 70, 4, 8), [-32, 32].map(x => cyl(12, 16, x, 0))), [-32, 32].map(x => trou(2.6, x, 0)), [-1, 1].flatMap(s => [plaque(6, 30, T, 2.9, s * 32 + 12, 0, -T / 2), plaque(6, 30, T, 2.9, s * 32 - 12, 0, -T / 2)]), coins(130, 70).map(([a, b]) => trou(3, a, b))), 1, 'Une vis M3 à tête ronde sert de rotule au centre de chaque œil.'),
    f('globe', moins(M.sphere(16, 96).translate([0, 0, 10]).trimByPlane([0, 0, 1], 0), M.sphere(13.5, 64).translate([0, 0, 10]).trimByPlane([0, 0, 1], 0).trimByPlane([0, 0, -1], -20)), 2, 'Ouverture vers le bas. Colle la chape de tringle à l’intérieur.'),
    f('paupiere', moins(M.sphere(19.2, 96), M.sphere(17.6, 96)).trimByPlane([0, 0, 1], 1).add(union([-1, 1].map(s => moins(cyl(8, 3, s * 21, 0, 1), cyl(2.3, 20, s * 21, 0, -5))))), 4, 'Active les supports, à l’intérieur seulement.')],
  bipo: [
    f('corps', moins(union(bac(70, 70, 65, 3, 8), plots(coins(70, 70, 8), 65, 8, 2.6)), [-1, 1].map(s => fenetre('petit').rotate([0, 0, 90]).translate([s * 16, 5, 0]).intersect(boite(100, 100, 6, 0, 0, -1))), [-13, 13].map(x => cyl(16.6, 20).rotate([90, 0, 0]).translate([x, -25, 46])), boite(10, 10, 12, 0, 35, 25)), 1, 'Les deux trous ronds sont les yeux à ultrasons.'),
    f('couvercle', couvercle(70, 70, 8), 1, ''), f('jambe-gauche', equerre(0, 'petit', 'petit'), 1, ''), f('jambe-droite', equerre(0, 'petit', 'petit', -1), 1, ''),
    f('pied', moins(union(plaque(45, 65, 4, 10), boite(28, 4, 30, 0, 14), M.hull([boite(3, 1, 12, 12.5, 12, 4), boite(3, 12, 1, 12.5, 7, 4)]), M.hull([boite(3, 1, 12, -12.5, 12, 4), boite(3, 12, 1, -12.5, 7, 4)])), palonnier('petit').rotate([90, 0, 0]).translate([0, 0, 18]).intersect(boite(60, 10, 60, 0, 14))), 2, 'Colle du feutre sous la moitié avant.')],
  poigne: [
    ...[['phalange-base', 40, 4], ['phalange-milieu', 26, 5], ['phalange-bout', 22, 5]].map(([n, L, nb], i) => { const d = 15, axe = d / 2; const corps = M.hull([cyl(d, 15).rotate([90, 0, 0]).translate([0, 7.5, axe]), i < 2 ? cyl(d, 15).rotate([90, 0, 0]).translate([L, 7.5, axe]) : M.sphere(axe, 48).translate([L, 0, axe])]);
      const enl = [cyl(3.2, 40).rotate([90, 0, 0]).translate([0, 20, axe]), [-1, 1].map(s => boite(d + 2, 5.2, 30, -.5, s * 6.4, -5)), cyl(2, 90).rotate([0, 90, 0]).translate([-20, 0, 3]), cyl(2, 90).rotate([0, 90, 0]).translate([-20, 0, d - 3])]; if (i < 2) enl.push(cyl(3.2, 40).rotate([90, 0, 0]).translate([L, 20, axe]), boite(d + 2, 8.2, 30, L + .5, 0, -5)); return f(n, moins(corps, enl.flat()), nb, i === 2 ? 'Le fil se noue au bout.' : 'Axe : tige de 3 mm. Fil en bas, élastique en haut.'); }),
    f('paume', moins(union(plaque(90, 85, 10, 10), [-33, -11, 11, 33].flatMap(x => [-1, 1].map(s => boite(4, 14, 17, x + s * 6.4, 46)))), [-33, -11, 11, 33].map(x => [boite(8.8, 20, 30, x, 49, -1), cyl(2.4, 120).rotate([90, 0, 0]).translate([x, 60, 5])]).flat(), cyl(3.2, 120).rotate([0, 90, 0]).translate([-60, 47, 9.5]), [[-30, -30], [30, -30]].map(([a, b]) => trou(3, a, b))), 1, 'Le pouce se visse sur le côté, incliné à 45°.'),
    f('support-pouce', moins(union(plaque(24, 24, 4, 3), [-1, 1].map(s => boite(4, 14, 18, s * 6.4, 0))), cyl(3.2, 60).rotate([0, 90, 0]).translate([-30, 0, 11.5]), [-9, 9].map(y => trou(3, 0, y))), 1, ''),
    f('poulie', moins(union(cyl(24, 2), cyl(20, 7), cyl(24, 2, 0, 0, 7)), palonnier('petit'), cyl(1.6, 40).rotate([90, 0, 0]).translate([0, 20, 4.5])), 5, 'Se visse sur le palonnier rond du servo.'),
    f('rampe-servos', moins(plaque(180, 90, 5, 6), [[-52, 22], [8, 22], [66, 22], [-22, -22], [38, -22]].map(([a, b]) => fenetre('grand').translate([a, b, 0])), coins(180, 90, 5).map(([a, b]) => trou(3, a, b))), 1, 'Cinq servos en quinconce.')],
  dandy: [
    f('plateau', moins(plaque(160, 90, 4, 8), coins(160, 90, 9).map(([a, b]) => trou(5, a, b)), [-35, 35].map(x => plaque(4, 40, T, 1.9, x, 0, -T / 2)), cyl(16, T, 0, 0, -T / 2)), 3, 'Les tiges M5 passent dans les coins.'),
    f('equerre-nema17', moins(union(plaque(50, 50, 4, 3), boite(50, 4, 50, 0, 23), [-1, 1].map(s => M.hull([boite(3, 1, 40, s * 23.5, 21, 4), boite(3, 38, 1, s * 23.5, 2.5, 4)]))), cyl(23, 30).rotate([90, 0, 0]).translate([0, 35, 27]), [-15.5, 15.5].flatMap(a => [-15.5, 15.5].map(b => cyl(3.3, 30).rotate([90, 0, 0]).translate([a, 35, 27 + b]))), [[-14, -12], [14, -12], [-14, 6], [14, 6]].map(([a, b]) => trou(3, a, b))), 2, 'Remplissage 40 %.'),
    f('arceau', moins(union(barre(90, 12, 6), barre(60, 12, 6).rotate([0, 0, 50]).translate([90, 0, 0])), trou(5, 0, 0), trou(5, 72, 0)), 4, 'Deux devant, deux derrière.')],
  tisse: [
    f('plaque-corps', (() => { const r = [45, 90, 135, -45, -90, -135].map(a => [a, a * Math.PI / 180]); const pos = r.map(([a, t]) => [a, Math.abs(a) === 90 ? 0 : Math.cos(t) * 92, Math.sign(a) * (Math.abs(a) === 90 ? 52 : 40)]); return moins(M.hull(pos.map(([, x, y]) => cyl(38, 4, x, y))), pos.map(([a, x, y]) => fenetre('petit').rotate([0, 0, a]).translate([x, y, 0])), [[0, 18], [0, -18], [50, 0], [-50, 0]].map(([a, b]) => trou(3, a, b)), [-25, 25].map(x => plaque(4, 30, T, 1.9, x, 0, -T / 2))); })(), 1, 'Porte les six servos de hanche.'),
    f('plaque-dessus', (() => { const pos = [[65, 40], [0, 52], [-65, 40], [65, -40], [0, -52], [-65, -40]]; return moins(M.hull(pos.map(([x, y]) => cyl(24, 3, x, y))), [[0, 18], [0, -18], [50, 0], [-50, 0]].map(([a, b]) => trou(3, a, b)), cyl(20, T, 25, 0, -T / 2)); })(), 1, 'Porte l’électronique, sur des entretoises de 28 mm.'),
    f('hanche-gauche', equerre(28, 'petit', 'petit'), 3, 'PETG à 50 %.'), f('hanche-droite', equerre(28, 'petit', 'petit', -1), 3, 'PETG à 50 %.'), f('cuisse', bras(45, 'petit', 'petit', 5), 6, 'PETG à 50 %.'),
    f('tibia', moins(union(cyl(24, 5), M.hull([cyl(16, 5), cyl(7, 5, 70)])), palonnier('petit')), 6, 'Un bout de gaine caoutchouc sur la pointe.')],
};

rmSync('impression-3d', { recursive: true, force: true }); const index = {}; let total = 0, ko = 0;
for (const [robot, liste] of Object.entries(PIECES)) {
  const d = `impression-3d/${robot === '_essai' ? '0-piece-temoin' : robot}`; mkdirSync(d, { recursive: true }); index[robot] = [];
  for (const { nom, piece, nb, note, vase } of liste) {
    const b0 = piece.boundingBox(), p = piece.translate([-(b0.min[0] + b0.max[0]) / 2, -(b0.min[1] + b0.max[1]) / 2, -b0.min[2]]).simplify(.01), m = p.getMesh(), n = m.triVerts.length / 3, buf = Buffer.alloc(84 + n * 50), v = m.vertProperties, k = m.numProp;
    buf.write(`${robot} ${nom} mm`.normalize('NFD').replace(/[^\x20-\x7e]/g, ''), 0, 80, 'latin1'); buf.writeUInt32LE(n, 80);
    for (let i = 0; i < n; i++) { const q = [0, 1, 2].map(j => { const a = m.triVerts[i * 3 + j] * k; return [v[a], v[a + 1], v[a + 2]]; }), u = q[1].map((x, j) => x - q[0][j]), t = q[2].map((x, j) => x - q[0][j]); let c = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]]; const l = Math.hypot(...c) || 1; [...c.map(x => x / l), ...q.flat()].forEach((x, j) => buf.writeFloatLE(x, 84 + i * 50 + j * 4)); }
    const dim = b0.max.map((x, i) => Math.round((x - b0.min[i]) * 10) / 10), corps = p.decompose().length, g = vase ? Math.round(p.surfaceArea() * .8 / 1000 * 1.24) : Math.ceil(p.volume() / 1000 * 1.24);
    const pb = [p.status() !== 'NoError' && 'statut ' + p.status(), corps !== 1 && corps + ' morceaux', Math.max(dim[0], dim[1]) > 215 && 'trop grand', p.isEmpty() && 'vide'].filter(Boolean); if (pb.length) ko++, console.log('PROBLÈME', robot, nom, pb.join(', '));
    writeFileSync(`${d}/${nom}.stl`, buf); total += buf.length; index[robot].push({ nom, nb, note, dim, g, stl: gzipSync(buf, { level: 9 }).toString('base64') });
  }
}
writeFileSync('src/pieces.json', JSON.stringify(index)); console.log(Object.values(index).flat().length, 'pièces,', ko, 'problème(s),', (total / 1024 | 0) + ' Ko, page +', (JSON.stringify(index).length / 1024 | 0) + ' Ko');
