# Corrections relues à la main : elles passent avant les traductions automatiques.  python langues/corrections.py → corrections.json
# Une ligne : français | en | de | es | it   (vide = garder la traduction automatique)
import json, os
T = r'''
Tu connais cette carte par cœur.|You know this board by heart.|Du kennst dieses Board auswendig.|Te sabes esta placa de memoria.|Conosci questa scheda a memoria.
Carte terminée|Board finished|Board fertig|Placa terminada|Scheda finita
Carte|Board|Board|Placa|Scheda
Quelle carte pour quoi faire ?|Which board for what?|Welches Board wofür?|¿Qué placa para qué?|Quale scheda per cosa?
Ta carte sait maintenant réagir.|Your board can now react.|Dein Board kann jetzt reagieren.|Tu placa ya sabe reaccionar.|Ora la tua scheda sa reagire.
Sans carte ou sans moteurs, pas de promenade.|No board or no motors, no walk.|Ohne Board oder ohne Motoren kein Spaziergang.|Sin placa o sin motores, no hay paseo.|Senza scheda o senza motori, niente passeggiata.
Une carte et quatre appareils sur deux fils|A board and four devices on two wires|Ein Board und vier Geräte an zwei Drähten|Una placa y cuatro aparatos en dos cables|Una scheda e quattro dispositivi su due fili
Cartes|Boards|Boards|Placas|Schede
Tu arrives|You arrive|Du kommst an|Llegas tú|Arrivi tu
Dors|Go to sleep|Schlaf|Duérmete|Dormi
Éclater|Exploded view|Explosionsansicht|Despiece|Esploso
Le guide des gestes|The hands-on guide|Der Praxis-Ratgeber|La guía práctica|La guida pratica
Guide|Guide|Ratgeber|Guía|Guida
Essayer|Try it|Ausprobieren|Probar|Prova
Labo|Lab|Labor|Laboratorio|Laboratorio
Projets ouverts|Open projects|Offene Projekte|Proyectos abiertos|Progetti aperti
Comparer|Compare|Vergleichen|Comparar|Confronta
Rubriques|Sections|Bereiche|Secciones|Sezioni
Langue|Language|Sprache|Idioma|Lingua
Montage suivant|Next circuit|Nächste Schaltung|Siguiente montaje|Prossimo montaggio
Panne surprise|Surprise fault|Überraschungsfehler|Avería sorpresa|Guasto a sorpresa
À savoir|Good to know|Gut zu wissen|Para saber|Da sapere
Mettre un fil neuf|Put in a new wire|Neuen Draht einsetzen|Poner un cable nuevo|Metti un filo nuovo
{0} A sur {1}|{0} A out of {1}|{0} A von {1}|{0} A de {1}|{0} A su {1}
Corriger|Fix it|Korrigieren|Corregir|Correggi
Finis pour moi|Finish it for me|Mach es für mich fertig|Termínalo por mí|Finiscilo per me
Continue : clique|Keep going: click|Weiter: klicke|Continúa: haz clic|Continua: clicca
Mettre une pièce neuve|Put in a new part|Neues Teil einsetzen|Poner una pieza nueva|Metti un pezzo nuovo
Revenir au plan de {0}|Back to {0}'s plan|Zurück zum Plan von {0}|Volver al plano de {0}|Torna al progetto di {0}
Indice|Hint|Tipp|Pista|Indizio
Un indice|A hint|Ein Tipp|Una pista|Un indizio
juste, à soulager|barely enough, reduce the load|knapp, entlasten|justo, hay que aliviarlo|al limite, da alleggerire
Dépanner|Troubleshoot|Fehler beheben|Reparar|Risolvi i guasti
témoin|test piece|Teststück|pieza de prueba|pezzo di prova
étrier|bracket|Bügel|estribo|staffa
Geste par geste|Move by move|Handgriff für Handgriff|Gesto a gesto|Gesto per gesto
{0} A, pointe {1} A sous {2} V|{0} A, peak {1} A at {2} V|{0} A, Spitze {1} A bei {2} V|{0} A, pico de {1} A a {2} V|{0} A, picco {1} A a {2} V
Total sous {0} V : {1} A, pointe {2} A|Total at {0} V: {1} A, peak {2} A|Total bei {0} V: {1} A, Spitze {2} A|Total a {0} V: {1} A, pico de {2} A|Totale a {0} V: {1} A, picco {2} A
Brancher moi-même ({0} fils)|Wire it myself ({0} wires)|Selbst verkabeln ({0} Drähte)|Conectarlo yo ({0} cables)|Collego io ({0} fili)
Des projets ouverts proches : {0}.|Similar open projects: {0}.|Ähnliche offene Projekte: {0}.|Proyectos abiertos parecidos: {0}.|Progetti aperti simili: {0}.
Essaie bras et roues libres|Test with arms and wheels free|Teste mit freien Armen und Rädern|Prueba con brazos y ruedas libres|Prova con bracci e ruote liberi
Patte|Leg|Bein|Pata|Zampa
Recommencer|Start over|Neu anfangen|Empezar de nuevo|Ricomincia
C’est juste|Only just|Es reicht knapp|Va muy justo|È al limite
Il y arrive tout juste. Il va chauffer.|It only just manages. It will heat up.|Er schafft es nur knapp. Er wird heiss.|Lo consigue por poco. Se va a calentar.|Ce la fa a malapena. Si scalderà.
Le robot est sur cales : rien ne peut tomber.|The robot is propped up on blocks: nothing can fall.|Der Roboter steht aufgebockt: Nichts kann herunterfallen.|El robot está sobre calzos: nada puede caerse.|Il robot è sui supporti: niente può cadere.
Tu es à|You are at|Du bist bei|Estás a|Sei a
Lecture|Play|Abspielen|Reproducir|Riproduci
La boucle passe au tour suivant.|The loop moves on to the next round.|Die Schleife geht zur nächsten Runde.|El bucle pasa a la vuelta siguiente.|Il ciclo passa al giro successivo.
Le message de Python|Python's message|Die Meldung von Python|El mensaje de Python|Il messaggio di Python
Entrée|Enter|Eingabe|Intro|Invio
Pour voir un résultat, utilise print(…).|To see a result, use print(…).|Um ein Ergebnis zu sehen, benutze print(…).|Para ver un resultado, usa print(…).|Per vedere un risultato, usa print(…).
Python n’est pas là|Python is missing|Python fehlt|Falta Python|Manca Python
Une question de trop|One question too many|Eine Frage zu viel|Una pregunta de más|Una domanda di troppo
★ Un exercice de plus !|★ One more exercise done!|★ Eine Übung mehr geschafft!|★ ¡Un ejercicio más!|★ Un esercizio in più!
Effacer la progression de l’École|Erase my School progress|Fortschritt der Schule löschen|Borrar el progreso de la Escuela|Cancella i progressi della Scuola
Arrêter la lecture|Stop reading aloud|Vorlesen beenden|Parar la lectura|Ferma la lettura
{0} leçons sur {1}|{0} lessons out of {1}|{0} von {1} Lektionen|{0} lecciones de {1}|{0} lezioni su {1}
Si la lumière est sous|If the light is below|Wenn das Licht unter|Si la luz está por debajo de|Se la luce è sotto
Si un mur est à moins de|If a wall is closer than|Wenn eine Wand näher ist als|Si hay una pared a menos de|Se un muro è a meno di
Commence par « Si la lumière est sous… ».|Start with “If the light is below…”.|Beginne mit «Wenn das Licht unter…».|Empieza con «Si la luz está por debajo de…».|Comincia con «Se la luce è sotto…».
Mauvaise LED|Wrong LED|Falsche LED|LED equivocado|LED sbagliato
On demande la rouge.|We want the red one.|Gesucht ist die rote.|Se pide el rojo.|Serve quello rosso.
Roule trente secondes sans rien toucher.|Drive for thirty seconds without touching anything.|Fahre dreissig Sekunden, ohne etwas zu berühren.|Circula treinta segundos sin tocar nada.|Guida per trenta secondi senza toccare nulla.
Choc après {0} s|Crash after {0} s|Aufprall nach {0} s|Choque a los {0} s|Urto dopo {0} s
Descendre|Move down|Nach unten|Bajar|Sposta giù
Terrain quadrillé|Grid field|Feld mit Kästchen|Terreno cuadriculado|Campo a quadretti
Coupé|Cut|Unterbrochen|Cortado|Interrotto
Trop faible|Too weak|Zu schwach|Demasiado débil|Troppo debole
Trop fort|Too strong|Zu stark|Demasiado fuerte|Troppo forte
Très faible|Very dim|Sehr schwach|Muy débil|Molto debole
Elle éblouit et s’use très vite.|It dazzles and wears out very quickly.|Sie blendet und nutzt sich sehr schnell ab.|Deslumbra y se gasta muy rápido.|Abbaglia e si consuma molto in fretta.
Le fusible a fondu|The fuse has blown|Die Sicherung ist durchgebrannt|El fusible se ha fundido|Il fusibile è bruciato
Regarde les lames jaunes|Look at the yellow strips|Schau dir die gelben Streifen an|Mira las láminas amarillas|Guarda le lamine gialle
Même colonne, même côté : une lame les relie.|Same column, same side: a metal strip connects them.|Gleiche Spalte, gleiche Seite: Ein Metallstreifen verbindet sie.|Misma columna, mismo lado: una lámina los une.|Stessa colonna, stesso lato: una lamina li collega.
Fais afficher −4,5 V|Make it show −4.5 V|Lass −4,5 V anzeigen|Haz que muestre −4,5 V|Fai apparire −4,5 V
Bravo, tu sais mesurer|Well done, you can measure|Bravo, du kannst messen|Bravo, ya sabes medir|Bravo, sai misurare
Bonne tension, autre endroit|Right voltage, wrong place|Richtige Spannung, falsche Stelle|Tensión correcta, otro lugar|Tensione giusta, altro punto
Plus de petit courant, plus de grand courant.|No more small current, so no more big current.|Kein kleiner Strom mehr, also auch kein grosser.|Sin corriente pequeña, no hay corriente grande.|Niente corrente piccola, niente corrente grande.
Où revient le courant ? Trouve un moins.|Where does the current return? Find a ground pin.|Wohin fliesst der Strom zurück? Finde einen Minuspol.|¿Por dónde vuelve la corriente? Encuentra un menos.|Dove ritorna la corrente? Trova un meno.
Ici, c’est {0}|This one is {0}|Das hier ist {0}|Esto es {0}|Questo è {0}
Trouve D34, qui sait seulement écouter.|Find D34, which can only listen.|Finde D34, der nur zuhören kann.|Encuentra D34, que solo sabe escuchar.|Trova D34, che sa solo ascoltare.
Une batterie et sa réserve|A battery and its charge|Ein Akku und sein Vorrat|Una batería y su reserva|Una batteria e la sua riserva
Affiche un sourire|Show a smile|Zeige ein Lächeln|Muestra una sonrisa|Mostra un sorriso
Il se tait|It stays silent|Es schweigt|Se calla|Tace
Son adresse est {0}. Le message est pour {1}.|Its address is {0}. The message is for {1}.|Seine Adresse ist {0}. Die Nachricht ist für {1}.|Su dirección es {0}. El mensaje es para {1}.|Il suo indirizzo è {0}. Il messaggio è per {1}.
Il salue|It waves hello|Er grüsst|Saluda|Saluta
Il tourne sur lui-même|It spins around|Er dreht sich im Kreis|Gira sobre sí mismo|Gira su se stesso
Il saute|It jumps|Er hüpft|Salta|Salta
Il s’endort|It falls asleep|Er schläft ein|Se duerme|Si addormenta
Son envie de…|How much it wants to…|Seine Lust auf…|Sus ganas de…|La sua voglia di…
Demande-lui un geste|Ask it for a gesture|Bitte ihn um eine Geste|Pídele un gesto|Chiedigli un gesto
Bravo, un point !|Well done, one point!|Bravo, ein Punkt!|¡Bravo, un punto!|Bravo, un punto!
Il aura plus envie de refaire « {0} »|It will want to do “{0}” more often|Er wird «{0}» öfter machen wollen|Tendrá más ganas de repetir «{0}»|Avrà più voglia di rifare «{0}»
Il fera moins souvent « {0} »|It will do “{0}” less often|Er wird «{0}» seltener machen|Hará «{0}» menos veces|Farà «{0}» meno spesso
Il manque les deux-points|The colon is missing|Der Doppelpunkt fehlt|Faltan los dos puntos|Mancano i due punti
Ajoute : à la fin de la ligne indiquée.|Add a colon (:) at the end of the line shown.|Füge am Ende der angezeigten Zeile einen Doppelpunkt (:) ein.|Añade dos puntos (:) al final de la línea indicada.|Aggiungi i due punti (:) alla fine della riga indicata.
Les parenthèses se croisent|The brackets are crossed|Die Klammern überkreuzen sich|Los paréntesis se cruzan|Le parentesi si incrociano
Un signe fermant en trop|One closing bracket too many|Eine schliessende Klammer zu viel|Sobra un signo de cierre|Un segno di chiusura di troppo
Un seul = au lieu de deux|One = instead of two|Nur ein = statt zwei|Un solo = en vez de dos|Un solo = invece di due
= range une valeur. == compare deux valeurs.|= stores a value. == compares two values.|= speichert einen Wert. == vergleicht zwei Werte.|= guarda un valor. == compara dos valores.|= salva un valore. == confronta due valori.
Tu lis après la fin|You are reading past the end|Du liest über das Ende hinaus|Estás leyendo después del final|Stai leggendo oltre la fine
La fonction s’appelle sans fin|The function calls itself forever|Die Funktion ruft sich endlos selbst auf|La función se llama sin fin|La funzione richiama se stessa all’infinito
Affiche les deux valeurs avant de les comparer.|Print the two values before comparing them.|Gib die beiden Werte aus, bevor du sie vergleichst.|Muestra los dos valores antes de compararlos.|Mostra i due valori prima di confrontarli.
Bon thé !|Enjoy your tea!|Guten Tee!|¡Buen té!|Buon tè!
Rien entre les curseurs|Nothing between the sliders|Nichts zwischen den Reglern|Nada entre los cursores|Niente tra i cursori
Il fait doux.|It’s mild.|Es ist mild.|Hace buen tiempo.|Fa mite.
Pas|Step|Schritt|Paso|Passo
Règle range pour que le robot passe sur toutes les étoiles, et sur rien d’autre.|Set range so that the robot lands on every star, and on nothing else.|Stelle range so ein, dass der Roboter auf allen Sternen landet und sonst nirgends.|Ajusta range para que el robot pase por todas las estrellas, y por nada más.|Regola range in modo che il robot passi su tutte le stelle, e su nient’altro.
Condensateur dépassé|Capacitor voltage exceeded|Kondensator überlastet|Condensador sobrepasado|Condensatore oltre il limite
Moteur sans commande|Motor with no driver|Motor ohne Treiber|Motor sin control|Motore senza comando
Court-circuit en vue|Short circuit ahead|Achtung, Kurzschluss droht|Cortocircuito a la vista|Cortocircuito in vista
Deux plus reliés|Two positives connected|Zwei Pluspole verbunden|Dos positivos unidos|Due positivi collegati
Cette broche ne sait qu’écouter|This pin can only listen|Dieser Pin kann nur zuhören|Este pin solo sabe escuchar|Questo pin sa solo ascoltare
Mauvaise prise|Wrong socket|Falsche Buchse|Conector equivocado|Presa sbagliata
{0} : pas de moins|{0}: no ground|{0}: kein Minus|{0}: falta el menos|{0}: manca il meno
{0} : pas de courant|{0}: no power|{0}: kein Strom|{0}: sin corriente|{0}: senza corrente
{0} : pas branché|{0}: not connected|{0}: nicht angeschlossen|{0}: sin conectar|{0}: non collegato
{0} : rien au bout|{0}: nothing at the end|{0}: nichts am Ende|{0}: nada al final|{0}: niente in fondo
{0} : fil manquant|{0}: missing wire|{0}: Draht fehlt|{0}: falta un cable|{0}: manca un filo
Compte encore les zéros|Count the zeros again|Zähle die Nullen noch einmal|Vuelve a contar los ceros|Conta di nuovo gli zeri
IA|AI|KI|IA|IA
{0} fils|{0} wires|{0} Drähte|{0} cables|{0} fili
Pour relier deux fils : enfile <b>d’abord</b> un morceau de gaine, croise les fils, soude, puis glisse la gaine dessus et chauffe-la.|To join two wires: slide on a piece of sleeve <b>first</b>, cross the wires, solder, then slide the sleeve over the joint and heat it.|Um zwei Drähte zu verbinden: Schiebe <b>zuerst</b> ein Stück Schrumpfschlauch auf, kreuze die Drähte, löte, schiebe dann den Schlauch darüber und erwärme ihn.|Para unir dos cables: pon <b>primero</b> un trozo de funda, cruza los cables, suelda, luego desliza la funda encima y caliéntala.|Per unire due fili: infila <b>prima</b> un pezzo di guaina, incrocia i fili, salda, poi fai scorrere la guaina sopra e scaldala.
Souder, c’est faire couler un peu d’étain entre deux morceaux de métal chauds. L’étain va là où c’est chaud : on chauffe <b>les pièces</b>, pas l’étain.|Soldering means letting a little solder flow between two hot pieces of metal. Solder goes where it is hot: heat <b>the parts</b>, not the solder.|Löten heisst, etwas Lötzinn zwischen zwei heisse Metallstücke fliessen zu lassen. Das Zinn fliesst dorthin, wo es heiss ist: Man erhitzt <b>die Teile</b>, nicht das Zinn.|Soldar es hacer correr un poco de estaño entre dos piezas de metal calientes. El estaño va donde hace calor: se calientan <b>las piezas</b>, no el estaño.|Saldare significa far scorrere un po’ di stagno tra due pezzi di metallo caldi. Lo stagno va dove è caldo: si scaldano <b>i pezzi</b>, non lo stagno.
Aère la pièce, mets tes lunettes, éloigne ce qui brûle. Le fer dépasse 300 °C : on le tient par le manche et on le repose <b>toujours</b> dans son support.|Air the room, wear your safety glasses, move away anything that burns. The iron goes above 300 °C: hold it by the handle and <b>always</b> put it back in its stand.|Lüfte das Zimmer, setze die Schutzbrille auf, räume Brennbares weg. Der Lötkolben wird über 300 °C heiss: Man hält ihn am Griff und stellt ihn <b>immer</b> in seinen Ständer zurück.|Ventila la habitación, ponte las gafas, aleja lo que pueda arder. El soldador pasa de 300 °C: se sujeta por el mango y se deja <b>siempre</b> en su soporte.|Arieggia la stanza, metti gli occhiali, allontana ciò che brucia. Il saldatore supera i 300 °C: si tiene per il manico e si rimette <b>sempre</b> nel suo supporto.
Retire <b>l’étain d’abord, le fer ensuite</b>. Ne bouge plus pendant trois secondes.|Take away <b>the solder first, then the iron</b>. Keep still for three seconds.|Nimm <b>zuerst das Zinn, dann den Lötkolben</b> weg. Drei Sekunden lang nicht bewegen.|Retira <b>primero el estaño, después el soldador</b>. No te muevas durante tres segundos.|Togli <b>prima lo stagno, poi il saldatore</b>. Resta fermo per tre secondi.
Python n’a pas pu démarrer|Python could not start|Python konnte nicht starten|Python no ha podido arrancar|Python non è riuscito a partire
Essaie avec une version récente de Chrome, Edge ou Firefox.|Try with a recent version of Chrome, Edge or Firefox.|Versuche es mit einer neueren Version von Chrome, Edge oder Firefox.|Prueba con una versión reciente de Chrome, Edge o Firefox.|Prova con una versione recente di Chrome, Edge o Firefox.
Expression qui construit une nouvelle liste à partir d’éléments sélectionnés ou transformés. [ligne `for` ligne in lignes `if` `ligne["quantite"]` > 0] garde les fiches dont la quantité est positive. Les fiches contenues peuvent rester partagées avec la liste initiale.|An expression that builds a new list from selected or transformed items. [ligne `for` ligne in lignes `if` `ligne["quantite"]` > 0] keeps the records whose quantity is positive. The records inside may still be shared with the original list.|Ausdruck, der aus ausgewählten oder umgewandelten Elementen eine neue Liste baut. [ligne `for` ligne in lignes `if` `ligne["quantite"]` > 0] behält die Einträge mit positiver Menge. Die enthaltenen Einträge können weiterhin mit der ursprünglichen Liste geteilt sein.|Expresión que construye una lista nueva a partir de elementos seleccionados o transformados. [ligne `for` ligne in lignes `if` `ligne["quantite"]` > 0] conserva las fichas cuya cantidad es positiva. Las fichas contenidas pueden seguir compartidas con la lista inicial.|Espressione che costruisce una nuova lista a partire da elementi scelti o trasformati. [ligne `for` ligne in lignes `if` `ligne["quantite"]` > 0] conserva le schede con quantità positiva. Le schede contenute possono restare condivise con la lista iniziale.
Fonction attachée à un objet et appelée avec un point. Dans `morceaux.append(piece)`, `append` agit sur la liste morceaux. Dans `db.execute(requete)`, execute utilise la connexion db pour envoyer la requête.|A function attached to an object and called with a dot. In `morceaux.append(piece)`, `append` acts on the list morceaux. In `db.execute(requete)`, execute uses the connection db to send the query.|Funktion, die zu einem Objekt gehört und mit einem Punkt aufgerufen wird. In `morceaux.append(piece)` wirkt `append` auf die Liste morceaux. In `db.execute(requete)` benutzt execute die Verbindung db, um die Abfrage zu senden.|Función unida a un objeto y llamada con un punto. En `morceaux.append(piece)`, `append` actúa sobre la lista morceaux. En `db.execute(requete)`, execute usa la conexión db para enviar la consulta.|Funzione legata a un oggetto e chiamata con un punto. In `morceaux.append(piece)`, `append` agisce sulla lista morceaux. In `db.execute(requete)`, execute usa la connessione db per inviare la richiesta.
Information qu’une fonction peut recevoir. Dans `def` `total(prix, quantite)`, prix et quantite sont deux paramètres. En SQL, un paramètre permet de transmettre une valeur séparément du texte de la requête.|Information a function can receive. In `def` `total(prix, quantite)`, prix and quantite are two parameters. In SQL, a parameter lets you pass a value separately from the text of the query.|Information, die eine Funktion erhalten kann. In `def` `total(prix, quantite)` sind prix und quantite zwei Parameter. In SQL lässt sich mit einem Parameter ein Wert getrennt vom Text der Abfrage übergeben.|Información que una función puede recibir. En `def` `total(prix, quantite)`, prix y quantite son dos parámetros. En SQL, un parámetro permite pasar un valor separado del texto de la consulta.|Informazione che una funzione può ricevere. In `def` `total(prix, quantite)`, prix e quantite sono due parametri. In SQL, un parametro permette di passare un valore separatamente dal testo della richiesta.
Rendez-vous sur `https://code.visualstudio.com/.`|Go to `https://code.visualstudio.com/.`|Gehen Sie auf `https://code.visualstudio.com/.`|Ve a `https://code.visualstudio.com/.`|Vai su `https://code.visualstudio.com/.`
`splitlines()` découpe le texte en lignes. La ligne entre crochets est une compréhension de liste : elle garde chaque ligne non vide. Vous pouvez la lire comme « la liste des `ligne` pour chaque `ligne` du contenu, si elle n’est pas vide ». `encoding="utf-8"` garantit que les accents survivent à l’enregistrement.|`splitlines()` splits the text into lines. The line in square brackets is a list comprehension: it keeps every line that is not empty. You can read it as “the list of `ligne` for each `ligne` in the content, if it is not empty”. `encoding="utf-8"` makes sure accents survive saving.|`splitlines()` zerlegt den Text in Zeilen. Die Zeile in eckigen Klammern ist eine List Comprehension: Sie behält jede nicht leere Zeile. Sie können sie lesen als «die Liste der `ligne` für jede `ligne` des Inhalts, falls sie nicht leer ist». `encoding="utf-8"` sorgt dafür, dass Akzente das Speichern überstehen.|`splitlines()` divide el texto en líneas. La línea entre corchetes es una comprensión de lista: conserva cada línea no vacía. Puedes leerla como «la lista de `ligne` para cada `ligne` del contenido, si no está vacía». `encoding="utf-8"` garantiza que los acentos sobrevivan al guardado.|`splitlines()` divide il testo in righe. La riga tra parentesi quadre è una list comprehension: conserva ogni riga non vuota. Puoi leggerla come «la lista delle `ligne` per ogni `ligne` del contenuto, se non è vuota». `encoding="utf-8"` garantisce che gli accenti sopravvivano al salvataggio.
Triez les commandes par poids total du lot (`g × quantite`), du plus lourd au plus léger, et affichez les deux premières avec leur rang.|Sort the orders by total batch weight (`g × quantite`), from heaviest to lightest, and display the first two with their rank.|Sortieren Sie die Bestellungen nach Gesamtgewicht (`g × quantite`), vom schwersten zum leichtesten, und zeigen Sie die ersten zwei mit ihrem Rang an.|Ordena los pedidos por peso total del lote (`g × quantite`), del más pesado al más ligero, y muestra los dos primeros con su posición.|Ordina gli ordini per peso totale del lotto (`g × quantite`), dal più pesante al più leggero, e mostra i primi due con la loro posizione.
`Déplacer le code et changer la formule`
`au même moment.`|`Move the code and change the formula`
`at the same time.`|`Den Code verschieben und die Formel ändern`
`im selben Moment.`|`Mover el código y cambiar la fórmula`
`al mismo tiempo.`|`Spostare il codice e cambiare la formula`
`nello stesso momento.`
`Vérifier 1,98 CHF → déplacer le code`
`→ vérifier à nouveau 1,98 CHF.`|`Check 1.98 CHF → move the code`
`→ check 1.98 CHF again.`|`1,98 CHF prüfen → Code verschieben`
`→ erneut 1,98 CHF prüfen.`|`Comprobar 1,98 CHF → mover el código`
`→ comprobar de nuevo 1,98 CHF.`|`Verificare 1,98 CHF → spostare il codice`
`→ verificare di nuovo 1,98 CHF.`
Ajoutez à la fin de `conversions.py` une démonstration qui affiche `Démo : 1 kg = 1000 g`. Elle doit s’afficher quand vous lancez `conversions.py`, mais pas quand vous lancez `essai_conversions.py`.|At the end of `conversions.py`, add a demo that displays `Démo : 1 kg = 1000 g`. It must appear when you run `conversions.py`, but not when you run `essai_conversions.py`.|Fügen Sie am Ende von `conversions.py` eine Demo hinzu, die `Démo : 1 kg = 1000 g` anzeigt. Sie soll erscheinen, wenn Sie `conversions.py` starten, aber nicht, wenn Sie `essai_conversions.py` starten.|Añade al final de `conversions.py` una demostración que muestre `Démo : 1 kg = 1000 g`. Debe aparecer cuando ejecutes `conversions.py`, pero no cuando ejecutes `essai_conversions.py`.|Aggiungi alla fine di `conversions.py` una dimostrazione che mostra `Démo : 1 kg = 1000 g`. Deve apparire quando avvii `conversions.py`, ma non quando avvii `essai_conversions.py`.
`most_common(3)` renvoie une liste de paires `(pseudonyme, nombre)` triée du plus grand au plus petit. Parcourez-la avec `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` returns a list of pairs `(pseudonyme, nombre)` sorted from largest to smallest. Loop over it with `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` gibt eine Liste von Paaren `(pseudonyme, nombre)` zurück, vom grössten zum kleinsten sortiert. Durchlaufen Sie sie mit `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` devuelve una lista de pares `(pseudonyme, nombre)` ordenada de mayor a menor. Recórrela con `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` restituisce una lista di coppie `(pseudonyme, nombre)` ordinata dal più grande al più piccolo. Scorrila con `for patient, nombre in plus_fideles(seances):`.
Crée deux variables, `nom` et `age`, puis affiche : `Je suis Bouille et j’ai 3 ans.`|Create two variables, `nom` and `age`, then display: `Je suis Bouille et j’ai 3 ans.`|Erstelle zwei Variablen, `nom` und `age`, und zeige dann an: `Je suis Bouille et j’ai 3 ans.`|Crea dos variables, `nom` y `age`, y luego muestra: `Je suis Bouille et j’ai 3 ans.`|Crea due variabili, `nom` e `age`, poi mostra: `Je suis Bouille et j’ai 3 ans.`
Rien ne s’affiche. Termine par `print(…)`.|Nothing is displayed. Finish with `print(…)`.|Es wird nichts angezeigt. Beende mit `print(…)`.|No aparece nada. Termina con `print(…)`.|Non appare niente. Finisci con `print(…)`.
On peut enchaîner les méthodes : `texte.strip().capitalize()`|You can chain methods: `texte.strip().capitalize()`|Man kann Methoden verketten: `texte.strip().capitalize()`|Se pueden encadenar los métodos: `texte.strip().capitalize()`|Si possono concatenare i metodi: `texte.strip().capitalize()`
Utilise une tranche `[début:fin]`, sans réécrire 2026.|Use a slice `[start:end]`, without typing 2026 again.|Benutze einen Ausschnitt `[Anfang:Ende]`, ohne 2026 neu zu schreiben.|Usa un corte `[inicio:fin]`, sin volver a escribir 2026.|Usa una fetta `[inizio:fine]`, senza riscrivere 2026.
À partir de la ligne, affiche : `Serpent : 2 × 132 g = 264 g`|From the line, display: `Serpent : 2 × 132 g = 264 g`|Zeige ausgehend von der Zeile an: `Serpent : 2 × 132 g = 264 g`|A partir de la línea, muestra: `Serpent : 2 × 132 g = 264 g`|A partire dalla riga, mostra: `Serpent : 2 × 132 g = 264 g`
Écris `decide(distance)` : moins de 20 cm, elle renvoie `tourne`. Moins de 50, `ralentis`. Sinon, `avance`.|Write `decide(distance)`: under 20 cm, it returns `tourne`. Under 50, `ralentis`. Otherwise, `avance`.|Schreibe `decide(distance)`: Unter 20 cm gibt sie `tourne` zurück. Unter 50 `ralentis`. Sonst `avance`.|Escribe `decide(distance)`: a menos de 20 cm, devuelve `tourne`. A menos de 50, `ralentis`. Si no, `avance`.|Scrivi `decide(distance)`: sotto i 20 cm restituisce `tourne`. Sotto i 50, `ralentis`. Altrimenti, `avance`.
À 100 cm, la voie est libre : `avance`.|At 100 cm, the way is clear: `avance`.|Bei 100 cm ist der Weg frei: `avance`.|A 100 cm, el camino está libre: `avance`.|A 100 cm la via è libera: `avance`.
{0} sur une broche dorée, puis sur une autre. Un fil se pose.|{0} on a gold pin, then on another one. A wire appears.|{0} auf einen goldenen Pin, dann auf einen anderen. Ein Draht erscheint.|{0} en un pin dorado y luego en otro. Aparece un cable.|{0} su un pin dorato, poi su un altro. Compare un filo.
Clique|Click|Klicke|Haz clic|Clicca
★ Une étoile de gagnée !|★ You won a star!|★ Ein Stern gewonnen!|★ ¡Has ganado una estrella!|★ Hai vinto una stella!
'''
R = {l: {} for l in ('en', 'de', 'es', 'it')}
lignes, tampon = [], ''
for x in T.strip().split('\n'):  # un texte peut contenir un retour à la ligne : on attend les cinq colonnes
    tampon = f'{tampon}\n{x}' if tampon else x; n = tampon.count('|')
    if n == 4 and not (tampon.count('\n') == 4): lignes.append(tampon); tampon = ''
