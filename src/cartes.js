// Les neuf cartes. Cotes en millimètres, origine au coin bas gauche, vue de dessus.
// P(id, forme, x, y, largeur, profondeur, hauteur, nom, explication, options) ; sans nom = simple décor.
const P = (id, type, x, y, w, d, h, nom, desc, o = {}) => ({ id, type, x, y, w, d, h, nom, desc, ...o });
// R : une rangée de broches. genre F = femelle, M = mâle, T = trous au bord. lab = décalage du texte imprimé.
const R = (x, y, pins, genre = 'T', lab = 2.6, dx = 2.54, dy = 0) => ({ x, y, pins: pins.trim().split(/\s+/), genre, lab, dx, dy });
const B = (id, nom, desc, rangs) => ({ id, type: 'broches', nom, desc, rangs });

const code = s => s.trim();
const blinkArduino = (pin, extra = '') => code(`
// La LED de la carte clignote : le « bonjour » de l'électronique.
const int LED = ${pin};${extra}

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("LED : HIGH");
  delay(500);
  digitalWrite(LED, LOW);
  Serial.println("LED : LOW");
  delay(500);
}`);

const pi40 = [
  '3V3 GPIO2 GPIO3 GPIO4 GND GPIO17 GPIO27 GPIO22 3V3 GPIO10 GPIO9 GPIO11 GND GPIO0 GPIO5 GPIO6 GPIO13 GPIO19 GPIO26 GND',
  '5V 5V GND GPIO14 GPIO15 GPIO18 GND GPIO23 GPIO24 GND GPIO25 GPIO8 GPIO7 GPIO1 GND GPIO12 GND GPIO16 GPIO20 GPIO21'];
const pi40notes = {
  GPIO2: ['bus', 'I²C : SDA. Servos (PCA9685), écrans, capteurs.'], GPIO3: ['bus', 'I²C : SCL.'],
  GPIO14: ['bus', 'UART : TX, liaison série.'], GPIO15: ['bus', 'UART : RX, liaison série.'],
  GPIO10: ['bus', 'SPI : MOSI.'], GPIO9: ['bus', 'SPI : MISO.'], GPIO11: ['bus', 'SPI : horloge SCLK.'],
  GPIO8: ['bus', 'SPI : sélection CE0.'], GPIO7: ['bus', 'SPI : sélection CE1.'],
  GPIO0: ['bus', 'Réservée à l’identification des cartes HAT. À laisser libre.'], GPIO1: ['bus', 'Réservée à l’identification des cartes HAT. À laisser libre.'],
  GPIO18: ['num', 'PWM matériel, ou horloge I²S (BCLK) pour le son.'], GPIO12: ['num', 'PWM matériel.'], GPIO13: ['num', 'PWM matériel.'], GPIO19: ['num', 'PWM matériel, ou I²S (LRCLK) pour le son.'],
  GPIO20: ['num', 'Entrée-sortie, ou entrée I²S (micro numérique).'], GPIO21: ['num', 'Entrée-sortie, ou sortie I²S (ampli MAX98357A).'],
};
const codePi = code(`
# Une LED sur GPIO17, avec une résistance de 330 ohms vers GND.
from gpiozero import LED
from time import sleep

led = LED(17)

while True:
    led.on()
    sleep(0.5)
    led.off()
    sleep(0.5)
`);
const unoPins = {
  SCL: ['bus', 'I²C : horloge. Même ligne que A5.'], SDA: ['bus', 'I²C : données. Même ligne que A4.'], AREF: ['ctl', 'Tension de référence des entrées analogiques.'],
  13: ['bus', 'SPI : horloge SCK, et LED « L » de la carte.'], 12: ['bus', 'SPI : MISO.'], 11: ['bus', 'SPI : MOSI. Fait aussi du PWM.'], 10: ['bus', 'SPI : SS. Fait aussi du PWM.'],
  9: ['num', 'PWM : dose une lumière, commande un servo.'], 6: ['num', 'PWM.'], 5: ['num', 'PWM.'], 3: ['num', 'PWM et interruption.'], 2: ['num', 'Interruption : réagit tout de suite à un signal.'],
  1: ['bus', 'UART : TX. Partagée avec l’USB.'], 0: ['bus', 'UART : RX. Partagée avec l’USB.'], NC: ['nc', 'Non connectée.'], IOREF: ['alim', 'Indique la tension logique aux cartes d’extension.'],
  A4: ['ana', 'Entrée analogique, ou I²C SDA.'], A5: ['ana', 'Entrée analogique, ou I²C SCL.'],
};
const nanoPins = { ...unoPins };
for (const n of ['13', '12', '11', '10', '9', '6', '5', '3', '2']) nanoPins['D' + n] = unoPins[n];
Object.assign(nanoPins, { TX1: unoPins[1], RX0: unoPins[0], A6: ['ana', 'Entrée analogique seulement.'], A7: ['ana', 'Entrée analogique seulement.'] });

const unoTop = [R(18.8, 50.8, 'SCL SDA AREF GND 13 12 11 10 9 8', 'F', -3), R(45.72, 50.8, '7 6 5 4 3 2 1 0', 'F', -3)];

