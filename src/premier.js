// « Mon premier robot » : Coucou, une boîte en carton qui cligne des yeux et salue. Achats, gabarit, câblage trou par trou.
import { src, srcDe } from './photos.js'; import { dessinPiece, piece } from './composants.js'; import { reagir } from './mascotte.js';
const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\s+$/, '');
/* ---------- la plaque d'essai ---------- */
// Plaque de gauche (G) : l'ESP32 occupe la colonne j. Plaque de droite (D) : il occupe la colonne a. Rangées 16 à 30.
const PG = ['EN', 'VP', 'VN', 'D34', 'D35', 'D32', 'D33', 'D25', 'D26', 'D27', 'D14', 'D12', 'D13', 'GND', 'VIN'], PD = ['D23', 'D22', 'TX0', 'RX0', 'D21', 'D19', 'D18', 'D5', 'TX2', 'RX2', 'D4', 'D2', 'D15', 'GND', '3V3'];
const P = 13, COL = c => c < 5 ? c * P : (c + 2) * P, X = { G: c => 40 + COL(c), D: c => 40 + 11 * P + 10 * P + COL(c) }, Y = r => 16 + r * P, RAIL = { 'G-': 6, 'G+': 19, 'D-': 340 + 11 * P, 'D+': 353 + 11 * P };
RAIL['D-'] = X.D(9) + 21; RAIL['D+'] = X.D(9) + 34;
const HORS = { l1: ['led', -168, 96, { c: 'jaune' }], l2: ['led', -168, 232, { c: 'jaune' }], b: ['bouton', 560, 62, {}], s: ['servo3', 556, 150, {}], ac: ['accus', 548, 300, {}] };
const ou = p => { let m; if ((m = /^([GD])\.([a-j])(\d+)$/.exec(p))) return [X[m[1]]('abcdefghij'.indexOf(m[2])), Y(+m[3])]; if ((m = /^([GD])([+-])(\d+)$/.exec(p))) return [RAIL[m[1] + m[2]], Y(+m[3])]; const [k, b] = p.split('.'), h = HORS[k], q = piece(h[0], h[3]).pins.find(z => z.n === b); return [h[1] + q.x, h[2] + q.y]; };
// [de, à, couleur, phrase]. Une résistance est notée 'res'.
const FILS = [
  [], [],
  [['G.f29', 'G-29', '#24282b', 'De la broche GND, à gauche, à la ligne bleue de gauche.'], ['G.g23', 'G.d23', 'res', 'Une résistance de 330 Ω, de part et d’autre de la rainure, à la hauteur de D25.'], ['G.b23', 'l1.+', '#d0281e', 'Du bout de la résistance à la patte longue de l’œil gauche.'], ['l1.-', 'G-10', '#24282b', 'De la patte courte à la ligne bleue de gauche.']],
  [['G.g24', 'G.d24', 'res', 'La deuxième résistance, à la hauteur de D26.'], ['G.b24', 'l2.+', '#e8a200', 'Du bout de la résistance à la patte longue de l’œil droit.'], ['l2.-', 'G-26', '#24282b', 'De la patte courte à la ligne bleue de gauche.']],
  [['D.d29', 'D-29', '#24282b', 'De la broche GND, à droite, à la ligne bleue de droite.'], ['D.d22', 'b.1', '#1f8a4a', 'De la broche D18 à un fil du bouton.'], ['b.2', 'D-5', '#24282b', 'De l’autre fil du bouton à la ligne bleue de droite.']],
  [['D.d21', 's.S', '#ee8a1e', 'De la broche D19 au fil orange du servo.'], ['s.V+', 'D+16', '#d0281e', 'Du fil rouge du servo à la ligne rouge de droite.'], ['s.GND', 'D-18', '#6b3f1c', 'Du fil brun du servo à la ligne bleue de droite.'], ['ac.-', 'D-27', '#24282b', 'Du fil noir des accus à la ligne bleue de droite.'], ['ac.+', 'D+25', '#d0281e', 'Du fil rouge des accus à la ligne rouge de droite, en dernier.']],
];
export function plaque(n) {
  const trou = (x, y) => `<rect x="${x - 2.6}" y="${y - 2.6}" width="5.2" height="5.2" rx="1" fill="#30383a"/>`, H = Y(30) + 16; let o = '';
  for (const c of ['G', 'D']) { const g = c === 'G', x0 = g ? -8 : X.D(0) - 14, x1 = g ? X.G(9) + 14 : RAIL['D+'] + 14; o += `<rect x="${x0}" y="6" width="${x1 - x0}" height="${H - 6}" rx="7" fill="#f7f5ec" stroke="#c4c2b4" stroke-width="1.5"/><rect x="${X[c](4) + 9}" y="12" width="${X[c](5) - X[c](4) - 18}" height="${H - 18}" fill="#dedccf"/>`; for (const [s, k] of [['-', '#2358b8'], ['+', '#d0281e']]) { const x = RAIL[c + s], d = s === '-' ? -7 : 7; o += `<path d="M${x + d} ${Y(1) - 4}V${Y(30) + 4}" stroke="${k}" stroke-width="1.8"/>`; for (let r = 1; r < 31; r++) if (r % 6) o += trou(x, Y(r)); } for (let r = 1; r < 31; r++) for (let i = 0; i < 10; i++) o += trou(X[c](i), Y(r)); 'abcdefghij'.split('').forEach((l, i) => o += `<text x="${X[c](i)}" y="${Y(0) + 3}" font-size="9" text-anchor="middle" fill="#6d7670">${l}</text>`); for (let r = 5; r < 31; r += 5) o += `<text x="${X[c](g ? 0 : 9) + (g ? -8 : 8)}" y="${Y(r) + 3}" font-size="8" text-anchor="${g ? 'end' : 'start'}" fill="#6d7670">${r}</text>`; }
  if (n) { const a = X.G(9), b = X.D(0); o += `<rect x="${a - 8}" y="${Y(16) - 26}" width="${b - a + 16}" height="${15 * P + 34}" rx="6" fill="#1d2226"/><rect x="${(a + b) / 2 - 30}" y="${Y(16) - 20}" width="60" height="76" rx="3" fill="#b9bfc1"/><text x="${(a + b) / 2}" y="${Y(16) + 18}" font-size="13" text-anchor="middle" fill="#33383a">ESP32</text><rect x="${(a + b) / 2 - 13}" y="${Y(30) + 1}" width="26" height="16" rx="2" fill="#d7dadb"/>`; PG.forEach((t, i) => { const v = ['D25', 'D26', 'GND'].includes(t); o += `<circle cx="${a}" cy="${Y(16 + i)}" r="4" fill="#e0a83e"/><text x="${a + 9}" y="${Y(16 + i) + 3.5}" font-size="${v ? 11 : 9}" font-weight="${v ? 700 : 400}" fill="${v ? '#ffd23c' : '#aeb6b0'}">${t}</text>`; }); PD.forEach((t, i) => { const v = ['D18', 'D19', 'GND'].includes(t); o += `<circle cx="${b}" cy="${Y(16 + i)}" r="4" fill="#e0a83e"/><text x="${b - 9}" y="${Y(16 + i) + 3.5}" font-size="${v ? 11 : 9}" text-anchor="end" font-weight="${v ? 700 : 400}" fill="${v ? '#ffd23c' : '#aeb6b0'}">${t}</text>`; }); o += `<path d="M${(a + b) / 2} ${Y(30) + 17}v44" stroke="#2a2d30" stroke-width="9" stroke-linecap="round"/><text x="${(a + b) / 2 + 12}" y="${Y(30) + 50}" font-size="13">USB</text>`; }
  const vus = new Set(FILS.slice(0, n + 1).flat().flatMap(f => f.slice(0, 2)).map(p => p.split('.')[0]).filter(k => HORS[k]));
  for (const k of vus) o += `<g transform="translate(${HORS[k][1]} ${HORS[k][2]})">${dessinPiece(HORS[k][0], HORS[k][3])}</g>`;
  FILS.slice(0, n + 1).forEach((l, e) => l.forEach(([a, b, c]) => { const [x, y] = ou(a), [u, v] = ou(b), ici = e === n; if (c === 'res') { o += `<g${ici ? '' : ' opacity=".55"'}><path d="M${x} ${y}H${u}" stroke="#9aa3a5" stroke-width="2.6"/><rect x="${(x + u) / 2 - 15}" y="${y - 5}" width="30" height="10" rx="4" fill="#e6cfa0" stroke="#8a744a"/><path d="M${(x + u) / 2 - 8} ${y - 5}v10m5-10v10" stroke="#e07a1f" stroke-width="3"/><path d="M${(x + u) / 2 + 3} ${y - 5}v10" stroke="#7a4a21" stroke-width="3"/><path d="M${(x + u) / 2 + 9} ${y - 5}v10" stroke="#c9a227" stroke-width="2.4"/></g>`; return; } const d = Math.abs(u - x) + Math.abs(v - y), h = Math.min(34, d * .16), p = `M${x} ${y}C${x + (u - x) * .3} ${y - h} ${x + (u - x) * .7} ${v - h * .4} ${u} ${v}`; o += `<g${ici ? ' class="fil-neuf"' : ' opacity=".5"'}><path d="${p}" fill="none" stroke="#fff" stroke-width="${ici ? 8 : 5}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${c}" stroke-width="${ici ? 4.6 : 3}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4.4" fill="${c}" stroke="#fff"/><circle cx="${u}" cy="${v}" r="4.4" fill="${c}" stroke="#fff"/></g>`; }));
  const g = [...vus].some(k => HORS[k][1] < 0), d = [...vus].some(k => HORS[k][1] > 0), x0 = g ? -186 : -20, x1 = d ? 700 : 520; return `<svg viewBox="${x0} -6 ${x1 - x0} ${H + (n ? 52 : 16)}" class="plaque-pas" role="img" aria-label="Plaque d’essai, câblage de cette étape">${o}</svg>`;
}
/* ---------- les programmes ---------- */
const CLIGNE = py`
void setup() {
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(500);
  digitalWrite(2, LOW);
  delay(500);
}
`, YEUX = py`
const int OEIL_GAUCHE = 25;
const int OEIL_DROIT = 26;

void setup() {
  pinMode(OEIL_GAUCHE, OUTPUT);
  pinMode(OEIL_DROIT, OUTPUT);
}

void loop() {
  digitalWrite(OEIL_GAUCHE, HIGH);
  digitalWrite(OEIL_DROIT, HIGH);
  delay(2000);
  digitalWrite(OEIL_GAUCHE, LOW);
  digitalWrite(OEIL_DROIT, LOW);
  delay(200);
}
`, NEZ = py`
const int NEZ = 18;

void setup() {
  Serial.begin(115200);
  pinMode(NEZ, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(NEZ) == LOW) {
    Serial.println("Pouet !");
  }
  delay(100);
}
`, FINAL = py`
#include <ESP32Servo.h>

const int OEIL_GAUCHE = 25;
const int OEIL_DROIT = 26;
const int NEZ = 18;
const int BRAS = 19;

Servo bras;

void yeux(bool ouverts) {
  digitalWrite(OEIL_GAUCHE, ouverts);
  digitalWrite(OEIL_DROIT, ouverts);
}

void salue() {
  for (int i = 0; i < 3; i++) {
    bras.write(120);
    delay(350);
    bras.write(60);
    delay(350);
  }
  bras.write(20);
}

void setup() {
  pinMode(OEIL_GAUCHE, OUTPUT);
  pinMode(OEIL_DROIT, OUTPUT);
  pinMode(NEZ, INPUT_PULLUP);
  bras.setPeriodHertz(50);
  bras.attach(BRAS, 500, 2400);
  bras.write(20);
  yeux(true);
}

void loop() {
  if (digitalRead(NEZ) == LOW) {
    salue();
  }
  yeux(millis() % 4000 > 150);
  delay(10);
}
`;
/* ---------- les textes ---------- */
const ACHATS = [['esp', 'Une carte ESP32 à 30 broches, broches déjà soudées', '1', '6 à 10'], ['plaque', 'Des plaques d’essai de 400 trous', '2', '4 à 6'], ['servo3', 'Un petit servo SG90, avec ses bras en plastique', '1', '3 à 5'], ['led', 'Des LED jaunes de 5 mm', '2', '1'], ['res', 'Des résistances de 330 Ω', '2', '1'], ['bouton', 'Un bouton poussoir de 12 mm, avec ses fils déjà soudés', '1', '2 à 4'], ['accus', 'Un support pour 4 piles AA, avec interrupteur', '1', '2 à 3'], ['chargeur', 'Quatre accus AA rechargeables NiMH, et leur chargeur', '1', '12 à 20'], ['fils', 'Des fils à broches : mâle-mâle et mâle-femelle', '1 lot', '3 à 5'], ['pc', 'Un câble USB qui transmet les données', '1', '3 à 5']];
const CHEZ = ['Une boîte en carton d’environ 14 × 9 × 17 cm', 'Des ciseaux et un crayon', 'Du ruban adhésif, ou un pistolet à colle avec un adulte', 'Du papier blanc et un feutre noir'];
const ETAPES = [
  { t: 'Prépare la boîte', im: 0, fait: ['Imprime le gabarit et pose-le sur la boîte.', 'Perce les deux yeux et le nez avec un crayon bien taillé. Un adulte découpe la fente du servo sur le côté.', 'Garde l’arrière ouvert : tu vas y travailler.'], ok: 'La LED entre dans chaque œil, et le corps du servo passe dans la fente.', outil: 'gabarit' },
  { t: 'Installe la carte', n: 1, fait: ['Enlève la bande rouge et bleue entre les deux plaques. Elle se déclipse ; coupe l’adhésif dessous avec un adulte.', 'Pose les deux plaques côte à côte, puis écarte-les jusqu’à ce que les broches tombent en face des trous.', 'Enfonce la carte doucement : une rangée en colonne j à gauche, l’autre en colonne a à droite. La prise USB regarde le bas.', 'Branche le câble USB et envoie ce programme.'], ok: 'La petite lumière bleue de la carte clignote. Certaines cartes n’en ont pas : l’envoi réussi suffit.', code: ['Programme de contrôle', CLIGNE], panne: 'port' },
  { t: 'L’œil gauche', n: 2, fait: [], ok: 'L’œil gauche s’allume deux secondes, puis cligne.', code: ['Les yeux', YEUX], panne: 'led', astuce: 'Glisse les pattes de la LED dans des fils femelles : pas de soudure.' },
  { t: 'L’œil droit', n: 3, fait: [], ok: 'Les deux yeux clignent ensemble. Le programme est le même.', panne: 'led' },
  { t: 'Le nez', n: 4, fait: [], ok: 'Ouvre le moniteur série à 115200. « Pouet ! » s’affiche quand tu appuies.', code: ['Le nez', NEZ], panne: 'signal', astuce: 'Le bouton n’a pas de sens : ses deux fils peuvent s’échanger.' },
  { t: 'Le bras', n: 5, avant: 'Débranche le câble USB et éteins le support d’accus avant de toucher aux fils.', fait: [], ok: 'Appuie sur le nez : le bras salue trois fois.', code: ['Coucou, le programme complet', FINAL], panne: 'moteur', astuce: 'Installe d’abord la bibliothèque ESP32Servo, dans le gestionnaire de bibliothèques. Rebranche l’USB, envoie le programme, puis allume les accus.', gare: 'La ligne rouge vient des accus. Ne la relie jamais à 3V3 ni à VIN.' },
  { t: 'Le visage', im: 1, fait: ['Colle deux ronds de papier blanc et dessine la bouche.', 'Passe les LED dans les yeux par l’arrière, et le bouton dans le nez.', 'Fixe chaque fil à l’intérieur avec du ruban adhésif.'], ok: 'Rien ne bouge quand tu secoues doucement la boîte.' },
  { t: 'Le bras en carton', im: 2, fait: ['Pousse le servo dans la fente, son axe vers l’extérieur, et colle ses oreilles.', 'Découpe un bras de 9 cm, avec une main. Colle-le sur le bras en plastique du servo.', 'Allume : le bras se place tout seul à 20 degrés. Emboîte alors le bras en carton vers le bas, puis visse la petite vis du servo.'], ok: 'Le bras monte et descend sans toucher la boîte.', panne: 'force' },
  { t: 'Range et ferme', im: 3, fait: ['Colle les plaques au fond, contre la façade, et pose les accus en bas : ils font le poids.', 'Laisse sortir le câble USB par l’arrière.', 'Décore-le, donne-lui un nom.'], ok: 'Appuie sur son nez. Coucou !', fin: 1 },
];
const SUITE = ['Change la vitesse du salut : remplace 350 par 200.', 'Fais-lui cligner un seul œil quand on appuie.', 'Ajoute un buzzer pour qu’il dise bonjour.', 'Remplace le bouton par un capteur de distance : il salue quand tu approches.'];
// Le gabarit est en millimètres : imprimé à 100 %, il a la bonne taille.
const gabarit = () => { const c = (x, y, r, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#111" stroke-width=".5"/><path d="M${x - 2} ${y}h4M${x} ${y - 2}v4" stroke="#111" stroke-width=".3"/><text x="${x}" y="${y + r + 5}" font-size="4" text-anchor="middle">${t}</text>`; return `<svg viewBox="0 0 190 175" class="gabarit" role="img" aria-label="Gabarit de découpe à l’échelle 1"><rect x="1" y="1" width="140" height="170" fill="#fff" stroke="#111" stroke-width=".4"/>${c(43, 52, 3, 'œil, 6 mm')}${c(99, 52, 3, 'œil, 6 mm')}<circle cx="43" cy="52" r="17" fill="none" stroke="#888" stroke-width=".3" stroke-dasharray="2 2"/><circle cx="99" cy="52" r="17" fill="none" stroke="#888" stroke-width=".3" stroke-dasharray="2 2"/>${c(71, 80, 6.5, 'nez, 13 mm')}<path d="M45 110q26 28 52 0" fill="none" stroke="#888" stroke-width=".4" stroke-dasharray="2 2"/><text x="71" y="164" font-size="5" text-anchor="middle">Façade</text><rect x="150" y="62" width="24" height="14" fill="none" stroke="#111" stroke-width=".5"/><text x="162" y="82" font-size="4" text-anchor="middle">fente du servo</text><text x="162" y="87" font-size="4" text-anchor="middle">24 × 14 mm</text><path d="M20 150h50M20 148v4M70 148v4" stroke="#111" stroke-width=".4"/><text x="45" y="147" font-size="4" text-anchor="middle">Mesure-moi : 5 cm</text></svg>`; };
export function creerPremier({ fiche, garde, texteFr: T, codeBloc }) {
  const lis = () => garde.lire('premier', { etapes: [], achats: [] });
  return function page() {
    const c = lis(); document.title = 'Mon premier robot · L’Établi'; const jauge = () => `<div class="jauge" role="img" aria-label="Avancement"><i style="width:${lis().etapes.length / ETAPES.length * 100}%"></i><span>${lis().etapes.length} sur ${ETAPES.length}</span></div>`;
    fiche.innerHTML = `<section class="accueil-ecole"><div><h2>Coucou, ton premier robot</h2><p>Il cligne des yeux. Quand on appuie sur son nez, il salue. Pas de soudure, pas d’imprimante 3D : une boîte en carton, un après-midi, et un adulte pour les découpes.</p><p class="actions"><a class="bouton fort grand" href="#labo/premier">M’entraîner au labo d’abord</a><button type="button" class="bouton grand" data-gabarit>Imprimer le gabarit</button></p><div data-jauge>${jauge()}</div></div><figure><img src="${src('hero-coucou')}" alt="Un robot en carton avec deux yeux allumés, un nez rouge et un bras levé" width="960" height="720"></figure></section>
    <section><h3>À acheter</h3><p>Coche ce que tu as déjà. Compte environ 40 à 60 CHF en tout ; un « kit de démarrage ESP32 » contient souvent presque tout.</p><ul class="courses">${ACHATS.map(([i, t, n, p], k) => `<li><label><input type="checkbox" data-achat="${k}"${c.achats.includes(k) ? ' checked' : ''}><img src="${srcDe(i)}" alt="" width="520" height="390"><span><b>${T(t)}</b><small>${n} · ${p.replace(' à ', ' – ')} CHF</small></span></label></li>`).join('')}</ul><h4>À trouver à la maison</h4><ul class="suite">${CHEZ.map(t => `<li>${T(t)}</li>`).join('')}</ul><p class="aide">Prix indicatifs. Ce montage est vérifié par le simulateur du labo, mais personne ne l’a encore construit en vrai : avance étape par étape et fais chaque contrôle.</p></section>
    ${ETAPES.map((e, i) => `<section class="etape-premier" id="p-${i + 1}"><h3><i>${i + 1}</i>${T(e.t)}</h3><div class="corps-premier"><div class="vue-premier">${e.n ? plaque(e.n) : `<img src="${src('coucou-' + e.im)}" alt="${T(e.t)}" width="640" height="480">`}</div><div>${e.avant ? `<p class="gare"><b>Courant coupé.</b> ${T(e.avant)}</p>` : ''}<ol class="suite">${[...e.fait, ...(FILS[e.n] || []).map(f => f[3])].map(t => `<li>${T(t)}</li>`).join('')}</ol>${e.gare ? `<p class="gare"><b>Attention.</b> ${T(e.gare)}</p>` : ''}${e.astuce ? `<p class="astuce"><b>Astuce.</b> ${T(e.astuce)}</p>` : ''}</div></div>${e.outil ? '<p class="actions"><button type="button" class="bouton" data-gabarit>Imprimer le gabarit</button></p>' : ''}${e.code ? `<details class="code-premier"${e.fin ? ' open' : ''}><summary>${T(e.code[0])}</summary>${codeBloc(e.code[0], e.code[1])}</details>` : ''}<div class="controle"><label><input type="checkbox" data-etape="${i}"${c.etapes.includes(i) ? ' checked' : ''}><span><b>Contrôle.</b> ${T(e.ok)}</span></label>${e.panne ? `<a href="#panne/${e.panne}">Ça ne marche pas</a>` : ''}</div></section>`).join('')}
    <section><h3>Et maintenant ?</h3><ul class="suite">${SUITE.map(t => `<li>${T(t)}</li>`).join('')}</ul><p class="actions"><a class="bouton fort" href="#robots">Voir les quinze robots</a></p></section><div class="page-gabarit" aria-hidden="true">${gabarit()}<p>Imprime à 100 %, sans ajuster à la page.</p></div>`;
    fiche.onchange = e => { const d = e.target.dataset, k = 'etape' in d ? 'etapes' : 'achat' in d ? 'achats' : null; if (!k) return; const c = lis(), n = +(d.etape ?? d.achat); c[k] = e.target.checked ? [...new Set([...c[k], n])] : c[k].filter(z => z !== n); garde.ecrire('premier', c); fiche.querySelector('[data-jauge]').innerHTML = jauge(); if (k === 'etapes' && e.target.checked) c.etapes.length === ETAPES.length ? reagir('fete', 'Tu as construit un robot !') : reagir('ok'); };
    fiche.onclick = e => { if (!e.target.closest('[data-gabarit]')) return; document.body.classList.add('imprime-gabarit'); print(); document.body.classList.remove('imprime-gabarit'); };
  };
}
