// Neuf robots de plus. Même forme que projets.js, avec le dossier de montage joint (m).
import { MUSCLES } from './projets.js';
const c = s => s.trim();
export const PROJETS9 = [
{
  id: 'pousse', nom: 'Pousse', sous: 'Le pot de fleurs qui a des humeurs', niveau: 'Débutant', duree: '1 à 2 week-ends', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Fait la tête quand la terre est sèche', 'Se tourne vers toi et agite une feuille', 'Mesure la lumière et l’humidité'],
  limite: 'Le capteur mesure une tendance, pas une valeur exacte : chaque terre demande son réglage.', pourquoi: 'Un premier servo, un premier écran, deux capteurs. Et une plante qui survit.',
  phrases: { bonjour: 'Oh, de l’eau ? Non ? Bon, bonjour quand même.', inconnu: 'Bonjour. On ne touche pas les feuilles.', parle: 'Je suis Pousse. Ma terre est à quarante pour cent. J’ai connu mieux.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Capteur d’humidité capacitif', 1, 4], ['Capteur de lumière BH1750', 1, 4], ['Écran OLED 1,3 pouce SH1106, I²C', 1, 9], ['Servo SG90', 2, 4], ['Alimentation 5 V, 2 A', 1, 10], ['Cache-pot, visserie, fils', 1, 12]],
  cablage: [['Capteur d’humidité, AOUT', 'ESP32 D34', 'Alimenté en 3V3, pas en 5 V'], ['Écran et BH1750, SDA', 'ESP32 D21', 'Les deux sur le même bus'], ['Écran et BH1750, SCL', 'ESP32 D22', ''], ['Servo du socle', 'ESP32 D18', 'Alimenté par le 5 V'], ['Servo de la feuille', 'ESP32 D19', ''], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Lire la terre', 'Note la valeur dans l’air, puis dans un verre d’eau.', 'les deux valeurs sont bien séparées'], ['Dessiner un visage', 'Trois humeurs : content, assoiffé, endormi.', 'l’humeur change quand tu sors le capteur de la terre'], ['Bouger', 'Ajoute la feuille, puis le socle tournant.', 'la feuille s’agite deux fois, puis se tait'], ['Vivre une semaine', 'Note quand elle réclame, et ajuste le seuil.', 'elle réclame la veille du jour où la terre serait vraiment sèche']],
  codes: [['Programme complet, ESP32', c(`
// Bibliothèques : ESP32Servo, U8g2
#include <Wire.h>
#include <U8g2lib.h>
#include <ESP32Servo.h>

const int TERRE = 34;
const int SEC = 2800, MOUILLE = 1300;       // à remplacer par TES deux mesures
U8G2_SH1106_128X64_NONAME_F_HW_I2C ecran(U8G2_R0, U8X8_PIN_NONE);
Servo socle, feuille;
unsigned long dernier = 0;

void visage(int humidite) {
  ecran.clearBuffer();
  bool cligne = millis() % 4000 < 150;
  for (int x : {40, 88}) {
    if (cligne) ecran.drawBox(x - 8, 27, 16, 3);
    else        ecran.drawRBox(x - 8, 16, 16, 24, 7);
  }
  if (humidite < 30) ecran.drawLine(54, 58, 74, 52);     // bouche de travers
  else               ecran.drawRBox(52, 50, 24, 5, 2);
  ecran.sendBuffer();
}

void agiter() {
  for (int i = 0; i < 2; i++) {
    feuille.write(120); delay(250);
    feuille.write(70);  delay(250);
  }
}

void setup() {
  Wire.begin(21, 22);
  ecran.begin();
  socle.attach(18, 500, 2400);
  feuille.attach(19, 500, 2400);
  socle.write(90);
  feuille.write(70);
}

void loop() {
  long somme = 0;
  for (int i = 0; i < 16; i++) somme += analogRead(TERRE);
  int humidite = constrain(map(somme / 16, SEC, MOUILLE, 0, 100), 0, 100);
  visage(humidite);
  if (humidite < 30 && millis() - dernier > 600000UL) {  // au plus toutes les 10 minutes
    dernier = millis();
    agiter();
  }
  delay(50);
}`)]],
  m: { dims: [['Cache-pot', 'Ø 150 × 130 mm', 'Le vrai pot reste dedans, avec sa soucoupe'], ['Façade', '33 × 18 mm d’ouverture', 'Pour un écran 1,3 pouce'], ['Socle tournant', 'Roulement plat Ø 100 mm', 'Le pot plein pèse plus d’un kilo : le servo ne le porte pas'], ['Feuille', '80 mm, 5 g', 'Feutre ou PLA fin']],
    servos: [['Socle', 'SG90', 'ESP32 D18', 60, 90, 120, null, 'Gestes lents : le pot est lourd à lancer'], ['Feuille', 'SG90', 'ESP32 D19', 60, 70, 130, [[5, 8]], '']],
    alim: [['ESP32 et écran', 5, .12, .5], ['Deux SG90', 5, .2, 1.4]],
    schema: [['Alimentation 5 V, 2 A'], ['Humidité', 'Lumière BH1750', 'ESP32'], ['Écran OLED', 'Servo socle', 'Servo feuille']], liens: '00-12p 00-21p 00-22p 10-12s 11-12d 12-20d 12-21s 12-22s',
    montage: [['Isoler l’électronique', '1 h', ['Vernis la tranche et le haut du capteur : seule la lame va dans la terre.', 'Place toute l’électronique en façade, au-dessus du niveau de l’eau.', 'Fais faire une boucle vers le bas à chaque fil, pour que les gouttes tombent avant la carte.']], ['Le visage', '2 h', ['Découpe la fenêtre, colle l’écran avec deux points de colle chaude sur les bords.', 'Range l’ESP32 derrière, prise USB accessible.']], ['Le socle', '2 h', ['Visse le roulement plat entre deux disques.', 'Fixe le servo au disque fixe et relie-le au disque mobile par une biellette, pas en direct.']]],
    reglages: ['Mesure SEC dans l’air et MOUILLE dans l’eau, lame enfoncée jusqu’au trait.', 'Seuil : 30 % pour un ficus, 10 % pour un cactus.'],
    pannes: [['La valeur ne change pas', 'Le capteur est alimenté en 5 V, ou branché sur une broche ADC2 avec le Wi-Fi.'], ['L’écran affiche de la neige', 'Ton écran est un SSD1306 : change la ligne U8G2.']] },
},
{
  id: 'filou', nom: 'Filou', sous: 'Le suiveur de ligne', niveau: 'Débutant', duree: '2 week-ends', cerveau: 'Arduino Nano', carte: 'nano',
  sait: ['Suit une ligne noire de 19 mm', 'Corrige sa trajectoire cent fois par seconde', 'S’arrête s’il perd la piste'],
  limite: 'Il ne connaît que sa ligne : pas de voix ni de caméra.', pourquoi: 'La meilleure école pour comprendre un réglage automatique, le fameux PID, qui sert ensuite partout.',
  phrases: { bonjour: 'Pas le temps, je suis une ligne !', inconnu: 'Attention à tes pieds.', parle: 'Je suis Filou. Donne-moi du ruban noir et je fais le tour de la maison.' },
  pieces: [['Arduino Nano', 1, 12], ['Barrette de 5 capteurs infrarouges analogiques', 1, 8], ['Moteurs N20 à réducteur 6 V, 300 tours/min', 2, 7], ['Pilote de moteurs TB6612FNG', 1, 8], ['Roues 32 à 43 mm et bille folle', 1, 8], ['Coffret de 4 piles AA rechargeables', 1, 16], ['Plaque, interrupteur, fils', 1, 10]],
  cablage: [['Capteurs 1 à 5', 'Nano A0 à A4', 'De gauche à droite'], ['TB6612, PWMA, AIN1, AIN2', 'Nano D5, D4, D7', 'Moteur gauche'], ['TB6612, PWMB, BIN1, BIN2', 'Nano D6, D8, D9', 'Moteur droit'], ['TB6612, STBY', 'Nano D10', ''], ['TB6612, VM', 'Piles, + après l’interrupteur', ''], ['TB6612, VCC et capteurs', 'Nano 5V', ''], ['Piles, +', 'Nano 5V', 'Quatre accus AA donnent 4,8 V. Jamais avec des piles alcalines, qui en donnent 6']],
  etapes: [['Voir la ligne', 'Affiche les cinq valeurs dans le moniteur série.', 'le blanc et le noir donnent des valeurs nettement différentes'], ['Rouler droit', 'Teste chaque moteur, puis les deux.', 'il avance d’un mètre sans dévier de plus de 10 cm'], ['Suivre doucement', 'Règle KP seul, à petite vitesse.', 'il fait un tour, même en zigzag'], ['Lisser', 'Ajoute KD jusqu’à ce que le zigzag disparaisse.', 'trois tours de suite sans sortir'], ['Accélérer', 'Monte la vitesse par paliers de 10.', 'tu connais ton meilleur temps au tour']],
  codes: [['Suivi de ligne, Nano', c(`
// Aucune bibliothèque. Ligne noire sur sol clair.
const int CAPTEUR[5] = {A0, A1, A2, A3, A4};
const int PWM_G = 5, G1 = 4, G2 = 7, PWM_D = 6, D1_ = 8, D2_ = 9, STBY = 10;
const bool NOIR_HAUT = true;      // false si TES capteurs donnent moins sur le noir
float KP = 0.06, KD = 0.6;
int VITESSE = 90;
int mini[5], maxi[5];
int avant = 0;
unsigned long perdu = 0;

void moteur(int pwm, int a, int b, int v) {
  v = constrain(v, -255, 255);
  digitalWrite(a, v > 0);
  digitalWrite(b, v < 0);
  analogWrite(pwm, abs(v));
}

void setup() {
  for (int p : {PWM_G, G1, G2, PWM_D, D1_, D2_, STBY, LED_BUILTIN}) pinMode(p, OUTPUT);
  for (int i = 0; i < 5; i++) { mini[i] = 1023; maxi[i] = 0; }
  digitalWrite(LED_BUILTIN, HIGH);           // passe la ligne sous les capteurs pendant 5 s
  while (millis() < 5000) {
    for (int i = 0; i < 5; i++) {
      int v = analogRead(CAPTEUR[i]);
      mini[i] = min(mini[i], v);
      maxi[i] = max(maxi[i], v);
    }
  }
  digitalWrite(LED_BUILTIN, LOW);
  delay(2000);
  digitalWrite(STBY, HIGH);
}

void loop() {
  long somme = 0, poids = 0;
  for (int i = 0; i < 5; i++) {
    int plage = max(maxi[i] - mini[i], 1);
    int v = constrain((long)(analogRead(CAPTEUR[i]) - mini[i]) * 1000 / plage, 0, 1000);
    if (!NOIR_HAUT) v = 1000 - v;
    if (v > 200) { poids += (long)v * (i - 2) * 1000; somme += v; }
  }
  int erreur = somme ? poids / somme : (avant > 0 ? 2500 : -2500);   // -2000 à gauche, +2000 à droite
  if (somme) perdu = millis();
  if (millis() - perdu > 800) {              // ligne perdue : on s'arrête
    moteur(PWM_G, G1, G2, 0);
    moteur(PWM_D, D1_, D2_, 0);
    return;
  }
  int correction = KP * erreur + KD * (erreur - avant);
  avant = erreur;
  moteur(PWM_G, G1, G2, VITESSE + correction);
  moteur(PWM_D, D1_, D2_, VITESSE - correction);
  delay(10);
}`)]],
  m: { dims: [['Châssis', '120 × 90 × 3 mm', 'PLA ou contreplaqué'], ['Barrette de capteurs', 'À 3 à 5 mm du sol', '60 à 80 mm devant l’axe des roues'], ['Bille folle', 'Sous la barrette', 'Garde la hauteur constante'], ['Piste', 'Ruban noir mat de 19 mm', 'Virages de 15 cm de rayon au moins']],
    servos: [['Roue gauche', 'N20, 6 V', 'TB6612, A', '', '', '', null, ''], ['Roue droite', 'N20, 6 V', 'TB6612, B', '', '', '', null, 'Montée en miroir']],
    alim: [['Deux moteurs N20', 4.8, .3, 1.6], ['Nano et capteurs', 4.8, .1, .15]],
    schema: [['4 accus AA, 4,8 V', 'Interrupteur'], ['5 capteurs infrarouges', 'Arduino Nano'], ['TB6612'], ['Moteur gauche', 'Moteur droit']], liens: '00-01p 01-11p 01-20p 10-11s 11-20s 20-30p 20-31p',
    montage: [['Le châssis', '2 h', ['Visse les moteurs avec leurs brides, axes alignés.', 'Fixe la barrette avec deux vis réglables en hauteur.', 'Place les piles sur l’axe des roues : plus de poids, plus d’adhérence.']], ['Le câblage', '3 h', ['Soude les fils des moteurs, puis le TB6612 sur une plaque.', 'Ajoute un condensateur de 470 µF entre + et − près du pilote.', 'Vérifie au multimètre qu’il n’y a pas de court-circuit avant de mettre les piles.']], ['Le calibrage', '10 min', ['À l’allumage, glisse le robot de gauche à droite sur la ligne tant que la LED est allumée.']]],
    reglages: ['KP trop petit : il sort dans les virages. Trop grand : il zigzague.', 'KD vaut souvent 5 à 15 fois KP.', 'Recalibre quand la lumière change.'],
    pannes: [['Il tourne à l’opposé de la ligne', 'Inverse les deux moteurs, ou le signe de la correction.'], ['Il se relance tout seul', 'Les accus faiblissent et le Nano redémarre.']] },
},
{
  id: 'plume', nom: 'Plume', sous: 'Le bras qui dessine', niveau: 'Débutant', duree: '1 week-end', cerveau: 'Raspberry Pi Pico', carte: 'pico',
  sait: ['Trace des formes et des lettres', 'Lève et pose son stylo', 'Se construit avec des bâtonnets et de la colle'],
  limite: 'Le trait tremble un peu : c’est le charme des petits servos.', pourquoi: 'Deux servos et un peu de trigonométrie : tu comprendras ensuite tous les bras robots.',
  phrases: { bonjour: 'Assieds-toi, je te fais un portrait. Enfin, un carré.', inconnu: 'Un nouveau modèle ! Ne bouge plus.', parle: 'Je suis Plume. Mon trait tremble, mais c’est un style.' },
  pieces: [['Raspberry Pi Pico', 1, 6], ['Servos SG90', 3, 4], ['Alimentation 5 V, 2 A', 1, 10], ['Bâtonnets, pince à linge, colle, stylo', 1, 6], ['Fils et plaque d’essai', 1, 8]],
  cablage: [['Servo épaule', 'Pico GP15', ''], ['Servo coude', 'Pico GP14', ''], ['Servo stylo', 'Pico GP13', ''], ['Servos, rouge', 'Alimentation 5 V', 'Pas la broche 3V3'], ['Servos, brun', 'GND commun avec le Pico', '']],
  etapes: [['Bouger un servo', 'Envoie 90° aux trois servos.', 'ils se centrent sans grincer'], ['Construire le bras', 'Colle les bâtonnets, 80 mm entre les axes.', 'le stylo touche la feuille sans la rayer'], ['Tracer un carré', 'Lance le programme d’exemple.', 'le carré se referme à moins de 5 mm'], ['Dessiner', 'Ajoute tes propres listes de points.', 'quelqu’un reconnaît ton dessin']],
  codes: [['Tracer un carré, MicroPython', c(`
# Bras à deux segments. Origine à l'épaule, x vers la droite, y devant, en mm.
from machine import Pin, PWM
from math import acos, atan2, cos, degrees, hypot, sin
from time import sleep_ms

A, B = 80, 80                     # longueurs : mesure les tiennes
DECALE_1, DECALE_2 = 0, 0         # corrections en degrés, à régler
HAUT, BAS = 60, 90                # angles du servo du stylo

def servo(broche):
    p = PWM(Pin(broche))
    p.freq(50)
    return p

epaule, coude, stylo = servo(15), servo(14), servo(13)

def angle(p, a):
    a = max(0, min(180, a))
    p.duty_ns(int((500 + a * 2000 / 180) * 1000))

def viser(x, y):
    d = hypot(x, y)
    c = (d * d - A * A - B * B) / (2 * A * B)
    if not -1 <= c <= 1:
        raise ValueError("Hors de portée")
    pli = acos(c)
    base = atan2(y, x) + atan2(B * sin(pli), A + B * cos(pli))
    angle(epaule, degrees(base) + DECALE_1)
    angle(coude, 180 - degrees(pli) + DECALE_2)

def ligne(x0, y0, x1, y1):
    n = max(1, int(hypot(x1 - x0, y1 - y0)))
    for i in range(n + 1):
        viser(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)
        sleep_ms(15)

def tracer(points):
    angle(stylo, HAUT)
    sleep_ms(300)
    viser(*points[0])
    sleep_ms(500)
    angle(stylo, BAS)
    sleep_ms(300)
    for p, q in zip(points, points[1:]):
        ligne(*p, *q)
    angle(stylo, HAUT)

tracer([(-25, 75), (25, 75), (25, 125), (-25, 125), (-25, 75)])`)]],
  m: { dims: [['Bras et avant-bras', '80 mm entre axes', 'Bâtonnets doublés et collés, ou PLA de 4 mm'], ['Socle', '100 × 100 × 30 mm', 'Bois, fixé à la planche à dessin'], ['Zone de dessin', '50 × 50 mm, centrée à 100 mm devant l’épaule', 'Au bord, la précision baisse']],
    servos: [['Épaule', 'SG90', 'GP15', 20, 90, 170, null, 'Bouge à plat, sans porter'], ['Coude', 'SG90', 'GP14', 20, 90, 170, null, ''], ['Stylo', 'SG90', 'GP13', 60, 90, 90, [[12, 3]], 'Soulève seulement la pointe']],
    alim: [['Trois SG90', 5, .3, 2.1], ['Pico', 5, .03, .1]],
    schema: [['Alimentation 5 V, 2 A'], ['Raspberry Pi Pico'], ['Servo épaule', 'Servo coude', 'Servo stylo']], liens: '00-10p 00-20p 00-21p 00-22p 10-20s 10-21s 10-22s',
    montage: [['Centrer', '15 min', ['Lance un programme qui met les trois servos à 90°.', 'Pose les palonniers seulement à ce moment-là.']], ['Coller le bras', '2 h', ['Épaule à 90° : le bras pointe droit devant. Coude à 90° : l’avant-bras part vers la droite, à angle droit.', 'Colle à la colle chaude, vérifie, puis renforce à l’époxy.', 'Ajoute une bille ou un feutre sous le coude, pour qu’il glisse sur la planche.']], ['Le stylo', '1 h', ['Glisse le feutre dans le trou du bout et bloque-le avec la vis. En bâtonnets, une pince à linge fait l’affaire. Le servo pousse sur le papier pour la soulever.', 'Un feutre fin demande moins de pression qu’un stylo à bille.']]],
    reglages: ['Trace une grille de points, mesure les écarts, puis corrige DECALE_1 et DECALE_2.', 'Approche toujours un point du même côté : le jeu des pignons se voit moins.'],
    pannes: [['Le dessin est en miroir', 'Le coude est monté à l’envers : retourne le servo ou inverse son angle.'], ['Traits en escalier', 'Augmente la pause entre deux points et resserre les palonniers.']],
    refs: [['BrachioGraph, le traceur à 14 €', 'https://github.com/evildmp/BrachioGraph']] },
},
{
  id: 'vigie', nom: 'Vigie', sous: 'La caméra qui te suit du regard', niveau: 'Intermédiaire', duree: '2 week-ends', cerveau: 'Raspberry Pi 5', carte: 'pi5',
  sait: ['Suit ton visage de gauche à droite et de haut en bas', 'Sert de caméra de visioconférence qui te garde au centre', 'Prépare toute la vision de Luma'],
  limite: 'Elle suit le plus grand visage, donc la personne la plus proche.', pourquoi: 'La vision sans la mécanique : deux petits servos suffisent pour apprendre à suivre sans trembler.',
  phrases: { bonjour: 'Visage trouvé. C’est toi.', inconnu: 'Visage trouvé. Je ne le connais pas.', parle: 'Je suis Vigie. Je tourne la tête, donc je suis.' },
  pieces: [['Raspberry Pi 5, 4 Go (si tu ne l’as pas déjà)', 1, 115], ['Alimentation 27 W, ventilateur, microSD', 1, 36], ['Caméra Raspberry Pi Module 3 et nappe pour Pi 5', 1, 34], ['Support pan-tilt avec deux MG90S', 1, 18], ['Pilote de servos PCA9685', 1, 9], ['Alimentation 5 V, 3 A pour les servos', 1, 12]],
  cablage: [['Caméra', 'Connecteur CAM/DISP du Pi 5', 'Pi éteint, contacts du bon côté'], ['PCA9685, SDA et SCL', 'GPIO2 et GPIO3', ''], ['PCA9685, VCC', '3V3 du Pi', ''], ['PCA9685, V+', 'Alimentation des servos', ''], ['Servo gauche-droite', 'PCA9685, sortie 0', ''], ['Servo haut-bas', 'PCA9685, sortie 1', ''], ['Masse des servos', 'GND du Pi', '']],
  etapes: [['Voir', 'Installe picamera2 et enregistre une image.', 'l’image est nette à un mètre'], ['Trouver un visage', 'Dessine un rectangle autour.', 'il suit ton visage dix fois par seconde au moins'], ['Bouger', 'Fais balayer les deux servos lentement.', 'la nappe ne tire dans aucune position'], ['Suivre', 'Relie les deux et règle le gain.', 'tu marches, elle suit, tu t’arrêtes, elle s’arrête sans osciller']],
  codes: [['Suivre un visage, Raspberry Pi', c(`
# Dans un environnement créé avec : python3 -m venv --system-site-packages env
# pip install adafruit-circuitpython-servokit
# Modèle YuNet : dépôt opencv_zoo, renommé yunet.onnx
import time
import cv2
from adafruit_servokit import ServoKit
from picamera2 import Picamera2

GAIN, ZONE_MORTE = 5.0, 0.05
SENS_X, SENS_Y = 1, 1                # passe à -1 si elle fuit ton visage

servos = ServoKit(channels=16)
detecteur = cv2.FaceDetectorYN.create("yunet.onnx", "", (640, 480), 0.8)
camera = Picamera2()
camera.configure(camera.create_preview_configuration({"format": "RGB888", "size": (640, 480)}))
camera.start()

pan, tilt, vu = 90.0, 90.0, time.time()
while True:
    _, visages = detecteur.detect(camera.capture_array())
    if visages is not None:
        x, y, l, h = max(visages, key=lambda f: f[2] * f[3])[:4]
        ex = 0.5 - (x + l / 2) / 640
        ey = (y + h / 2) / 480 - 0.5
        if abs(ex) > ZONE_MORTE:
            pan += SENS_X * GAIN * ex
        if abs(ey) > ZONE_MORTE:
            tilt += SENS_Y * GAIN * ey
        vu = time.time()
    elif time.time() - vu > 5:       # plus personne : retour au centre
        pan += (90 - pan) * 0.05
        tilt += (90 - tilt) * 0.05
    pan, tilt = min(max(pan, 10), 170), min(max(tilt, 50), 130)
    servos.servo[0].angle = float(pan)
    servos.servo[1].angle = float(tilt)`)]],
  m: { dims: [['Socle', '100 × 80 × 40 mm', 'Lesté, ou vissé sur un trépied'], ['Étrier', '45 × 50 mm', 'Fourni avec le support'], ['Support de caméra', '25 × 24 mm, trous M2', 'Entraxe 21 × 12,5 mm']],
    servos: [['Gauche-droite', 'MG90S', 'PCA9685, 0', 10, 90, 170, null, ''], ['Haut-bas', 'MG90S', 'PCA9685, 1', 50, 90, 130, [[40, 4]], '']],
    alim: [['Raspberry Pi 5 et caméra', 5, 1.6, 5], ['Deux MG90S (alimentation séparée)', 5, .3, 1.6]],
    schema: [['Alimentation Pi, 27 W', 'Alimentation 5 V, 3 A'], ['Caméra', 'Raspberry Pi 5'], ['PCA9685'], ['Servo gauche-droite', 'Servo haut-bas']], liens: '00-11p 01-20p 10-11d 11-20d 20-30s 20-31s',
    montage: [['Le support', '1 h', ['Centre les servos, puis assemble l’étrier.', 'Visse la caméra avec des vis M2 et des rondelles en nylon.']], ['La nappe', '30 min', ['Fais une grande boucle souple derrière la caméra.', 'Soulève le loquet, glisse la nappe à fond, referme : elle ne doit plus bouger.']]],
    reglages: ['GAIN trop grand : elle oscille. Trop petit : elle traîne.', 'La lumière dans le dos l’aveugle : éclaire ton visage.'],
    pannes: [['Aucune caméra détectée', 'Nappe à l’envers, ou modèle prévu pour le Pi 4.'], ['Elle fuit ton visage', 'Passe SENS_X ou SENS_Y à −1.']] },
},
{
  id: 'mirette', nom: 'Mirette', sous: 'Les yeux animatroniques', niveau: 'Intermédiaire', duree: '3 week-ends', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Bouge les yeux, cligne et plisse les paupières', 'Montre la surprise, le doute et le sommeil', 'Suit un visage, reliée à Vigie'],
  limite: 'Des yeux sans visage troublent un peu : prévois un masque.', pourquoi: 'Le regard fait la moitié du caractère d’un robot. Six petits servos suffisent.',
  phrases: { bonjour: 'Je te vois. Et je suis contente de te voir.', inconnu: 'Hmm. Je te garde à l’œil.', parle: 'Je suis Mirette. Tout passe par les paupières.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Servos MG90S', 6, 7], ['Pilote de servos PCA9685', 1, 9], ['Alimentation 5 V, 5 A', 1, 15], ['Rotules M2, tringles, visserie', 1, 14], ['Globes de 32 mm : billes peintes ou impression', 1, 8]],
  cablage: [['PCA9685, SDA et SCL', 'ESP32 D21 et D22', ''], ['PCA9685, VCC', 'ESP32 3V3', ''], ['PCA9685, V+', 'Alimentation 5 V', ''], ['Servos 0 à 5', 'PCA9685, sorties 0 à 5', 'Horizontal, vertical, puis quatre paupières'], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Un œil mobile', 'Monte un globe sur sa rotule et ses deux tringles.', 'il bouge dans toutes les directions sans coincer'], ['Les deux yeux', 'Relie-les pour qu’ils regardent au même endroit.', 'à un mètre, il ne louche pas'], ['Les paupières', 'Ajoute-les une par une.', 'elles se ferment sans se toucher'], ['Les expressions', 'Compose cinq visages et enchaîne-les.', 'un ami nomme l’émotion sans aide']],
  codes: [['Regard et clignements, ESP32', c(`
// Bibliothèque : Adafruit PWM Servo Driver
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver servos;
// angle ouvert et fermé de chaque paupière : haut gauche, bas gauche, haut droite, bas droite
const int OUVERT[4] = {120, 60, 60, 120};
const int FERME[4]  = {80, 95, 100, 85};
float x = 90, y = 90, butX = 90, butY = 90, ouverture = 1;
unsigned long regard = 0, cligne = 2000;

void servo(int i, float a) {
  servos.writeMicroseconds(i, 500 + constrain(a, 40, 140) * 2000 / 180);
}

void setup() {
  randomSeed(esp_random());
  Wire.begin(21, 22);
  servos.begin();
  servos.setPWMFreq(50);
}

void loop() {
  unsigned long t = millis();
  if (t > regard) {                          // nouveau point à regarder
    butX = random(65, 116);
    butY = random(75, 106);
    regard = t + random(600, 3000);
  }
  if (t > cligne + 160) cligne = t + random(2000, 6000);
  bool ferme = t > cligne;
  x += (butX - x) * 0.35;                    // un œil saute, il ne glisse pas
  y += (butY - y) * 0.35;
  ouverture += ((ferme ? 0.0 : 1.0) - ouverture) * 0.6;
  servo(0, x);
  servo(1, y);
  for (int i = 0; i < 4; i++) {
    float suit = (i % 2 == 0) ? (y - 90) * 0.3 * (i < 2 ? 1 : -1) : 0;  // la paupière suit le regard
    servo(2 + i, FERME[i] + (OUVERT[i] - FERME[i]) * ouverture + suit * ouverture);
  }
  delay(20);
}`)]],
  m: { dims: [['Globes', 'Ø 32 mm, 64 mm entre centres', 'Vernis brillant : le reflet donne la vie'], ['Paupières', 'Demi-coques Ø 36 mm, 1,2 mm', 'Jeu de 0,8 mm autour du globe'], ['Plaque support', '130 × 70 × 4 mm', 'Tous les servos derrière'], ['Tringles', 'Tige M2, 35 à 50 mm', 'Longueur réglable par la chape']],
    servos: [['Regard, horizontal', 'MG90S', '0', 65, 90, 115, [[30, 1.5]], ''], ['Regard, vertical', 'MG90S', '1', 75, 90, 105, [[30, 1.5]], ''], ['Paupière haute gauche', 'MG90S', '2', 80, 120, 130, [[5, 2]], 'Neutre = ouverte'], ['Paupière basse gauche', 'MG90S', '3', 50, 60, 95, [[5, 2]], ''], ['Paupière haute droite', 'MG90S', '4', 50, 60, 100, [[5, 2]], 'En miroir'], ['Paupière basse droite', 'MG90S', '5', 85, 120, 130, [[5, 2]], 'En miroir']],
    alim: [['Six MG90S', 5, .7, 4.8], ['ESP32', 5, .08, .2]],
    schema: [['Alimentation 5 V, 5 A'], ['ESP32'], ['PCA9685'], ['Regard (2 servos)', 'Paupières gauches (2)', 'Paupières droites (2)']], liens: '00-10p 00-20p 10-20d 20-30s 20-31s 20-32s',
    montage: [['Les globes', '4 h', ['Ponce au grain 400, peins l’iris, puis passe trois couches de vernis brillant.', 'Colle la rotule exactement au centre du globe.']], ['Les tringles', '4 h', ['Servos à 90°, règle les tringles pour un regard droit devant.', 'Les deux yeux partagent le même servo horizontal, par une barre de liaison.', 'Mets une goutte de graisse silicone sur chaque rotule.']], ['Les paupières', '4 h', ['Monte-les ouvertes et note l’angle, puis ferme-les à la main et note l’autre.', 'Reporte les huit angles dans OUVERT et FERME avant le premier clignement.']]],
    reglages: ['Un clignement dure 150 ms environ. Plus lent, il paraît fatigué.', 'Baisse la paupière haute d’un quart : l’air surpris disparaît.'],
    pannes: [['Il louche', 'Règle la longueur d’une seule tringle, un demi-tour à la fois.'], ['Une paupière force', 'Angle fermé trop loin : recule de 5°.']] },
},
{
  id: 'bipo', nom: 'Bipo', sous: 'Le petit marcheur à deux jambes', niveau: 'Intermédiaire', duree: '3 week-ends', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Marche, danse et se dandine', 'Évite un mur grâce à ses yeux à ultrasons', 'Se pilote par Bluetooth ou Wi-Fi'],
  limite: 'Il glisse d’un pied sur l’autre : pas d’escalier ni de tapis épais.', pourquoi: 'Marcher avec quatre servos seulement. Le plus drôle des petits robots, et le plus indulgent.',
  phrases: { bonjour: 'Regarde, sans les mains !', inconnu: 'Bonjour ! Tu danses ?', parle: 'Je suis Bipo. Quatre servos, deux grands pieds, aucune dignité.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Servos MG90S', 4, 7], ['Capteur à ultrasons version 3,3 V (RCWL-1601)', 1, 5], ['Coffret de 4 accus AA', 1, 16], ['Buzzer passif', 1, 2], ['Corps imprimé en 3D', 1, 8], ['Interrupteur, condensateur, fils', 1, 7]],
  cablage: [['Hanche gauche et droite', 'ESP32 D18 et D19', ''], ['Cheville gauche et droite', 'ESP32 D25 et D26', ''], ['Ultrasons, TRIG et ECHO', 'ESP32 D32 et D33', 'Modèle 3,3 V ; un HC-SR04 classique enverrait 5 V'], ['Buzzer', 'ESP32 D27', 'Avec 100 Ω en série'], ['Accus, +', 'Servos et ESP32 VIN', 'Après l’interrupteur ; 1000 µF entre + et −'], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Tenir debout', 'Tous les servos à 90°, pieds à plat.', 'il reste debout, moteurs éteints ou allumés'], ['Se balancer', 'Bouge seulement les chevilles.', 'chaque pied se soulève à tour de rôle'], ['Marcher', 'Ajoute les hanches, décalées d’un quart de tour.', 'il avance de 50 cm sans tomber'], ['Danser', 'Change amplitude, vitesse et décalage.', 'trois pas de danse différents'], ['Éviter', 'Recule et tourne devant un mur.', 'il explore une table fermée par des livres']],
  codes: [['La marche, ESP32', c(`
// Chaque articulation suit une onde. Changer les ondes change la danse.
// Bibliothèque : ESP32Servo
#include <ESP32Servo.h>

const int BROCHE[4] = {18, 19, 25, 26};    // hanche G, hanche D, cheville G, cheville D
int CORRIGE[4] = {0, 0, 0, 0};             // petits réglages pour qu'il soit bien droit
const int TRIG = 32, ECHO = 33;
Servo servos[4];

struct Danse { float ampHanche, ampCheville, decalage; int periode; };
Danse marche  = {25, 20, -90, 1100};
Danse recule  = {25, 20,  90, 1100};
Danse dandine = { 0, 22,   0,  700};

void jouer(Danse d, float cycles) {
  unsigned long debut = millis();
  while (millis() - debut < cycles * d.periode) {
    float f = 2 * PI * (millis() - debut) / d.periode;
    float h = d.ampHanche * sin(f + radians(d.decalage));
    float c = d.ampCheville * sin(f);
    float but[4] = {h, h, c, c};
    for (int i = 0; i < 4; i++) servos[i].write(90 + CORRIGE[i] + but[i]);
    delay(15);
  }
}

int distance() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(3);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 20000);
  return us ? us / 58 : 300;                // en cm
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  for (int i = 0; i < 4; i++) {
    servos[i].attach(BROCHE[i], 500, 2400);
    servos[i].write(90 + CORRIGE[i]);
  }
  delay(1500);
  jouer(dandine, 3);
}

void loop() {
  if (distance() < 15) jouer(recule, 3);
  else jouer(marche, 1);
}`)]],
  m: { dims: [['Corps', '70 × 70 × 65 mm', 'Accus en bas'], ['Jambes', '45 mm', 'Reliées aux hanches par le dessous'], ['Pieds', '65 × 45 × 4 mm', 'Larges : chaque pied dépasse le centre du corps'], ['Semelles', 'Feutre sur la moitié avant', 'Il faut glisser un peu']],
    servos: [['Hanche gauche', 'MG90S', 'D18', 60, 90, 120, null, 'Axe vertical : elle tourne, elle ne porte pas'], ['Hanche droite', 'MG90S', 'D19', 60, 90, 120, null, ''], ['Cheville gauche', 'MG90S', 'D25', 65, 90, 115, [[320, 2.5]], 'Porte tout le robot sur un pied'], ['Cheville droite', 'MG90S', 'D26', 65, 90, 115, [[320, 2.5]], '']],
    alim: [['Quatre MG90S', 4.8, .8, 3.2], ['ESP32 et capteurs', 4.8, .1, .5]],
    schema: [['4 accus AA, 4,8 V', 'Interrupteur'], ['Ultrasons', 'ESP32'], ['Hanches (2 servos)', 'Chevilles (2 servos)', 'Buzzer']], liens: '00-01p 01-11p 01-20p 01-21p 10-11s 11-20s 11-21s 11-22s',
    montage: [['Les pieds', '2 h', ['Centre les servos de cheville, puis visse chaque pied bien à plat.', 'Vérifie que les deux pieds ne se touchent jamais.']], ['Les hanches', '2 h', ['Visse les servos au fond du corps, axes vers le bas.', 'Passe les fils des chevilles dans les jambes avec 3 cm de mou.']], ['L’électronique', '3 h', ['Soude un petit bornier commun + et − pour les quatre servos.', 'Place les accus au centre et ferme avec deux vis.']]],
    reglages: ['Règle CORRIGE jusqu’à ce qu’il soit droit à l’arrêt.', 'S’il traîne les pieds, augmente ampCheville de 2 en 2.', 'S’il marche à reculons, échange les signes des décalages.'],
    pannes: [['Il tombe toujours du même côté', 'Le poids n’est pas centré : déplace les accus.'], ['L’ESP32 redémarre à chaque pas', 'Accus faibles, ou condensateur absent.']],
    refs: [['Otto DIY, le bipède de référence', 'https://github.com/OttoDIY/OttoDIYLib']] },
},
{
  id: 'poigne', nom: 'Poigne', sous: 'La main qui imite la tienne', niveau: 'Intermédiaire', duree: '1 mois', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Plie ses cinq doigts, chacun à sa façon', 'Copie ta main grâce à un gant', 'Tient un gobelet, montre du doigt, compte jusqu’à cinq'],
  limite: 'Ce n’est pas une prothèse, et elle ne sent pas ce qu’elle serre.', pourquoi: 'Des doigts tirés par des fils, comme tes tendons. Une mécanique étonnante pour peu de moteurs.',
  phrases: { bonjour: 'Tope là ! Doucement.', inconnu: 'Enchantée. Je te serre la main ?', parle: 'Je suis Poigne. J’ai cinq tendons et une bonne mémoire des gestes.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Servos MG996R', 5, 10], ['Pilote de servos PCA9685', 1, 9], ['Alimentation 6 V, 10 A et fusible', 1, 30], ['Capteurs de flexion ou potentiomètres linéaires', 5, 9], ['Fil de pêche tressé 0,4 mm, élastiques, axes de 3 mm', 1, 12], ['Gant fin', 1, 6], ['Impression 3D, environ 400 g', 1, 14]],
  cablage: [['Capteurs du gant 1 à 5', 'ESP32 D32, D33, D34, D35, VP', 'Broches ADC1, lisibles même avec le Wi-Fi'], ['Chaque capteur de flexion', '3V3, puis 22 kΩ vers GND', 'La broche se prend entre les deux'], ['PCA9685, SDA et SCL', 'ESP32 D21 et D22', 'VCC au 3V3'], ['PCA9685, V+', 'Alimentation 6 V, après le fusible', ''], ['Servos 0 à 4', 'PCA9685, sorties 0 à 4', 'Du pouce à l’auriculaire'], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Un seul doigt', 'Imprime l’index, passe le fil, tire à la main.', 'il se plie d’un geste et se rouvre seul'], ['Le premier servo', 'Enroule le fil sur une poulie de 20 mm.', 'le doigt se ferme sans que le servo bloque'], ['Les cinq doigts', 'Assemble la paume et l’avant-bras.', 'elle compte de un à cinq'], ['Le gant', 'Calibre main ouverte et main fermée.', 'elle te copie avec moins d’une demi-seconde de retard'], ['La prise', 'Colle du caoutchouc au bout des doigts.', 'elle tient un gobelet vide sans l’écraser']],
  codes: [['Le gant commande la main, ESP32', c(`
// Bibliothèque : Adafruit PWM Servo Driver
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const int GANT[5]    = {32, 33, 34, 35, 36};    // pouce, index, majeur, annulaire, auriculaire
const int OUVERT[5]  = {30, 30, 30, 30, 30};    // angles servo, à régler doigt par doigt
const int FERME[5]   = {130, 140, 140, 140, 135};
int mini[5], maxi[5];
float pos[5];
Adafruit_PWMServoDriver servos;

int lire(int b) {
  long s = 0;
  for (int i = 0; i < 8; i++) s += analogRead(b);
  return s / 8;
}

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  servos.begin();
  servos.setPWMFreq(50);
  for (int i = 0; i < 5; i++) { mini[i] = 4095; maxi[i] = 0; pos[i] = OUVERT[i]; }
  Serial.println("Ouvre et ferme la main plusieurs fois");
  unsigned long fin = millis() + 6000;
  while (millis() < fin) {
    for (int i = 0; i < 5; i++) {
      int v = lire(GANT[i]);
      mini[i] = min(mini[i], v);
      maxi[i] = max(maxi[i], v);
    }
  }
}

void loop() {
  for (int i = 0; i < 5; i++) {
    float pli = 0;
    if (maxi[i] - mini[i] > 100)                 // sinon : capteur débranché, doigt ouvert
      pli = constrain((lire(GANT[i]) - mini[i]) / float(maxi[i] - mini[i]), 0.0f, 1.0f);
    // si un doigt marche à l'envers, remplace pli par (1 - pli) pour lui
    float but = OUVERT[i] + (FERME[i] - OUVERT[i]) * pli;
    pos[i] += (but - pos[i]) * 0.25;
    servos.writeMicroseconds(i, 500 + pos[i] * 2000 / 180);
  }
  delay(15);
}`)]],
  m: { dims: [['Doigts', '3 phalanges, 75 à 95 mm', 'PLA, axes de 3 mm, canal de fil de 2 mm'], ['Paume', '90 × 96 × 17 mm', 'PETG à 30 %'], ['Avant-bras', '180 × 90 × 70 mm', 'Les cinq servos en quinconce'], ['Poulies', 'Ø 20 mm', 'Un demi-tour tire 31 mm de fil'], ['Gaines', 'Tube PTFE 2 × 4 mm', 'Du poignet à l’avant-bras']],
    servos: [['Pouce', 'MG996R', '0', 30, 30, 130, [[2000, 1]], 'Charge = traction du fil, sur 1 cm de rayon'], ['Index', 'MG996R', '1', 30, 30, 140, [[2000, 1]], ''], ['Majeur', 'MG996R', '2', 30, 30, 140, [[2000, 1]], ''], ['Annulaire', 'MG996R', '3', 30, 30, 140, [[2000, 1]], ''], ['Auriculaire', 'MG996R', '4', 30, 30, 135, [[2000, 1]], '']],
    alim: [['Cinq MG996R', 6, 2.5, 12.5], ['ESP32 et gant (par USB)', 5, .1, .3]],
    schema: [['Alimentation 6 V, 10 A', 'Fusible', 'Prise USB 5 V'], ['Gant, 5 capteurs', 'ESP32'], ['PCA9685'], ['Pouce', 'Index', 'Majeur', 'Annulaire', 'Auriculaire']], liens: '00-01p 01-20p 02-11p 10-11s 11-20d 20-30s 20-31s 20-32s 20-33s 20-34s',
    montage: [['Les doigts', '6 h', ['Alèse chaque axe à 3 mm : la phalange doit tomber toute seule.', 'Passe le fil côté paume pour fermer, un élastique côté dos pour ouvrir.', 'Bloque le fil au bout avec un nœud et une goutte de colle cyanoacrylate.']], ['La paume', '3 h', ['Monte les quatre doigts, puis le pouce, incliné de 45°.', 'Glisse les gaines jusqu’au poignet : le fil ne doit frotter sur aucune arête.']], ['L’avant-bras', '4 h', ['Servos à 30°, doigts ouverts : tends chaque fil sans le tirer, puis bloque-le sur la poulie.', 'Laisse un tendeur à vis sur chaque fil. Il se détendra la première semaine.']], ['Le gant', '2 h', ['Couds un tunnel de tissu sur chaque doigt et glisse le capteur dedans.', 'Fixe une seule extrémité : le capteur doit coulisser.']]],
    reglages: ['Avance FERME de 5 en 5, et arrête dès que le doigt touche la paume.', 'Un servo qui ronfle doigt fermé force trop : recule de 5°.', 'Les cinq doigts bloqués ensemble dépassent l’alimentation : ne serre jamais à fond.'],
    pannes: [['Un doigt ne se rouvre pas', 'Élastique trop faible ou axe trop serré.'], ['Le fil casse', 'Une arête le coupe : ajoute de la gaine.'], ['Les doigts sautent', 'Masse mal reliée, ou capteur débranché.']],
    refs: [['Amazing Hand, main ouverte à huit servos', 'https://github.com/pollen-robotics/AmazingHand'], ['InMoov, l’humanoïde à imprimer', 'https://inmoov.fr']] },
},
{
  id: 'dandy', nom: 'Dandy', sous: 'L’équilibriste sur deux roues', niveau: 'Avancé', duree: '1 à 2 mois', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Tient debout sur deux roues', 'Résiste à une petite poussée', 'Se pilote depuis le téléphone'],
  limite: 'Il tombe quand la batterie faiblit : prévois des arceaux.', pourquoi: 'Le grand classique de l’automatique. Quand il tient debout, on ne se lasse pas de le regarder.',
  phrases: { bonjour: 'Bonjour ! Non, ne me pousse pas.', inconnu: 'Reste à un mètre, je me concentre.', parle: 'Je suis Dandy. Je tombe en permanence, mais je me rattrape.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Moteurs pas à pas NEMA 17, 40 N·cm', 2, 15], ['Pilotes DRV8825 avec radiateur', 2, 5], ['Capteur d’inclinaison MPU6050', 1, 5], ['Batterie 12 V fermée, avec protection et chargeur', 1, 45], ['Convertisseur 12 V vers 5 V, 3 A', 1, 8], ['Roues 80 à 100 mm et moyeux de 5 mm', 1, 16], ['Fusible, interrupteur, condensateurs 100 µF', 1, 10], ['Châssis et arceaux', 1, 15]],
  cablage: [['Batterie', 'Fusible de 5 A, interrupteur', ''], ['DRV8825, VMOT', '12 V, avec 100 µF au ras de la broche', 'Sans lui, un pic de tension tue le pilote'], ['DRV8825 gauche, STEP et DIR', 'ESP32 D25 et D26', ''], ['DRV8825 droit, STEP et DIR', 'ESP32 D32 et D33', ''], ['Les deux ENABLE', 'ESP32 D27', 'À l’état bas : moteurs actifs'], ['RESET et SLEEP des pilotes', 'ESP32 3V3', ''], ['M0 et M1', 'M0 libre, M1 au 3V3', 'Quart de pas'], ['MPU6050, SDA et SCL', 'ESP32 D21 et D22', 'VCC au 3V3'], ['Convertisseur 5 V', 'ESP32 VIN', '']],
  etapes: [['Lire l’angle', 'Affiche l’inclinaison en degrés.', 'il indique 0 debout et 90 couché, sans dériver'], ['Faire tourner', 'Règle le courant des pilotes, roues en l’air.', 'les moteurs sont tièdes, pas brûlants, après dix minutes'], ['Se rattraper', 'Règle KP, robot tenu par une ficelle.', 'il lutte contre ta main dans le bon sens'], ['Tenir', 'Ajoute KD, puis très peu de KI.', 'une minute debout, sans aide'], ['Se promener', 'Décale légèrement l’angle voulu pour avancer.', 'il traverse une pièce et s’arrête']],
  codes: [['L’équilibre, ESP32', c(`
// Bibliothèque : FastAccelStepper
#include <Wire.h>
#include <FastAccelStepper.h>

const int ENABLE = 27;
const float PAS_PAR_TOUR = 200 * 4;          // quart de pas
float KP = 0.35, KI = 0.8, KD = 0.012;       // en tours/s par degré : à régler sur TON robot
float ZERO = 0;                              // angle d'équilibre réel, souvent de -3 à +3
FastAccelStepperEngine moteurs;
FastAccelStepper *gauche, *droit;
float angle = 0, integrale = 0, biais = 0;
unsigned long avant;
bool debout = false;

void lire(float &incl, float &vit) {
  Wire.beginTransmission(0x68);
  Wire.write(0x3B);
  Wire.endTransmission(false);
  Wire.requestFrom(0x68, 14);
  int16_t v[7];
  for (int i = 0; i < 7; i++) { int h = Wire.read(); v[i] = (h << 8) | Wire.read(); }
  incl = atan2(v[0], v[2]) * 180 / PI;       // selon le montage du capteur
  vit = -v[5] / 131.0;                       // même signe que l'angle, sinon il diverge
}

void rouler(FastAccelStepper *m, float tours) {
  uint32_t hz = fabs(tours) * PAS_PAR_TOUR;
  if (hz < 10) { m->stopMove(); return; }
  m->setSpeedInHz(min(hz, (uint32_t)4000));
  if (tours > 0) m->runForward(); else m->runBackward();
}

void setup() {
  Wire.begin(21, 22, 400000);
  Wire.beginTransmission(0x68);              // réveille le capteur
  Wire.write(0x6B); Wire.write(0);
  Wire.endTransmission();
  delay(100);
  float a, g;
  for (int i = 0; i < 500; i++) { lire(a, g); biais += g / 500; delay(2); }  // couché et immobile
  pinMode(ENABLE, OUTPUT);
  digitalWrite(ENABLE, HIGH);
  moteurs.init();
  gauche = moteurs.stepperConnectToPin(25);
  droit = moteurs.stepperConnectToPin(32);
  gauche->setDirectionPin(26);
  droit->setDirectionPin(33, false);         // moteur en miroir
  gauche->setAcceleration(40000);
  droit->setAcceleration(40000);
  lire(angle, g);
  avant = micros();
}

void loop() {
  while (micros() - avant < 5000) {}         // 200 fois par seconde
  float dt = (micros() - avant) / 1e6;
  avant = micros();
  float a, g;
  lire(a, g);
  g -= biais;
  angle = 0.995 * (angle + g * dt) + 0.005 * a;
  float e = angle - ZERO;

  if (!debout && fabs(e) < 2) { debout = true; integrale = 0; digitalWrite(ENABLE, LOW); }
  if (fabs(e) > 35) {                        // tombé : on coupe
    debout = false;
    gauche->forceStop();
    droit->forceStop();
    digitalWrite(ENABLE, HIGH);
  }
  if (!debout) return;
  integrale = constrain(integrale + e * dt, -3, 3);
  float tours = KP * e + KI * integrale + KD * g;
  rouler(gauche, tours);
  rouler(droit, tours);
}`)]],
  m: { dims: [['Trois plateaux', '160 × 90 × 4 mm', 'Contreplaqué ou PETG'], ['Tiges filetées', 'M5 × 250 mm, quatre pièces', 'Hauteur réglable'], ['Batterie', 'En haut', 'Contre l’intuition : plus haut, il tombe plus lentement'], ['MPU6050', 'Sur l’axe des roues, collé à plat', 'Sur mousse fine contre les vibrations'], ['Arceaux', 'Devant et derrière', 'Ils touchent le sol à 40°']],
    servos: [['Roue gauche', 'NEMA 17', 'DRV8825, D25 et D26', '', '', '', null, 'Couple de maintien : 40 N·cm, environ 4 kg·cm'], ['Roue droite', 'NEMA 17', 'DRV8825, D32 et D33', '', '', '', null, 'En miroir']],
    alim: [['Deux NEMA 17, courant réglé à 1 A', 12, 1.2, 2.5], ['ESP32 et capteur, vus du 12 V', 12, .06, .2]],
    schema: [['Batterie 12 V', 'Fusible et interrupteur', 'Convertisseur 5 V'], ['MPU6050', 'ESP32'], ['DRV8825 gauche', 'DRV8825 droit'], ['Moteur gauche', 'Moteur droit']], liens: '00-01p 01-02p 01-20p 01-21p 02-11p 10-11d 11-20s 11-21s 20-30p 21-31p',
    montage: [['Le châssis', '4 h', ['Visse les deux moteurs dos à dos sous le plateau du bas.', 'Empile les plateaux et règle la hauteur : 25 à 30 cm au total.', 'Serre les moyeux des roues sur le méplat de l’axe.']], ['Régler les pilotes', '1 h', ['Sans moteur branché, mesure Vref entre le potentiomètre et la masse.', 'Sur un DRV8825 courant, courant = 2 × Vref : vise 0,5 V pour 1 A.', 'Ne débranche jamais un moteur sous tension : le pilote grille.']], ['Le capteur', '1 h', ['Note le sens : penché en avant, l’angle affiché doit monter.', 'Vérifie que la vitesse affichée a le même signe pendant que tu penches.']], ['Les premiers essais', 'Plusieurs soirées', ['Démarre couché et immobile deux secondes, puis redresse-le à la main.', 'Tiens-le par une ficelle lâche, au-dessus d’un tapis.']]],
    reglages: ['Augmente KP jusqu’à ce qu’il oscille, puis baisse d’un tiers.', 'Ajoute KD par petites touches, jusqu’à ce que l’oscillation s’éteigne.', 'S’il part toujours du même côté, corrige ZERO par dixièmes de degré.'],
    pannes: [['Il fonce et tombe', 'Les roues tournent du mauvais côté : inverse les deux DIR.'], ['L’angle dérive', 'Il a bougé pendant le démarrage.'], ['Il vibre', 'KD trop fort, ou capteur mal fixé.']] },
},
{
  id: 'tisse', nom: 'Tisse', sous: 'L’araignée à six pattes', niveau: 'Avancé', duree: '2 à 3 mois', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Marche dans toutes les directions, tourne sur place', 'Reste toujours en équilibre sur trois pattes', 'Se penche, salue, lève une patte'],
  limite: 'Dix-huit servos : dix-huit réglages, et une batterie vite vidée.', pourquoi: 'Plus de moteurs que Quatro, mais plus facile à tenir debout : il ne perd jamais l’équilibre.',
  phrases: { bonjour: 'Six pattes pour courir vers toi !', inconnu: 'N’aie pas peur, je suis en plastique.', parle: 'Je suis Tisse. Dix-huit servos, et je sais encore où sont mes pieds.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Servos MG90S (dont 2 de rechange)', 20, 7], ['Pilotes de servos PCA9685', 2, 9], ['Batterie 7,4 V, 20 A, avec protection, et chargeur', 1, 40], ['Convertisseurs réglables vers 5,5 V, 8 A', 2, 12], ['Fusible, interrupteur, condensateurs', 1, 12], ['Impression 3D, environ 350 g', 1, 14], ['Visserie M2 et M3, entretoises de 28 mm', 1, 22]],
  cablage: [['Batterie', 'Fusible de 15 A, interrupteur', 'Fils de 1,5 mm²'], ['Convertisseur 1', 'V+ du PCA9685 n° 1', 'Pattes de gauche'], ['Convertisseur 2', 'V+ du PCA9685 n° 2', 'Pattes de droite'], ['Les deux PCA9685, SDA et SCL', 'ESP32 D21 et D22', 'Soude le pont A0 du second : adresse 0x41'], ['Convertisseur 1', 'ESP32 VIN', ''], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Une patte', 'Trois servos, vissés sur une planche.', 'le pied suit une ligne droite de 40 mm'], ['Six pattes', 'Monte et numérote tout.', 'il se lève et reste de niveau'], ['Trois par trois', 'Lance la marche en tripode, suspendu.', 'trois pattes se posent avant que les autres se lèvent'], ['Marcher', 'Pose-le au sol, à petits pas.', 'deux mètres sans traîner une patte'], ['Le piloter', 'Ajoute direction et rotation depuis une page web.', 'il fait le tour d’une chaise']],
  codes: [['Marche en tripode, ESP32', c(`
// Bibliothèque : Adafruit PWM Servo Driver
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const float HANCHE = 28, CUISSE = 45, TIBIA = 70;            // mm
const float DEG = 180.0 / PI;
// direction de chaque patte autour du corps : gauche avant, milieu, arrière, puis droite
const float CAP[6] = {45, 90, 135, -45, -90, -135};
float REGLAGE[6][3] = {};                                    // corrections en degrés
Adafruit_PWMServoDriver pilote[2] = {Adafruit_PWMServoDriver(0x40), Adafruit_PWMServoDriver(0x41)};
float vx = 25, vy = 0, rot = 0;                              // demi-pas en mm, rotation en degrés

void servo(int p, int a, float angle) {
  angle = constrain(angle + REGLAGE[p][a], 15, 165);
  pilote[p / 3].writeMicroseconds((p % 3) * 3 + a, 500 + angle * 2000 / 180);
}

// pied dans le repère de la patte : r vers l'extérieur, t de côté, z sous la hanche
void patte(int p, float r, float t, float z) {
  int s = p < 3 ? 1 : -1;                                    // côté droit en miroir
  float a1 = atan2(t, r);
  float d = hypot(r, t) - HANCHE;
  float l2 = d * d + z * z, l = sqrt(l2);
  float genou = acos(constrain((l2 - CUISSE * CUISSE - TIBIA * TIBIA) / (2 * CUISSE * TIBIA), -1, 1));
  float cuisse = atan2(-z, d) + atan2(TIBIA * sin(genou), CUISSE + TIBIA * cos(genou));
  servo(p, 0, 90 + a1 * DEG);
  servo(p, 1, 90 + s * cuisse * DEG);
  servo(p, 2, 90 + s * (genou * DEG - 90));
}

void setup() {
  Wire.begin(21, 22);
  for (auto &d : pilote) { d.begin(); d.setPWMFreq(50); }
  for (int p = 0; p < 6; p++) { patte(p, 85, 0, 55); delay(250); }  // une patte après l'autre
  delay(1000);
}

void loop() {
  float t = millis() / 1400.0;
  for (int p = 0; p < 6; p++) {
    float f = fmod(t + (p % 2 ? 0.5 : 0.0), 1.0);            // 0, 2, 4 puis 1, 3, 5
    float k, haut = 0;
    if (f < 0.5) { k = -1 + 4 * f; haut = 22 * sin(f * 2 * PI); }   // en l'air
    else           k = 3 - 4 * f;                                   // au sol
    float c = radians(CAP[p]);
    float dx = k * vx, dy = k * vy, dt = k * radians(rot) * 85;
    patte(p, 85 + dx * cos(c) + dy * sin(c), -dx * sin(c) + dy * cos(c) + dt, 55 - haut);
  }
  delay(15);
}`)]],
  m: { dims: [['Corps', 'Deux plaques hexagonales, 168 × 142 mm', 'Écartées de 28 mm'], ['Hanche', '28 mm entre axes', 'PETG à 50 %'], ['Cuisse', '45 mm entre axes', '5 mm d’épaisseur, PETG à 50 %'], ['Tibia', '70 mm', 'Bout en TPU'], ['Poids visé', '750 g', 'Au-delà, passe aux MG996R et à des pattes plus épaisses']],
    servos: [['Six hanches', 'MG90S', '0, 3, 6 de chaque pilote', 50, 90, 130, null, 'Axe vertical : elles ne portent pas'], ['Six cuisses', 'MG90S', '1, 4, 7 de chaque pilote', 40, 90, 150, [[250, 5.7]], 'Trois pattes portent 750 g'], ['Six genoux', 'MG90S', '2, 5, 8 de chaque pilote', 20, 90, 160, [[250, 2]], '']],
    alim: [['Dix-huit MG90S', 5.5, 4.5, 14.4], ['ESP32', 5.5, .1, .5]],
    schema: [['Batterie 7,4 V', 'Fusible et interrupteur', 'Convertisseur 1, 5,5 V', 'Convertisseur 2, 5,5 V'], ['ESP32'], ['PCA9685 n° 1', 'PCA9685 n° 2'], ['Pattes gauches (9 servos)', 'Pattes droites (9 servos)']], liens: '00-01p 01-02p 01-03p 02-10p 02-20p 03-21p 10-20d 10-21d 20-30s 21-31s',
    montage: [['Préparer', '3 h', ['Centre et étiquette les 18 servos, de 0 à 8 de chaque côté.', 'Teste chacun pendant une minute : sur vingt, attends-toi à un ou deux défauts.']], ['Les pattes', '2 journées', ['Monte six pattes identiques, trois à gauche et trois en miroir.', 'Au neutre : hanche droit vers l’extérieur, cuisse horizontale, tibia à angle droit vers le bas.', 'Vérifie que chaque palonnier est vissé par au moins deux fentes.']], ['Le corps', '4 h', ['Visse les hanches entre les deux plaques.', 'Mets la batterie dessous, au centre, tenue par une sangle.']], ['Le câblage', '5 h', ['Un convertisseur par côté : aucun fil ne porte les dix-huit servos.', 'Règle les deux à 5,5 V, puis relie seulement leurs masses, jamais leurs sorties.', 'Ajoute 1000 µF sur chaque PCA9685.']]],
    reglages: ['Remplis REGLAGE patte par patte, pied posé sur un gabarit en carton.', 'Hauteur 55 mm et rayon 85 mm : plus écarté, il est plus stable mais force davantage.'],
    pannes: [['Il s’écroule en se levant', 'Tous les servos partent ensemble : lève les pattes une par une, comme dans setup.'], ['Une patte part à l’opposé', 'Servo monté sans miroir : inverse son sens.'], ['Les pilotes chauffent', 'Le courant traverse le PCA9685 : soude une alimentation directe pour chaque patte.']],
    refs: [['Hexapod de Neidz, 18 servos et Raspberry Pi', 'https://github.com/Neidz/Hexapod']] },
}];
