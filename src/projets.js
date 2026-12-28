// Les six projets, du plus simple au plus ambitieux. Prix : ordres de grandeur en francs suisses.
const c = s => s.trim();
export const MUSCLES = c(`
// ESP32 « muscles » : reçoit des ordres du Raspberry Pi par le câble USB.
//   S 0 90        servo 0 vers 90 degrés
//   L 255 180 90  couleur de l'anneau
// Bibliothèques : Adafruit PWM Servo Driver, Adafruit NeoPixel
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>
#include <Adafruit_NeoPixel.h>

const int NB = 5;
float but[NB]  = {90, 90, 90, 90, 90};
float pos[NB]  = {90, 90, 90, 90, 90};
int   mini[NB] = {20, 45, 30, 40, 60};     // butées : à régler sur TON montage
int   maxi[NB] = {160, 135, 150, 140, 120};
const float PAS = 0.8;                     // degrés par tour de 20 ms : la douceur

Adafruit_PWMServoDriver servos;
Adafruit_NeoPixel anneau(16, 13, NEO_GRB + NEO_KHZ800);
char ligne[40];
int n = 0;

void executer() {
  int a, b, c;
  if (sscanf(ligne, "S %d %d", &a, &b) == 2 && a >= 0 && a < NB) {
    but[a] = constrain(b, mini[a], maxi[a]);
  } else if (sscanf(ligne, "L %d %d %d", &a, &b, &c) == 3) {
    anneau.fill(anneau.Color(a, b, c));
    anneau.show();
  }
}

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  servos.begin();
  servos.setPWMFreq(50);
  anneau.begin();
  anneau.setBrightness(120);
  anneau.show();
}

void loop() {
  while (Serial.available()) {
    char k = Serial.read();
    if (k == '\\n') { ligne[n] = 0; executer(); n = 0; }
    else if (n < 39) ligne[n++] = k;
  }
  static unsigned long avant = 0;
  if (millis() - avant >= 20) {
    avant = millis();
    for (int i = 0; i < NB; i++) {
      pos[i] += constrain(but[i] - pos[i], -PAS, PAS);
      servos.writeMicroseconds(i, 500 + pos[i] * 2000 / 180);
    }
  }
}`);
const VISAGE = c(`
# Reconnaître un visage et le suivre. Tout reste sur le Raspberry Pi.
# sudo apt install python3-picamera2 python3-opencv python3-serial
# Modèles YuNet et SFace : dépôt opencv_zoo, renommés yunet.onnx et sface.onnx
import sys, time
from pathlib import Path
import cv2, numpy as np, serial
from picamera2 import Picamera2

SEUIL = 0.363            # seuil conseillé par OpenCV ; monte-le s'il se trompe de personne
DOSSIER = Path("visages")
DOSSIER.mkdir(exist_ok=True)

detecteur = cv2.FaceDetectorYN.create("yunet.onnx", "", (640, 480), 0.8)
lecteur = cv2.FaceRecognizerSF.create("sface.onnx", "")
camera = Picamera2()
camera.configure(camera.create_preview_configuration({"format": "RGB888", "size": (640, 480)}))
camera.start()

def voir():
    """Renvoie (empreinte, x, y) du plus grand visage, ou None."""
    image = camera.capture_array()
    _, trouves = detecteur.detect(image)
    if trouves is None:
        return None
    v = max(trouves, key=lambda f: f[2] * f[3])
    empreinte = lecteur.feature(lecteur.alignCrop(image, v)).copy()
    return empreinte, (v[0] + v[2] / 2) / 640, (v[1] + v[3] / 2) / 480

def qui(empreinte):
    nom, meilleur = None, SEUIL
    for f in DOSSIER.glob("*.npy"):
        for e in np.load(f):
            s = lecteur.match(e, empreinte, cv2.FaceRecognizerSF_FR_COSINE)
            if s > meilleur:
                nom, meilleur = f.stem, s
    return nom

# Apprendre :  python3 visage.py apprendre Prenom
if len(sys.argv) == 3 and sys.argv[1] == "apprendre":
    prises = []
    while len(prises) < 12:
        vu = voir()
        if vu:
            prises.append(vu[0])
            print(len(prises), "/ 12, tourne un peu la tête")
        time.sleep(0.6)
    np.save(DOSSIER / f"{sys.argv[2]}.npy", np.array(prises))
    sys.exit("Visage appris.")

esp = serial.Serial("/dev/ttyUSB0", 115200)      # parfois /dev/ttyACM0
cap, tete = 90.0, 90.0
while True:
    vu = voir()
    if vu:
        empreinte, x, y = vu
        cap  += (0.5 - x) * 6                    # change le signe s'il fuit au lieu de suivre
        tete += (y - 0.5) * 4
        cap, tete = np.clip(cap, 20, 160), np.clip(tete, 40, 140)
        esp.write(f"S 0 {cap:.0f}\\nS 3 {tete:.0f}\\n".encode())
        print("Bonjour", qui(empreinte) or "inconnu")
    time.sleep(0.05)`);
