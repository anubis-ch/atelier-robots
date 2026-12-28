import { LANGUE, LANGUES, LOC, VOIX, VIR, voix } from './langue.js';
import css from './style.css';
import { CARTES, GENRES, broche } from './cartes.js';
import { PROJETS6 } from './projets.js';
import { PROJETS9 } from './projets2.js';
import { MONTAGES, MODELES } from './montages.js';
import { GUIDE, MOTS, OUVERTS } from './guide.js';
import { stl, zip, enregistrer, couple, marge, avis } from './outils.js';
import { ASSEMBLAGE } from './assemblage.js';
import { creerFiche, nomPiece } from './fiche.js';
import { creerMonteur } from './monter.js';
import { creerLabo } from './labo.js';
import { creerIA } from './ia.js';
import { creerEcole } from './ecole.js';
import { creerPython } from './python/page.js';
import { creerPremier } from './premier.js';
import { creerPannes } from './pannes.js';
import { monterMascotte, sonActif, changeSon, son } from './mascotte.js';
import { ILLUSTRATIONS, brancherGuide } from './exercices.js';
import PIECES, { stlDe } from 'virtuel:pieces';
import { src, serie } from './photos.js';
const apercu = c => `<img src="${src('carte-' + c.id)}" alt="" width="110" height="83">`;
import { creerScene } from './scene.js';

const TOUS = [...PROJETS6.map(p => ({ ...p, m: MONTAGES[p.id] })), ...PROJETS9];
const PROJETS = 'pousse filou plume lueur vigie bouille mirette bipo luma poigne roulo pince quatro dandy tisse'.split(' ').map(id => TOUS.find(p => p.id === id));
document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ecode = esc, texteFr = s => esc(s).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(V|A|W|cm|mm|kg|g|CHF|Go|Ko|Mo|MHz|GHz|kHz|Ω|kΩ|µF)\b)/g, '$1\u00a0');
const garde = { lire(k, d) { try { return JSON.parse(localStorage.getItem('etabli.' + k)) ?? d; } catch { return d; } }, ecrire(k, v) { try { localStorage.setItem('etabli.' + k, JSON.stringify(v)); } catch { /* stockage indisponible : on continue sans */ } } };
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const scene3d = $('#scene'); let S;
try { S = creerScene(scene3d); } catch (e) { scene3d.innerHTML = '<p class="sans3d">Ton navigateur n’affiche pas la 3D. Active l’accélération matérielle, ou essaie Edge, Chrome ou Firefox. Les fiches restent lisibles plus bas.</p>'; }
const vign = Object.fromEntries(PROJETS.map(p => [p.id, src('mini-' + p.id)])); vign.premier = src('mini-coucou');
let page = '', carte = CARTES[0], projet = PROJETS.find(p => p.id === 'luma'), jeu = null, choisi = null, muet = garde.lire('muet', false);
const panneau = $('#panneau'), fiche = $('#fiche'), rail = $('#rail'), outils = $('#outils'), bulle = $('#bulle'), dit = $('#dit');

const codeBloc = (titre, code) => `<figure class="code"><figcaption>${esc(titre)}<button type="button" data-copie>Copier</button></figcaption><pre tabindex="0"><code>${ecode(code)}</code></pre></figure>`;
document.addEventListener('click', async e => { const b = e.target.closest('[data-copie]'); if (!b) return; const t = b.closest('figure').querySelector('code'); try { await navigator.clipboard.writeText(t.textContent); b.textContent = 'Copié'; } catch { getSelection().selectAllChildren(t); b.textContent = 'Sélectionné : Ctrl + C'; } setTimeout(() => b.textContent = 'Copier', 1800); });

const photosDe = id => [serie('piece', id), serie('etape', id), src('hero-' + id)];
const planche = $('#planche');
const labo = creerLabo({ planche, panneau, outils, rail, garde, texteFr, esc, robots: PROJETS, vign });
const monteur = S && creerMonteur({ S, panneau, outils, scene: scene3d, garde, texteFr, assemblage: ASSEMBLAGE, photosDe, quitter: () => ouvrirRobot() });
const ouvrirFiche = creerFiche({ fiche, S, garde, texteFr, esc, codeBloc, vign, photosDe, PIECES });
const ouvrirIA = creerIA({ fiche, garde, texteFr, esc, codeBloc, enregistrer });
const ouvrirPython = creerPython({ fiche, garde, texteFr, esc });
const ouvrirEcole = creerEcole({ fiche, garde, texteFr, esc, robots: PROJETS, enregistrer });
const ouvrirPremier = creerPremier({ fiche, garde, texteFr, codeBloc }), ouvrirPanne = creerPannes({ fiche, texteFr });