export const CARTES = [
{
  id: 'uno', nom: 'Arduino Uno R3', marque: 'Arduino, 2010', W: 68.6, H: 53.4, pcb: '#0d6f78', trous: [[14, 2.5], [15.3, 50.7], [66.1, 7.6], [66.1, 35.5]],
  accroche: 'La carte pour débuter : solide, et tout est documenté.', niveau: 'Débutant',
  intro: 'L’Uno exécute un seul petit programme, en boucle, sans système d’exploitation. Il démarre en une seconde et réagit toujours dans les mêmes délais. Les fils se piquent directement dans ses connecteurs, sans soudure.',
  specs: { mcu: 'ATmega328P', freq: '16 MHz', flash: '32 Ko', ram: '2 Ko', gpio: '14 + 6', ana: '6 (10 bits)', radio: 'Non', volt: '5 V', prix: '≈ 25' },
  forts: ['Supporte bien les erreurs de débutant', 'Des cartes d’extension s’enfichent dessus', 'La puce se retire de son support et se remplace'],
  attention: ['20 mA au plus par broche : une LED veut une résistance, un moteur veut un pilote', 'N’alimente pas de servos par la broche 5V', 'Pas de Wi-Fi, et trop peu de mémoire pour la voix ou l’image'],
  robot: 'Idéal pour apprendre les capteurs, les LED et un premier servo. Trop juste pour un robot qui parle.',
  notes: unoPins, langage: 'Arduino C++', code: blinkArduino('LED_BUILTIN'),
  parts: [
    P('mcu', 'dip', 47, 17, 35.5, 7.4, 4.6, 'Microcontrôleur ATmega328P', 'Le cerveau : il exécute ton programme.', { txt: 'ATMEGA328P' }),
    P('usb', 'usbB', 6, 38, 16, 12, 10.8, 'Prise USB-B', 'Relie la carte à l’ordinateur : programme et alimentation.'),
    P('usbchip', 'puce', 25, 37, 5, 5, 1, 'Pont USB ATmega16U2', 'Traduit l’USB en liaison série pour le microcontrôleur.', { txt: '16U2' }),
    P('jack', 'jack', 5, 7.5, 14, 9, 10.8, 'Prise d’alimentation 7 à 12 V', 'Pour alimenter la carte sans ordinateur.'),
    P('reg', 'sot', 18, 23, 6.5, 3.5, 1.7, 'Régulateur 5 V', 'Abaisse la tension du jack à 5 V. Il chauffe si on lui en demande trop.'),
    P('cap', 'condo', 19, 13, 6.3, 6.3, 5.8, 'Condensateur 47 µF', 'Lisse l’alimentation.'),
    P('', 'condo', 25.8, 13, 6.3, 6.3, 5.8),
    B('dig', 'Broches numériques 0 à 13', 'Entrées et sorties 0 ou 5 V. Les 3, 5, 6, 9, 10 et 11 font du PWM.', unoTop),
    B('pow', 'Broches d’alimentation', '5V, 3.3V, GND et Vin, pour les capteurs et les modules.', [R(27.94, 2.54, 'NC IOREF RESET 3.3V 5V GND GND Vin', 'F', 3)]),
    B('ana', 'Entrées analogiques A0 à A5', 'Mesurent une tension de 0 à 5 V, rendue par un nombre de 0 à 1023.', [R(50.8, 2.54, 'A0 A1 A2 A3 A4 A5', 'F', 3)]),
    P('ledl', 'led', 29, 44, 2, 1.2, .8, 'LED « L »', 'Branchée sur la broche 13. C’est elle qui clignote au premier essai.', { c: '#ffb02e' }),
    P('ledtx', 'led', 31.5, 38, 2, 1.2, .8, 'LED TX et RX', 'Clignotent quand la carte échange avec l’ordinateur.', { c: '#ffd34d' }),
    P('ledon', 'led', 60, 38, 2, 1.2, .8, 'LED d’alimentation', 'Allumée : la carte est sous tension.', { c: '#3dff7c' }),
    P('rst', 'bouton', 6, 49, 6, 5, 3.5, 'Bouton Reset', 'Relance le programme depuis le début.'),
    P('qz', 'quartz', 27, 27, 10.5, 4, 3.4, 'Quartz 16 MHz', 'Donne la cadence : 16 millions de battements par seconde.'),
    P('icsp', 'pins', 64.5, 27.5, 5, 7.6, 8, 'Connecteur ICSP', 'Programme la puce directement, sans l’USB.', { nx: 2, ny: 3 }),
  ],
},
{
  id: 'nano', nom: 'Arduino Nano', marque: 'Arduino, 2008', W: 45, H: 18, pcb: '#14549a', trous: [[1.6, 1.6], [1.6, 16.4], [43.4, 1.6], [43.4, 16.4]],
  accroche: 'Un Uno de la taille d’un pouce.', niveau: 'Débutant',
  intro: 'Même puce que l’Uno, donc mêmes programmes, dans un format qui se pique sur une plaque d’essai et se cache dans un petit objet.',
  specs: { mcu: 'ATmega328P', freq: '16 MHz', flash: '32 Ko', ram: '2 Ko', gpio: '22', ana: '8 (10 bits)', radio: 'Non', volt: '5 V', prix: '≈ 5 à 25' },
  forts: ['Tient dans un boîtier minuscule', 'Deux entrées analogiques de plus que l’Uno', 'Copies très bon marché'],
  attention: ['A6 et A7 lisent des tensions, rien d’autre', 'Les copies demandent souvent le pilote USB CH340', 'Pas de Wi-Fi'],
  robot: 'Bien pour un petit robot autonome sans voix, par exemple un suiveur de ligne.',
  notes: nanoPins, langage: 'Arduino C++', code: blinkArduino('LED_BUILTIN'),
  parts: [
    P('mcu', 'puce', 25, 9, 7, 7, 1.1, 'Microcontrôleur ATmega328P', 'La puce de l’Uno, en version plate soudée.', { txt: '328P', rot: 45 }),
    P('usb', 'usb', 3, 9, 9, 7.6, 3.9, 'Prise mini-USB', 'Programme et alimentation.'),
    P('rst', 'bouton', 17, 9, 3.4, 5.6, 2, 'Bouton Reset', 'Relance le programme.'),
    P('leds', 'led', 34, 9, 1.4, 5, .8, 'LED de la carte', 'TX, RX, alimentation, et « L » sur la broche 13.', { c: '#ffb02e' }),
    P('icsp', 'pins', 41, 9, 5, 7.6, 8, 'Connecteur ICSP', 'Programmation directe de la puce.', { nx: 2, ny: 3 }),
    B('haut', 'Rangée numérique', 'D2 à D12, plus la liaison série TX et RX.', [R(4.7, 16.7, 'D12 D11 D10 D9 D8 D7 D6 D5 D4 D3 D2 GND RST RX0 TX1', 'T', -2.2)]),
    B('bas', 'Rangée analogique et alimentation', 'A0 à A7, 5V, 3V3 et VIN.', [R(4.7, 1.3, 'D13 3V3 AREF A0 A1 A2 A3 A4 A5 A6 A7 5V RST GND VIN', 'T', 2.2)]),
  ],
},
{
  id: 'mega', nom: 'Arduino Mega 2560', marque: 'Arduino, 2010', W: 101.6, H: 53.4, pcb: '#0d6f78', trous: [[14, 2.5], [15.3, 50.7], [90.2, 50.7], [96.5, 2.5]],
  accroche: 'Quand l’Uno n’a plus assez de broches.', niveau: 'Débutant',
  intro: 'Le grand frère de l’Uno : 54 broches numériques, 16 entrées analogiques et quatre liaisons série. Il a longtemps équipé les imprimantes 3D.',
  specs: { mcu: 'ATmega2560', freq: '16 MHz', flash: '256 Ko', ram: '8 Ko', gpio: '54 + 16', ana: '16 (10 bits)', radio: 'Non', volt: '5 V', prix: '≈ 20 à 45' },
  forts: ['Assez de broches pour beaucoup de capteurs', 'Quatre liaisons série matérielles', 'Accepte la plupart des extensions de l’Uno'],
  attention: ['L’I²C est sur 20 et 21, pas sur A4 et A5', 'Encombrant pour un robot', 'Même vitesse que l’Uno, pas de Wi-Fi'],
  robot: 'Utile pour un gros montage plein de capteurs et de moteurs. Sinon, préfère l’ESP32.',
  notes: { ...unoPins, SDA: ['bus', 'I²C : données. Même ligne que 20.'], SCL: ['bus', 'I²C : horloge. Même ligne que 21.'], 13: ['num', 'PWM, et LED « L » de la carte.'], 12: ['num', 'PWM.'], 11: ['num', 'PWM.'], 10: ['num', 'PWM.'], 8: ['num', 'PWM.'], 7: ['num', 'PWM.'], 4: ['num', 'PWM.'], 2: ['num', 'PWM et interruption.'], A4: null, A5: null,
    14: ['bus', 'UART 3 : TX.'], 15: ['bus', 'UART 3 : RX.'], 16: ['bus', 'UART 2 : TX.'], 17: ['bus', 'UART 2 : RX.'], 18: ['bus', 'UART 1 : TX.'], 19: ['bus', 'UART 1 : RX.'], 20: ['bus', 'I²C : SDA.'], 21: ['bus', 'I²C : SCL.'], 50: ['bus', 'SPI : MISO.'], 51: ['bus', 'SPI : MOSI.'], 52: ['bus', 'SPI : SCK.'], 53: ['bus', 'SPI : SS.'] },
  langage: 'Arduino C++', code: blinkArduino('LED_BUILTIN'),
  parts: [
    P('mcu', 'puce', 57, 26, 14, 14, 1.2, 'Microcontrôleur ATmega2560', 'Huit fois plus de mémoire programme que l’Uno, à la même vitesse.', { txt: 'ATMEGA2560' }),
    P('usb', 'usbB', 6, 38, 16, 12, 10.8, 'Prise USB-B', 'Programme et alimentation.'),
    P('usbchip', 'puce', 25, 37, 5, 5, 1, 'Pont USB ATmega16U2', 'Traduit l’USB en liaison série.', { txt: '16U2' }),
    P('jack', 'jack', 5, 7.5, 14, 9, 10.8, 'Prise d’alimentation 7 à 12 V', 'Alimentation sans ordinateur.'),
    P('reg', 'sot', 18, 23, 6.5, 3.5, 1.7, 'Régulateur 5 V', 'Fabrique le 5 V à partir du jack.'),
    P('', 'condo', 19, 13, 6.3, 6.3, 5.8), P('', 'condo', 25.8, 13, 6.3, 6.3, 5.8),
    P('qz', 'quartz', 40, 34, 10.5, 4, 3.4, 'Quartz 16 MHz', 'Donne la cadence.'),
    P('rst', 'bouton', 78, 30, 6, 6, 3.5, 'Bouton Reset', 'Relance le programme.'),
    P('icsp', 'pins', 72, 26, 5, 7.6, 8, 'Connecteur ICSP', 'Programmation directe, et bus SPI des extensions.', { nx: 2, ny: 3 }),
    B('dig', 'Broches numériques 0 à 13', 'Toutes les broches de 2 à 13 font du PWM.', unoTop),
    B('com', 'Broches de communication 14 à 21', 'Trois liaisons série de plus, et l’I²C.', [R(68.58, 50.8, '14 15 16 17 18 19 20 21', 'F', -3)]),
    B('pow', 'Broches d’alimentation', '5V, 3.3V, GND et Vin.', [R(27.94, 2.54, 'NC IOREF RESET 3.3V 5V GND GND Vin', 'F', 3)]),
    B('ana', 'Entrées analogiques A0 à A15', 'Seize mesures de tension, de 0 à 5 V.', [R(50.8, 2.54, 'A0 A1 A2 A3 A4 A5 A6 A7', 'F', 3), R(73.66, 2.54, 'A8 A9 A10 A11 A12 A13 A14 A15', 'F', 3)]),
    B('dbl', 'Double rangée 22 à 53', 'Trente-deux broches numériques simples, et le SPI de 50 à 53.', [
      R(93.98, 50.8, '5V 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 GND', 'F', 2.6, 0, -2.54), R(96.52, 50.8, '5V 23 25 27 29 31 33 35 37 39 41 43 45 47 49 51 53 GND', 'F', -2.4, 0, -2.54)]),
  ],
},
{
  id: 'esp32', nom: 'ESP32 DevKit V1', marque: 'Puce Espressif, carte DOIT', W: 51.5, H: 28.5, pcb: '#1b1d20', trous: [[2.2, 2.2], [2.2, 26.3], [49.3, 2.2], [49.3, 26.3]],
  accroche: 'Wi-Fi, Bluetooth et de la puissance pour le prix d’un café.', niveau: 'Intermédiaire',
  intro: 'Deux cœurs à 240 MHz et la radio intégrée. C’est la carte « muscles » de presque tous les robots proposés ici : elle s’occupe des servos et des LED pendant qu’un ordinateur réfléchit.',
  specs: { mcu: 'ESP32 (2 cœurs LX6)', freq: '240 MHz', flash: '4 Mo', ram: '520 Ko', gpio: '25', ana: '15 (12 bits)', radio: 'Wi-Fi + Bluetooth', volt: '3,3 V', prix: '≈ 8 à 15' },
  forts: ['Wi-Fi et Bluetooth intégrés', 'PWM sur presque toutes les sorties', 'Se programme avec Arduino ou MicroPython'],
  attention: ['Jamais de 5 V sur une broche : la puce est en 3,3 V', 'GPIO 34, 35, 36 et 39 : entrées seulement', 'Avec le Wi-Fi allumé, l’ADC2 (D2, D4, D12 à D15, D25 à D27) ne lit plus'],
  robot: 'La meilleure carte pour commencer les robots. Elle suffit seule pour Lueur et Quatro.',
  notes: { VP: ['ana', 'GPIO36 : entrée seulement, analogique.'], VN: ['ana', 'GPIO39 : entrée seulement, analogique.'], D34: ['ana', 'Entrée seulement, analogique.'], D35: ['ana', 'Entrée seulement, analogique.'], D32: ['ana', 'Entrée-sortie, analogique, tactile.'], D33: ['ana', 'Entrée-sortie, analogique, tactile.'], D25: ['ana', 'Sortie analogique vraie (DAC), ou I²S.'], D26: ['ana', 'Sortie analogique vraie (DAC), ou I²S.'],
    D21: ['bus', 'I²C : SDA.'], D22: ['bus', 'I²C : SCL.'], D23: ['bus', 'SPI : MOSI.'], D19: ['bus', 'SPI : MISO.'], D18: ['bus', 'SPI : SCK.'], D5: ['bus', 'SPI : CS. Lue au démarrage.'], TX0: ['bus', 'UART 0 : TX. Partagée avec l’USB.'], RX0: ['bus', 'UART 0 : RX. Partagée avec l’USB.'], TX2: ['bus', 'GPIO17, UART 2 : TX.'], RX2: ['bus', 'GPIO16, UART 2 : RX.'], D12: ['num', 'Lue au démarrage : ne doit pas être à l’état haut à ce moment.'], D2: ['num', 'LED bleue de la carte. Lue au démarrage.'], D15: ['num', 'Lue au démarrage.'], EN: ['ctl', 'Active la puce. À la masse, elle redémarre.'] },
  langage: 'Arduino C++', code: blinkArduino('2'),
  parts: [
    P('mcu', 'module', 37.5, 14.25, 25.5, 18, 3.2, 'Module ESP32-WROOM-32', 'Le processeur double cœur, sa mémoire et la radio, sous un capot métallique.', { txt: 'ESP32' }),
    P('ant', 'antenne', 47.5, 14.25, 5.6, 17, .3, 'Antenne Wi-Fi et Bluetooth', 'La piste en zigzag. Pas de métal tout près, sinon la portée baisse.', { z: .9 }),
    P('usb', 'usb', 2.6, 14.25, 5.6, 7.6, 2.8, 'Prise micro-USB', 'Programme et alimentation.'),
    P('usbchip', 'puce', 13.5, 14.25, 5, 5, .9, 'Pont USB CP2102', 'Traduit l’USB en liaison série.', { txt: 'CP2102' }),
    P('reg', 'sot', 19.5, 17.6, 3.5, 6.5, 1.7, 'Régulateur 3,3 V', 'Abaisse le 5 V de l’USB à 3,3 V.'),
    P('en', 'bouton', 6.5, 22, 3.6, 3, 1.9, 'Bouton EN', 'Redémarre la carte.'),
    P('boot', 'bouton', 6.5, 6.5, 3.6, 3, 1.9, 'Bouton BOOT', 'À maintenir si l’envoi du programme échoue.'),
    P('led', 'led', 19.5, 7, 1.2, 2, .7, 'LED bleue (D2)', 'Celle que tu peux programmer.', { c: '#4aa8ff' }),
    B('haut', 'Rangée VIN à EN', 'VIN, puis D13 à D32 et les entrées seules D34, D35, VP, VN.', [R(8, 27, 'VIN GND D13 D12 D14 D27 D26 D25 D33 D32 D35 D34 VN VP EN', 'T', -2.3)]),
    B('bas', 'Rangée 3V3 à D23', 'I²C sur D21 et D22, SPI sur D18, D19 et D23.', [R(8, 1.5, '3V3 GND D15 D2 D4 RX2 TX2 D5 D18 D19 D21 RX0 TX0 D22 D23', 'T', 2.3)]),
  ],
},
{
  id: 'nodemcu', nom: 'NodeMCU ESP8266', marque: 'Puce Espressif, carte Amica', W: 49, H: 26, pcb: '#17191c', trous: [[2.1, 2.1], [2.1, 23.9], [46.9, 2.1], [46.9, 23.9]],
  accroche: 'Le Wi-Fi le moins cher, pour un capteur connecté.', niveau: 'Intermédiaire',
  intro: 'La carte qui a rendu le Wi-Fi accessible à tous. Elle reste parfaite pour un thermomètre connecté ou une prise, mais l’ESP32 fait mieux pour un robot.',
  specs: { mcu: 'ESP8266EX', freq: '80 MHz', flash: '4 Mo', ram: '≈ 80 Ko', gpio: '11', ana: '1 (10 bits)', radio: 'Wi-Fi', volt: '3,3 V', prix: '≈ 5 à 10' },
  forts: ['Wi-Fi intégré', 'Très bon marché', 'Se programme avec Arduino'],
  attention: ['D1 veut dire GPIO5 : les noms et les numéros diffèrent', 'D3, D4 et D8 sont lues au démarrage', 'Une seule entrée analogique'],
  robot: 'Bien pour un capteur qui parle au robot par Wi-Fi. Pour le robot lui-même, prends l’ESP32.',
  notes: { A0: ['ana', 'La seule entrée analogique.'], D0: ['num', 'GPIO16. Sert à sortir de la veille.'], D1: ['bus', 'GPIO5, I²C : SCL.'], D2: ['bus', 'GPIO4, I²C : SDA.'], D3: ['num', 'GPIO0. Lue au démarrage.'], D4: ['num', 'GPIO2 et LED. Lue au démarrage.'], D5: ['bus', 'GPIO14, SPI : SCK.'], D6: ['bus', 'GPIO12, SPI : MISO.'], D7: ['bus', 'GPIO13, SPI : MOSI.'], D8: ['bus', 'GPIO15, SPI : CS. Lue au démarrage.'], RX: ['bus', 'UART : RX.'], TX: ['bus', 'UART : TX.'], RSV: ['nc', 'Réservée.'],
    ...Object.fromEntries(['SD0', 'SD1', 'SD2', 'SD3', 'CMD', 'CLK'].map(k => [k, ['nc', 'Reliée à la mémoire interne. À ne pas utiliser.']])) },
  langage: 'Arduino C++', code: blinkArduino('LED_BUILTIN', '   // sur cette carte, LOW allume la LED'),
  parts: [
    P('mcu', 'module', 35.5, 13, 24, 16, 3.2, 'Module ESP-12E', 'Processeur, mémoire et Wi-Fi.', { txt: 'ESP8266' }),
    P('ant', 'antenne', 44.5, 13, 5.4, 15, .3, 'Antenne Wi-Fi', 'La piste en zigzag au bout du module.', { z: .9 }),
    P('usb', 'usb', 2.6, 13, 5.6, 7.6, 2.8, 'Prise micro-USB', 'Programme et alimentation.'),
    P('usbchip', 'puce', 14, 13, 5, 5, .9, 'Pont USB CP2102', 'Traduit l’USB en liaison série.', { txt: 'CP2102' }),
    P('reg', 'sot', 20, 8.5, 3.5, 6, 1.7, 'Régulateur 3,3 V', 'Abaisse le 5 V de l’USB.'),
    P('rst', 'bouton', 6, 19.5, 3.4, 3, 1.9, 'Bouton RST', 'Redémarre la carte.'),
    P('flash', 'bouton', 6, 6.5, 3.4, 3, 1.9, 'Bouton FLASH', 'Met la carte en mode programmation.'),
    B('haut', 'Rangée D0 à D8', 'Les broches utiles, plus la liaison série.', [R(6.7, 24.5, '3V3 GND TX RX D8 D7 D6 D5 GND 3V3 D4 D3 D2 D1 D0', 'T', -2.3)]),
    B('bas', 'Rangée A0 et mémoire', 'A0 est utile. Les SD, CMD et CLK sont à laisser libres.', [R(6.7, 1.5, 'VIN GND RST EN 3V3 GND CLK SD0 CMD SD1 SD2 SD3 RSV RSV A0', 'T', 2.3)]),
  ],
},
{
  id: 'pico', nom: 'Raspberry Pi Pico', marque: 'Raspberry Pi, 2021', W: 51, H: 21, pcb: '#127a43', trous: [[2, 4.8], [2, 16.2], [49, 4.8], [49, 16.2]],
  accroche: 'Petite, précise, et elle se programme en Python.', niveau: 'Débutant',
  intro: 'Malgré son nom, ce n’est pas un ordinateur comme les autres Raspberry : c’est un microcontrôleur, comme l’Uno, en bien plus rapide. Elle apparaît sur le PC comme une clé USB.',
  specs: { mcu: 'RP2040 (2 cœurs M0+)', freq: '133 MHz', flash: '2 Mo', ram: '264 Ko', gpio: '26', ana: '3 (12 bits)', radio: 'Version W seulement', volt: '3,3 V', prix: '≈ 5' },
  forts: ['MicroPython très simple', '16 sorties PWM : beaucoup de servos', 'Programmation par glisser-déposer'],
  attention: ['3,3 V seulement', 'Pas de radio, sauf sur la Pico W', 'Les connecteurs sont souvent à souder soi-même'],
  robot: 'Une bonne alternative à l’ESP32 pour les muscles, si tu préfères Python.',
  notes: { GP0: ['bus', 'UART 0 TX, ou I²C 0 SDA.'], GP1: ['bus', 'UART 0 RX, ou I²C 0 SCL.'], GP4: ['bus', 'I²C 0 SDA par défaut.'], GP5: ['bus', 'I²C 0 SCL par défaut.'], GP16: ['bus', 'SPI 0 : RX (MISO).'], GP17: ['bus', 'SPI 0 : CS.'], GP18: ['bus', 'SPI 0 : SCK.'], GP19: ['bus', 'SPI 0 : TX (MOSI).'], GP26: ['ana', 'Entrée analogique 0.'], GP27: ['ana', 'Entrée analogique 1.'], GP28: ['ana', 'Entrée analogique 2.'], VBUS: ['alim', '5 V venant de l’USB.'], VSYS: ['alim', 'Entrée d’alimentation, de 1,8 à 5,5 V.'], '3V3': ['alim', 'Sortie 3,3 V pour les capteurs.'], EN: ['ctl', '3V3_EN : à la masse, coupe l’alimentation.'], VREF: ['ctl', 'Référence des entrées analogiques.'], AGND: ['gnd', 'Masse des mesures analogiques.'], RUN: ['ctl', 'À la masse, redémarre la carte.'], SWCLK: ['ctl', 'Débogage : horloge.'], SWDIO: ['ctl', 'Débogage : données.'] },
  langage: 'MicroPython', code: code(`
# La LED de la carte clignote.
from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

while True:
    led.toggle()
    sleep(0.5)
`),
  parts: [
    P('mcu', 'puce', 26, 10.5, 7, 7, .9, 'Microcontrôleur RP2040', 'Deux cœurs à 133 MHz, conçus par Raspberry Pi.', { txt: 'RP2040' }),
    P('usb', 'usb', 2.2, 10.5, 5.6, 7.6, 2.8, 'Prise micro-USB', 'Programme et alimentation.'),
    P('flash', 'puce', 35, 10.5, 4, 5, .8, 'Mémoire flash 2 Mo', 'Garde ton programme quand la carte est éteinte.'),
    P('boot', 'bouton', 13, 13.5, 4.5, 3.4, 2, 'Bouton BOOTSEL', 'Maintiens-le en branchant : la carte apparaît comme une clé USB.'),
    P('reg', 'puce', 14, 7.6, 2.6, 2.6, .8, 'Régulateur 3,3 V', 'Accepte de 1,8 à 5,5 V, donc des piles.'),
    P('qz', 'quartz', 19.5, 8.5, 2.6, 3.2, .8, 'Quartz 12 MHz', 'Donne la cadence.'),
    P('led', 'led', 7.6, 15.6, 1.2, 2, .7, 'LED (GP25)', 'La LED programmable.', { c: '#5dff7a' }),
    B('haut', 'Broches 21 à 40', 'Alimentation, mesures analogiques, puis GP16 à GP22.', [R(1.4, 19.4, 'VBUS VSYS GND EN 3V3 VREF GP28 AGND GP27 GP26 RUN GP22 GND GP21 GP20 GP19 GP18 GND GP17 GP16', 'T', -2.3)]),
    B('bas', 'Broches 1 à 20', 'GP0 à GP15.', [R(1.4, 1.6, 'GP0 GP1 GND GP2 GP3 GP4 GP5 GND GP6 GP7 GP8 GP9 GND GP10 GP11 GP12 GP13 GND GP14 GP15', 'T', 2.3)]),
    B('swd', 'Broches de débogage', 'Pour suivre un programme pas à pas avec une sonde.', [R(49.4, 7.96, 'SWCLK GND SWDIO', 'T', -2.8, 0, 2.54)]),
  ],
},
{
  id: 'bluepill', nom: 'STM32 Blue Pill', marque: 'Générique, puce STMicroelectronics', W: 53, H: 22.5, pcb: '#1c4fb0', trous: [],
  accroche: 'Un pas vers l’électronique professionnelle.', niveau: 'Avancé',
  intro: 'La puce STM32 équipe des drones et des machines. La Blue Pill la met à portée de main pour quelques francs, avec moins de confort que les autres cartes.',
  specs: { mcu: 'STM32F103C8T6', freq: '72 MHz', flash: '64 Ko', ram: '20 Ko', gpio: '32', ana: '10 (12 bits)', radio: 'Non', volt: '3,3 V', prix: '≈ 4 à 8' },
  forts: ['Minuteries précises, parfaites pour des moteurs', 'Bus CAN, celui des voitures', 'Beaucoup de broches acceptent le 5 V'],
  attention: ['Il faut le plus souvent une sonde ST-Link pour la programmer', 'Beaucoup de copies : la puce n’est pas toujours l’originale', 'La disposition varie d’un vendeur à l’autre : lis ce qui est imprimé sur la tienne'],
  robot: 'Pour piloter des moteurs avec finesse, quand tu seras à l’aise avec l’ESP32.',
  notes: { G: ['gnd', 'Masse.'], '3.3': ['alim', 'Sortie 3,3 V.'], VB: ['alim', 'Pile de sauvegarde de l’horloge.'], R: ['ctl', 'Reset.'], B6: ['bus', 'I²C 1 : SCL.'], B7: ['bus', 'I²C 1 : SDA.'], A9: ['bus', 'UART 1 : TX.'], A10: ['bus', 'UART 1 : RX.'], A11: ['bus', 'USB D−, ou CAN RX.'], A12: ['bus', 'USB D+, ou CAN TX.'], C13: ['num', 'LED de la carte : LOW l’allume.'], SWDIO: ['ctl', 'Programmation : données.'], SWCLK: ['ctl', 'Programmation : horloge.'],
    ...Object.fromEntries(['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'B0', 'B1'].map(k => [k, ['ana', 'P' + k + ' : entrée-sortie, ou mesure analogique jusqu’à 3,3 V.']])) },
  langage: 'Arduino C++ (STM32duino)', code: blinkArduino('PC13', '   // sur cette carte, LOW allume la LED'),
  parts: [
    P('mcu', 'puce', 27, 11.25, 7, 7, 1.2, 'Microcontrôleur STM32F103', 'Un cœur ARM Cortex-M3 à 72 MHz.', { txt: 'STM32', rot: 45 }),
    P('usb', 'usb', 2.6, 11.25, 5.6, 7.6, 2.8, 'Prise micro-USB', 'Alimentation, et liaison USB directe de la puce.'),
    P('boot', 'cavaliers', 12.5, 11.25, 7.6, 5, 7, 'Cavaliers BOOT', 'Choisissent où la puce cherche son programme au démarrage.'),
    P('rst', 'bouton', 19.3, 14.8, 3.6, 3.6, 2, 'Bouton Reset', 'Relance le programme.'),
    P('qz', 'quartz', 36.5, 8, 4.5, 8 / 3, 3, 'Quartz 8 MHz', 'La puce le multiplie par 9 pour atteindre 72 MHz.'),
    P('rtc', 'quartz', 37, 14.5, 5, 1.8, 1.8, 'Quartz 32 kHz', 'Pour compter les secondes, comme dans une montre.'),
    P('led', 'led', 43.5, 14.5, 1.4, 2.4, .7, 'LED (PC13)', 'La LED programmable.', { c: '#5dff7a' }),
    B('swd', 'Connecteur SWD', 'Là où se branche la sonde ST-Link.', [R(50.6, 7.44, 'GND SWCLK SWDIO 3.3', 'M', -3.4, 0, 2.54)]),
    B('haut', 'Rangée A0 à B11', 'Les mesures analogiques sont ici.', [R(1.9, 20.6, 'G G 3.3 R B11 B10 B1 B0 A7 A6 A5 A4 A3 A2 A1 A0 C15 C14 C13 VB', 'T', -2.1)]),
    B('bas', 'Rangée B12 à B9', 'Communication et alimentation.', [R(1.9, 1.9, 'B12 B13 B14 B15 A8 A9 A10 A11 A12 A15 B3 B4 B5 B6 B7 B8 B9 5V G 3.3', 'T', 2.1)]),
  ],
},
{
  id: 'pi4', nom: 'Raspberry Pi 4 B', marque: 'Raspberry Pi, 2019', W: 85, H: 56, pcb: '#12753f', trous: [[3.5, 3.5], [3.5, 52.5], [61.5, 3.5], [61.5, 52.5]],
  accroche: 'Un vrai ordinateur sous Linux, avec des broches.', niveau: 'Intermédiaire',
  intro: 'Ici, plus de petit programme en boucle : un système Linux complet, un écran, un réseau, une caméra. C’est ce qu’il faut pour voir et parler. En échange, il démarre en vingt secondes et il faut l’éteindre proprement.',
  specs: { mcu: 'BCM2711, 4 × Cortex-A72', freq: '1,5 à 1,8 GHz', flash: 'microSD', ram: '1 à 8 Go', gpio: '26', ana: 'Aucune', radio: 'Wi-Fi 5 + Bluetooth 5', volt: '3,3 V', prix: 'selon la mémoire' },
  forts: ['Python, caméra, son, réseau', 'Fait tourner la reconnaissance de visage', 'Énorme communauté'],
  attention: ['Aucune entrée analogique', 'Broches en 3,3 V, fragiles', 'Éteins-le depuis le système, sinon la carte SD s’abîme'],
  robot: 'Suffit pour Bouille, avec une voix un peu plus lente à répondre que sur un Pi 5.',
  notes: pi40notes, langage: 'Python', code: codePi,
  parts: [
    P('mcu', 'soc', 29, 32, 15, 15, 2.2, 'Processeur BCM2711', 'Quatre cœurs. Il chauffe : un petit radiateur aide.', { txt: 'BCM2711' }),
    P('ram', 'puce', 46, 31, 10, 14, 1, 'Mémoire vive', 'De 1 à 8 Go. Elle ne s’ajoute pas après coup.', { txt: 'RAM' }),
    P('wifi', 'module', 10, 40, 12, 10, 1.6, 'Module radio', 'Wi-Fi et Bluetooth.', { txt: 'Wi-Fi' }),
    B('gpio', 'Connecteur 40 broches', 'Pour les LED, les capteurs et les cartes HAT.', [R(8.37, 51.2, pi40[0], 'M', -2.6), R(8.37, 53.74, pi40[1], 'M', 0)]),
    P('pwr', 'usb', 11.2, 3, 9, 7, 3.2, 'Alimentation USB-C', '5 V et 3 A : prends une bonne alimentation.'),
    P('hdmi', 'usb', 26, 3, 7, 7, 3.2, 'Micro-HDMI', 'Deux prises, donc deux écrans.'), P('', 'usb', 39.5, 3, 7, 7, 3.2),
    P('jack', 'audio', 54, 6, 7, 13, 6, 'Prise audio 3,5 mm', 'Son analogique, de qualité moyenne.'),
    P('eth', 'eth', 77, 45.75, 21, 16, 13.5, 'Prise réseau', 'Ethernet gigabit.'),
    P('usb3', 'usbA', 78, 27, 17, 13.5, 16, 'Ports USB 3', 'Pour un disque SSD ou une caméra.', { c: '#1677d2' }),
    P('usb2', 'usbA', 78, 9, 17, 13.5, 16, 'Ports USB 2', 'Pour un micro ou un clavier.', { c: '#1a1a1a' }),
    P('csi', 'nappe', 46.5, 11.5, 3, 20, 5.5, 'Connecteur caméra (CSI)', 'Reçoit la nappe de la caméra officielle.'),
    P('dsi', 'nappe', 3.5, 28, 3, 20, 5.5, 'Connecteur écran (DSI)', 'Pour un écran officiel.'),
    P('sd', 'sd', 5, 20, 14, 13, 1.4, 'Carte microSD', 'Sous la carte : le système et tes fichiers.', { dessous: true }),
  ],
},
{
  id: 'pi5', nom: 'Raspberry Pi 5', marque: 'Raspberry Pi, 2023', W: 85, H: 56, pcb: '#12753f', trous: [[3.5, 3.5], [3.5, 52.5], [61.5, 3.5], [61.5, 52.5]],
  accroche: 'Le cerveau conseillé pour un robot qui voit et qui parle.', niveau: 'Intermédiaire',
  intro: 'Deux à trois fois plus rapide que le Pi 4. Il suit un visage, écoute et fabrique sa voix sur place. C’est le cerveau de Bouille, de Luma et de Roulo.',
  specs: { mcu: 'BCM2712, 4 × Cortex-A76', freq: '2,4 GHz', flash: 'microSD ou SSD', ram: '1 à 16 Go', gpio: '26', ana: 'Aucune', radio: 'Wi-Fi 5 + Bluetooth 5', volt: '3,3 V', prix: '≈ 105 à 120 (4 Go)' },
  forts: ['Assez rapide pour la voix et la vision', 'Deux connecteurs pour caméra ou écran', 'Bouton marche-arrêt et port pour un SSD'],
  attention: ['Il lui faut une alimentation 5 V et 5 A, et un refroidissement', 'Plus de prise casque : le son passe par USB, HDMI ou I²S', 'La nappe de caméra est plus étroite que sur le Pi 4', 'Certaines anciennes bibliothèques de broches ne marchent pas : utilise gpiozero'],
  robot: 'Le meilleur choix si tu en as déjà un.',
  notes: pi40notes, langage: 'Python', code: codePi,
  parts: [
    P('mcu', 'soc', 29, 32, 17, 17, 2.4, 'Processeur BCM2712', 'Quatre cœurs à 2,4 GHz. Prévois le ventilateur officiel.', { txt: 'BCM2712' }),
    P('ram', 'puce', 46.5, 33, 10, 14, 1, 'Mémoire vive', 'De 1 à 16 Go. 4 Go suffisent pour les robots proposés ici.', { txt: 'RAM' }),
    P('rp1', 'puce', 58.5, 29, 11, 11, 1.2, 'Puce RP1', 'Gère les ports et les broches. Nouvelle sur le Pi 5.', { txt: 'RP1' }),
    P('wifi', 'module', 10.5, 40, 12, 10, 1.6, 'Module radio', 'Wi-Fi et Bluetooth.', { txt: 'Wi-Fi' }),
    B('gpio', 'Connecteur 40 broches', 'Même disposition que sur le Pi 4.', [R(8.37, 51.2, pi40[0], 'M', -2.6), R(8.37, 53.74, pi40[1], 'M', 0)]),
    P('pwr', 'usb', 11.2, 3, 9, 7, 3.2, 'Alimentation USB-C', '5 V et 5 A avec l’alimentation officielle de 27 W.'),
    P('hdmi', 'usb', 25.8, 3, 7, 7, 3.2, 'Micro-HDMI', 'Deux écrans possibles.'), P('', 'usb', 39.2, 3, 7, 7, 3.2),
    P('csi', 'nappe', 48.5, 10, 2.6, 15, 4.5, 'Connecteurs caméra et écran', 'Deux connecteurs, chacun accepte une caméra ou un écran.'), P('', 'nappe', 54, 10, 2.6, 15, 4.5),
    P('eth', 'eth', 77, 10.2, 21, 16, 13.5, 'Prise réseau', 'Ethernet gigabit.'),
    P('usb3', 'usbA', 78, 29.1, 17, 13.5, 16, 'Ports USB 3', 'Pour un SSD ou une caméra USB.', { c: '#1677d2' }),
    P('usb2', 'usbA', 78, 47, 17, 13.5, 16, 'Ports USB 2', 'Pour le micro, le haut-parleur ou l’ESP32.', { c: '#1a1a1a' }),
    P('fan', 'pins', 62.5, 43, 5, 4, 4, 'Prise ventilateur', 'Le Pi règle la vitesse selon la température.', { nx: 4, ny: 1 }),
    P('pcie', 'nappe', 3, 28, 2.6, 11, 2.6, 'Port PCIe', 'Pour un SSD, avec une carte adaptatrice.'),
    P('btn', 'bouton', 1.8, 17.5, 3, 4, 2, 'Bouton marche-arrêt', 'Un appui éteint proprement.'),
    P('sd', 'sd', 5, 20, 14, 13, 1.4, 'Carte microSD', 'Sous la carte : le système et tes fichiers.', { dessous: true }),
  ],
}];

export const GENRES = { alim: ['Alimentation', '#d8432f'], gnd: ['Masse', '#3a3f3c'], num: ['Numérique', '#2f7fd0'], ana: ['Analogique', '#2f9a57'], bus: ['Bus', '#8a55c9'], ctl: ['Contrôle', '#d08a14'], nc: ['Libre ou réservée', '#9aa39d'] };
export function broche(c, n) {
  if (c.notes[n]) return c.notes[n];
  if (/^(GND|G)$/.test(n)) return ['gnd', 'Masse : le zéro commun à tous les appareils du montage.'];
  if (/^(5V|3V3|3\.3V?|VIN|Vin)$/.test(n)) return ['alim', /vin/i.test(n) ? 'Entrée d’alimentation de la carte.' : `Alimentation ${n.replace('V3', ',3 V').replace(/^5V$/, '5 V').replace(/^3\.3V?$/, '3,3 V')}.`];
  if (/^(RST|RESET|EN)$/.test(n)) return ['ctl', 'À la masse, redémarre la carte.'];
  if (/^A\d+$/.test(n) && c.id !== 'bluepill') return ['ana', 'Entrée analogique : mesure une tension.'];
  return ['num', 'Entrée ou sortie, tout ou rien.'];
}