const VOIX = c(`
# Écouter, réfléchir, répondre. Le « cerveau » tourne sur ton PC avec LM Studio :
# rien ne part sur Internet.
# pip install faster-whisper piper-tts sounddevice requests
# python3 -m piper_tts.download_voices fr_FR-siwis-medium
import subprocess, wave
import requests, sounddevice as sd
from faster_whisper import WhisperModel
from piper_tts import PiperVoice

PC = "http://ADRESSE-DE-TON-PC:1234/v1/chat/completions"   # serveur LM Studio, ouvert au réseau local
MODELE = "NOM-DU-MODELE-CHARGE"
CARACTERE = ("Tu es un petit robot de bureau, curieux et drôle. "
             "Tu réponds en français, en deux phrases au plus, sans liste ni symbole.")

oreille = WhisperModel("base", device="cpu", compute_type="int8")
voix = PiperVoice.load("fr_FR-siwis-medium.onnx")
memoire = [{"role": "system", "content": CARACTERE}]

def ecouter(secondes=5):
    son = sd.rec(int(secondes * 16000), samplerate=16000, channels=1, dtype="float32")
    sd.wait()
    morceaux, _ = oreille.transcribe(son[:, 0], language="fr", vad_filter=True)
    return " ".join(m.text for m in morceaux).strip()

def penser(phrase):
    memoire.append({"role": "user", "content": phrase})
    r = requests.post(PC, json={"model": MODELE, "messages": memoire[:1] + memoire[1:][-12:],
                                "max_tokens": 120}, timeout=60)
    r.raise_for_status()
    reponse = r.json()["choices"][0]["message"]["content"]
    memoire.append({"role": "assistant", "content": reponse})
    return reponse

def dire(texte):
    with wave.open("/tmp/voix.wav", "wb") as f:
        voix.synthesize_wav(texte, f)
    subprocess.run(["aplay", "-q", "/tmp/voix.wav"])

while True:
    input("Entrée pour parler... ")          # remplacé plus tard par un mot d'éveil
    phrase = ecouter()
    if phrase:
        print("Toi :", phrase)
        dire(penser(phrase))`);