/* ---------- navigation ---------- */
let affiche = null;
function aller() {
  const [p, id, onglet] = location.hash.slice(1).split('/'); const n = ['ecole', 'python', 'debuter', 'cartes', 'robots', 'labo', 'ia', 'ouverts', 'comparer', 'premier', 'panne'].includes(p) ? p : 'ecole';
  const r = n === 'robots' && (PROJETS.find(r => r.id === id) || projet), garde3d = r && page === 'robots' && affiche === r.id; fiche.onchange = fiche.oninput = fiche.onclick = fiche.onkeydown = null; ouvrirIA.arret(); ouvrirEcole.arret(); ouvrirPython.arret();
  $$('.haut nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + n)); document.body.dataset.page = page = n;
  if (garde3d) { ouvrirFiche(r, onglet); lexique(); return true; }
  finirJeu(); monteur?.arret(); panneau.onclick = outils.onclick = null; taire(); bulle.hidden = true; affiche = null; if (S) S.pause = !['robots', 'cartes'].includes(n); planche.hidden = n !== 'labo'; if (n !== 'labo') $('.info-broche').hidden = true; $('#retour').hidden = true;
  if (n === 'cartes') { carte = CARTES.find(c => c.id === id) || carte; ouvrirCarte(); }
  else if (n === 'robots') { projet = r; affiche = r.id; ouvrirRobot(); ouvrirFiche(r, onglet); }
  else if (n === 'labo') { fiche.innerHTML = ''; document.title = 'Labo · L’Établi'; labo.ouvrir(id); }
  else if (n === 'ecole') { rail.innerHTML = ''; ouvrirEcole(id, onglet); }
  else if (n === 'python') { rail.innerHTML = ''; ouvrirPython(id, onglet); }
  else if (n === 'ia') { document.title = 'IA · L’Établi'; ouvrirIA(id); }
  else if (n === 'premier') { rail.innerHTML = ''; ouvrirPremier(); }
  else if (n === 'panne') { rail.innerHTML = ''; ouvrirPanne(id); }
  else if (n === 'debuter') ouvrirGuide(id);
  else if (n === 'ouverts') ouvrirOuverts();
  else ouvrirComparer();
  lexique();
}
addEventListener('hashchange', () => { if (/^#(ecole\/.|python|panne\/.)/.test(location.hash)) { aller(); return; } const garde3d = aller(), o = $('.onglets', fiche); if (garde3d || page === 'ia' && scrollY > 200) { if (o && o.getBoundingClientRect().top < 0) o.scrollIntoView(); } else if (scrollY > 200 && !location.hash.startsWith('#debuter/')) scrollTo(0, 0); });
const remplirRail = (l, actif, lien, img, sous) => { rail.innerHTML = l.map(o => `<a href="#${lien}/${o.id}"${o === actif ? ' aria-current="true"' : ''}>${img(o)}<span><b>${texteFr(o.nom)}</b><small>${texteFr(sous(o))}</small></span></a>`).join(''); const a = $('[aria-current]', rail); if (a && rail.scrollWidth > rail.clientWidth) rail.scrollLeft = a.offsetLeft - 20; };

/* ---------- cartes ---------- */
function ouvrirCarte() {
  remplirRail(CARTES, carte, 'cartes', apercu, c => c.niveau); S?.montrerCarte(carte); choisi = null; panneauCarte(); outilsCarte(); const c = carte, s = c.specs;
  document.title = `${c.nom} · L’Établi`;
  const genres = [...new Set(c.parts.flatMap(p => p.rangs || []).flatMap(r => r.pins).map(n => broche(c, n)[0]))];
  const vues = new Set(), lignes = c.parts.flatMap(p => p.rangs || []).flatMap(r => r.pins).filter(n => !vues.has(n) && vues.add(n)).map(n => [n, ...broche(c, n)]);
  fiche.innerHTML = `<section class="intro"><h2>${texteFr(c.accroche)}</h2><p>${texteFr(c.intro)}</p><p class="robot"><b>Pour un robot :</b> ${texteFr(c.robot)}</p></section>
  <dl class="specs">${[['Puce', s.mcu], ['Vitesse', s.freq], ['Programme', s.flash], ['Mémoire vive', s.ram], ['Broches', s.gpio], ['Analogique', s.ana], ['Radio', s.radio], ['Logique', s.volt], ['Prix, CHF', s.prix]].map(([a, b]) => `<div><dt>${a}</dt><dd>${texteFr(b)}</dd></div>`).join('')}</dl>
  <div class="deux"><section><h3>Ses forces</h3><ul class="plus">${c.forts.map(x => `<li>${texteFr(x)}</li>`).join('')}</ul></section><section><h3>À surveiller</h3><ul class="gare">${c.attention.map(x => `<li>${texteFr(x)}</li>`).join('')}</ul></section></div>
  <section><h3>Toutes les broches</h3><div class="filtres" role="group" aria-label="Filtrer les broches"><button type="button" aria-pressed="true" data-g="">Toutes</button>${genres.map(g => `<button type="button" aria-pressed="false" data-g="${g}"><i style="background:${GENRES[g][1]}"></i>${GENRES[g][0]}</button>`).join('')}</div>
  <ul class="broches">${lignes.map(([n, g, t]) => `<li data-g="${g}"><code style="--g:${GENRES[g][1]}">${esc(n)}</code><span>${texteFr(t)}</span></li>`).join('')}</ul></section>
  <section><h3>Premier programme</h3>${codeBloc(c.langage, c.code)}</section>`;
  $$('.filtres button', fiche).forEach(b => b.onclick = () => { $$('.filtres button', fiche).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.broches li', fiche).forEach(l => l.hidden = b.dataset.g && l.dataset.g !== b.dataset.g); });
}
const nommees = () => carte.parts.filter(p => p.nom);
function panneauCarte() {
  const p = nommees().find(p => p.id === choisi);
  panneau.innerHTML = `<header><h1>${texteFr(carte.nom)}</h1><p>${texteFr(carte.marque)}</p></header>${p ? `<div class="detail" aria-live="polite"><b>${texteFr(p.nom)}</b><p>${texteFr(p.desc)}</p></div>` : '<p class="aide">Choisis une pièce, ou passe la souris sur une broche dorée.</p>'}
  <ol class="pieces">${nommees().map(q => `<li><button type="button" data-p="${q.id}" aria-pressed="${q.id === choisi}">${texteFr(q.nom)}</button></li>`).join('')}</ol>`;
  $$('[data-p]', panneau).forEach(b => b.onclick = () => choisir(b.dataset.p === choisi ? null : b.dataset.p));
}
function choisir(id) { const f = document.activeElement?.dataset?.p; choisi = id; S?.surligner(id); const p = nommees().find(p => p.id === id); if (p && S && !!p.dessous !== (S.vueActive === 'dessous')) { S.vue(p.dessous ? 'dessous' : 'trois'); majVues(); } const y = $('.pieces', panneau)?.scrollTop; panneauCarte(); $('.pieces', panneau).scrollTop = y || 0; if (f) $(`[data-p="${f}"]`, panneau)?.focus(); }
const majVues = () => $$('[data-vue]', outils).forEach(b => b.setAttribute('aria-pressed', b.dataset.vue === S?.vueActive));
function outilsCarte() {
  outils.innerHTML = `<div role="group" aria-label="Vue">${[['trois', '3/4'], ['dessus', 'Dessus'], ['dessous', 'Dessous'], ['face', 'Face']].map(([v, t]) => `<button type="button" data-vue="${v}">${t}</button>`).join('')}</div><div role="group" aria-label="Zoom"><button type="button" data-z=".85" aria-label="Rapprocher">+</button><button type="button" data-z="1.18" aria-label="Éloigner">−</button></div>
  <div role="group" aria-label="Affichage"><button type="button" data-o="num" aria-pressed="${!!S?.etiquettes}">Numéros</button><button type="button" data-o="br" aria-pressed="false">Couleurs des broches</button><button type="button" data-o="tr" aria-pressed="false">Tourner</button></div><div class="jeux"><button type="button" class="fort" data-j="quiz">Quiz</button><button type="button" class="fort" data-j="montage">Assembler</button></div>`;
  majVues(); outils.onclick = e => { const b = e.target.closest('button'); if (!b || !S) return; const d = b.dataset; if (d.vue) { S.vue(d.vue); majVues(); } if (d.z) S.zoomer(+d.z); if (d.o) { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); if (d.o === 'num') S.etiquettes = v; if (d.o === 'br') S.points(v); if (d.o === 'tr') S.tourner(v); } if (d.j === 'quiz') lancerQuiz(); if (d.j === 'montage') lancerMontage(); };
  S?.tourner(false);
}
S?.surBroche((b, e) => { bulle.hidden = !b; if (!b) return; const [g, t] = broche(carte, b.nom); bulle.innerHTML = `<b style="--g:${GENRES[g][1]}">${texteFr(b.nom)}</b><i>${GENRES[g][0]}</i><span>${texteFr(t)}</span>`; const r = scene3d.getBoundingClientRect(); bulle.style.left = Math.min(Math.max(8, e.clientX - r.left + 14), r.width - 250) + 'px'; bulle.style.top = Math.max(8, Math.min(e.clientY - r.top + 16, r.height - 110)) + 'px'; });
S?.surPiece((id, zone) => { if (page !== 'cartes') return; if (jeu) jeu.clic(id, zone); else choisir(id); });

function finirJeu() { if (!jeu) return; jeu = null; if (S) { S.jeu = false; if (S.sujet?.pieces) { S.empreintes([]); S.sujet.g.children.forEach(o => { if (o.userData.piece) o.visible = true; }); } S.surligner(null); } outils.hidden = false; }
const quitter = () => { finirJeu(); choisi = null; panneauCarte(); };

function lancerQuiz() {
  const questions = melange(nommees()).slice(0, 6); let i = 0, justes = 0, essais = 0, aide = false, fini = false; S.jeu = true; S.surligner(null); outils.hidden = true; S.vue('trois');
  const dessine = (msg = '', cl = '') => { const q = questions[i]; panneau.innerHTML = `<header><h1>Quiz</h1><p>Question ${i + 1} sur ${questions.length}</p></header><p class="question">Où est : <b>${texteFr(q.nom)}</b> ?</p>${q.dessous ? '<p class="aide">Pense à regarder sous la carte.</p>' : ''}<p class="retour ${cl}" role="status">${texteFr(msg)}</p><div class="actions">${fini ? `<button type="button" class="fort" data-a="suite">${i + 1 < questions.length ? 'Suivante' : 'Voir le score'}</button>` : `<button type="button" data-a="aide">Un indice</button><button type="button" data-a="rep">Montre-moi</button>${q.dessous ? '<button type="button" data-a="ret">Retourner la carte</button>' : ''}`}<button type="button" data-a="fin">Quitter</button></div>`;
    panneau.onclick = e => { const a = e.target.dataset?.a; if (a === 'aide') { aide = true; dessine(q.desc); } if (a === 'rep') { aide = true; gagne(false); } if (a === 'ret') S.vue(S.vueActive === 'dessous' ? 'trois' : 'dessous'); if (a === 'fin') { panneau.onclick = null; quitter(); } if (a === 'suite') { i++; essais = 0; aide = fini = false; S.surligner(null); S.vue('trois'); i < questions.length ? dessine() : score(); } }; };
  const gagne = trouve => { const q = questions[i]; if (trouve && !essais && !aide) justes++; fini = true; if (q.dessous) S.vue('dessous'); S.surligner(q.id); dessine((trouve ? 'Oui. ' : 'La voici. ') + q.desc, trouve ? 'ok' : ''); };
  const score = () => { const k = 'quiz.' + carte.id, m = Math.max(garde.lire(k, 0), justes); garde.ecrire(k, m); panneau.innerHTML = `<header><h1>${justes} sur ${questions.length}</h1><p>Trouvées du premier coup, sans indice</p></header><p>${justes === questions.length ? 'Tu connais cette carte par cœur.' : 'Refais un tour : les questions changent.'} Meilleur score : ${m}.</p><div class="actions"><button type="button" class="fort" data-a="re">Rejouer</button><button type="button" data-a="fin">Quitter</button></div>`; panneau.onclick = e => { const a = e.target.dataset?.a; if (a) panneau.onclick = null; if (a === 're') { finirJeu(); lancerQuiz(); } if (a === 'fin') quitter(); }; };
  jeu = { clic(id) { if (fini || i >= questions.length || !id) return; if (id === questions[i].id) gagne(true); else { essais++; dessine('Non, ça c’est : ' + nommees().find(p => p.id === id).nom + '. Essaie encore.', 'non'); } } }; dessine();
}
function lancerMontage() {
  const reste = melange(nommees().filter(p => !p.dessous)), total = reste.length; let main = null, chaud = null; S.jeu = true; S.surligner(null); outils.hidden = true; S.vue('trois');
  S.sujet.g.children.forEach(o => { if (o.userData.piece && !o.userData.piece.dessous) o.visible = false; });
  const majZones = () => S.empreintes(main ? reste.map(p => p.id) : []);
  const dessine = (msg, cl = '') => { panneau.innerHTML = `<header><h1>Assembler</h1><p>${total - reste.length - (chaud ? 1 : 0)} pièces sur ${total}</p></header><p class="retour ${cl}" role="status">${texteFr(msg)}</p>${chaud ? '<div class="actions"><button type="button" class="fort" data-a="soude">Souder</button></div>' : `<ul class="bac">${reste.map(p => `<li><button type="button" data-p="${p.id}" aria-pressed="${p.id === main}">${texteFr(p.nom)}</button></li>`).join('')}</ul>`}<div class="actions"><button type="button" data-a="fin">Quitter</button></div>`; };
  panneau.onclick = e => { const d = e.target.dataset || {}; if (d.p) { main = d.p; majZones(); dessine('Clique sur son emplacement, en jaune.'); } if (d.a === 'fin') { panneau.onclick = null; quitter(); }
    if (d.a === 'soude') { reste.splice(reste.indexOf(chaud), 1); const n = chaud.nom; chaud = null; S.surligner(null); if (reste.length) dessine(n + ' : soudé. Pièce suivante ?', 'ok'); else { S.sujet.g.children.forEach(o => { if (o.userData.piece) o.visible = true; }); panneau.innerHTML = '<header><h1>Carte terminée</h1><p>Toutes les pièces sont à leur place</p></header><p>Sur une vraie carte, on commence par les pièces les plus basses et on finit par les connecteurs.</p><div class="actions"><button type="button" class="fort" data-a="fin">Terminer</button></div>'; } } };
  jeu = { clic(id, zone) { if (!main || !zone) return; const p = reste.find(p => p.id === main); if (id !== main) return dessine('Pas ici. Regarde la taille de l’empreinte.', 'non'); const q = S.sujet.pieces.find(q => q.userData.piece.id === id); q.visible = true; q.userData.chute = 30; chaud = p; main = null; S.empreintes([]); S.surligner(id); dessine('Bien placé. ' + p.desc + ' Il reste à le souder.', 'ok'); } }; dessine('Choisis une pièce dans le bac.');
}

/* ---------- robots ---------- */
const chf = n => n.toLocaleString(LOC);
function ouvrirRobot() {
  const p = projet; remplirRail(PROJETS, p, 'robots', r => `<img src="${vign[r.id] || ''}" alt="" width="110" height="85">`, r => r.niveau); montrerRobot(); document.title = `${p.nom} · L’Établi`;
  const total = p.pieces.reduce((s, [, n, x]) => s + n * x, 0), nom = garde.lire('nom', ''), monte = garde.lire('monte', []).includes(p.id), branche = garde.lire('labo', []).includes(p.id);
  panneau.innerHTML = `<header><h1>${texteFr(p.nom)}</h1><p>${texteFr(p.sous)}</p></header><div class="gestes-robot"><button type="button" data-atelier="monter">${ICONES.monter}<b>Monter</b><small>${monte ? '✓ Fait' : 'Pièce par pièce'}</small></button><a href="#labo/${p.id}">${ICONES.brancher}<b>Brancher</b><small>${branche ? '✓ Fait' : 'Fil par fil'}</small></a><button type="button" data-atelier="essai">${ICONES.essai}<b>Essayer</b><small>${p.m.servos.length ? 'Les moteurs' : 'Le radar'}</small></button></div><dl class="mini"><div><dt>Niveau</dt><dd>${p.niveau}</dd></div><div><dt>Durée</dt><dd>${p.duree}</dd></div><div><dt>Pièces</dt><dd>≈ ${chf(total)} CHF</dd></div><div><dt>Cerveau</dt><dd>${p.cerveau}</dd></div></dl><ul class="plus">${p.sait.map(x => `<li>${texteFr(x)}</li>`).join('')}</ul><p class="aide">${texteFr(p.limite)}</p>`;
  outils.innerHTML = `<label class="nom">Ton prénom<input id="nom" maxlength="24" autocomplete="off" value="${esc(nom)}"></label><div role="group" aria-label="Simulation"><button type="button" data-s="bonjour">Tu arrives</button><button type="button" data-s="inconnu">Un inconnu</button><button type="button" data-s="parle">Parle</button><button type="button" data-s="dort">Dors</button></div><div><button type="button" data-s="muet" aria-pressed="${muet}">Muet</button></div><div>${p.m.servos.length ? '<button type="button" data-s="num" aria-pressed="false">Articulations</button>' : ''}<button type="button" data-s="ecl" aria-pressed="false">Éclater</button></div>`;
  $('#nom').onchange = e => garde.ecrire('nom', e.target.value.trim());
  outils.onclick = e => { const s = e.target.dataset?.s; if (!s || !S) return; if (s === 'num' || s === 'ecl') { const v = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', v); s === 'num' ? S.numeros(v) : S.eclater(v ? .45 : 0); return; } if (s === 'muet') { muet = !muet; garde.ecrire('muet', muet); e.target.setAttribute('aria-pressed', muet); if (muet) speechSynthesis?.cancel(); return; } taire(); if (s === 'dort') { S.etat.humeur = 'dort'; S.etat.present = false; return; } S.etat.present = s !== 'inconnu'; S.etat.humeur = { bonjour: 'content', inconnu: 'mefiant', parle: 'normal' }[s]; const n = $('#nom').value.trim(); dire((s === 'bonjour' && n && p.id !== 'lueur' ? n + ' ! ' : '') + p.phrases[s]); };
}
const ico = d => `<svg viewBox="0 0 40 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONES = { monter: ico('<path d="M6 28h28M11 28V18h18v10M20 14V4m-5 5l5 5 5-5"/>'), brancher: ico('<path d="M5 26c10 0 8-16 18-16M23 5v10h6a5 5 0 000-10zM34 8h3M34 12h3"/>'), essai: ico('<path d="M6 28a14 14 0 0128 0M20 28l7-11"/><circle cx="20" cy="28" r="2.5"/>') };
function montrerRobot() { S?.tourner(false); S?.montrerRobot(projet.id); outils.hidden = false; $('#retour').hidden = true; }
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-stl],[data-voir],[data-zip],[data-vers],[data-atelier],#retour'); if (!b) return; const d = b.dataset;
  if (b.closest('#outils,#planche') || page === 'labo') return; if (b.id === 'retour') return ouvrirRobot(); if (d.atelier) { if (!monteur) return; taire(); outils.onclick = null; $('#retour').hidden = true; d.atelier === 'essai' ? monteur.essayer(projet) : monteur.monter(projet); if (scrollY > 80) scrollTo({ top: 0, behavior: 'smooth' }); return; } if (d.vers) return document.getElementById(d.vers).scrollIntoView({ behavior: 'smooth' });
  if (d.zip) { const l = [...PIECES._essai.map(x => ['0-piece-temoin.stl', x]), ...PIECES[d.zip].map(x => [`${d.zip}-${x.nom}-x${x.nb}.stl`, x])]; return enregistrer(zip(await Promise.all(l.map(async ([n, x]) => [n, await stl(await stlDe(x))]))), `${d.zip}-impression-3d.zip`); }
  const [r, i] = (d.stl || d.voir).split('/'), x = PIECES[r][i], o = await stl(await stlDe(x));
  if (d.stl) return enregistrer(new Blob([o], { type: 'model/stl' }), `${r === '_essai' ? '' : r + '-'}${x.nom}.stl`);
  if (!S) return; taire(); monteur.arret(); S.montrerPiece(o); outils.hidden = true; $('#retour').hidden = false; $('#retour').textContent = `${nomPiece(x.nom)} : revenir à ${projet.nom}`; scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- débuter ---------- */
function ouvrirGuide(id) {
  rail.innerHTML = ''; document.title = 'Guide · L’Établi';
  fiche.innerHTML = `<section class="intro"><h2>Le guide des gestes</h2><p>Les gestes pour de vrai : outils, soudure, mesures, impression. Pour comprendre l’électronique pas à pas, commence par <a href="#ecole">l’École</a>.</p><nav class="sommaire" aria-label="Dans ce guide">${GUIDE.map(([i, t]) => `<button type="button" data-vers="g-${i}">${t}</button>`).join('')}<button type="button" data-vers="g-lexique">Lexique</button></nav></section>
  ${GUIDE.map(([i, t, h, c]) => `<section class="lecon" id="g-${i}"><h3>${t}</h3>${ILLUSTRATIONS[i]?.avant || ''}${typo(ILLUSTRATIONS[i]?.sansTable ? h.replace(/<div class="defile"><table>.*?<\/table><\/div>/s, '') : h)}${ILLUSTRATIONS[i]?.apres || ''}${c ? codeBloc(c.titre, c.code) : ''}${i === 'servo' ? calcul() : ''}${i === 'imprimer' ? '<p class="actions"><button type="button" class="fort" data-stl="_essai/0">Télécharger la pièce témoin</button></p>' : ''}</section>`).join('')}
  <section id="g-lexique"><h3>Lexique</h3><dl class="lexique">${Object.entries(MOTS).sort((a, b) => a[0].localeCompare(b[0], LANGUE)).map(([a, b]) => `<div><dt>${a[0].toUpperCase() + a.slice(1)}</dt><dd>${texteFr(b)}</dd></div>`).join('')}</dl></section>`;
  const f = $('#calcul'), maj = () => { const g = +f.g.value, cm = +f.cm.value, q = g * cm / 1000, k = marge(f.mo.value, q), [cl, a] = avis(k); $('#vg').textContent = g + ' g'; $('#vcm').textContent = cm + ' cm'; $('#res').innerHTML = `Effort : <b>${q.toFixed(1).replace('.', VIR)} kg·cm</b>. Le ${f.mo.value} peut en faire ${MODELES[f.mo.value].couple.toString().replace('.', VIR)}. Marge <b class="${cl}">× ${k.toFixed(1).replace('.', VIR)}</b>, ${a}.`; }; f.oninput = maj; f.onsubmit = e => e.preventDefault(); maj(); brancherGuide(fiche, garde);
  if (id) requestAnimationFrame(() => document.getElementById('g-' + id)?.scrollIntoView());
}
const typo = h => h.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(V|A|W|mm²?|cm|kg|g|°C|Ω)\b)/g, '$1\u00a0');
const calcul = () => `<h4>Quel servo pour ton bras ?</h4><p>Multiplie le poids à porter par sa distance à l’axe. Le servo doit pouvoir faire au moins le double.</p><form id="calcul"><label>Poids à porter <output id="vg"></output><input type="range" name="g" min="10" max="1000" step="10" value="150"></label><label>Distance à l’axe <output id="vcm"></output><input type="range" name="cm" min="1" max="40" value="20"></label><label>Servo <select name="mo">${Object.keys(MODELES).map(m => `<option${m === 'MG996R' ? ' selected' : ''}>${m}</option>`).join('')}</select></label><p id="res" role="status"></p></form>
  <div class="defile"><table><thead><tr><th>Servo</th><th>Couple, kg·cm</th><th>Tension</th><th>Courant bloqué</th><th>Poids</th><th>Pour quoi</th></tr></thead><tbody>${Object.entries(MODELES).map(([k, v]) => `<tr><td>${k}</td><td>${String(v.couple).replace('.', VIR)}</td><td>${texteFr(v.volt)}</td><td>≈ ${String(v.pointe).replace('.', VIR)} A</td><td>${v.poids} g</td><td>${v.usage}<small>${texteFr(v.note)}</small></td></tr>`).join('')}</tbody></table></div><p class="aide">Valeurs annoncées par les vendeurs, arrondies. Les copies font souvent moins.</p>`;
function ouvrirOuverts() {
  rail.innerHTML = ''; document.title = 'Projets ouverts · L’Établi'; const n = OUVERTS.reduce((s, g) => s + g[1].length, 0);
  fiche.innerHTML = `<section class="intro"><h2>${n} projets ouverts à suivre</h2><p>Des robots que d’autres construisent et partagent en ce moment. Leurs plans leur appartiennent : lis la licence avant de copier ou de vendre.</p><p class="aide">Dates, licences et prix relevés le 28 décembre 2026. Les prix sont ceux annoncés par les auteurs, souvent sans l’imprimante ni les frais de port.</p></section>${OUVERTS.map(([g, l]) => `<section><h3>${g}</h3><div class="defile"><table class="ouverts"><thead><tr><th>Projet</th><th>Ce que c’est</th><th>Coût annoncé</th><th>Niveau</th><th>Mis à jour</th><th>Licence</th></tr></thead><tbody>${l.map(([a, b, c, d, e, u, k]) => `<tr><td><a href="${u}" target="_blank" rel="noopener">${esc(a)}</a></td><td>${texteFr(b)}</td><td>${texteFr(c)}</td><td>${k}</td><td>${d.slice(5)}.${d.slice(0, 4)}</td><td>${esc(e)}</td></tr>`).join('')}</tbody></table></div></section>`).join('')}`;
}

/* ---------- lexique au clic ---------- */
const carteMot = $('#mot'), motifs = Object.keys(MOTS).sort((a, b) => b.length - a.length), reMot = new RegExp(`(?<![\\p{L}\\d])(${motifs.map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(s?)(?![\\p{L}\\d])`, 'iu'), cleMot = w => motifs.find(m => m.toLowerCase() === w.toLowerCase());
function lexique() {
  carteMot.hidden = true; if (!['robots', 'cartes', 'debuter', 'ia', 'ecole', 'premier', 'panne'].includes(page)) return;
  for (const sec of $$('section:not(#g-lexique)', fiche)) { const vus = new Set(), w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, n => n.parentElement.closest('a,button,code,pre,h2,h3,h4,svg,thead,form,label,small,summary,nav,textarea,.exo') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT), l = []; while (w.nextNode()) l.push(w.currentNode);
    for (let n of l) for (let k = 0; k < 4 && n; k++) { const m = reMot.exec(n.data); if (!m) break; const c = cleMot(m[1]), suite = n.splitText(m.index), reste = suite.splitText(m[0].length); if (!vus.has(c)) { vus.add(c); const b = document.createElement('button'); b.type = 'button'; b.className = 'mot'; b.dataset.mot = c; b.textContent = m[0]; suite.replaceWith(b); } n = reste; } }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-mot]'); if (!b) { if (!e.target.closest('#mot')) carteMot.hidden = true; return; } const c = b.dataset.mot; carteMot.innerHTML = `<b>${c[0].toUpperCase() + c.slice(1)}</b><p>${texteFr(MOTS[c])}</p>`; carteMot.hidden = false; const r = b.getBoundingClientRect(), w = carteMot.offsetWidth; carteMot.style.left = Math.max(8, Math.min(r.left, document.documentElement.clientWidth - w - 8)) + scrollX + 'px'; carteMot.style.top = r.bottom + scrollY + 8 + 'px'; });
addEventListener('keydown', e => { if (e.key === 'Escape') carteMot.hidden = true; });
let fin = 0;
function taire() { clearTimeout(fin); window.speechSynthesis?.cancel(); dit.hidden = true; if (S?.etat) S.etat.parle = false; }
function dire(t) {
  dit.textContent = t; dit.hidden = false; S.etat.parle = true; const e = S.etat; const stop = () => { clearTimeout(fin); e.parle = false; fin = setTimeout(() => dit.hidden = true, 1800); }; fin = setTimeout(stop, 1200 + t.length * 75);
  if (muet || !window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(t); u.lang = VOIX; u.voice = voix(); u.pitch = { lueur: .9, bouille: 1.2, luma: 1.1, roulo: 1.4, pince: .7, quatro: 1.6 }[projet.id]; u.rate = 1.03; u.onend = () => e === S.etat && e.parle && dit.textContent === t && stop(); speechSynthesis.speak(u);
}

/* ---------- comparer ---------- */
function ouvrirComparer() {
  rail.innerHTML = ''; document.title = 'Comparer · L’Établi'; const cols = [['mcu', 'Puce'], ['freq', 'Vitesse'], ['flash', 'Programme'], ['ram', 'Mémoire'], ['gpio', 'Broches'], ['ana', 'Analogique'], ['radio', 'Radio'], ['volt', 'Logique'], ['prix', 'Prix, CHF']];
  fiche.innerHTML = `<section class="intro"><h2>Quelle carte pour quoi faire ?</h2></section><div class="choix">${[['Bouger, éclairer, mesurer', 'esp32', 'Elle démarre en une seconde, sans système à gérer. C’est elle qui tient les moteurs.'], ['Voir, écouter, parler', 'pi5', 'La vision et la voix demandent un vrai ordinateur.'], ['Apprendre sans rien casser', 'uno', 'Du 5 V, des connecteurs solides, un tutoriel pour chaque question.']].map(([t, id, d]) => { const c = CARTES.find(c => c.id === id); return `<a href="#cartes/${id}">${apercu(c)}<span>${t}</span><b>${texteFr(c.nom)}</b><p>${d}</p></a>`; }).join('')}</div>
  <p class="robot">Un robot qui parle et qui bouge utilise les deux premières : le Raspberry Pi pense, l’ESP32 agit. Si le Pi se bloque, l’ESP32 peut encore freiner.</p>
  <div class="defile"><table class="comp"><thead><tr><th>Carte</th>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${CARTES.map(c => `<tr><th><a href="#cartes/${c.id}">${texteFr(c.nom)}</a></th>${cols.map(k => `<td>${texteFr(c.specs[k[0]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="aide">Prix estimés. Jamais de 5 V sur une broche d’une carte en 3,3 V.</p>`;
}
/* ---------- langue ---------- */
const choixLangue = $('#langue'); choixLangue.innerHTML = LANGUES.map(([c, n]) => `<option value="${c}"${c === LANGUE ? ' selected' : ''}>${n}</option>`).join('');
choixLangue.onchange = () => { garde.ecrire('langue', choixLangue.value); const u = new URL(location.href); u.searchParams.delete('lang'); if (u.href === location.href) location.reload(); else location.replace(u); };
/* ---------- mode sombre, sons, mascotte ---------- */
const bSon = $('#b-son'), bTheme = $('#b-theme'), prefere = matchMedia('(prefers-color-scheme:dark)');
const theme = () => { const t = garde.lire('theme', null) || (prefere.matches ? 'sombre' : 'clair'); document.documentElement.dataset.theme = t; bTheme.setAttribute('aria-pressed', t === 'sombre'); }; theme(); prefere.addEventListener('change', theme);
bTheme.onclick = () => { garde.ecrire('theme', document.documentElement.dataset.theme === 'sombre' ? 'clair' : 'sombre'); theme(); };
bSon.setAttribute('aria-pressed', sonActif()); bSon.onclick = () => { changeSon(!sonActif()); bSon.setAttribute('aria-pressed', sonActif()); son('ok'); };
monterMascotte();
aller();
window.__etabli = { S, labo, monteur, aller };