assert not tampon, tampon[:200]
for x in lignes:
    f, *t = x.split('|'); assert len(t) == 4, x
    for l, v in zip(R, t):
        if v: R[l][f] = v
# Corrections propres à une seule langue : français | traduction
SEUL = {}
SEUL['en'] = r'''
Convertisseur 1, 5,5 V|Converter 1, 5.5 V
Convertisseur 2, 5,5 V|Converter 2, 5.5 V
Votre premier test automatique|Your first automatic test
Longueur réglable par la chape|Length adjustable with the clevis
'''
SEUL['de'] = r'''
Vue|Ansicht
À surveiller|Darauf achten
Pense à regarder sous la carte.|Schau auch unter das Board.
Retourner la carte|Board umdrehen
Refais un tour : les questions changent.|Spiel noch eine Runde: Die Fragen ändern sich.
{0} pièces sur {1}|{0} von {1} Bauteilen
Terminer|Fertigstellen
Pas ici. Regarde la taille de l’empreinte.|Nicht hier. Achte auf die Grösse der Lötfläche.
Il reste à le souder.|Jetzt musst du es noch löten.
Choisis une pièce dans le bac.|Wähle ein Bauteil aus der Schale.
Choisis la première pièce dans le bac.|Wähle das erste Bauteil aus der Schale.
Les moteurs|Die Motoren
Le radar|Das Radar
le radar|das Radar
Le radar ne te voit pas encore. Approche-toi.|Das Radar sieht dich noch nicht. Komm näher.
Pièces|Teile
Dans ce guide|In diesem Ratgeber
Lexique|Wörterverzeichnis
Courant bloqué|Blockierstrom
Coût annoncé|Angegebene Kosten
{0} projets ouverts à suivre|{0} offene Projekte zum Entdecken
Apprendre sans rien casser|Lernen, ohne etwas kaputt zu machen
Monter {0}|{0} aufbauen
Brancher {0}|{0} anschliessen
Essayer {0}|{0} ausprobieren
Brancher les fils|Drähte anschliessen
Poser ici|Hier einsetzen
Il force dans sa butée|Er drückt gegen den Anschlag
À l’aise|Kein Problem
à l’aise|kein Problem
Monter pièce par pièce|Stück für Stück aufbauen
Poids ajouté au bout|Zusatzgewicht am Ende
Effort|Belastung
Presque aucun effort|Fast keine Belastung
Effort {0} kg·cm : {1}|Belastung {0} kg·cm: {1}
À l’arrêt|Steht still
Pousse les deux curseurs.|Schiebe beide Regler.
Il recule droit|Er fährt gerade rückwärts
Une roue avance, l’autre recule.|Ein Rad dreht vorwärts, das andere rückwärts.
Il tourne à droite|Er fährt nach rechts
Il tourne à gauche|Er fährt nach links
Après la leçon {0}|Nach Lektion {0}
De la première pile au robot|Von der ersten Batterie bis zum Roboter
{0} leçons finies sur 30|{0} von 30 Lektionen abgeschlossen
{0} morceaux de robot sur 8|{0} von 8 Roboterteilen
Pour les parents et les enseignants|Für Eltern und Lehrpersonen
Joue|Spiele
Regarde|Schau
✓ Réussi. Refaire|✓ Geschafft. Noch einmal
✓ Réussi|✓ Geschafft
Réussi !|Geschafft!
Réussi|Geschafft
Réussi quand|Geschafft, wenn
{0}. Branche toi-même|{0}. Schliesse es selbst an
Leçon {0} sur {1}|Lektion {0} von {1}
{0}. Vérifie que tu as compris|{0}. Prüfe, ob du es verstanden hast
a appris la boucle, les volts et les ohms,|hat den Stromkreis, Volt und Ohm gelernt,
branché des montages, écrit des|Schaltungen verkabelt, Programme
programmes et entraîné une machine.|geschrieben und eine Maschine trainiert.
Ce qui agit|Was sich bewegt
Schéma de branchement, détaillé dans le tableau|Schaltplan, Einzelheiten in der Tabelle
Montage terminé, tous les fils en place|Schaltung fertig, alle Drähte am Platz
Ça marche.|Es funktioniert.
Fusible à remplacer|Sicherung ersetzen
{0} liaisons justes sur {1}|{0} von {1} Verbindungen richtig
Relâcher les moteurs|Motoren freigeben
Forcer les moteurs|Motoren blockieren
Pose ce fil|Setze diesen Draht
{0} vers {1}.|{0} zu {1}.
Allumé, mais incomplet|Eingeschaltet, aber unvollständig
Me dire tout de suite si un fil est faux|Sofort melden, wenn ein Draht falsch ist
Pose maintenant la pointe rouge.|Setze jetzt die rote Messspitze an.
Pas de différence de tension.|Kein Spannungsunterschied.
La rouge est à {0} V de plus que la noire.|Rot liegt {0} V höher als Schwarz.
Lever les pointes|Messspitzen abheben
Éteindre|Ausschalten
Allumer|Einschalten
Annuler|Rückgängig
Une {0} ne va pas dans une {1}.|{0} passt nicht in {1}.
Un fil nu ne se branche pas sur une {0}.|Ein blanker Draht passt nicht an: {0}.
Python entre dans la fonction.|Python geht in die Funktion hinein.
Le programme est fini.|Das Programm ist fertig.
Python teste la condition : vraie ou fausse ?|Python prüft die Bedingung: wahr oder falsch?
Python retient la fonction, sans l’exécuter.|Python merkt sich die Funktion, ohne sie auszuführen.
Python retient la classe.|Python merkt sich die Klasse.
La liste change sur place.|Die Liste selbst wird verändert.
La ligne {0} devrait être : {1}|Zeile {0} sollte lauten: {1}
Regarde les majuscules.|Achte auf die Grossbuchstaben.
Regarde les espaces.|Achte auf die Leerzeichen.
Regarde la ponctuation.|Achte auf die Satzzeichen.
La ligne {0} est différente|Zeile {0} ist anders
Le moteur Python a un problème|Die Python-Umgebung hat ein Problem
Beaucoup trop de lignes|Viel zu viele Zeilen
Tous les contrôles passent.|Alle Prüfungen sind bestanden.
Le chat du guide montre la page|Die Katze des Leitfadens zeigt auf die Seite
Astuce du chat|Tipp der Katze
Continuer le guide|Leitfaden fortsetzen
Commencer le guide|Leitfaden beginnen
Le grand guide Python|Der grosse Python-Leitfaden
Exercices réussis : {0} sur {1}|Gelöste Übungen: {0} von {1}
Python interactif|Interaktives Python
Pour aller plus loin|Weiter gehen
Bon à savoir|Gut zu wissen
Ce programme se lance sur ton ordinateur.|Dieses Programm startest du auf deinem Computer.
À toi de jouer|Jetzt bist du dran
Monter en 3D, pièce par pièce|In 3D aufbauen, Stück für Stück
Vers|Nach
Mesure|Mass
Colle-le sur le Pi|Füge es auf dem Pi ein
Copie le programme|Kopiere das Programm
Lance-le sur ton PC|Starte es auf deinem PC
Envoie-le par USB|Sende es per USB
S’exercer à trouver une panne|Fehlersuche üben
Les bons réglages|Die richtigen Einstellungen
pièce|Teil
châssis|Fahrgestell
LED rouge|Rote LED
LED verte|Grüne LED
Avance d’une case|Ein Feld vorwärts
Allume|Schalte ein
Éteins|Schalte aus
Tourne sur place|Dreh dich auf der Stelle
Il est sorti du terrain. Compte les cases.|Er ist vom Feld gefahren. Zähle die Felder.
Pas encore au drapeau|Noch nicht bei der Fahne
Va tout droit jusqu’au drapeau.|Fahre geradeaus bis zur Fahne.
Arrivé, mais c’est long|Angekommen, aber zu lang
Arrivé !|Angekommen!
Il faut tourner.|Du musst abbiegen.
Contourne le mur.|Fahre um die Mauer herum.
Le tour du mur, avec 5 blocs au plus.|Um die Mauer herum, mit höchstens 5 Blöcken.
Fais clignoter la LED rouge.|Lass die rote LED blinken.
Aucun bloc ne l’allume.|Kein Block schaltet sie ein.
Elle s’éteint trop peu de temps|Sie ist zu kurz aus
Il manque « Attends » juste après « Allume ».|Direkt nach «Schalte ein» fehlt «Warte».
Ajoute « Allume {0} », puis « Attends ».|Füge «Schalte ein: {0}» hinzu, dann «Warte».
Éteins une couleur avant d’allumer la suivante.|Schalte eine Farbe aus, bevor du die nächste einschaltest.
Elle n’écoute pas le bouton|Sie hört nicht auf den Knopf
Relâché|Losgelassen
Dans la partie « sinon », il faut l’éteindre.|Im Teil «sonst» musst du sie ausschalten.
Dans la partie « alors », allume la LED orange.|Schalte im Teil «dann» die orange LED ein.
Dans la partie « sinon », éteins la LED orange.|Schalte im Teil «sonst» die orange LED aus.
Ta veilleuse s’occupe de tout.|Dein Nachtlicht kümmert sich um alles.
Coucou !|Hallo!
Niveau suivant|Nächste Stufe
{0}Niveau {1}|{0}Stufe {1}
La boucle est fermée|Der Stromkreis ist geschlossen
La boucle est ouverte.|Der Stromkreis ist offen.
Un trombone|Eine Büroklammer
Une pile, une ampoule et {0} dans la boucle|Eine Batterie, eine Lampe und {0} im Stromkreis
Ça passe|Strom fliesst
Ça bloque|Strom blockiert
Bien vu|Richtig erkannt
C’est parfait|Perfekt
Le toboggan montre la hauteur de la tension.|Die Rutsche zeigt, wie hoch die Spannung ist.
Triangle de la loi d’Ohm|Dreieck des Ohmschen Gesetzes
Un autre|Noch eine Aufgabe
Une autre|Noch einer
Tu as divisé dans l’autre sens|Du hast umgekehrt geteilt
Cache {0} dans le triangle : il reste {1}.|Decke {0} im Dreieck ab: Es bleibt {1}.
Quelle est sa valeur ?|Welchen Wert hat er?
À l’envers|Verkehrt herum
Revisser|Einschrauben
Dévisser|Herausschrauben
Tout s’éteint|Alles geht aus
L’autre s’en moque|Der anderen ist das egal
Faire toucher les fils|Drähte berühren lassen
le moins de la pile|der Minuspol der Batterie
Une pointe de chaque côté de l’ampoule.|Eine Messspitze auf jeder Seite der Lampe.
Inverse les deux pointes.|Vertausche die beiden Messspitzen.
Un seau qui se remplit et se vide dans une LED|Ein Eimer, der sich füllt und in eine LED leert
Garder appuyé|Gedrückt halten
La pile remplit le seau et allume la LED.|Die Batterie füllt den Eimer und lässt die LED leuchten.
La pile est coupée|Die Batterie ist abgetrennt
Le robinet est fermé|Der Wasserhahn ist zu
Le robinet est ouvert|Der Wasserhahn ist offen
Où entre le câble de l’ordinateur ?|Wo kommt das Kabel vom Computer hinein?
Carte ESP32|ESP32-Board
Tu connais la carte|Du kennst das Board
C’est elle|Genau die
La carte refuse ce programme.|Das Board lehnt dieses Programm ab.
La LED s’allume une fois et ne s’éteint jamais.|Die LED geht einmal an und nie wieder aus.
La carte dit qu’elle ne connaît pas un mot.|Das Board sagt, dass es ein Wort nicht kennt.
Tourne vers la gauche en avançant|Fahre vorwärts und biege nach links ab
Avant|Vor
Arrière|Zurück
Les deux courants sont inversés.|Beide Ströme fliessen umgekehrt.
En route|Los geht’s
Sourire affiché.|Lächeln angezeigt.
Tout le courrier est livré|Die ganze Post ist zugestellt
Les autres ont entendu, mais se sont tus.|Die anderen haben es gehört, aber geschwiegen.
Attention : ce n’est pas le geste que tu veux.|Achtung: Das ist nicht die Geste, die du willst.
Tester sur 10 fruits|Mit 10 Früchten testen
On ne peut pas ranger ici|Hier kann man nichts speichern
Un caractère inconnu|Ein unbekanntes Zeichen
Un nombre mal écrit|Eine falsch geschriebene Zahl
L’accolade de la f-string est mal écrite|Die geschweifte Klammer im f-String ist falsch geschrieben
Vérifie que chaque { a son }.|Prüfe, ob jede { ihre } hat.
Corrige l’orthographe de ce mot.|Korrigiere die Schreibweise dieses Wortes.
Les décalages ne s’alignent pas|Die Einrückungen passen nicht zusammen
Il faut une majuscule|Hier braucht es einen Grossbuchstaben
Impossible de parcourir cette valeur|Dieser Wert lässt sich nicht durchlaufen
Les crochets ne marchent pas ici|Eckige Klammern funktionieren hier nicht
Teste d’abord avec : if valeur in liste.|Teste zuerst mit: if valeur in liste.
Le type est bon, mais pas la valeur.|Der Typ stimmt, aber der Wert nicht.
On ne peut pas partager en zéro part.|Man kann nicht in null Teile teilen.
Ce module n’est pas là|Dieses Modul fehlt
De quel type est cette valeur ?|Welchen Typ hat dieser Wert?
Le point en fait un nombre à virgule.|Der Punkt macht daraus eine Kommazahl.
Le point suffit, même si la valeur est ronde.|Der Punkt genügt, auch wenn der Wert rund ist.
Vrai ou faux, avec une majuscule.|Wahr oder falsch, mit grossem Anfangsbuchstaben.
vrai ou faux|wahr oder falsch
Pas dans celle-là|Nicht in diese
Découpe le mot|Schneide das Wort zu
Voilà|Bitte sehr
Tu es juste sur un seuil : regarde le signe <.|Du bist genau auf einer Grenze: Achte auf das Zeichen <.
C’est frais.|Es ist kühl.
Les sauts de range|Die Sprünge von range
Une ligne de nombres de 0 à 10|Ein Zahlenstrahl von 0 bis 10
Démasquée|Durchschaut
« {0} » doit fournir {1}, pour {2} au plus.|«{0}» muss {1} liefern, schafft aber höchstens {2}.
La sortie de « {0} » est en court-circuit.|Der Ausgang von «{0}» ist kurzgeschlossen.
LED à l’envers|LED verkehrt herum
LED à l’envers ou mal placée|LED verkehrt herum oder falsch platziert
Condensateur à l’envers|Kondensator verkehrt herum
Fusible fondu|Sicherung durchgebrannt
Mauvaise patte du transistor|Falsches Bein des Transistors
Du courant sur une broche de signal|Strom an einem Signal-Pin
{0} reste bloqué à zéro et ne transmet rien.|{0} bleibt auf null und überträgt nichts.
Pas la bonne source|Falsche Stromquelle
: il attend {0}|: Er erwartet {0}
Ce fil n’a pas sa place ici|Dieser Draht gehört nicht hierher
Son plus doit aller vers : {0}.|Sein Plus muss führen zu: {0}.
Sa {0} va vers : {1}.|{0} führt zu: {1}.
Branche la carte avec un câble USB <b>de données</b>. Beaucoup de câbles de recharge ne transportent que le courant.|Schliesse das Board mit einem USB-<b>Datenkabel</b> an. Viele Ladekabel übertragen nur Strom.
Objet utilisé avec `with` pour encadrer une opération. Un fichier ouvert avec `with` est fermé à la sortie du bloc. Une connexion SQLite utilisée comme contexte règle le sort de la transaction. `contextlib.closing` gère la fermeture dans les exemples du livre.|Objekt, das mit `with` benutzt wird, um eine Operation einzurahmen. Eine mit `with` geöffnete Datei wird am Ende des Blocks geschlossen. Eine als Kontext benutzte SQLite-Verbindung entscheidet über die Transaktion. `contextlib.closing` übernimmt in den Beispielen des Buches das Schliessen.
Commande propre à SQLite qui permet entre autres d’examiner une base. `PRAGMA` `integrity_check` renvoie ok si le contrôle ne détecte pas de problème. Vérifiez aussi que les commandes attendues sont présentes dans la copie.|Befehl von SQLite, mit dem man unter anderem eine Datenbank untersuchen kann. `PRAGMA` `integrity_check` gibt ok zurück, wenn die Kontrolle kein Problem findet. Prüfen Sie auch, ob die erwarteten Bestellungen in der Kopie vorhanden sind.
`get(cle, defaut)` évite un `KeyError` pour un champ facultatif.|`get(cle, defaut)` vermeidet einen `KeyError` bei einem optionalen Feld.
`"PETG"` (indice 1, deuxième élément).|`"PETG"` (Index 1, zweites Element).
Testez toujours les valeurs au seuil : 9, 10 et 11 pour `>= 10`.|Testen Sie immer die Werte an der Grenze: 9, 10 und 11 für `>= 10`.
`and` : tout doit être vrai ; `or` : une seule suffit ; `not` : inverse.|`and`: Alles muss wahr sein; `or`: Eines genügt; `not`: kehrt um.
Si vous tapez `3`, le programme affiche `33` : il a répété le texte deux fois ! Et `quantite + 1` provoque `TypeError: can only concatenate str (not "int") to str`. Convertissez dès la saisie : `quantite = int(input("Combien de pièces ? "))`.|Wenn Sie `3` eingeben, zeigt das Programm `33` an: Es hat den Text zweimal wiederholt! Und `quantite + 1` löst `TypeError: can only concatenate str (not "int") to str` aus. Wandeln Sie gleich bei der Eingabe um: `quantite = int(input("Combien de pièces ? "))`.
Ajouter une option `4. Tout effacer`, avec une confirmation `o/n`.|Eine Option `4. Tout effacer` hinzufügen, mit einer Bestätigung `o/n`.
À partir de la liste `["PLA", "PETG", "PLA", "TPU", "PETG"]`, affichez le nombre de matières différentes, puis la matière la plus utilisée.|Zeigen Sie ausgehend von der Liste `["PLA", "PETG", "PLA", "TPU", "PETG"]` die Anzahl verschiedener Materialien an, dann das am häufigsten verwendete Material.
Pour voir ce dossier de données, collez `%LOCALAPPDATA%\CalculateurP2S` dans la barre d’adresse de l’Explorateur Windows (après le premier lancement du calculateur).|Um diesen Datenordner zu sehen, fügen Sie `%LOCALAPPDATA%\CalculateurP2S` in die Adressleiste des Windows-Explorers ein (nach dem ersten Start des Rechners).
Si le texte n’est pas un nombre, `Decimal` lève `InvalidOperation`. On la transforme en `ValueError` avec un message clair. Le `from erreur` garde la trace de l’erreur d’origine pour le débogage.|Wenn der Text keine Zahl ist, löst `Decimal` `InvalidOperation` aus. Wir wandeln sie in einen `ValueError` mit klarer Meldung um. Das `from erreur` bewahrt die Spur des ursprünglichen Fehlers für die Fehlersuche.
Un module est un fichier `.py` ; `from fichier import fonction` le réutilise.|Ein Modul ist eine `.py`-Datei; mit `from fichier import fonction` verwendet man sie wieder.
Pour installer dans l’environnement de l’interpréteur choisi, et pas dans celui du premier `pip` trouvé.|Um in der Umgebung des gewählten Interpreters zu installieren und nicht in der des erstbesten gefundenen `pip`.
Pourquoi écrire `(nom,)` avec une virgule ?|Warum schreibt man `(nom,)` mit einem Komma?
Mauvaise adresse (`autre.json`)|Falsche Adresse (`autre.json`)
Programme : le chemin complet de `.venv\Scripts\python.exe`, par exemple `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.|Programm: der vollständige Pfad von `.venv\Scripts\python.exe`, zum Beispiel `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.
La première fonction transforme chaque ligne du CSV (que des textes) en dictionnaire typé. C’est la même règle qu’au chapitre 18 : convertir dès l’entrée, pour que tout le reste du programme manipule des dates, des entiers et des `Decimal`.|Die erste Funktion wandelt jede CSV-Zeile (nur Texte) in ein Wörterbuch mit richtigen Typen um. Es ist dieselbe Regel wie in Kapitel 18: gleich am Eingang umwandeln, damit der Rest des Programms mit Daten, ganzen Zahlen und `Decimal` arbeitet.
Parcours la liste et arrête-toi dès que tu trouves `Vigie`. Affiche : `Trouvé en position 3`|Durchlaufe die Liste und halte an, sobald du `Vigie` findest. Zeige an: `Trouvé en position 3`
Avec douze, affiche `Ce n’est pas un nombre`.|Zeige bei douze `Ce n’est pas un nombre` an.
Le nombre secret est 37. Affiche `Plus grand`, `Plus petit` ou `Gagné`, et continue jusqu’à la victoire.|Die Geheimzahl ist 37. Zeige `Plus grand`, `Plus petit` oder `Gagné` an und mach weiter bis zum Sieg.
Avec 50, le secret est plus petit : affiche `Plus petit`.|Bei 50 ist die Geheimzahl kleiner: Zeige `Plus petit` an.
Avec 20, le secret est plus grand : affiche `Plus grand`.|Bei 20 ist die Geheimzahl grösser: Zeige `Plus grand` an.
Ajoute un compteur. À la fin, affiche : `Gagné en 3 essais`|Füge einen Zähler hinzu. Zeige am Ende an: `Gagné en 3 essais`
`terminer(taches, 2)` doit enlever la deuxième tâche.|`terminer(taches, 2)` muss die zweite Aufgabe entfernen.
La liste est vide. La forme est `[calcul for n in range(…) if condition]`.|Die Liste ist leer. Die Form ist `[calcul for n in range(…) if condition]`.
Crée la classe `Robot` avec `nom` et `batterie` (100 au départ), et une méthode `avancer()` qui enlève 10 à la batterie.|Erstelle die Klasse `Robot` mit `nom` und `batterie` (am Anfang 100) und einer Methode `avancer()`, die der Batterie 10 abzieht.
'''
for l, bloc in SEUL.items():
    for x in bloc.strip().split('\n'):
        f, v = x.split('|'); R[l][f] = v
json.dump(R, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'corrections.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=0); print(len(R['en']), 'corrections')