export const PROJETS6 = [
{
  id: 'lueur', nom: 'Lueur', sous: 'La lampe qui s’éveille quand tu arrives', niveau: 'Débutant', duree: '1 week-end', cerveau: 'ESP32', carte: 'esp32',
  sait: ['S’allume en douceur quand tu entres, s’éteint quand tu pars', 'Dit une phrase enregistrée, de ta propre voix si tu veux', 'Change d’ambiance selon l’heure'],
  limite: 'Elle détecte une présence, pas une personne : elle ne te reconnaît pas encore.',
  pourquoi: 'On y apprend tout ce que les autres réutilisent : alimenter, câbler, lire un capteur, jouer un son.',
  phrases: { bonjour: 'Bonsoir. Je t’allume un peu de lumière.', inconnu: 'Quelqu’un est là. Je m’allume.', parle: 'Je suis Lueur. Je ne sais dire que des phrases enregistrées, mais je les dis bien.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Anneau de 16 LED WS2812B', 1, 9], ['Détecteur de présence radar LD2410C', 1, 8], ['Lecteur MP3 DFPlayer Mini et carte microSD', 1, 12], ['Haut-parleur 4 Ω, 3 W', 1, 5], ['Alimentation 5 V, 3 A à prise USB-C', 1, 12], ['Plaque d’essai, fils, résistances, condensateur 1000 µF', 1, 14], ['Globe diffuseur : lampe de récupération ou impression 3D', 1, 10]],
  cablage: [['Anneau, DIN', 'ESP32 D13', 'Résistance de 330 Ω en série'], ['Anneau, 5V et GND', 'Alimentation 5 V', 'Condensateur 1000 µF entre les deux, attention au sens'], ['Radar, OUT', 'ESP32 D27', 'À l’état haut : quelqu’un est là'], ['Radar, VCC', 'Alimentation 5 V', ''], ['DFPlayer, RX', 'ESP32 TX2 (GPIO17)', 'Résistance de 1 kΩ en série'], ['DFPlayer, TX', 'ESP32 RX2 (GPIO16)', ''], ['DFPlayer, SPK1 et SPK2', 'Haut-parleur', 'Jamais à la masse'], ['Toutes les masses', 'GND commun', 'L’oubli le plus fréquent']],
  etapes: [['Faire clignoter la carte', 'Installe l’IDE Arduino, ajoute les cartes ESP32 et envoie l’exemple de l’onglet Cartes.', 'la LED bleue clignote'], ['Allumer l’anneau', 'Branche les LED et commence à faible luminosité.', 'l’anneau passe doucement du noir à l’orange'], ['Détecter une présence', 'Règle la portée du radar pour qu’il ignore la pièce voisine.', 'tu lis 1 quand tu es là, même immobile, et 0 trente secondes après ton départ'], ['Ajouter la voix', 'Enregistre trois phrases en MP3, nommées 0001 à 0003, dans un dossier mp3 de la carte SD.', 'la lampe te salue une fois par arrivée, pas toutes les cinq secondes'], ['Fermer le boîtier', 'Colle le radar derrière une paroi fine en plastique, il voit au travers.', 'une heure allumée, et rien n’est chaud au toucher']],
  codes: [['Programme complet, ESP32', c(`
// Bibliothèques : Adafruit NeoPixel, DFRobotDFPlayerMini
#include <Adafruit_NeoPixel.h>
#include <DFRobotDFPlayerMini.h>

const int RADAR = 27;
Adafruit_NeoPixel anneau(16, 13, NEO_GRB + NEO_KHZ800);
DFRobotDFPlayerMini lecteur;
bool son = false, allumee = false;
float niveau = 0;
unsigned long vu = 0;

void setup() {
  pinMode(RADAR, INPUT);
  anneau.begin();
  anneau.show();
  Serial2.begin(9600, SERIAL_8N1, 16, 17);     // RX, TX
  son = lecteur.begin(Serial2);
  if (son) lecteur.volume(20);                 // de 0 à 30
}

void loop() {
  if (digitalRead(RADAR)) vu = millis();
  bool present = vu > 0 && millis() - vu < 30000;   // reste allumée 30 s après ton départ
  if (present && !allumee && son) lecteur.playMp3Folder(1);
  allumee = present;

  niveau += ((present ? 1.0 : 0.0) - niveau) * 0.02;
  anneau.fill(anneau.Color(200 * niveau, 95 * niveau, 30 * niveau));
  anneau.show();
  delay(20);
}`)]],
},
{
  id: 'bouille', nom: 'Bouille', sous: 'La tête de bureau qui tient la conversation', niveau: 'Intermédiaire', duree: '3 à 4 week-ends', cerveau: 'Raspberry Pi 5 + PC', carte: 'pi5',
  sait: ['T’écoute, réfléchit et répond en français', 'Tourne la tête et cligne des yeux', 'Garde un caractère que tu écris toi-même'],
  limite: 'Compte quelques secondes entre ta question et sa réponse, selon le modèle.',
  pourquoi: 'La voix est la partie la plus délicate. Ici, elle s’apprend sans mécanique compliquée, et Luma la reprend telle quelle.',
  phrases: { bonjour: 'Ah, te revoilà ! On reprend où on en était ?', inconnu: 'Bonjour. Je ne crois pas que l’on se connaisse.', parle: 'Je suis Bouille. Pose-moi une question, je réfléchis avec ton ordinateur et je te réponds à voix haute.' },
  pieces: [['Raspberry Pi 5, 4 Go (si tu ne l’as pas déjà)', 1, 115], ['Alimentation officielle 27 W et ventilateur', 1, 22], ['Carte microSD 64 Go', 1, 14], ['Micro et haut-parleur USB de conférence', 1, 40], ['Écran HDMI ou DSI de 4 à 5 pouces', 1, 45], ['Servos à engrenages métal MG90S', 2, 7], ['Pilote de servos PCA9685', 1, 9], ['Alimentation 5 V, 4 A pour les servos', 1, 15], ['Coque : impression 3D ou boîte en bois', 1, 15]],
  cablage: [['Micro et haut-parleur', 'USB du Pi', 'Un seul appareil avec annulation d’écho évite qu’il s’entende parler'], ['Écran', 'Micro-HDMI ou nappe DSI', ''], ['PCA9685, SDA et SCL', 'GPIO2 et GPIO3', ''], ['PCA9685, VCC', '3V3 du Pi', 'La partie logique seulement'], ['PCA9685, V+', 'Alimentation 5 V des servos', 'Jamais le 5V du Pi'], ['Servos cou et nuque', 'PCA9685, sorties 0 et 1', ''], ['Masse des servos', 'GND du Pi', 'Masses communes']],
  etapes: [['Faire parler le Pi', 'Installe Piper et une voix française.', 'il dit une phrase claire dans le haut-parleur'], ['Le faire écouter', 'Enregistre cinq secondes et transcris-les.', 'neuf phrases sur dix sont bien écrites, à un mètre'], ['Le brancher sur le cerveau', 'Démarre le serveur de LM Studio sur le PC et note son adresse. Une API en ligne convient aussi, mais tes paroles sortent alors de chez toi.', 'il répond à « comment t’appelles-tu ? » avec le caractère choisi'], ['Lui donner un visage', 'Deux yeux et une bouche en plein écran, avec Pygame. La bouche suit le volume de la voix.', 'on comprend sans un mot s’il écoute, réfléchit ou parle'], ['Le mot d’éveil', 'Remplace la touche Entrée par un mot détecté sur place, avec openWakeWord.', 'moins d’un réveil par erreur dans une soirée avec la télévision'], ['Le cou', 'Ajoute les deux servos et limite leur course dans le programme.', 'il regarde à gauche et à droite sans forcer ni grincer']],
  codes: [['La conversation, Raspberry Pi', VOIX]],
},
{
  id: 'luma', nom: 'Luma', sous: 'La lampe articulée qui te parle et te reconnaît', niveau: 'Intermédiaire', duree: '5 à 7 week-ends', cerveau: 'Raspberry Pi 5 + ESP32', carte: 'pi5',
  sait: ['Te reconnaît et t’appelle par ton prénom', 'Te suit de la tête et éclaire là où tu travailles', 'Converse à voix haute, et s’exprime par ses gestes'],
  limite: 'Une photo de toi peut la tromper : ce n’est pas une serrure.',
  pourquoi: 'Le meilleur point de départ pour un robot qui a du caractère. La lampe reste posée, donc pas de batterie ni de chute : tout l’effort va dans le caractère.',
  phrases: { bonjour: 'Te voilà ! Je t’attendais. Je t’éclaire le bureau ?', inconnu: 'Bonjour. Je ne connais pas ton visage. Tu veux te présenter ?', parle: 'Je suis Luma. Je te vois, je te suis, et quand je suis d’accord, je hoche la tête.' },
  pieces: [['Raspberry Pi 5, 4 Go (si tu ne l’as pas déjà)', 1, 115], ['Alimentation officielle 27 W et ventilateur', 1, 22], ['Carte microSD 64 Go', 1, 14], ['Caméra Raspberry Pi Module 3 et nappe pour Pi 5, 50 cm', 1, 38], ['Carte ESP32 DevKit', 1, 12], ['Pilote de servos PCA9685', 1, 9], ['Servos 25 kg·cm (épaule et coude)', 2, 18], ['Servo MG996R (base)', 1, 10], ['Servos MG90S (tête et inclinaison)', 2, 7], ['Anneau de 16 LED et convertisseur 74AHCT125', 1, 12], ['Micro et haut-parleur USB de conférence', 1, 40], ['Alimentation 6 V, 10 A et fusible', 1, 30], ['Ressorts, roulement de base, visserie', 1, 20], ['Bras et abat-jour : impression 3D, ou lampe d’architecte à transformer', 1, 25]],
  cablage: [['Caméra', 'Connecteur CAM/DISP du Pi 5', 'Nappe du modèle Pi 5, plus étroite d’un côté'], ['ESP32', 'USB du Pi', 'Porte les ordres et l’alimentation de l’ESP32'], ['PCA9685, SDA et SCL', 'ESP32 D21 et D22', ''], ['PCA9685, VCC', 'ESP32 3V3', ''], ['PCA9685, V+', 'Alimentation 6 V', 'Avec le fusible, et un interrupteur à portée de main'], ['Servos 0 à 4', 'PCA9685, sorties 0 à 4', 'Base, épaule, coude, tête, inclinaison'], ['Anneau, DIN', 'ESP32 D13', 'À travers le 74AHCT125, alimenté en 5 V'], ['Anneau, 5V', 'Broche 5V du Pi', '16 LED à luminosité limitée ; jamais le 6 V'], ['Masse du 6 V', 'GND de l’ESP32', 'Masses communes']],
  etapes: [['Le squelette sans moteur', 'Monte la base, deux bras de 18 cm et la tête. Équilibre l’ensemble avec les ressorts.', 'la lampe tient presque seule dans toutes les positions'], ['Les muscles', 'Charge le programme de l’ESP32 et règle les butées, servo par servo, bras démonté.', 'tu tapes « S 0 120 » et la base tourne en douceur'], ['Les yeux', 'Installe la caméra, puis apprends-lui ton visage avec douze prises.', 'elle affiche ton prénom à deux mètres, et « inconnu » pour un ami'], ['Le regard', 'Relie la position du visage à la base et à la tête.', 'elle te suit quand tu marches, sans trembler quand tu es immobile'], ['La voix', 'Reprends la voix de Bouille. Donne le prénom reconnu au cerveau, avec l’heure.', 'elle te salue par ton prénom, une fois par arrivée'], ['Le caractère', 'Associe un geste à chaque humeur : tête penchée quand elle écoute, hochement pour oui, sommeil le soir.', 'un visiteur devine son humeur sans explication'], ['La soirée d’essai', 'Laisse-la en marche trois heures, en restant à côté.', 'aucun servo brûlant, aucun redémarrage du Pi']],
  codes: [['Les muscles, ESP32', MUSCLES], ['Le regard, Raspberry Pi', VISAGE], ['La conversation, Raspberry Pi', VOIX]],
  note: 'Pourquoi des servos de 25 kg·cm ? Bras tendu à 36 cm, avec une tête de 150 g, l’épaule porte environ 10 kg·cm. Un MG996R bloque à 11 : il serait à sa limite. Un DS3225 en donne environ le double, et les ressorts le soulagent encore.',
},
{
  id: 'roulo', nom: 'Roulo', sous: 'Le compagnon qui roule, regarde et discute', niveau: 'Avancé', duree: '2 à 3 mois', cerveau: 'Raspberry Pi 5 + ESP32', carte: 'pi5',
  sait: ['Se promène, évite les meubles et s’arrête au bord des marches', 'Vient vers toi quand tu l’appelles', 'Reprend la voix et la reconnaissance de Luma'],
  limite: 'Il roule sur sol plat. Les tapis épais et les seuils l’arrêtent.',
  pourquoi: 'Même cerveau que Luma, avec trois nouveautés : des roues, une batterie et des obstacles.',
  phrases: { bonjour: 'Hé ! J’arrive, attends-moi !', inconnu: 'Oh, un visiteur. Je garde un peu mes distances.', parle: 'Je suis Roulo. J’évite les pieds de chaise, la plupart du temps.' },
  pieces: [['Raspberry Pi 5, 4 Go (si tu ne l’as pas déjà)', 1, 115], ['Ventilateur et carte microSD', 1, 20], ['Carte ESP32 DevKit', 1, 12], ['Moteurs à réducteur 12 V, 100 tours/min, avec codeurs', 2, 20], ['Pilote de moteurs TB6612FNG', 1, 8], ['Roues 65 à 80 mm et roue folle', 1, 14], ['Capteurs de distance VL53L0X', 3, 6], ['Capteurs infrarouges de vide', 2, 3], ['Caméra Raspberry Pi Module 3 et nappe pour Pi 5', 1, 34], ['Écran 4 à 5 pouces', 1, 45], ['Micro et haut-parleur USB', 1, 35], ['Batterie 12 V fermée, avec protection et chargeur', 1, 45], ['Convertisseur 12 V vers 5 V, 5 A', 1, 14], ['Arrêt d’urgence, fusible, interrupteur', 1, 12], ['Châssis : impression 3D ou contreplaqué', 1, 25]],
  cablage: [['Batterie 12 V', 'Fusible, puis arrêt d’urgence', 'L’arrêt d’urgence coupe les moteurs, pas le Pi'], ['Convertisseur 5 V, 5 A', 'Alimentation du Pi 5', 'Autorise ensuite le courant USB complet dans la configuration du Pi'], ['TB6612, VM', '12 V des moteurs', ''], ['TB6612, VCC', 'ESP32 3V3', ''], ['PWMA, AIN1, AIN2', 'ESP32 D25, D26, D27', 'Moteur gauche'], ['PWMB, BIN1, BIN2', 'ESP32 D33, D32, D23', 'Moteur droit'], ['STBY', 'ESP32 D19', 'À la masse, tout s’arrête'], ['Codeurs', 'ESP32 D34, D35, VP, VN', 'En 3,3 V ; ces broches n’ont pas de résistance interne'], ['Trois VL53L0X', 'ESP32 D21 et D22', 'Même adresse au départ : relie leurs XSHUT à D16, D17 et D18 pour les renommer'], ['Capteurs de vide', 'ESP32 D13 et D14', 'Sortie en 3,3 V']],
  etapes: [['Rouler, sur cales', 'Roues en l’air, teste chaque moteur dans les deux sens.', 'l’arrêt d’urgence coupe tout, à chaque essai'], ['Rouler droit', 'Compte les tours avec les codeurs et corrige la différence.', 'moins de 5 cm d’écart sur deux mètres'], ['Ne rien heurter', 'L’ESP32 freine tout seul, même si le Pi ne répond plus.', 'il s’arrête devant ta main et devant une marche, dix fois sur dix'], ['Reprendre la tête de Luma', 'Installe la caméra, la voix et le visage à l’écran.', 'il tourne vers toi quand tu lui parles'], ['Venir vers toi', 'Avance tant que ton visage est petit dans l’image, puis s’arrête à un mètre.', 'il te rejoint à travers une pièce rangée'], ['Vivre sa vie', 'Alterne exploration, sieste et bavardage. Plus tard, une carte de la maison avec ROS 2 et un lidar.', 'une heure sans intervention']],
  codes: [['Rouler et freiner, ESP32', c(`
// Ordres du Pi : "M 120 120" (vitesses gauche et droite, de -255 à 255).
// Sans nouvel ordre pendant 400 ms, le robot s'arrête : c'est voulu.
// Commence avec un seul capteur VL53L0X branché, celui de l'avant.
// Bibliothèque : VL53L0X (Pololu). Carte : esp32 version 3 ou plus.
#include <Wire.h>
#include <VL53L0X.h>

const int PWM_G = 25, G1 = 26, G2 = 27, PWM_D = 33, D1_ = 32, D2_ = 23, STBY = 19;
const int VIDE_G = 13, VIDE_D = 14;
const int VIDE = HIGH;          // selon le capteur : vérifie au-dessus du bord d'une table
VL53L0X avant;
char ligne[40];
int n = 0, vg = 0, vd = 0;
unsigned long ordre = 0;

void moteur(int pwm, int a, int b, int v) {
  digitalWrite(a, v > 0);
  digitalWrite(b, v < 0);
  ledcWrite(pwm, min(abs(v), 255));
}

void setup() {
  Serial.begin(115200);
  for (int p : {G1, G2, D1_, D2_, STBY}) pinMode(p, OUTPUT);
  pinMode(VIDE_G, INPUT);
  pinMode(VIDE_D, INPUT);
  ledcAttach(PWM_G, 20000, 8);
  ledcAttach(PWM_D, 20000, 8);
  Wire.begin(21, 22);
  avant.setTimeout(100);
  if (!avant.init()) {          // pas de capteur, pas de mouvement
    while (true) { Serial.println("Capteur avant absent"); delay(1000); }
  }
  avant.startContinuous(30);
  digitalWrite(STBY, HIGH);
}

void loop() {
  while (Serial.available()) {
    char k = Serial.read();
    if (k == '\\n') {
      ligne[n] = 0; n = 0;
      if (sscanf(ligne, "M %d %d", &vg, &vd) == 2) ordre = millis();
    } else if (n < 39) ligne[n++] = k;
  }
  int mm = avant.readRangeContinuousMillimeters();
  bool obstacle = mm < 250 || avant.timeoutOccurred();
  bool vide = digitalRead(VIDE_G) == VIDE || digitalRead(VIDE_D) == VIDE;
  bool avance = vg + vd > 0;
  bool perdu = millis() - ordre > 400;
  if (perdu || (avance && (obstacle || vide))) { vg = 0; vd = 0; }
  moteur(PWM_G, G1, G2, vg);
  moteur(PWM_D, D1_, D2_, vd);
}`)], ['Le regard, Raspberry Pi', VISAGE], ['La conversation, Raspberry Pi', VOIX]],
},
{
  id: 'pince', nom: 'Pince', sous: 'Le bras qui range ton bureau', niveau: 'Avancé', duree: '1 à 2 mois', cerveau: 'PC, ou Raspberry Pi 5', carte: 'pi5',
  sait: ['Attrape de petits objets et les range', 'Apprend un geste quand tu le lui montres', 'Obéit à la voix, avec la voix de Bouille'],
  limite: 'Il soulève quelques centaines de grammes au plus, bras replié.',
  pourquoi: 'Pars d’un modèle ouvert, le SO-101 : ses pièces, ses plans et son logiciel LeRobot existent déjà. Dessiner un bras soi-même prend des mois.',
  phrases: { bonjour: 'Bonjour ! J’ai déjà déplacé ce cube quarante fois.', inconnu: 'Bonjour. Garde tes doigts hors de portée, s’il te plaît.', parle: 'Je suis Pince. Montre-moi un geste cinquante fois et je le refais.' },
  pieces: [['Servos à retour de position STS3215', 6, 18], ['Carte de commande pour servos série', 1, 15], ['Alimentation 5 V, 5 A (servos « 7,4 V ») ou 12 V, 5 A (servos « 12 V »)', 1, 20], ['Pièces imprimées en 3D (environ 500 g de PLA)', 1, 20], ['Serre-joints et visserie', 1, 14], ['Caméra USB', 1, 25]],
  cablage: [['Servos 1 à 6', 'En chaîne, l’un après l’autre', 'Donne d’abord un numéro à chaque servo, un seul branché à la fois'], ['Premier servo', 'Carte de commande', ''], ['Carte de commande', 'USB du PC', 'Les ordres'], ['Alimentation', 'Carte de commande', 'Version « 7,4 V » : alimentation 5 V. Version « 12 V » : alimentation 12 V. Une erreur brûle les six servos'], ['Caméra', 'USB du PC', 'Fixée au-dessus du plan de travail']],
  etapes: [['Numéroter les servos', 'Un par un, avant tout montage.', 'chacun répond à son numéro'], ['Assembler', 'Suis le guide du SO-101. Fixe la base à la table.', 'le bras bouge à la main, sans point dur'], ['Calibrer', 'Enregistre le milieu et les butées de chaque articulation.', 'il revient à la même pose à quelques millimètres près'], ['Répéter une pose', 'Enregistre des positions à la main et rejoue-les.', 'il déplace un cube posé toujours au même endroit'], ['Montrer un geste', 'Fais une cinquantaine de démonstrations, puis entraîne un modèle avec LeRobot. Un second bras pour guider le premier facilite beaucoup la chose.', 'il attrape le cube même s’il a bougé de quelques centimètres'], ['Commander à la voix', 'Relie « range le stylo » à un geste appris, jamais à un mouvement inventé.', 'une phrase inconnue ne déclenche rien']],
  codes: [['Calculer les angles du bras, Python', c(`
# Où placer l'épaule et le coude pour atteindre un point ? (cinématique inverse)
from math import acos, atan2, cos, degrees, hypot, sin

BRAS, AVANT_BRAS = 116.0, 135.0      # longueurs en mm : mesure les tiennes

def angles(x, y, z):
    """x vers l'avant, y vers la gauche, z au-dessus de l'épaule, en mm."""
    base = atan2(y, x)
    r = hypot(x, y)
    d2 = r * r + z * z
    c = (d2 - BRAS**2 - AVANT_BRAS**2) / (2 * BRAS * AVANT_BRAS)
    if not -1 <= c <= 1:
        raise ValueError("Hors de portée")
    coude = acos(c)
    epaule = atan2(z, r) + atan2(AVANT_BRAS * sin(coude), BRAS + AVANT_BRAS * cos(coude))
    return degrees(base), degrees(epaule), degrees(coude)

print(angles(180, 40, 20))`)]],
},
{
  id: 'quatro', nom: 'Quatro', sous: 'Le petit quadrupède', niveau: 'Avancé', duree: '2 à 3 mois', cerveau: 'ESP32', carte: 'esp32',
  sait: ['Marche, tourne, s’assied et se couche', 'Se pilote depuis le téléphone, en Wi-Fi', 'Garde l’équilibre avec un capteur d’inclinaison'],
  limite: 'Trop petit pour porter un Pi 5 : sa conversation passe par le PC, en Wi-Fi.',
  pourquoi: 'Le plus spectaculaire, et le plus long à régler. À garder pour la fin.',
  phrases: { bonjour: 'Je te reconnais ! Regarde, je marche !', inconnu: 'Grr. Enfin, bonjour.', parle: 'Je suis Quatro. J’ai huit moteurs et un seul talent : je ne tombe presque plus.' },
  pieces: [['Carte ESP32 DevKit', 1, 12], ['Servos à engrenages métal MG90S (dont 2 de rechange)', 10, 7], ['Pilote de servos PCA9685', 1, 9], ['Capteur d’inclinaison MPU6050', 1, 5], ['Batterie 7,4 V avec protection, et chargeur', 1, 30], ['Convertisseur réglable vers 5,5 V, 8 A', 1, 12], ['Fusible, interrupteur, fils souples', 1, 10], ['Corps et pattes : impression 3D', 1, 15], ['Visserie M2 et M3, gaine caoutchouc', 1, 12]],
  cablage: [['Batterie', 'Fusible, interrupteur, convertisseur', 'Règle 5,5 V avant de brancher un servo'], ['Convertisseur', 'PCA9685, V+', ''], ['Convertisseur', 'ESP32 VIN', ''], ['PCA9685, SDA et SCL', 'ESP32 D21 et D22', 'VCC au 3V3'], ['MPU6050, SDA et SCL', 'ESP32 D21 et D22', 'Même bus, adresse différente'], ['Servos 0 à 7', 'PCA9685, sorties 0 à 7', 'Hanche puis genou, patte par patte'], ['Toutes les masses', 'GND commun', '']],
  etapes: [['Une seule patte', 'Deux servos, une patte, vissée à une planche.', 'le pied dessine un rectangle propre dans l’air'], ['Les quatre pattes', 'Assemble avec tous les servos à 90 degrés.', 'debout, le corps est de niveau et les servos se taisent'], ['Le trot', 'Fais bouger les pattes par paires en diagonale, lentement.', 'deux mètres sans tomber'], ['L’équilibre', 'Lis l’inclinaison et corrige la hauteur des pattes.', 'il reste droit sur une planche inclinée de 10 degrés'], ['La télécommande', 'L’ESP32 sert une page web avec quatre flèches.', 'tu le pilotes depuis ton téléphone'], ['Lui donner la parole', 'Un petit haut-parleur I²S, et la voix de Bouille envoyée par le PC.', 'il répond quand tu l’appelles']],
  codes: [['La marche, ESP32', c(`
// Trot : les pattes en diagonale avancent ensemble. Bibliothèque : Adafruit PWM Servo Driver
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

const float CUISSE = 50, TIBIA = 50;             // mm
const float DEG = 180.0 / PI;
const int SENS[4] = {1, -1, 1, -1};              // servos montés en miroir : gauche, droite
const float PHASE[4] = {0, 0.5, 0.5, 0};         // avant gauche, avant droite, arrière gauche, arrière droite
Adafruit_PWMServoDriver servos;

void servo(int i, float angle) {
  servos.writeMicroseconds(i, 500 + constrain(angle, 10, 170) * 2000 / 180);
}

// Pied à x mm vers l'avant et y mm sous la hanche
void patte(int p, float x, float y) {
  float c = constrain((x * x + y * y - CUISSE * CUISSE - TIBIA * TIBIA) / (2 * CUISSE * TIBIA), -1, 1);
  float genou = acos(c);
  float hanche = atan2(x, y) - atan2(TIBIA * sin(genou), CUISSE + TIBIA * cos(genou));
  servo(p * 2,     90 + SENS[p] * hanche * DEG);
  servo(p * 2 + 1, 90 + SENS[p] * (genou * DEG - 90));
}

void setup() {
  Wire.begin(21, 22);
  servos.begin();
  servos.setPWMFreq(50);
  for (int p = 0; p < 4; p++) patte(p, 0, 75);
  delay(2000);
}

void loop() {
  float t = millis() / 1200.0;                   // un pas toutes les 1,2 s
  for (int p = 0; p < 4; p++) {
    float f = fmod(t + PHASE[p], 1.0);
    float x, y;
    if (f < 0.5) { x = -20 + 80 * f;         y = 75 - 18 * sin(f * 2 * PI); }  // en l'air, vers l'avant
    else         { x =  20 - 80 * (f - 0.5); y = 75; }                         // au sol, pousse
    patte(p, x, y);
  }
  delay(15);
}`)]],
}];

export const REGLES = [
  ['Les moteurs ont leur propre alimentation', 'Un servo bloqué tire plusieurs ampères. Branché sur la carte, il la fait redémarrer ou la grille. Relie seulement les masses.'],
  ['Pas de 230 V dans le montage', 'Achète des alimentations finies. Tout ce que tu câbles reste sous 12 V.'],
  ['Batteries fermées, avec protection', 'Charge-les sous surveillance, avec le chargeur prévu, jamais la nuit.'],
  ['Un visage est une donnée personnelle', 'Garde les empreintes sur le robot, demande l’accord des gens, et ajoute un cache devant la caméra. Pas de reconnaissance dans un lieu qui reçoit du public.'],
];
