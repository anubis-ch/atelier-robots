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
Les majuscules comptent : digitalWrite et DigitalWrite ne sont pas le même mot. Quand la carte refuse le programme, lis le numéro de ligne du message.|Capital letters matter: digitalWrite and DigitalWrite are not the same word. When the board refuses the program, read the line number in the message.|Grossbuchstaben zählen: digitalWrite und DigitalWrite sind nicht dasselbe Wort. Wenn die Platine das Programm ablehnt, lies die Zeilennummer in der Meldung.|Las mayúsculas importan: digitalWrite y DigitalWrite no son la misma palabra. Cuando la placa rechaza el programa, lee el número de línea del mensaje.|Le maiuscole contano: digitalWrite e DigitalWrite non sono la stessa parola. Quando la scheda rifiuta il programma, leggi il numero di riga del messaggio.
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
Rouge : plus. Brun : moins. Orange : le message.|Red: plus. Brown: minus. Orange: the message.
Brun : moins (GND)|Brown: minus (GND)
Plus de résistance, moins de courant, moins de lumière.|More resistance, less current, less light.
Rendez la bobine immuable (`frozen=True`), refusez un poids négatif dans `__post_init__`, puis écrivez `consommer(bobine, poids_g)` qui renvoie une nouvelle bobine grâce à `replace`.|Make the spool immutable (`frozen=True`), reject a negative weight in `__post_init__`, then write `consommer(bobine, poids_g)`, which returns a new spool using `replace`.
Ajouter une option `4. Tout effacer`, avec une confirmation `o/n`.|Add an option `4. Tout effacer`, with a confirmation `o/n`.
Ajoute un compteur. À la fin, affiche : `Gagné en 3 essais`|Add a counter. At the end, display: `Gagné en 3 essais`
Ø 32 mm, 64 mm entre centres|Ø 32 mm, 64 mm between centres
Demi-coques Ø 36 mm, 1,2 mm|Half shells Ø 36 mm, 1.2 mm
Jeu de 0,8 mm autour du globe|0.8 mm gap around the globe
Tous les servos derrière|All the servos at the back
Tige M2, 35 à 50 mm|M2 rod, 35 to 50 mm
Affiche la couleur : `bleu`.|Display the colour: `bleu`.
<b>M3 × 10</b> veut dire : 3 mm de diamètre, 10 mm de long.|<b>M3 × 10</b> means: 3 mm in diameter, 10 mm long.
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
La boucle prend l’élément suivant et le range dans {0}.|Die Schleife nimmt das nächste Element und speichert es in {0}.
Pour améliorer ce qu’il comprend, ce qu’il dit ou ce qu’il fait : <a href="#ia">l’onglet IA</a>.|Um zu verbessern, was er versteht, sagt oder tut: <a href="#ia">die Seite KI</a>.
Niveau|Stufe
Masse|Masse (GND)
Adresse|Adresse
Liste|Liste
Marge|Marge
Transformation d’une base lorsqu’un logiciel change son schéma. Ajouter des champs à un historique existant exige de décider comment lire les anciennes lignes. Vérifiez une copie et prévoyez comment revenir à une version précédente.|Umbau einer Datenbank, wenn eine Software ihr Schema ändert. Wer einem bestehenden Verlauf Felder hinzufügt, muss entscheiden, wie alte Zeilen gelesen werden. Prüfen Sie eine Kopie und planen Sie, wie Sie zu einer früheren Version zurückkehren.
Si une valeur est refusée avant l’affichage, lisez d’abord convertir dans `application.py` et `lire_decimal` dans `calculs.py`. Si la valeur est acceptée mais que le prix est faux, suivez resume puis detail. Si l’écran est correct et que l’historique ne change pas, inspectez le bouton utilisé et l’appel enregistrer. Ce parcours vous donne une méthode plus rapide que la lecture de tous les fichiers de haut en bas.|Wird ein Wert vor der Anzeige abgelehnt, lesen Sie zuerst convertir in `application.py` und `lire_decimal` in `calculs.py`. Wird der Wert angenommen, aber der Preis ist falsch, folgen Sie resume und dann detail. Stimmt der Bildschirm und der Verlauf ändert sich nicht, prüfen Sie den benutzten Knopf und den Aufruf enregistrer. So kommen Sie schneller ans Ziel, als wenn Sie alle Dateien von oben bis unten lesen.
La phrase doit être exactement : `Trouvé en position 3`|Der Satz muss genau so lauten: `Trouvé en position 3`
Suivre doucement|Sanft folgen
Ajoute KD jusqu’à ce que le zigzag disparaisse.|Erhöhe KD, bis das Zickzack verschwindet.
Brun : moins (GND)|Braun: Minus (GND)
Envoyer ton premier programme|Dein erstes Programm übertragen
Le cas qui échoue|Der Fall, der scheitert
Mieux lui parler|Besser mit ihr sprechen
Capteur de vide gauche|Linker Abgrundsensor
Capteur de vide droit|Rechter Abgrundsensor
Blocs à ajouter|Blöcke zum Hinzufügen
{0}. Combien vaut {1} ?|{0}. Wie gross ist {1}?
Commande|Bestellung
Groupement|Gruppierung
Allume, pose le multimètre sur D34 et GND, puis change la lumière en cliquant sur le capteur.|Schalte ein, setze das Multimeter an D34 und GND und ändere dann das Licht mit einem Klick auf den Sensor.
Allumer, éteindre, comprendre la boucle.|Einschalten, ausschalten, den Stromkreis verstehen.
La LED, les pannes et le multimètre.|Die LED, Fehler und das Multimeter.
Sentir et agir|Spüren und handeln
Le courant fait une boucle|Der Strom fliesst im Kreis
Un interrupteur est un pont-levis : baissé, le courant passe ; levé, il attend.|Ein Schalter ist eine Zugbrücke: Ist sie unten, fliesst der Strom; ist sie oben, wartet er.
Ouvert veut dire coupé : le pont est levé, rien ne passe.|Offen bedeutet unterbrochen: Die Brücke ist oben, nichts kommt durch.
Je place l’interrupteur après l’ampoule. Marche-t-il encore ?|Ich setze den Schalter hinter die Lampe. Funktioniert er noch?
Ça passe ou ça ne passe pas ?|Kommt der Strom durch oder nicht?
Lequel est un conducteur ?|Was davon ist ein Leiter?
Une carte marquée 3,3 V reçoit 9 V. Que risque-t-elle ?|Eine Platine mit der Aufschrift 3,3 V bekommt 9 V. Was droht ihr?
Rien du tout|Gar nichts
Trop de volts, c’est trop de poussée. On vérifie toujours les volts avant de brancher.|Zu viel Volt heisst zu viel Druck. Prüfe immer die Volt, bevor du etwas anschliesst.
À la rendre plus brillante|Sie heller zu machen
Sans elle, la LED laisse passer trop de courant et grille.|Ohne ihn lässt die LED zu viel Strom durch und brennt durch.
Touche une lettre du triangle, puis résous trois problèmes.|Berühre einen Buchstaben im Dreieck und löse drei Aufgaben.
Une résistance est trop petite pour écrire dessus : elle porte un code de couleurs.|Ein Widerstand ist zu klein, um ihn zu beschriften: Er trägt einen Farbcode.
Lis les anneaux avec le tableau.|Lies die Ringe mit der Tabelle ab.
Si tu doutes, mesure-la : le multimètre a une position Ω. Certaines résistances ont cinq anneaux : trois chiffres, puis les zéros.|Wenn du unsicher bist, miss ihn: Das Multimeter hat eine Ω-Stellung. Manche Widerstände haben fünf Ringe: drei Ziffern, dann die Nullen.
La LED, une lumière à sens unique|Die LED, eine Einbahn-Lampe
Sa patte longue va vers le plus, sa patte courte vers le moins. À l’envers, elle reste éteinte.|Ihr langes Bein geht zum Plus, ihr kurzes Bein zum Minus. Verkehrt herum bleibt sie aus.
Elle est gourmande et ne sait pas s’arrêter : il lui faut toujours une résistance dans la boucle, sinon elle grille.|Sie ist gierig und kennt kein Mass: Sie braucht immer einen Widerstand im Stromkreis, sonst brennt sie durch.
Longue comme le trait en plus du signe +.|Lang, wie der zusätzliche Strich im Zeichen +.
Elle brille juste bien|Sie leuchtet genau richtig
Un court-circuit est un raccourci sans rien pour freiner : tout le courant s’y jette.|Ein Kurzschluss ist eine Abkürzung ohne Bremse: Der ganze Strom stürzt sich hinein.
Le fusible est un fil fragile, placé exprès dans la boucle. Il fond le premier et coupe tout.|Die Sicherung ist ein schwacher Draht, der absichtlich im Stromkreis sitzt. Sie schmilzt als Erste und unterbricht alles.
Provoque un court-circuit sans fusible, puis avec.|Löse einen Kurzschluss aus, erst ohne Sicherung, dann mit.
Dans le tableau électrique de la maison, des disjoncteurs font ce travail. On les relève au lieu de les remplacer, après avoir trouvé la cause.|Im Sicherungskasten des Hauses erledigen das die Schutzschalter. Man ersetzt sie nicht, sondern schaltet sie wieder ein, nachdem man die Ursache gefunden hat.
Le fusible vient de fondre. Que fais-tu ?|Die Sicherung ist gerade durchgebrannt. Was tust du?
Je cherche la cause, puis je le change|Ich suche die Ursache und ersetze sie dann
Je le remplace par un bout de fil|Ich ersetze sie durch ein Stück Draht
J’en mets un plus gros|Ich setze eine stärkere ein
Un bout de fil ne fondrait pas : la prochaine fois, c’est le montage qui brûle.|Ein Stück Draht würde nicht schmelzen: Beim nächsten Mal brennt die Schaltung.
La plaque d’essai|Das Steckbrett
Une pile|Eine Batterie
Un deuxième fil|Ein zweiter Draht
Le courant prend le raccourci de la lame. Chaque patte doit avoir sa propre colonne.|Der Strom nimmt die Abkürzung über den Metallstreifen. Jedes Bein braucht seine eigene Spalte.
À couper la plaque|Um das Brett zu zerschneiden
Le multimètre|Das Multimeter
Pose la pointe noire, puis la rouge.|Setze die schwarze Messspitze an, dann die rote.
Réussis les trois mesures.|Schaffe die drei Messungen.
Une panne ? Mesure la pile, puis avance le long de la boucle. Là où la tension disparaît, tu as trouvé le coupable.|Ein Fehler? Miss die Batterie und gehe dann dem Stromkreis entlang. Wo die Spannung verschwindet, hast du den Übeltäter gefunden.
Lequel est une entrée ?|Was davon ist ein Eingang?
Une entrée apporte une information. Une sortie agit.|Ein Eingang bringt eine Information. Ein Ausgang tut etwas.
Un ressort le repousse : le contact se coupe.|Eine Feder drückt ihn zurück: Der Kontakt ist unterbrochen.
Le potentiomètre|Das Potentiometer
Le bouton de volume d’une vieille radio est un potentiomètre. Quand il est sale, le son gratte.|Der Lautstärkeregler eines alten Radios ist ein Potentiometer. Wenn er schmutzig ist, kratzt der Ton.
Plus de résistance, moins de courant, moins de lumière.|Mehr Widerstand, weniger Strom, weniger Licht.
Sa taille se compte en microfarads (µF). Les gros modèles ont un sens : la bande claire marque le moins.|Seine Grösse wird in Mikrofarad (µF) angegeben. Grosse Modelle haben eine Richtung: Der helle Streifen markiert das Minus.
Fais briller la LED au moins trois secondes sans la pile.|Lass die LED mindestens drei Sekunden ohne Batterie leuchten.
Un plus grand seau met plus de temps à se vider.|Ein grösserer Eimer braucht länger, um sich zu leeren.
Non : il ne fait que garder ce qu’on lui donne|Nein: Er speichert nur, was man ihm gibt
Quelle patte commande les deux autres ?|Welches Bein steuert die beiden anderen?
L’émetteur|Der Emitter
Une broche donne environ 20 mA. Un petit moteur en veut dix fois plus, et la carte grille.|Ein Pin liefert etwa 20 mA. Ein kleiner Motor will das Zehnfache, und die Platine brennt durch.
Une recette de cuisine est un programme : l’ordre des étapes compte. Casser l’œuf après l’avoir mis au four, ça ne marche pas.|Ein Kochrezept ist ein Programm: Die Reihenfolge der Schritte zählt. Das Ei erst aufschlagen, wenn es schon im Ofen ist, das klappt nicht.
Une machine ne devine rien. On relit le programme pas à pas.|Eine Maschine errät nichts. Man liest das Programm Schritt für Schritt noch einmal.
Amène le robot jusqu’au drapeau.|Bringe den Roboter bis zur Fahne.
Atteins le drapeau avec peu de blocs.|Erreiche die Fahne mit wenigen Blöcken.
toujours au drapeau|immer zur Fahne
La carte électronique|Die Platine
Une carte est un tout petit ordinateur, avec des pattes pour toucher le monde.|Eine Platine ist ein winziger Computer mit Beinen, um die Welt zu berühren.
Chaque broche a un nom. Les broches D peuvent être allumées ou éteintes par ton programme, comme un interrupteur invisible.|Jeder Pin hat einen Namen. Dein Programm kann die D-Pins ein- und ausschalten, wie ein unsichtbarer Schalter.
Trouve les broches demandées.|Finde die gesuchten Pins.
Il y a une carte comme celle-ci dans une ampoule connectée, une trottinette ou une machine à laver.|So eine Platine steckt in einer smarten Lampe, einem Trottinett oder einer Waschmaschine.
Où revient le courant d’une LED branchée sur D13 ?|Wohin fliesst der Strom einer LED an D13 zurück?
Sur GND|Zu GND
Sur 3V3|Zu 3V3
Sur D14|Zu D14
D13 est « allumée ». Quelle tension donne-t-elle ?|D13 ist «eingeschaltet». Welche Spannung liefert er?
La carte va très vite : sans « attends », elle allume et éteint des milliers de fois par seconde, et ton œil ne voit rien. Le temps s’écrit en millisecondes : 1000 ms = 1 seconde.|Die Platine ist sehr schnell: Ohne «Warte» schaltet sie tausende Male pro Sekunde ein und aus, und dein Auge sieht nichts. Die Zeit schreibt man in Millisekunden: 1000 ms = 1 Sekunde.
La chasse aux erreurs|Die Jagd auf Fehler
En C++, chaque ordre se termine par un point-virgule, et une accolade ouverte { doit être refermée }.|In C++ endet jeder Befehl mit einem Semikolon, und eine geöffnete Klammer { muss wieder geschlossen werden }.
On appelle une erreur un « bug », insecte en anglais. En 1947, on a vraiment trouvé un papillon de nuit coincé dans un ordinateur.|Einen Fehler nennt man «Bug», das englische Wort für Käfer. 1947 fand man wirklich einen Nachtfalter, der in einem Computer steckte.
N’oublie pas le « sinon » : une machine n’éteint pas la lumière d’elle-même.|Vergiss das «sonst» nicht: Eine Maschine schaltet das Licht nicht von selbst aus.
Avec « si », la machine choisit : si le bouton est appuyé, allume ; sinon, éteins.|Mit «wenn» wählt die Maschine: Wenn der Knopf gedrückt ist, einschalten; sonst ausschalten.
Personne ne lui a dit de s’éteindre. Une sortie garde son dernier ordre.|Niemand hat ihr gesagt, dass sie ausgehen soll. Ein Ausgang behält seinen letzten Befehl.
Laquelle est une condition ?|Was davon ist eine Bedingung?
Une broche|Ein Pin
Un servo est un petit muscle : tu lui donnes un angle, il y va et il tient.|Ein Servo ist ein kleiner Muskel: Du gibst ihm einen Winkel, er fährt hin und hält ihn.
Fais-lui dire bonjour de la main.|Lass ihn mit der Hand winken.
Le servo a trois fils. Le fil orange sert à…|Der Servo hat drei Drähte. Wozu dient der orange Draht?
recevoir l’ordre|den Befehl empfangen
ramener le courant|den Strom zurückführen
Rouge : plus. Brun : moins. Orange : le message.|Rot: Plus. Braun: Minus. Orange: die Nachricht.
Ils demandent trop de courant pour la carte|Sie verlangen zu viel Strom für die Platine
Et on relie les deux moins ensemble, pour que le message ait un repère commun.|Und man verbindet die beiden Minuspole, damit die Nachricht einen gemeinsamen Bezugspunkt hat.
Deux roues pour se diriger|Lenken mit zwei Rädern
Inverse les deux fils d’un moteur : il tourne dans l’autre sens. Un pilote de moteurs fait cet échange pour toi, sur ordre de la carte.|Vertausche die beiden Drähte eines Motors: Er dreht andersherum. Ein Motortreiber macht diesen Tausch für dich, auf Befehl der Platine.
Les deux roues en avant : tout droit. Une en avant, l’autre en arrière : le robot pivote sur place.|Beide Räder vorwärts: geradeaus. Eines vorwärts, das andere rückwärts: Der Roboter dreht sich auf der Stelle.
Réussis les quatre mouvements.|Schaffe die vier Bewegungen.
Roue gauche en avant, roue droite arrêtée. Le robot…|Linkes Rad vorwärts, rechtes Rad steht. Der Roboter…
Pour que le robot se promène, il lui faut emporter son énergie.|Damit der Roboter herumfahren kann, muss er seine Energie mitnehmen.
Prépare une promenade de deux heures.|Bereite einen Ausflug von zwei Stunden vor.
Sa tension de sortie, au multimètre|Seine Ausgangsspannung mit dem Multimeter
Sa couleur|Seine Farbe
Son poids|Sein Gewicht
Neuf, il n’est pas réglé. Il pourrait envoyer 7 V à une carte qui en veut 5.|Neu ist er noch nicht eingestellt. Er könnte 7 V an eine Platine schicken, die 5 V will.
Un robot qui évite les murs|Ein Roboter, der Wänden ausweicht
Ton programme compare cette distance à une limite. Trop près, il tourne ; sinon, il avance. Vingt fois par seconde.|Dein Programm vergleicht diesen Abstand mit einer Grenze. Zu nah: Er dreht ab; sonst fährt er weiter. Zwanzigmal pro Sekunde.
Le robot doit rouler trente secondes sans rien toucher.|Der Roboter muss dreissig Sekunden fahren, ohne etwas zu berühren.
Le robot tourne trop tard et touche le mur. J’essaie de…|Der Roboter dreht zu spät ab und berührt die Wand. Ich versuche…
tourner quand il est encore plus loin|abzudrehen, wenn er noch weiter weg ist
Face à un nouveau fruit, elle regarde les exemples les plus proches. Si tes exemples sont faux ou trop peu nombreux, elle se trompe.|Bei einer neuen Frucht schaut sie auf die ähnlichsten Beispiele. Sind deine Beispiele falsch oder zu wenige, irrt sie sich.
C’est ainsi qu’on apprend un tour à un chien : bonne action, friandise. Personne ne lui explique, il essaie.|So bringt man einem Hund einen Trick bei: richtig gemacht, Leckerli. Niemand erklärt es ihm, er probiert aus.
La machine essaie au hasard, reçoit des points et refait ce qui a marché.|Die Maschine probiert zufällig aus, bekommt Punkte und wiederholt, was geklappt hat.
Apprends au robot à te faire un signe de la main.|Bring dem Roboter bei, dir zuzuwinken.
Au début, pourquoi le robot choisit-il au hasard ?|Warum wählt der Roboter am Anfang zufällig?
le refaire plus souvent|sie öfter machen
Le robot a foncé dans un mur. Le bloc rouge est celui qui a provoqué le choc. Se tournait-il du bon côté ?|Der Roboter ist in eine Wand gefahren. Der rote Block hat den Aufprall verursacht. Hat er sich zur richtigen Seite gedreht?
Il manque « Attends » juste après « Éteins » : elle se rallume aussitôt.|Direkt nach «Schalte aus» fehlt «Warte»: Sie geht sofort wieder an.
Un feu : verte 2 s, orange 1 s, rouge 2 s, et on recommence.|Eine Ampel: grün 2 s, orange 1 s, rot 2 s, und wieder von vorn.
Ajoute « Éteins {0} » avant de passer à la suivante.|Füge «Schalte aus: {0}» hinzu, bevor die nächste kommt.
Dans la première partie du bloc « Si », ajoute « Allume {0} ».|Füge im ersten Teil des Blocks «Wenn» «Schalte ein: {0}» hinzu.
Dans la partie « sinon », ajoute « Allume {0} ».|Füge im Teil «sonst» «Schalte ein: {0}» hinzu.
Dans la première partie du bloc « Si », ajoute « Éteins {0} ».|Füge im ersten Teil des Blocks «Wenn» «Schalte aus: {0}» hinzu.
Dans la partie « sinon », ajoute « Éteins {0} ».|Füge im Teil «sonst» «Schalte aus: {0}» hinzu.
Allume la LED orange la nuit (300), éteins-la le jour (3000).|Schalte die orange LED nachts (300) ein und tagsüber (3000) aus.
Fais coucou : le bras va d’un côté, puis de l’autre, sans s’arrêter.|Winke: Der Arm geht zur einen Seite, dann zur anderen, ohne aufzuhören.
Il reçoit un nouvel ordre avant d’arriver. Ajoute « Attends » après chaque angle.|Er bekommt einen neuen Befehl, bevor er ankommt. Füge nach jedem Winkel «Warte» hinzu.
Il roule les yeux fermés. Ajoute « Si un mur est à moins de… ».|Er fährt mit geschlossenen Augen. Füge «Wenn eine Wand näher ist als…» hinzu.
GND veut dire « ground », la terre : c’est le moins.|GND bedeutet «ground», die Erde: Das ist das Minus.
3V3 : les ingénieurs mettent le V à la place de la virgule.|3V3: Ingenieure schreiben das V anstelle des Kommas.
{0} mA dans la base commandent {1} mA dans le moteur : environ {2} fois plus.|{0} mA in der Basis steuern {1} mA im Motor: etwa {2}-mal mehr.
Éteinte pendant un millième de seconde : trop court pour ton œil.|Eine Tausendstelsekunde lang aus: zu kurz für dein Auge.
Les roues s’opposent : le robot tourne comme une toupie.|Die Räder arbeiten gegeneinander: Der Roboter dreht sich wie ein Kreisel.
La boucle est fermée. Clique encore pour relâcher.|Der Stromkreis ist geschlossen. Klicke noch einmal, um loszulassen.
La seule boucle est coupée. L’autre ampoule n’a rien, mais elle n’a plus de courant.|Der einzige Stromkreis ist unterbrochen. Die andere Lampe ist nicht kaputt, aber sie hat keinen Strom mehr.
{0} = {1}, {2} = {3}, zéros à ajouter : {4} ({5})|{0} = {1}, {2} = {3}, Nullen anhängen: {4} ({5})
Ouvre l’application du fabricant en Bluetooth et limite la portée à la taille de ta pièce.|Öffne die App des Herstellers per Bluetooth und begrenze die Reichweite auf die Grösse deines Zimmers.
Selon l’écran, jeu de 0,3 mm|Je nach Display, 0,3 mm Spiel
Centre de gravité à moins de 3 cm de l’axe|Schwerpunkt weniger als 3 cm von der Achse entfernt
Ouvre le <b>Gestionnaire de cartes</b> à gauche, cherche « esp32 » et installe celui d’Espressif. Compte plusieurs minutes.|Öffne links den <b>Boardverwalter</b>, suche «esp32» und installiere den von Espressif. Das dauert einige Minuten.
L’arrêt d’urgence coupe les moteurs, mais laisse le Pi allumé.|Der Not-Aus schaltet die Motoren ab, lässt den Pi aber eingeschaltet.
Adresse de retour vers la machine locale. Le serveur d’essai écoute sur 127.0.0.1 et sert le client installé sur le même poste. Ce montage permet de pratiquer HTTP sans dépendre d’un service extérieur.|Adresse, die auf den eigenen Computer zurückführt. Der Testserver lauscht auf 127.0.0.1 und bedient den Client auf demselben Rechner. So lässt sich HTTP üben, ohne von einem externen Dienst abzuhängen.
Quelle méthode ajoute un élément à la fin d’une liste ?|Welche Methode fügt ein Element am Ende einer Liste an?
Que provoque `figurine["couleur"]` si la clé n’existe pas ?|Was bewirkt `figurine["couleur"]`, wenn der Schlüssel nicht existiert?
Lire un message d’erreur en partant de la fin.|Eine Fehlermeldung vom Ende her lesen.
Le cas de référence : 3 cobras de 121 g et 320 min = 9,32 CHF ; avec 25 % de majoration = 11,65 CHF.|Der Referenzfall: 3 Kobras zu 121 g und 320 min = 9,32 CHF; mit 25 % Aufschlag = 11,65 CHF.
Sans la clause `WHERE`, l’`UPDATE` aurait retiré 50 g à toutes les bobines.|Ohne die Klausel `WHERE` hätte `UPDATE` allen Spulen 50 g abgezogen.
Le signe {0} ferme quelque chose qui n’était pas ouvert.|Das Zeichen {0} schliesst etwas, das nicht geöffnet war.
Le programme ne s’arrête jamais. Il doit afficher 1, 2 et 3.|Das Programm hört nie auf. Es soll 1, 2 und 3 anzeigen.
Redemande tant que la réponse n’est pas un entier, puis affiche : `Enfin : 7`|Frage so lange nach, bis die Antwort eine ganze Zahl ist, und zeige dann: `Enfin : 7`
Affiche la couleur : `bleu`.|Zeige die Farbe an: `bleu`.
<b>M3 × 10</b> veut dire : 3 mm de diamètre, 10 mm de long.|<b>M3 × 10</b> bedeutet: 3 mm Durchmesser, 10 mm lang.
'''
SEUL['es'] = r'''
Labo · L’Établi|Laboratorio · L’Établi
Plus de résistance, moins de courant, moins de lumière.|Más resistencia, menos corriente, menos luz.
Rouge : plus. Brun : moins. Orange : le message.|Rojo: positivo. Marrón: negativo. Naranja: el mensaje.
Sa taille se compte en microfarads (µF). Les gros modèles ont un sens : la bande claire marque le moins.|Su tamaño se mide en microfaradios (µF). Los modelos grandes tienen un sentido: la banda clara marca el negativo.
C’est la pièce la plus importante de l’électronique. La puce de ton téléphone en contient des milliards.|Es la pieza más importante de la electrónica. El chip de tu teléfono contiene miles de millones.
Un char d’assaut, une pelleteuse et un fauteuil électrique tournent de la même façon.|Un tanque, una excavadora y una silla de ruedas eléctrica giran de la misma manera.
Dans le tableau électrique de la maison, des disjoncteurs font ce travail. On les relève au lieu de les remplacer, après avoir trouvé la cause.|En el cuadro eléctrico de casa, los interruptores automáticos hacen este trabajo. Se vuelven a subir en lugar de cambiarlos, después de encontrar la causa.
Change de montage, puis dévisse une ampoule.|Cambia de montaje y luego desenrosca una bombilla.
Dévisse une ampoule dans chaque montage.|Desenrosca una bombilla en cada montaje.
Dévisser|Desenroscar
Revisser|Volver a enroscar
Je pique les deux pattes d’une LED dans la même colonne de cinq trous. Alors…|Meto las dos patas de una LED en la misma columna de cinco agujeros. Entonces…
Le courant prend le raccourci de la lame. Chaque patte doit avoir sa propre colonne.|La corriente toma el atajo de la lámina de metal. Cada pata debe tener su propia columna.
Un bouton poussoir ferme la boucle tant que tu appuies. Un buzzer transforme le courant en son.|Un pulsador cierra el circuito mientras lo aprietas. Un zumbador transforma la corriente en sonido.
Dans le buzzer, une petite plaque vibre des centaines de fois par seconde. Ces vibrations poussent l’air : tu entends un bip.|En el zumbador, una plaquita vibra cientos de veces por segundo. Esas vibraciones empujan el aire: oyes un pitido.
Micro-ondes, réveil, voiture qui recule : ce bip vient souvent d’un petit buzzer.|Microondas, despertador, coche que da marcha atrás: ese pitido suele venir de un pequeño zumbador.
C’est ici que tu passes de l’écran au réel. Tout ce que tu branches dans le labo peut se faire pour de vrai sur cette plaque, pour une dizaine de francs.|Aquí pasas de la pantalla a la realidad. Todo lo que conectas en el laboratorio se puede hacer de verdad en esta placa, por unos diez francos.
La LED, les pannes et le multimètre.|La LED, las averías y el multímetro.
Une machine qui progresse avec des exemples.|Una máquina que mejora con ejemplos.
Le courant doit pouvoir revenir à la pile. Il faut un aller et un retour.|La corriente debe poder volver a la pila. Hacen falta una ida y una vuelta.
As-tu le droit d’essayer avec une prise de la maison ?|¿Puedes probar con un enchufe de casa?
Les électrons avancent tous ensemble, comme une chaîne de vélo. Bloque un maillon : toute la chaîne s’arrête.|Los electrones avanzan todos juntos, como una cadena de bicicleta. Bloquea un eslabón: toda la cadena se detiene.
Imagine un toboggan : plus il est haut, plus tu descends vite. Une pile de 9 V est un toboggan plus haut qu’une pile de 1,5 V.|Imagina un tobogán: cuanto más alto es, más rápido bajas. Una pila de 9 V es un tobogán más alto que una de 1,5 V.
La force de la poussée|La fuerza del empuje
La pile pousse, mais la poussée n’arrive pas : un fil ou l’interrupteur est ouvert.|La pila empuja, pero el empuje no llega: un cable o el interruptor está abierto.
{0} V pour une ampoule de 4,5 V : la poussée est trop petite.|{0} V para una bombilla de 4,5 V: el empuje es demasiado pequeño.
Trop de volts, c’est trop de poussée. On vérifie toujours les volts avant de brancher.|Demasiados voltios son demasiado empuje. Comprueba siempre los voltios antes de conectar.
Une petite LED demande environ 10 mA. Un téléphone qui charge, 1 à 3 A. Un moteur de robot qui force, 2 A ou plus.|Una LED pequeña necesita unos 10 mA. Un teléfono cargando, de 1 a 3 A. Un motor de robot que hace fuerza, 2 A o más.
250 mA, c’est…|250 mA son…
Cache avec ton doigt ce que tu cherches dans le triangle : le reste te donne le calcul. Côte à côte, on multiplie ; l’un sur l’autre, on divise.|Tapa con el dedo lo que buscas en el triángulo: el resto te da el cálculo. Uno al lado del otro, se multiplica; uno encima del otro, se divide.
U = R × I : dans le triangle, R et I sont côte à côte.|U = R × I: en el triángulo, R e I están uno al lado del otro.
Sa patte longue va vers le plus, sa patte courte vers le moins. À l’envers, elle reste éteinte.|Su pata larga va al positivo, su pata corta al negativo. Al revés, se queda apagada.
Elle est gourmande et ne sait pas s’arrêter : il lui faut toujours une résistance dans la boucle, sinon elle grille.|Es glotona y no sabe parar: siempre necesita una resistencia en el circuito; si no, se quema.
Quelle patte va vers le plus ?|¿Qué pata va al positivo?
Longue comme le trait en plus du signe +.|Larga, como el trazo de más que tiene el signo +.
Elle brille juste bien|Brilla lo justo
Il passe environ 300 mA, quinze fois trop. Avec 330 Ω, il passe environ 20 mA.|Pasan unos 300 mA, quince veces más de lo debido. Con 330 Ω, pasan unos 20 mA.
L’ampoule cassée coupe la seule boucle qui existe.|La bombilla fundida corta el único circuito que existe.
Chaque appareil a sa propre boucle, et marche sans les autres.|Cada aparato tiene su propio circuito y funciona sin los demás.
Un court-circuit est un raccourci sans rien pour freiner : tout le courant s’y jette.|Un cortocircuito es un atajo sin nada que frene: toda la corriente se lanza por ahí.
Si le plus touche le moins directement, le courant devient énorme. Les fils chauffent, la pile brûle, un incendie peut partir.|Si el positivo toca directamente el negativo, la corriente se vuelve enorme. Los cables se calientan, la pila arde y puede empezar un incendio.
La rainure du centre sépare le haut du bas. Les longues lignes rouge et bleue des bords servent au plus et au moins.|La ranura del centro separa la parte de arriba de la de abajo. Las largas líneas roja y azul de los bordes sirven para el positivo y el negativo.
La pointe noire va vers le moins, la rouge vers le plus. Si l’écran affiche un signe moins, tes pointes sont juste inversées.|La punta negra va al negativo, la roja al positivo. Si la pantalla muestra un signo menos, solo tienes las puntas invertidas.
Une panne ? Mesure la pile, puis avance le long de la boucle. Là où la tension disparaît, tu as trouvé le coupable.|¿Una avería? Mide la pila y luego avanza por el circuito. Donde desaparece la tensión, has encontrado al culpable.
La pile est morte|La pila está gastada
La plaque d’essai|La placa de pruebas
Je cherche la cause, puis je le change|Busco la causa y luego lo cambio
Je le remplace par un bout de fil|Lo reemplazo por un trozo de cable
J’en mets un plus gros|Pongo uno más grande
Quelque chose qui freine|Algo que frene
Une pile|Una pila
Un deuxième fil|Un segundo cable
Bouton, capteur, micro : ce sont des entrées. Lampe, buzzer, moteur : ce sont des sorties. Un robot a besoin des deux.|Botón, sensor, micrófono: son entradas. Lámpara, zumbador, motor: son salidas. Un robot necesita ambas.
Un ressort le repousse : le contact se coupe.|Un muelle lo empuja hacia fuera: el contacto se corta.
Le ressort garde le bouton ouvert. Clique dessus.|El muelle mantiene el botón abierto. Haz clic en él.
Le bouton de volume d’une vieille radio est un potentiomètre. Quand il est sale, le son gratte.|El mando de volumen de una radio antigua es un potenciómetro. Cuando está sucio, el sonido chisporrotea.
Pour économiser la pile|Para gastar menos pila
Un robinet électrique : un tout petit courant en ouvre un grand.|Un grifo eléctrico: una corriente muy pequeña abre el paso a una grande.
Dans un robot, il aide au démarrage des moteurs : ils réclament beaucoup d’un coup, et le condensateur fournit le temps que la batterie suive.|En un robot, ayuda al arranque de los motores: piden mucho de golpe, y el condensador se lo da mientras la batería reacciona.
La base est la poignée du robinet.|La base es la llave del grifo.
Quand la pile est reliée, il se remplit. Quand on la coupe, il rend ce qu’il a gardé, et la LED s’éteint doucement.|Cuando la pila está conectada, se llena. Cuando la desconectas, devuelve lo que guardó y la LED se apaga poco a poco.
Une recette de cuisine est un programme : l’ordre des étapes compte. Casser l’œuf après l’avoir mis au four, ça ne marche pas.|Una receta de cocina es un programa: el orden de los pasos importa. Cascar el huevo después de meterlo en el horno no funciona.
Une machine ne devine rien. On relit le programme pas à pas.|Una máquina no adivina nada. Hay que releer el programa paso a paso.
« Avance, tourne à droite » et « tourne à droite, avance » mènent…|« Avanza, gira a la derecha » y « gira a la derecha, avanza » llevan…
Répéter avec une boucle|Repetir con un bucle
Une carte est un tout petit ordinateur, avec des pattes pour toucher le monde.|Una placa es un ordenador diminuto, con patitas para tocar el mundo.
Chaque broche a un nom. Les broches D peuvent être allumées ou éteintes par ton programme, comme un interrupteur invisible.|Cada pin tiene un nombre. Tu programa puede encender o apagar los pines D, como un interruptor invisible.
GND est le moins : c’est là que toutes les boucles reviennent. 3V3 donne 3,3 volts. L’ESP32 ne supporte pas 5 V sur ses broches D.|GND es el negativo: ahí vuelven todos los circuitos. 3V3 da 3,3 voltios. El ESP32 no soporta 5 V en sus pines D.
Trouve les broches demandées.|Encuentra los pines que se piden.
Cinq broches trouvées.|Cinco pines encontrados.
Il y a une carte comme celle-ci dans une ampoule connectée, une trottinette ou une machine à laver.|Hay una placa como esta en una bombilla inteligente, un patinete o una lavadora.
GND est le moins de la carte. La boucle part de D13 et rentre par GND.|GND es el negativo de la placa. El circuito sale de D13 y vuelve por GND.
D13 est « allumée ». Quelle tension donne-t-elle ?|D13 está « encendido ». ¿Qué tensión da?
Faire clignoter une LED|Hacer parpadear una LED
La carte va très vite : sans « attends », elle allume et éteint des milliers de fois par seconde, et ton œil ne voit rien. Le temps s’écrit en millisecondes : 1000 ms = 1 seconde.|La placa va muy rápido: sin « espera », enciende y apaga miles de veces por segundo, y tu ojo no ve nada. El tiempo se escribe en milisegundos: 1000 ms = 1 segundo.
C’est le premier programme de presque tous les électroniciens. Il prouve que la carte, le câble et la LED marchent.|Es el primer programa de casi todos los que hacen electrónica. Demuestra que la placa, el cable y la LED funcionan.
Tu viens d’écrire le premier programme de tous les électroniciens.|Acabas de escribir el primer programa de todos los que hacen electrónica.
Le message dit « expected ; before… ». Il manque…|El mensaje dice « expected ; before… ». Falta…
Si… alors… sinon|Si… entonces… si no
Sans « sinon éteins », que fait la LED après le premier appui ?|Sin « si no, apaga », ¿qué hace la LED después de la primera pulsación?
Un capteur ne dit pas « il fait sombre ». Il donne un nombre, et c’est toi qui fixes la limite.|Un sensor no dice « está oscuro ». Da un número, y eres tú quien pone el límite.
int lumiere = analogRead(34); Qu’est-ce que « lumiere » ?|int lumiere = analogRead(34); ¿Qué es « lumiere »?
La lampe s’allume en plein jour, où la mesure vaut 3000. Le seuil est sûrement…|La lámpara se enciende en pleno día, cuando la medida vale 3000. Seguro que el umbral está…
Un servo est un petit muscle : tu lui donnes un angle, il y va et il tient.|Un servo es un pequeño músculo: le das un ángulo, va hasta allí y se mantiene.
ramener le courant|devolver la corriente
Et on relie les deux moins ensemble, pour que le message ait un repère commun.|Y se unen los dos negativos, para que el mensaje tenga una referencia común.
Deux roues pour se diriger|Dos ruedas para dirigirse
Inverse les deux fils d’un moteur : il tourne dans l’autre sens. Un pilote de moteurs fait cet échange pour toi, sur ordre de la carte.|Invierte los dos cables de un motor: gira en el otro sentido. Un controlador de motores hace ese cambio por ti, cuando la placa se lo ordena.
Pour que le robot se promène, il lui faut emporter son énergie.|Para que el robot pasee, tiene que llevar su energía.
Neuf, il n’est pas réglé. Il pourrait envoyer 7 V à une carte qui en veut 5.|Nuevo, viene sin ajustar. Podría enviar 7 V a una placa que quiere 5.
Des messages sur deux fils|Mensajes por dos cables
Plusieurs appareils partagent les mêmes fils : chacun a une adresse, comme dans une rue.|Varios aparatos comparten los mismos cables: cada uno tiene una dirección, como en una calle.
Un robot a vite dix capteurs. Avec un bus, deux fils suffisent pour tous.|Un robot llega pronto a diez sensores. Con un bus, dos cables bastan para todos.
Le robot tourne trop tard et touche le mur. J’essaie de…|El robot gira demasiado tarde y toca la pared. Pruebo a…
Les capteurs de recul d’une voiture font pareil : plus l’obstacle est proche, plus ils bipent vite.|Los sensores de aparcamiento de un coche hacen lo mismo: cuanto más cerca está el obstáculo, más rápido pitan.
Donne des exemples, puis fais passer le test.|Da ejemplos y luego hazle el examen.
Il ne sait pas encore ce qui rapporte|Aún no sabe qué da puntos
Je récompense par erreur un mauvais geste. Il va…|Recompenso por error un gesto equivocado. El robot va a…
le refaire plus souvent|repetirlo más a menudo
Il ne connaît que les points. C’est à toi de bien les donner.|Solo conoce los puntos. Te toca a ti darlos bien.
Au début elle fait n’importe quoi. Après quelques récompenses, elle choisit de plus en plus souvent le bon geste.|Al principio hace cualquier cosa. Después de algunas recompensas, elige cada vez más a menudo el gesto correcto.
Un feu : verte 2 s, orange 1 s, rouge 2 s, et on recommence.|Un semáforo: verde 2 s, naranja 1 s, rojo 2 s, y vuelta a empezar.
Une LED garde son dernier ordre. Il faut aussi l’éteindre.|Una LED mantiene su última orden. También hay que apagarla.
Allume la LED orange la nuit (300), éteins-la le jour (3000).|Enciende la LED naranja de noche (300) y apágala de día (3000).
Fais coucou : le bras va d’un côté, puis de l’autre, sans s’arrêter.|Saluda: el brazo va a un lado y luego al otro, sin parar.
Coucou !|¡Hola!
Les ordres du robot, comme avance() ou roues(), sont des fonctions écrites ailleurs dans le programme.|Las órdenes del robot, como avance() o roues(), son funciones escritas en otra parte del programa.
La voie est complète : le courant repart partout en même temps.|La vía está completa: la corriente vuelve a circular por todas partes a la vez.
Les points clairs montrent le courant qui fait le tour, du plus vers le moins. Clique sur un fil.|Los puntos claros muestran la corriente que da la vuelta, del positivo al negativo. Haz clic en un cable.
La LED bloque le courant. Rien n’est cassé : retourne-la.|La LED bloquea la corriente. No hay nada roto: dale la vuelta.
La seule boucle est coupée. L’autre ampoule n’a rien, mais elle n’a plus de courant.|El único circuito está cortado. La otra bombilla está bien, pero ya no recibe corriente.
GND veut dire « ground », la terre : c’est le moins.|GND significa « ground », la tierra: es el negativo.
Les roues s’opposent : le robot tourne comme une toupie.|Las ruedas se oponen: el robot gira como una peonza.
Agrandis la batterie, ou éteins ce qui n’est pas utile.|Pon una batería más grande, o apaga lo que no sea útil.
Elle n’avait jamais vu ces fruits. Les zones de couleur montrent ce qu’elle a compris.|Nunca había visto estas frutas. Las zonas de color muestran lo que ha entendido.
Elle ne connaît qu’un seul fruit. Montre-lui les deux.|Solo conoce una fruta. Muéstrale las dos.
Montre au moins quatre fruits|Muestra al menos cuatro frutas
Un fruit inconnu|Una fruta desconocida
Tester sur 10 fruits|Probar con 10 frutas
Retourner la LED|Dar la vuelta a la LED
Retourner la carte|Dar la vuelta a la placa
Il ne fait que tourner ou attendre. Dans « sinon », il doit avancer.|Solo gira o espera. En « si no », debe avanzar.
sinon|si no
Dans la partie « sinon », ajoute « Allume {0} ».|En la parte « si no », añade « Enciende {0} ».
Dans la partie « sinon », ajoute « Éteins {0} ».|En la parte « si no », añade « Apaga {0} ».
Dans la partie « sinon », éteins la LED orange.|En la parte « si no », apaga la LED naranja.
N’oublie pas le « sinon » : une machine n’éteint pas la lumière d’elle-même.|No olvides el « si no »: una máquina no apaga la luz por sí sola.
Ses forces|Sus puntos fuertes
Face|Frente
Affichage|Vista
Pense à regarder sous la carte.|Acuérdate de mirar debajo de la placa.
{0} sur {1}|{0} de {1}
{0} pièces sur {1}|{0} piezas de {1}
{0} étoiles sur {1}|{0} estrellas de {1}
Leçon {0} sur {1}|Lección {0} de {1}
{0} liaisons justes sur {1}|{0} conexiones correctas de {1}
Il a salué {0} fois sur 10|Ha saludado {0} veces de 10
Pas ici. Regarde la taille de l’empreinte.|Aquí no. Fíjate en el tamaño de la huella.
Pas là|Ahí no
C’est là|Ahí es
Monter pièce par pièce|Montar pieza a pieza
Couple, kg·cm|Par (fuerza de giro), kg·cm
À l’arrêt|Parado
À l’aise|Va sobrado
Pousse les deux curseurs.|Mueve los dos controles.
Joue|Juega
Regarde|Mira
✓ Réussi. Refaire|✓ Conseguido. Repetir
✓ Réussi|✓ Conseguido
Réussi|Conseguido
Réussi !|¡Conseguido!
Relis l’idée : {0} Puis essaie encore.|Relee la idea: {0} Luego inténtalo de nuevo.
Oui, c’est ça|Sí, eso es
Quiz réussi|Quiz superado
a appris la boucle, les volts et les ohms,|ha aprendido el circuito, los voltios y los ohmios,
branché des montages, écrit des|ha conectado montajes, escrito
programmes et entraîné une machine.|programas y entrenado una máquina.
Me dire tout de suite si un fil est faux|Avisarme enseguida si un cable está mal
Une {0} ne va pas dans une {1}.|Una {0} no encaja en una {1}.
Annuler|Deshacer
La boucle s’arrête tout de suite.|El bucle se detiene enseguida.
{0} en dehors d’une boucle|{0} fuera de un bucle
Voici les 700 premières étapes.|Aquí tienes los 700 primeros pasos.
Continuer le guide|Continuar la guía
Commencer le guide|Empezar la guía
Fin du guide|Fin de la guía
Le chat du guide montre la page|El gato de la guía muestra la página
Aucun mot trouvé.|No se ha encontrado ninguna palabra.
À toi de jouer|Te toca a ti
Bon à savoir|Conviene saber
Réussi quand|Conseguido cuando
Pièce témoin|Pieza de prueba
Tourne sur place|Gira en el sitio
Arrête-toi|Detente
Boum|¡Pum!
Boum !|¡Pum!
Arrivé, mais c’est long|Has llegado, pero es largo
Arrivé !|¡Has llegado!
Il est sorti du terrain. Compte les cases.|Se ha salido del tablero. Cuenta las casillas.
Fais clignoter la LED rouge.|Haz parpadear la LED roja.
Aucun bloc ne l’allume.|Ningún bloque la enciende.
Elle n’écoute pas le bouton|No hace caso al botón
Les voitures peuvent rouler|Los coches pueden circular
Pas le temps d’arriver|No le da tiempo a llegar
Près d’un mur, il doit tourner, pas continuer.|Cerca de una pared debe girar, no seguir.
Il a peur de tout|Tiene miedo de todo
Une chaussette|Un calcetín
Un trombone|Un clip
Eh non|Pues no
Ça bloque|No pasa
C’est parfait|Perfecto
Ici, on divise|Aquí hay que dividir
L’autre s’en moque|A la otra le da igual
Faire toucher les fils|Hacer que se toquen los cables
le plus de la pile|el positivo de la pila
le moins de la pile|el negativo de la pila
Noire sur le moins, rouge sur le plus.|Negra en el negativo, roja en el positivo.
La rouge est à {0} V de plus que la noire.|La roja tiene {0} V más que la negra.
La pile donne bien 4,5 V.|La pila da 4,5 V, como debe ser.
La pile est coupée|La pila está desconectada
Le robinet est fermé|El grifo está cerrado
Le robinet est ouvert|El grifo está abierto
La carte donne seulement les ordres. Le pilote ouvre le robinet.|La placa solo da las órdenes. El controlador abre el grifo.
La LED est branchée sur D13, mais rien ne s’allume.|La LED está conectada a D13, pero no se enciende nada.
Avant|Adelante
Arrière|Atrás
Tu sais piloter|Ya sabes conducir
Une parenthèse n’est pas fermée|Un paréntesis no está cerrado
Les décalages ne s’alignent pas|Las sangrías no coinciden
Il manque un décalage|Falta la sangría
Un décalage en trop|Sobra una sangría
Vérifie le décalage de la ligne.|Comprueba la sangría de la línea.
Une des valeurs est vide|Uno de los valores está vacío
Remplace la virgule : texte.replace(",", ".").|Cambia la coma: texte.replace(",", ".").
Teste d’abord avec : if valeur in liste.|Comprueba antes con: if valeur in liste.
Un nombre sans virgule.|Un número sin decimales.
nombre à virgule|número decimal
Est-ce un nombre rond ?|¿Es un número entero?
Accroché à la fin|Enganchado al final
Glissé à la position 1|Metido en la posición 1
Courant à l’envers|Corriente al revés
Alimentation trop faible|Alimentación demasiado débil
Plus et moins inversés|Positivo y negativo invertidos
Trop de courant demandé|Se pide demasiada corriente
« {0} » doit fournir {1}, pour {2} au plus.|« {0} » debe dar {1}, y puede dar {2} como máximo.
Signal relié au moins|Señal conectada al negativo
Ce fil n’a pas sa place ici|Este cable no va aquí
Son plus doit aller vers : {0}.|Su positivo debe ir a: {0}.
Pas la bonne source|No es la fuente correcta
LED très faible|LED muy tenue
Brun : moins (GND)|Marrón: negativo (GND)
Trop loin|Demasiado lejos
Tension trop forte|Tensión demasiado alta
Elle fabrique de la lumière|Fabrica luz
Indication sur le `type` prévu pour une valeur. Dans masse: `Decimal`, `Decimal` documente le contrat. L’annotation seule ne convertit ni ne refuse automatiquement une chaîne reçue au clavier.|Indicación del `type` previsto para un valor. En masse: `Decimal`, `Decimal` documenta el contrato. La anotación por sí sola no convierte ni rechaza automáticamente una cadena recibida por teclado.
Fonction appelée à la suite d’un événement. Un bouton `tkinter` reçoit une référence comme command=calculer et appelle la fonction au clic. Avec `calculer()`, vous exécuteriez la fonction pendant la création du bouton.|Función llamada a raíz de un evento. Un botón `tkinter` recibe una referencia como command=calculer y llama a la función al hacer clic. Con `calculer()`, ejecutarías la función mientras se crea el botón.
Objet construit à partir d’une classe. Deux instances d’`Impression` peuvent contenir des quantités différentes tout en partageant le même modèle. Une instance déjà utilisée dans un devis n’est pas modifiée quand vous en créez une nouvelle avec `replace`.|Objeto construido a partir de una clase. Dos instancias de `Impression` pueden contener cantidades distintas y compartir el mismo modelo. Una instancia ya usada en un presupuesto no cambia cuando creas otra con `replace`.
Commande propre à SQLite qui permet entre autres d’examiner une base. `PRAGMA` `integrity_check` renvoie ok si le contrôle ne détecte pas de problème. Vérifiez aussi que les commandes attendues sont présentes dans la copie.|Orden propia de SQLite que permite, entre otras cosas, examinar una base. `PRAGMA` `integrity_check` devuelve ok si la comprobación no detecta problemas. Comprueba también que los pedidos esperados están en la copia.
Extraction d’une partie d’une chaîne ou d’une liste avec `texte[debut:fin]`. Le début est inclus et la fin exclue : `"Python"[0:2]` donne `"Py"`. Omettre une borne signifie « depuis le début » ou « jusqu’à la fin ».|Extracción de una parte de una cadena o de una lista con `texte[debut:fin]`. El inicio se incluye y el final se excluye: `"Python"[0:2]` da `"Py"`. Omitir un límite significa «desde el principio» o «hasta el final».
Pour comprendre une réponse « oui » tapée de mille façons (`Oui`, ` OUI `, `o`), on la normalise avant de la comparer :|Para entender una respuesta «oui» (sí) escrita de mil maneras (`Oui`, ` OUI `, `o`), se normaliza antes de compararla:
Une tranche (slice en anglais) extrait plusieurs caractères d’un coup avec la forme `texte[debut:fin]`. Le début est inclus, la fin est exclue. Si vous omettez le début, Python part du premier caractère. Si vous omettez la fin, il va jusqu’au bout.|Una rebanada (slice en inglés) extrae varios caracteres de golpe con la forma `texte[debut:fin]`. El inicio se incluye, el final se excluye. Si omites el inicio, Python parte del primer carácter. Si omites el final, llega hasta el último.
Pour `texte[4:7]`, imaginez des curseurs placés entre les caractères : le curseur 4 est avant le « 1 », le curseur 7 est après le « 1 » final. La tranche contient donc `7 - 4 = 3` caractères.|Para `texte[4:7]`, imagina cursores colocados entre los caracteres: el cursor 4 está antes del «1», el cursor 7 está después del «1» final. La rebanada contiene, pues, `7 - 4 = 3` caracteres.
Une liste est ordonnée : `liste[0]` est le premier élément, `liste[-1]` le dernier.|Una lista está ordenada: `liste[0]` es el primer elemento, `liste[-1]` el último.
Avec `quantite = 10`, la condition `quantite > 10` est-elle vraie ?|Con `quantite = 10`, ¿es verdadera la condición `quantite > 10`?
Trois endroits utilisent la borne : le tirage (`random.randint(1, maximum)`), la vérification (`if nombre < 1 or nombre > maximum:`) et les messages affichés (`f"Choisissez un nombre entre 1 et {maximum}"`). Passez la même variable aux trois, plutôt que d’écrire 20 en dur à plusieurs endroits. Testez ensuite 20 (accepté) et 21 (refusé).|Tres sitios usan el límite: el sorteo (`random.randint(1, maximum)`), la comprobación (`if nombre < 1 or nombre > maximum:`) y los mensajes mostrados (`f"Choisissez un nombre entre 1 et {maximum}"`). Pasa la misma variable a los tres, en lugar de escribir 20 a mano en varios sitios. Prueba después 20 (aceptado) y 21 (rechazado).
Si vous tapez `3`, le programme affiche `33` : il a répété le texte deux fois ! Et `quantite + 1` provoque `TypeError: can only concatenate str (not "int") to str`. Convertissez dès la saisie : `quantite = int(input("Combien de pièces ? "))`.|Si escribes `3`, el programa muestra `33`: ¡ha repetido el texto dos veces! Y `quantite + 1` provoca `TypeError: can only concatenate str (not "int") to str`. Convierte desde la entrada: `quantite = int(input("Combien de pièces ? "))`.
Si vous enregistrez votre essai sous `random.py`, `csv.py` ou `json.py`, la ligne `import random` chargera votre fichier au lieu du module de Python. Les messages d’erreur deviennent alors très déroutants, par exemple `AttributeError: module 'random' has no attribute 'randint'`. Renommez votre fichier (`essai_random.py`) et supprimez le dossier `__pycache__` s’il existe.|Si guardas tu prueba como `random.py`, `csv.py` o `json.py`, la línea `import random` cargará tu archivo en lugar del módulo de Python. Los mensajes de error se vuelven entonces muy desconcertantes, por ejemplo `AttributeError: module 'random' has no attribute 'randint'`. Cambia el nombre de tu archivo (`essai_random.py`) y borra la carpeta `__pycache__` si existe.
Ajouter une option `4. Tout effacer`, avec une confirmation `o/n`.|Añadir una opción `4. Tout effacer`, con una confirmación `o/n`.
Marquer une tâche comme « faite » au lieu de la supprimer, en stockant des dictionnaires `{"texte": ..., "faite": False}`. Le format JSON du chapitre 20 deviendra alors pratique.|Marcar una tarea como «hecha» en lugar de borrarla, guardando diccionarios `{"texte": ..., "faite": False}`. El formato JSON del capítulo 20 resultará entonces práctico.
Lisez `with open(...) as fichier:` comme « en gardant le fichier ouvert sous le nom `fichier`, fais ce qui suit ». Dès que le bloc indenté se termine, Python le referme. Vous retrouverez `with` pour les fichiers CSV, pour SQLite et pour les tests.|Lee `with open(...) as fichier:` como «manteniendo el archivo abierto con el nombre `fichier`, haz lo siguiente». En cuanto termina el bloque sangrado, Python lo cierra. Volverás a encontrar `with` con los archivos CSV, con SQLite y con las pruebas.
`sorted` trie une liste. Pour des nombres ou des textes simples, il suffit d’écrire `sorted(liste)`. Pour une liste de dictionnaires, il faut dire selon quoi trier, avec le paramètre `key`.|`sorted` ordena una lista. Para números o textos simples basta con escribir `sorted(liste)`. Para una lista de diccionarios hay que decir según qué ordenar, con el parámetro `key`.
Avec un dictionnaire ordinaire, `pieces[nom] += quantite` provoquerait un `KeyError` la première fois qu’un nom apparaît. Le `defaultdict` crée la clé à `0` juste avant l’addition.|Con un diccionario corriente, `pieces[nom] += quantite` provocaría un `KeyError` la primera vez que aparece un nombre. El `defaultdict` crea la clave con `0` justo antes de la suma.
Lisez `[p for p in poids if p < 100]` comme « la liste des `p`, pour chaque `p` de `poids`, si `p < 100` ». La forme longue reste parfaitement correcte : utilisez celle que vous comprenez le mieux.|Lee `[p for p in poids if p < 100]` como «la lista de los `p`, para cada `p` de `poids`, si `p < 100`». La forma larga sigue siendo perfectamente correcta: usa la que entiendas mejor.
`sum(p for p in poids if p < 100)` additionne directement les valeurs choisies, sans construire de liste. Vous verrez souvent cette forme dans la partie 2.|`sum(p for p in poids if p < 100)` suma directamente los valores elegidos, sin construir una lista. Verás a menudo esta forma en la parte 2.
Un ensemble `set(...)` élimine les doublons ; `len(set(liste))` compte les valeurs différentes.|Un conjunto `set(...)` elimina los duplicados; `len(set(liste))` cuenta los valores distintos.
Si le texte n’est pas un nombre, `Decimal` lève `InvalidOperation`. On la transforme en `ValueError` avec un message clair. Le `from erreur` garde la trace de l’erreur d’origine pour le débogage.|Si el texto no es un número, `Decimal` lanza `InvalidOperation`. La transformamos en `ValueError` con un mensaje claro. El `from erreur` conserva el rastro del error original para la depuración.
Écrivez `lire_quantite(texte)` qui renvoie un entier entre 1 et 1000, ou lève `ValueError` avec un message clair. Testez `"3"`, `" 12 "`, `"0"` et `"2,5"`.|Escribe `lire_quantite(texte)`, que devuelve un entero entre 1 y 1000 o lanza `ValueError` con un mensaje claro. Prueba `"3"`, `" 12 "`, `"0"` y `"2,5"`.
Un module est un fichier `.py` ; `from fichier import fonction` le réutilise.|Un módulo es un archivo `.py`; `from fichier import fonction` lo reutiliza.
Créez une dataclass `Bobine` avec `matiere`, `couleur` et `poids_restant_g`, et une méthode `peut_imprimer(poids_g)` qui renvoie `True` s’il reste assez de filament.|Crea una dataclass `Bobine` con `matiere`, `couleur` y `poids_restant_g`, y un método `peut_imprimer(poids_g)` que devuelva `True` si queda filamento suficiente.
Rendez la bobine immuable (`frozen=True`), refusez un poids négatif dans `__post_init__`, puis écrivez `consommer(bobine, poids_g)` qui renvoie une nouvelle bobine grâce à `replace`.|Haz inmutable la bobina (`frozen=True`), rechaza un peso negativo en `__post_init__` y luego escribe `consommer(bobine, poids_g)`, que devuelve una bobina nueva gracias a `replace`.
`replace(objet, champ=valeur)` crée une variante sans toucher à l’original.|`replace(objet, champ=valeur)` crea una variante sin tocar el original.
Laissez ce terminal ouvert : votre ordinateur sert maintenant le dossier à l’adresse `http://127.0.0.1:8000`. L’adresse `127.0.0.1` désigne votre propre machine. Vous pouvez même ouvrir `http://127.0.0.1:8000/tarifs.json` dans votre navigateur. Pour arrêter le serveur : Ctrl + C.|Deja este terminal abierto: tu ordenador sirve ahora la carpeta en la dirección `http://127.0.0.1:8000`. La dirección `127.0.0.1` designa tu propia máquina. Incluso puedes abrir `http://127.0.0.1:8000/tarifs.json` en tu navegador. Para detener el servidor: Ctrl + C.
Mauvaise adresse (`autre.json`)|Dirección incorrecta (`autre.json`)
Écrivez `texte_conversion(saisie)` qui renvoie `"0.121 kg"` pour `"121"`, accepte la virgule, et renvoie un message d’erreur pour une saisie invalide ou négative. Testez-la sans fenêtre.|Escribe `texte_conversion(saisie)`, que devuelve `"0.121 kg"` para `"121"`, acepta la coma y devuelve un mensaje de error si la entrada es inválida o negativa. Pruébala sin ventana.
Créez `sauvegarder.py` à côté des fichiers du calculateur (il est aussi dans le ZIP, dossier `calculateur_p2s`). Lancez le calculateur au moins une fois avant, pour que la base existe.|Crea `sauvegarder.py` junto a los archivos de la calculadora (también está en el ZIP, carpeta `calculateur_p2s`). Ejecuta antes la calculadora al menos una vez, para que exista la base.
Programme : le chemin complet de `.venv\Scripts\python.exe`, par exemple `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.|Programa: la ruta completa de `.venv\Scripts\python.exe`, por ejemplo `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.
Écrivez `ajouter(stock, bobine, grammes=1000)` qui ajoute une bobine neuve, ou augmente le poids si elle existe déjà. Refusez un poids négatif ou nul.|Escribe `ajouter(stock, bobine, grammes=1000)`, que añade una bobina nueva o aumenta el peso si ya existe. Rechaza un peso negativo o nulo.
`stock.get(bobine, 0)` renvoie 0 si la bobine n’existe pas encore : une seule ligne gère les deux cas.|`stock.get(bobine, 0)` devuelve 0 si la bobina aún no existe: una sola línea gestiona los dos casos.
Ajoutez la ligne `"Séance enfant": (45, "90.00"),` dans `PRESTATIONS`, puis remplacez le tirage des séances de suivi par :|Añade la línea `"Séance enfant": (45, "90.00"),` en `PRESTATIONS` y luego sustituye el sorteo de las sesiones de seguimiento por:
Que se passe-t-il si vous relancez `generer_donnees.py` sans changer la graine ?|¿Qué ocurre si vuelves a ejecutar `generer_donnees.py` sin cambiar la semilla?
`factures\` et `rapport.html`|`factures\` y `rapport.html`
Affiche exactement : `Bonjour, monde !`|Muestra exactamente: `Bonjour, monde !`
Avec une f-string : `f"Je suis {nom}…"`|Con una f-string: `f"Je suis {nom}…"`
Parcours la liste et arrête-toi dès que tu trouves `Vigie`. Affiche : `Trouvé en position 3`|Recorre la lista y detente en cuanto encuentres `Vigie`. Muestra: `Trouvé en position 3`
La phrase doit être exactement : `Trouvé en position 3`|La frase debe ser exactamente: `Trouvé en position 3`
Écris `saluer(nom, fois=1)` qui renvoie le salut répété : `saluer("Luma", 2)` donne `Salut Luma ! Salut Luma !`|Escribe `saluer(nom, fois=1)`, que devuelve el saludo repetido: `saluer("Luma", 2)` da `Salut Luma ! Salut Luma !`
La première phrase doit être `Bonjour Alice`.|La primera frase debe ser `Bonjour Alice`.
Si la saisie n’est pas un entier, affiche `Ce n’est pas un nombre` au lieu de planter.|Si la entrada no es un entero, muestra `Ce n’est pas un nombre` en lugar de fallar.
Avec douze, affiche `Ce n’est pas un nombre`.|Con «douze», muestra `Ce n’est pas un nombre`.
Le nombre secret est 37. Affiche `Plus grand`, `Plus petit` ou `Gagné`, et continue jusqu’à la victoire.|El número secreto es 37. Muestra `Plus grand`, `Plus petit` o `Gagné`, y sigue hasta la victoria.
Avec 50, le secret est plus petit : affiche `Plus petit`.|Con 50, el secreto es más pequeño: muestra `Plus petit`.
Avec 20, le secret est plus grand : affiche `Plus grand`.|Con 20, el secreto es más grande: muestra `Plus grand`.
Ajoute un compteur. À la fin, affiche : `Gagné en 3 essais`|Añade un contador. Al final, muestra: `Gagné en 3 essais`
Écris `ajouter(taches, texte)` et `terminer(taches, numero)`. Le numéro commence à 1.|Escribe `ajouter(taches, texte)` y `terminer(taches, numero)`. El número empieza en 1.
`terminer(taches, 2)` doit enlever la deuxième tâche.|`terminer(taches, 2)` debe quitar la segunda tarea.
Écris `lire_quantite(texte)` : elle renvoie un entier de 1 à 1000, ou lève ValueError.|Escribe `lire_quantite(texte)`: devuelve un entero de 1 a 1000 o lanza ValueError.
`lire_quantite(" 12 ")` doit renvoyer 12.|`lire_quantite(" 12 ")` debe devolver 12.
Affiche la couleur : `bleu`.|Muestra el color: `bleu`.
Crée la classe `Robot` avec `nom` et `batterie` (100 au départ), et une méthode `avancer()` qui enlève 10 à la batterie.|Crea la clase `Robot` con `nom` y `batterie` (100 al principio), y un método `avancer()` que quite 10 a la batería.
Un robot neuf doit avoir `self.batterie = 100`, dans __init__.|Un robot nuevo debe tener `self.batterie = 100`, en __init__.
rouge pèse 900 g : ajoute `WHERE poids < 200`.|rouge pesa 900 g: añade `WHERE poids < 200`.
Le tri manque : ajoute `ORDER BY poids` à la fin.|Falta ordenar: añade `ORDER BY poids` al final.
Demande un nombre entier et affiche son double.|Pide un número entero y muestra su doble.
Le print de secours|El print de emergencia
Tu vas trop loin : arrête-toi à 10.|Vas demasiado lejos: detente en 10.
Convertisseur 1, 5,5 V|Convertidor 1, 5,5 V
Convertisseur 2, 5,5 V|Convertidor 2, 5,5 V
Le nombre mystère|El número misterioso
Programme|Programa
Poste|Partida
Broches|Pines
Prix, CHF|Precio, CHF
gris|gris
Examen|Examen
Mémoire vive|Memoria RAM
un robot|un robot
gaine|funda
Analogique|Analógico
me corrige|me corrige
Codeurs|Codificadores
Puce|Chip
Insister gentiment|Insistir con amabilidad
Fin|Final
La base|La base
Logique|Lógica
Vitesse|Velocidad
Compter les essais|Contar los intentos
Une méthode est une fonction attachée à une valeur. On l’appelle avec un point : `texte.lower()`. Les méthodes de chaîne ne modifient jamais le texte d’origine : elles en renvoient un nouveau.|Un método es una función unida a un valor. Se llama con un punto: `texte.lower()`. Los métodos de cadena nunca modifican el texto original: devuelven uno nuevo.
Un dictionnaire associe des clés à des valeurs : `fiche["nom"]`.|Un diccionario asocia claves con valores: `fiche["nom"]`.
Entraxe 21 × 12,5 mm|Distancia entre ejes 21 × 12,5 mm
1 à 16 Go|De 1 a 16 GB
≈ 105 à 120 (4 Go)|≈ 105 a 120 (4 GB)
Instruction lancée dans le terminal. Elle peut appeler un programme suivi d’arguments, comme `py` `bonjour.py`. La commande terminal et la ligne de code Python répondent à des interpréteurs différents.|Instrucción que se lanza en el terminal. Puede llamar a un programa seguido de argumentos, como `py` `bonjour.py`. La orden del terminal y la línea de código Python responden a intérpretes distintos.
Redemande tant que la réponse n’est pas un entier, puis affiche : `Enfin : 7`|Vuelve a preguntar mientras la respuesta no sea un entero y luego muestra: `Enfin : 7`
<b>M3 × 10</b> veut dire : 3 mm de diamètre, 10 mm de long.|<b>M3 × 10</b> significa: 3 mm de diámetro, 10 mm de largo.
'''
SEUL['it'] = r'''
<b>M3 × 10</b> veut dire : 3 mm de diamètre, 10 mm de long.|<b>M3 × 10</b> significa: 3 mm di diametro, 10 mm di lunghezza.
Plus de résistance, moins de courant, moins de lumière.|Più resistenza, meno corrente, meno luce.
Rouge : plus. Brun : moins. Orange : le message.|Rosso: positivo. Marrone: negativo. Arancione: il messaggio.
Brun : moins (GND)|Marrone: negativo (GND)
Sa taille se compte en microfarads (µF). Les gros modèles ont un sens : la bande claire marque le moins.|La sua capacità si misura in microfarad (µF). I modelli grandi hanno un verso: la banda chiara segna il negativo.
Il s’est sacrifié en un instant. Plus de courant : ni feu, ni pile abîmée.|Si è sacrificato in un istante. La corrente non passa più: niente fuoco, niente pila rovinata.
Presque plus de frein : seule la résistance de 330 Ω la protège.|Quasi nessun freno: solo la resistenza da 330 Ω la protegge.
Plus de 100 A|Più di 100 A
Six bonnes réponses.|Sei risposte corrette.
L’émetteur|L’emettitore
On appelle une erreur un « bug », insecte en anglais. En 1947, on a vraiment trouvé un papillon de nuit coincé dans un ordinateur.|Un errore si chiama « bug », cioè insetto in inglese. Nel 1947 si trovò davvero una falena incastrata in un computer.
La limite que tu choisis s’appelle un seuil. Sous le seuil il fait nuit, au-dessus il fait jour.|Il limite che scegli si chiama soglia. Sotto la soglia è notte, sopra è giorno.
Je récompense par erreur un mauvais geste. Il va…|Premio per errore un gesto sbagliato. Il robot…
Apprends au robot à te faire un signe de la main.|Insegna al robot a salutarti con la mano.
Il veut t’embêter|Vuole farti un dispetto
Il ne connaît que les points. C’est à toi de bien les donner.|Conosce solo i punti. Sta a te darli bene.
Il ne sait pas encore ce qui rapporte|Non sa ancora che cosa fa guadagnare punti
Il est en panne|È guasto
Elle croit ce qu’on lui montre. De mauvais exemples font une mauvaise machine.|Crede a quello che le si mostra. Cattivi esempi fanno una cattiva macchina.
lui parler plus fort|parlarle più forte
le peindre en rouge|dipingerlo di rosso
Pour l’améliorer, le mieux est de…|Per migliorarla, la cosa migliore è…
Apprendre avec des récompenses|Imparare con le ricompense
C’est ainsi qu’on apprend un tour à un chien : bonne action, friandise. Personne ne lui explique, il essaie.|Così si insegna un trucco a un cane: gesto giusto, bocconcino. Nessuno glielo spiega, lui prova.
Au début elle fait n’importe quoi. Après quelques récompenses, elle choisit de plus en plus souvent le bon geste.|All’inizio fa cose a caso. Dopo qualche ricompensa sceglie sempre più spesso il gesto giusto.
Au lieu d’écrire la règle, on montre des exemples. La machine cherche ce qui se ressemble.|Invece di scrivere la regola, si mostrano degli esempi. La macchina cerca ciò che si somiglia.
Les capteurs de recul d’une voiture font pareil : plus l’obstacle est proche, plus ils bipent vite.|I sensori di parcheggio di un’auto fanno lo stesso: più l’ostacolo è vicino, più suonano in fretta.
Le robot doit rouler trente secondes sans rien toucher.|Il robot deve viaggiare per trenta secondi senza toccare nulla.
Il roule les yeux fermés. Ajoute « Si un mur est à moins de… ».|Viaggia a occhi chiusi. Aggiungi « Se un muro è a meno di… ».
1000 mAh, et le robot consomme 500 mA. Il roule…|1000 mAh, e il robot consuma 500 mA. Funziona per…
Un robot a vite dix capteurs. Avec un bus, deux fils suffisent pour tous.|Un robot arriva presto a dieci sensori. Con un bus bastano due fili per tutti.
Quatre messages livrés.|Quattro messaggi consegnati.
Observer, décider, agir, et recommencer : c’est le secret de tous les robots.|Osservare, decidere, agire e ricominciare: è il segreto di tutti i robot.
Observer, décider, agir|Osservare, decidere, agire
Agir, observer, décider|Agire, osservare, decidere
Décider, agir, dormir|Decidere, agire, dormire
Observer, décider, agir : tu as écrit le cœur de tous les robots de ce site.|Osservare, decidere, agire: hai scritto il cuore di tutti i robot di questo sito.
Neuf, il n’est pas réglé. Il pourrait envoyer 7 V à une carte qui en veut 5.|Nuovo, non è ancora regolato. Potrebbe mandare 7 V a una scheda che ne vuole 5.
Pour que le robot se promène, il lui faut emporter son énergie.|Per andare a spasso, il robot deve portare con sé la sua energia.
Du câble USB|Dal cavo USB
De la batterie, à travers le pilote|Dalla batteria, attraverso il driver
La carte donne seulement les ordres. Le pilote ouvre le robinet.|La scheda dà solo gli ordini. Il driver apre il rubinetto.
Un char d’assaut, une pelleteuse et un fauteuil électrique tournent de la même façon.|Un carro armato, un escavatore e una sedia a rotelle elettrica girano nello stesso modo.
Inverse les deux fils d’un moteur : il tourne dans l’autre sens. Un pilote de moteurs fait cet échange pour toi, sur ordre de la carte.|Inverti i due fili di un motore: gira nell’altro verso. Un driver per motori fa questo scambio per te, su ordine della scheda.
Deux roues pour se diriger|Due ruote per sterzare
Pas besoin de volant : pour tourner, on fait tourner les roues différemment.|Non serve un volante: per girare si fanno girare le ruote in modo diverso.
Réussis les quatre mouvements.|Fai riuscire i quattro movimenti.
Et on relie les deux moins ensemble, pour que le message ait un repère commun.|E si collegano insieme i due negativi, così il messaggio ha un riferimento comune.
Pourquoi une alimentation à part pour les servos ?|Perché un’alimentazione separata per i servo?
Ils demandent trop de courant pour la carte|Chiedono troppa corrente alla scheda
Ils préfèrent les grosses piles|Preferiscono le pile grandi
Pour qu’ils soient silencieux|Perché siano silenziosi
Fais-lui dire bonjour de la main.|Fagli salutare con la mano.
Un servo est un petit muscle : tu lui donnes un angle, il y va et il tient.|Un servo è un piccolo muscolo: gli dai un angolo, ci va e lo mantiene.
La lampe doit s’allumer dans le noir.|La lampada deve accendersi al buio.
La lampe s’allume en plein jour, où la mesure vaut 3000. Le seuil est sûrement…|La lampada si accende in pieno giorno, quando la misura vale 3000. La soglia è sicuramente…
Sans « sinon éteins », que fait la LED après le premier appui ?|Senza « altrimenti spegni », cosa fa la LED dopo la prima pressione?
N’oublie pas le « sinon » : une machine n’éteint pas la lumière d’elle-même.|Non dimenticare l’« altrimenti »: una macchina non spegne la luce da sola.
Personne ne lui a dit de s’éteindre. Une sortie garde son dernier ordre.|Nessuno le ha detto di spegnersi. Un’uscita mantiene l’ultimo ordine.
le numéro de broche et les fils|il numero del pin e i fili
Un programme peut être bien écrit et parler à la mauvaise broche.|Un programma può essere scritto bene e parlare al pin sbagliato.
Une broche|Un pin
C’est le premier programme de presque tous les électroniciens. Il prouve que la carte, le câble et la LED marchent.|È il primo programma di quasi tutti gli appassionati di elettronica. Dimostra che la scheda, il cavo e la LED funzionano.
Tu viens d’écrire le premier programme de tous les électroniciens.|Hai appena scritto il primo programma di tutti gli appassionati di elettronica.
Faire clignoter une LED|Far lampeggiare una LED
Attendre une demi-seconde|Aspettare mezzo secondo
Attendre 500 secondes|Aspettare 500 secondi
Clignoter 500 fois|Lampeggiare 500 volte
Où revient le courant d’une LED branchée sur D13 ?|Dove torna la corrente di una LED collegata a D13?
Sur GND|A GND
Sur 3V3|A 3V3
Sur D14|A D14
Il y a une carte comme celle-ci dans une ampoule connectée, une trottinette ou une machine à laver.|C’è una scheda come questa in una lampadina smart, un monopattino o una lavatrice.
GND est le moins : c’est là que toutes les boucles reviennent. 3V3 donne 3,3 volts. L’ESP32 ne supporte pas 5 V sur ses broches D.|GND è il negativo: è lì che tornano tutti i circuiti. 3V3 dà 3,3 volt. L’ESP32 non sopporta 5 V sui suoi pin D.
GND est le moins de la carte. La boucle part de D13 et rentre par GND.|GND è il negativo della scheda. Il circuito parte da D13 e rientra da GND.
GND veut dire « ground », la terre : c’est le moins.|GND significa « ground », la terra: è il negativo.
Une carte est un tout petit ordinateur, avec des pattes pour toucher le monde.|Una scheda è un minuscolo computer, con dei piedini per toccare il mondo.
« Avance, tourne à droite » et « tourne à droite, avance » mènent…|« Avanza, gira a destra » e « gira a destra, avanza » portano…
au même endroit|nello stesso posto
à deux endroits différents|in due posti diversi
Amène le robot jusqu’au drapeau.|Porta il robot fino alla bandiera.
toujours au drapeau|sempre alla bandiera
Va tout droit jusqu’au drapeau.|Vai dritto fino alla bandiera.
Pas encore au drapeau|Non ancora alla bandiera
Une recette de cuisine est un programme : l’ordre des étapes compte. Casser l’œuf après l’avoir mis au four, ça ne marche pas.|Una ricetta di cucina è un programma: l’ordine dei passaggi conta. Rompere l’uovo dopo averlo messo in forno non funziona.
La base est la poignée du robinet.|La base è la manopola del rubinetto.
Quelle patte commande les deux autres ?|Quale piedino comanda gli altri due?
Une broche donne environ 20 mA. Un petit moteur en veut dix fois plus, et la carte grille.|Un pin fornisce circa 20 mA. Un piccolo motore ne vuole dieci volte tanto, e la scheda si brucia.
Il tournerait à l’envers|Girerebbe al contrario
Appuie sur le bouton : regarde le petit courant, puis le grand.|Premi il pulsante: guarda la corrente piccola, poi quella grande.
C’est la pièce la plus importante de l’électronique. La puce de ton téléphone en contient des milliards.|È il componente più importante dell’elettronica. Il chip del tuo telefono ne contiene miliardi.
Il a trois pattes. Un filet de courant entre par la base (B) : la voie s’ouvre entre le collecteur (C) et l’émetteur (E).|Ha tre piedini. Un filo di corrente entra dalla base (B): si apre la via tra il collettore (C) e l’emettitore (E).
Un robinet électrique : un tout petit courant en ouvre un grand.|Un rubinetto elettrico: una corrente minuscola ne apre una grande.
Non : il ne fait que garder ce qu’on lui donne|No: conserva soltanto ciò che gli si dà
Dans un robot, il aide au démarrage des moteurs : ils réclament beaucoup d’un coup, et le condensateur fournit le temps que la batterie suive.|In un robot aiuta all’avvio dei motori: chiedono molto in un colpo solo, e il condensatore glielo dà finché la batteria non reagisce.
Le bouton de volume d’une vieille radio est un potentiomètre. Quand il est sale, le son gratte.|La manopola del volume di una vecchia radio è un potenziometro. Quando è sporca, il suono gracchia.
Tourne le bouton et observe la LED.|Gira la manopola e osserva la LED.
Pour protéger la LED quand le bouton est à zéro|Per proteggere la LED quando la manopola è a zero
Pour faire joli|Per bellezza
Un ressort le repousse : le contact se coupe.|Una molla lo respinge: il contatto si interrompe.
Une entrée apporte une information. Une sortie agit.|Un ingresso porta un’informazione. Un’uscita agisce.
Micro-ondes, réveil, voiture qui recule : ce bip vient souvent d’un petit buzzer.|Microonde, sveglia, auto in retromarcia: quel bip viene spesso da un piccolo buzzer.
Pour mesurer une tension, on pose les deux pointes de chaque côté de ce qu’on veut mesurer, sans rien débrancher.|Per misurare una tensione si appoggiano le due punte ai due lati di ciò che si vuole misurare, senza scollegare nulla.
La pointe noire va vers le moins, la rouge vers le plus. Si l’écran affiche un signe moins, tes pointes sont juste inversées.|La punta nera va al negativo, la rossa al positivo. Se lo schermo mostra un segno meno, hai solo le punte invertite.
Pose la pointe noire, puis la rouge.|Appoggia la punta nera, poi la rossa.
Pose maintenant la pointe rouge.|Appoggia ora la punta rossa.
Réussis les trois mesures.|Riesci nelle tre misure.
La pile est morte|La pila è scarica
Je pique les deux pattes d’une LED dans la même colonne de cinq trous. Alors…|Infilo i due piedini di una LED nella stessa colonna di cinque fori. Allora…
elle ne s’allume pas : ses pattes sont reliées|non si accende: i suoi piedini sono collegati
Le courant prend le raccourci de la lame. Chaque patte doit avoir sa propre colonne.|La corrente prende la scorciatoia della lamina. Ogni piedino deve avere la sua colonna.
Une puce se pose à cheval dessus : ses pattes de gauche et de droite ne se touchent pas.|Un chip si mette a cavallo della scanalatura: i piedini di sinistra e di destra non si toccano.
À couper la plaque|A tagliare la basetta
À séparer le haut et le bas|A separare la parte alta da quella bassa
La rainure du centre sépare le haut du bas. Les longues lignes rouge et bleue des bords servent au plus et au moins.|La scanalatura centrale separa la parte alta da quella bassa. Le lunghe linee rossa e blu dei bordi servono per il positivo e il negativo.
La plaque d’essai|La breadboard
Quelque chose qui freine|Qualcosa che freni
Une pile|Una pila
Un deuxième fil|Un secondo filo
Je cherche la cause, puis je le change|Cerco la causa, poi lo cambio
Je le remplace par un bout de fil|Lo sostituisco con un pezzo di filo
J’en mets un plus gros|Ne metto uno più grosso
Le fusible vient de fondre. Que fais-tu ?|Il fusibile è appena saltato. Cosa fai?
Un bout de fil ne fondrait pas : la prochaine fois, c’est le montage qui brûle.|Un pezzo di filo non fonderebbe: la prossima volta brucia il circuito.
Le fusible est un fil fragile, placé exprès dans la boucle. Il fond le premier et coupe tout.|Il fusibile è un filo fragile, messo apposta nel circuito. Fonde per primo e interrompe tutto.
Fusible fondu|Fusibile saltato
Dans le tableau électrique de la maison, des disjoncteurs font ce travail. On les relève au lieu de les remplacer, après avoir trouvé la cause.|Nel quadro elettrico di casa, gli interruttori automatici fanno questo lavoro. Si riarmano invece di sostituirli, dopo aver trovato la causa.
Si le plus touche le moins directement, le courant devient énorme. Les fils chauffent, la pile brûle, un incendie peut partir.|Se il positivo tocca direttamente il negativo, la corrente diventa enorme. I fili si scaldano, la pila brucia e può scoppiare un incendio.
Un court-circuit est un raccourci sans rien pour freiner : tout le courant s’y jette.|Un cortocircuito è una scorciatoia senza nulla che freni: tutta la corrente ci si butta.
Change de montage, puis dévisse une ampoule.|Cambia circuito, poi svita una lampadina.
Dévisse une ampoule dans chaque montage.|Svita una lampadina in ogni circuito.
Il passe environ 300 mA, quinze fois trop. Avec 330 Ω, il passe environ 20 mA.|Passano circa 300 mA, quindici volte troppi. Con 330 Ω ne passano circa 20.
Elle brille juste bien|Brilla al punto giusto
Longue comme le trait en plus du signe +.|Lungo, come il trattino in più del segno +.
Quelle patte va vers le plus ?|Quale piedino va al positivo?
La longue|Quello lungo
La courte|Quello corto
N’importe laquelle|Uno qualsiasi
son sens|il suo verso
Sa patte longue va vers le plus, sa patte courte vers le moins. À l’envers, elle reste éteinte.|Il suo piedino lungo va al positivo, quello corto al negativo. Al contrario, resta spenta.
Retourne la LED, change la résistance et observe.|Gira la LED, cambia la resistenza e osserva.
Volts, ampères et ohms sont liés par une seule petite règle : U = R × I.|Volt, ampere e ohm sono legati da una sola piccola regola: U = R × I.
Cache avec ton doigt ce que tu cherches dans le triangle : le reste te donne le calcul. Côte à côte, on multiplie ; l’un sur l’autre, on divise.|Copri con il dito quello che cerchi nel triangolo: il resto ti dà il calcolo. Uno accanto all’altro, si moltiplica; uno sopra l’altro, si divide.
250 mA, c’est…|250 mA sono…
Une petite LED demande environ 10 mA. Un téléphone qui charge, 1 à 3 A. Un moteur de robot qui force, 2 A ou plus.|Una piccola LED chiede circa 10 mA. Un telefono in carica, da 1 a 3 A. Un motore di robot sotto sforzo, 2 A o più.
Trop de volts, c’est trop de poussée. On vérifie toujours les volts avant de brancher.|Troppi volt sono troppa spinta. Si controllano sempre i volt prima di collegare.
Une pile ronde : 1,5 V. Un câble USB : 5 V. Une voiture : 12 V. Une prise du mur : 230 V, danger de mort.|Una pila tonda: 1,5 V. Un cavo USB: 5 V. Un’auto: 12 V. Una presa a muro: 230 V, pericolo di morte.
Imagine un toboggan : plus il est haut, plus tu descends vite. Une pile de 9 V est un toboggan plus haut qu’une pile de 1,5 V.|Immagina uno scivolo: più è alto, più scendi veloce. Una pila da 9 V è uno scivolo più alto di una da 1,5 V.
Les métaux conduisent très bien : cuivre, fer, aluminium, or. Le plastique, le bois sec, le verre et le caoutchouc bloquent.|I metalli conducono molto bene: rame, ferro, alluminio, oro. La plastica, il legno secco, il vetro e la gomma bloccano.
Certaines matières laissent passer le courant : les conducteurs. Les autres le bloquent : les isolants.|Alcuni materiali lasciano passare la corrente: i conduttori. Gli altri la bloccano: gli isolanti.
Le caoutchouc bloque : les gants d’électricien en sont faits.|La gomma blocca: i guanti da elettricista sono fatti di gomma.
Les électrons avancent tous ensemble, comme une chaîne de vélo. Bloque un maillon : toute la chaîne s’arrête.|Gli elettroni avanzano tutti insieme, come la catena di una bicicletta. Blocca una maglia: tutta la catena si ferma.
On apprend avec des piles. La prise du mur envoie plus de cinquante fois la tension d’une pile plate.|Si impara con le pile. La presa a muro dà più di cinquanta volte la tensione di una pila piatta.
Le courant doit pouvoir revenir à la pile. Il faut un aller et un retour.|La corrente deve poter tornare alla pila. Servono un’andata e un ritorno.
Elle range les électrons usés|Mette via gli elettroni usati
Le courant fait une boucle|La corrente fa un giro
Boutons, sons, moteurs.|Pulsanti, suoni, motori.
Les ordres du robot, comme avance() ou roues(), sont des fonctions écrites ailleurs dans le programme.|Gli ordini del robot, come avance() o roues(), sono funzioni scritte altrove nel programma.
Lis-la bloc par bloc, puis démarre. Ensuite, efface et refais-la de mémoire.|Leggila blocco per blocco, poi avvia. Dopo, cancella e rifalla a memoria.
Il ne fait que tourner ou attendre. Dans « sinon », il doit avancer.|Non fa che girare o aspettare. In « altrimenti » deve avanzare.
Il s’arrête ou tourne trop souvent. Choisis une distance plus petite, et fais-le tourner près des murs.|Si ferma o gira troppo spesso. Scegli una distanza più piccola e fallo girare vicino ai muri.
Porte de garage : verte si on appuie, rouge sinon. Jamais les deux.|Porta del garage: verde se si preme, rossa altrimenti. Mai entrambe.
Une LED garde son dernier ordre. Il faut aussi l’éteindre.|Una LED mantiene l’ultimo ordine. Bisogna anche spegnerla.
Elle change des centaines de fois par seconde. Ajoute « Attends ».|Cambia centinaia di volte al secondo. Aggiungi « Aspetta ».
Il manque « Attends » juste après « Éteins » : elle se rallume aussitôt.|Manca « Aspetta » subito dopo « Spegni »: si riaccende subito.
Il manque « Attends » juste après « Allume ».|Manca « Aspetta » subito dopo « Accendi ».
Dans l’ordre : allume, attends, éteins, attends.|Nell’ordine: accendi, aspetta, spegni, aspetta.
Elle ne connaît qu’un seul fruit. Montre-lui les deux.|Conosce un solo frutto. Mostrale entrambi.
Agrandis la batterie, ou éteins ce qui n’est pas utile.|Metti una batteria più grande, o spegni ciò che non serve.
Les roues s’opposent : le robot tourne comme une toupie.|Le ruote si oppongono: il robot gira come una trottola.
La seule boucle est coupée. L’autre ampoule n’a rien, mais elle n’a plus de courant.|L’unico circuito è interrotto. L’altra lampadina sta bene, ma non riceve più corrente.
{0} mA dans la base commandent {1} mA dans le moteur : environ {2} fois plus.|{0} mA nella base comandano {1} mA nel motore: circa {2} volte tanto.
Les points clairs montrent le courant qui fait le tour, du plus vers le moins. Clique sur un fil.|I punti chiari mostrano la corrente che fa il giro, dal positivo al negativo. Clicca su un filo.
La voie est complète : le courant repart partout en même temps.|Il percorso è completo: la corrente riparte ovunque nello stesso momento.
Un seul trou, et tout s’arrête, même dans l’autre fil. Clique encore pour réparer.|Una sola interruzione e tutto si ferma, anche nell’altro filo. Clicca ancora per riparare.
Va à|Vai a
Tourne sur place|Gira sul posto
Elle clignote|Lampeggia
Trop rapide pour ton œil|Troppo veloce per il tuo occhio
Fais clignoter la LED rouge.|Fai lampeggiare la LED rossa.
Aucun bloc ne l’allume.|Nessun blocco la accende.
Elle s’éteint trop peu de temps|Si spegne per troppo poco tempo
Elle t’obéit|Ti obbedisce
Il fait nuit, et pas de lumière|È notte, e non c’è luce
Pas le temps d’arriver|Non fa in tempo ad arrivare
Elle reste éteinte|Resta spenta
Il est sorti du terrain. Compte les cases.|È uscito dal tabellone. Conta le caselle.
LED orange|LED arancione
Bouton appuyé|Pulsante premuto
Bouton relâché|Pulsante rilasciato
Avant|Avanti
Stop|Stop
Marche arrière|Retromarcia
Il recule droit|Indietreggia dritto
Il tourne sur place|Gira sul posto
Tout droit|Dritto
Les autres ont entendu, mais se sont tus.|Gli altri hanno sentito, ma sono rimasti zitti.
Tu es le professeur.|L’insegnante sei tu.
La carte dit qu’elle ne connaît pas un mot.|La scheda dice che non conosce una parola.
pinMode s’écrit avec un M majuscule.|pinMode si scrive con la M maiuscola.
La pile est coupée|La pila è scollegata
Garder appuyé|Tieni premuto
0 V : ces deux points sont du même côté|0 V: questi due punti sono dallo stesso lato
Une pointe de chaque côté de l’ampoule.|Una punta per ogni lato della lampadina.
La pile donne bien 4,5 V.|La pila dà 4,5 V, come deve essere.
Noire sur le moins, rouge sur le plus.|Nera sul negativo, rossa sul positivo.
le moins de la pile|il negativo della pila
Plaque d’essai avec deux trous marqués|Breadboard con due fori segnati
L’autre s’en moque|All’altra non importa
Faire toucher les fils|Fai toccare i fili
Tout réparer|Ripara tutto
Dévisser|Svita
Revisser|Riavvita
Une autre|Un’altra
Cache {0} dans le triangle : il reste {1}.|Nascondi {0} nel triangolo: resta {1}.
Ça bloque|Non passa
Eh non|Eh no
{0} liaisons justes sur {1}|{0} collegamenti giusti su {1}
Il manque {0} liaisons|Mancano {0} collegamenti
Il manque une liaison|Manca un collegamento
entre 220 et 1000 Ω|tra 220 e 1000 Ω
{0} : mal réglé|{0}: regolato male
Me dire tout de suite si un fil est faux|Avvisami subito se un filo è sbagliato
Pose ce fil|Metti questo filo
Basculer|Commuta
Tout enlever|Togli tutto
Une {0} ne va pas dans une {1}.|Una {0} non entra in una {1}.
Un fil semble bon, mais ne conduit pas|Un filo sembra a posto, ma non conduce
Les bons réglages|Le regolazioni giuste
Le plan de {0}|Il progetto di {0}
Plan|Progetto
Fiche de {0}|Scheda di {0}
châssis|telaio
Presque aucun effort|Quasi nessuno sforzo
Visser|Avvita
Souder|Salda
Monter|Monta
Brancher|Collega
Monter {0}|Monta {0}
Brancher {0}|Collega {0}
Essayer {0}|Prova {0}
Tout arrêter|Ferma tutto
Monter pièce par pièce|Monta pezzo per pezzo
Monter en 3D, pièce par pièce|Monta in 3D, pezzo per pezzo
Quitter|Esci
Terminer|Termina
Commencer|Inizia
Continuer|Continua
Suivante|Successiva
Suivant|Successivo
Toutes les broches|Tutti i pin
Filtrer les broches|Filtra i pin
Broches|Pin
Mémoire vive|Memoria RAM
Face|Fronte
Où est :|Dov’è:
Trouvées du premier coup, sans indice|Trovate al primo colpo, senza aiuto
Pas ici. Regarde la taille de l’empreinte.|Non qui. Guarda la dimensione dell’impronta.
Bien placé.|Ben posizionato.
Il reste à le souder.|Resta da saldarlo.
Poser ici|Metti qui
＋ Poser ici|＋ Metti qui
＋ Le prochain bloc se pose ici|＋ Il prossimo blocco va qui
Pose la suivante|Metti il successivo
Clique sur la forme jaune pour la poser. {0}|Clicca sulla forma gialla per metterla. {0}
{0} est monté. Il ne lui manque que ses fils.|{0} è montato. Gli mancano solo i fili.
Il force dans sa butée|Forza a fine corsa
Elle t’a vu|Ti ha visto
Pousse les deux curseurs.|Muovi i due cursori.
À l’aise|Senza fatica
Majeur|Medio
Projets ouverts · L’Établi|Progetti aperti · L’Établi
Guide · L’Établi|Guida · L’Établi
École · L’Établi|Scuola · L’Établi
Labo · L’Établi|Laboratorio · L’Établi
Python · L’Établi|Python · L’Établi
{0}. Branche toi-même|{0}. Collega tu
Oui, c’est ça|Sì, esatto
✓ Réussi. Refaire|✓ Riuscito. Rifai
a appris la boucle, les volts et les ohms,|ha imparato il circuito, i volt e gli ohm,
Voici les 700 premières étapes.|Ecco i primi 700 passaggi.
Il manque des lignes|Mancano delle righe
Que faire ?|Che cosa fare?
Continuer le guide|Continua la guida
Commencer le guide|Inizia la guida
Le grand guide Python|La grande guida Python
Le chat du guide montre la page|Il gatto della guida mostra la pagina
exercices : {0} sur {1}|esercizi: {0} su {1}
À toi de jouer|Tocca a te
Requête SQL|Query SQL
La liste change sur place.|La lista cambia sul posto.
Au début|All’inizio
Est-ce un nombre rond ?|È un numero intero?
Un nombre sans virgule.|Un numero senza decimali.
Tu sais trancher|Sai affettare
Glissé à la position 1|Infilato nella posizione 1
Le premier wagon porte le numéro 0.|Il primo vagone ha il numero 0.
L’aiguillage|Lo scambio
Pas là|Non lì
C’est là|È lì
Le début est déjà après la fin.|L’inizio è già oltre la fine.
Les décalages ne s’alignent pas|I rientri non sono allineati
Il manque un décalage|Manca un rientro
Un décalage en trop|Un rientro di troppo
Vérifie le décalage de la ligne.|Controlla il rientro della riga.
L’accolade de la f-string est mal écrite|La parentesi graffa della f-string è scritta male
Tu voulais peut-être écrire {0}.|Forse volevi scrivere {0}.
Le signe {0} ne marche pas entre {1} et {2}.|Il segno {0} non funziona tra {1} e {2}.
Impossible de parcourir cette valeur|Impossibile scorrere questo valore
Les crochets ne marchent pas ici|Le parentesi quadre non funzionano qui
Il manque une valeur à la fonction|Manca un valore alla funzione
Trop de valeurs données|Troppi valori dati
Impossible de comparer|Impossibile confrontare
Convertis le texte avec int(…) ou float(…).|Converti il testo con int(…) o float(…).
Une position doit être un nombre entier|Una posizione deve essere un numero intero
Remplace la virgule : texte.replace(",", ".").|Sostituisci la virgola: texte.replace(",", ".").
Teste d’abord avec : if valeur in liste.|Prova prima con: if valeur in liste.
Ce module n’est pas là|Questo modulo non c’è
Tension trop forte|Tensione troppo alta
Alimentation trop faible|Alimentazione troppo debole
Plus et moins inversés|Positivo e negativo invertiti
« {0} » doit fournir {1}, pour {2} au plus.|« {0} » deve fornire {1}, ma può darne al massimo {2}.
LED très faible|LED molto fioca
LED à l’envers ou mal placée|LED al contrario o messa male
Il reçoit {0} et ne supporte que {1}.|Riceve {0} e sopporta solo {1}.
Mauvaise patte du transistor|Piedino sbagliato del transistor
Signal relié au moins|Segnale collegato al negativo
Pas la broche prévue|Non è il pin previsto
Ce fil n’a pas sa place ici|Questo filo non va qui
Sa broche {0} attend : {1}.|Il suo pin {0} aspetta: {1}.
Un fil nu ne se branche pas sur une {0}.|Un filo nudo non si collega a una {0}.
Du courant sur une broche de signal|Corrente su un pin di segnale
Trop de volts sur une broche|Troppi volt su un pin
Sortie 3,3 V.|Uscita 3,3 V.
Pile de sauvegarde de l’horloge.|Pila di riserva dell’orologio.
I²C 1 : SCL.|I²C 1: SCL.
I²C 1 : SDA.|I²C 1: SDA.
USB D−, ou CAN RX.|USB D−, oppure CAN RX.
USB D+, ou CAN TX.|USB D+, oppure CAN TX.
LED de la carte : LOW l’allume.|LED della scheda: LOW la accende.
Programmation : données.|Programmazione: dati.
Programmation : horloge.|Programmazione: clock.
: entrée-sortie, ou mesure analogique jusqu’à 3,3 V.|: ingresso-uscita, oppure misura analogica fino a 3,3 V.
Convertisseur 1, 5,5 V|Convertitore 1, 5,5 V
Convertisseur 2, 5,5 V|Convertitore 2, 5,5 V
Pied à coulisse|Calibro
Palonnier|Squadretta
entraxe|interasse
entretoise|distanziale
convertisseur|convertitore
codeur|encoder
remplissage|riempimento
Facile|Facile
La base|La base
un robot|un robot
Un buzzer|Un buzzer
Marge|Margine
Classe|Classe
Majoration|Maggiorazione
Méthode|Metodo
Méthode de chaîne|Metodo delle stringhe
Migration de données|Migrazione dei dati
Mutabilité|Mutabilità
Exécution d’une fonction écrite sous la forme `nom(arguments)`. Python évalue les arguments, leur associe les paramètres et exécute le bloc de la fonction. Une définition avec `def` rend la fonction disponible pour un appel ultérieur.|Esecuzione di una funzione scritta nella forma `nom(arguments)`. Python valuta gli argomenti, li associa ai parametri ed esegue il blocco della funzione. Una definizione con `def` rende la funzione disponibile per una chiamata successiva.
Fonction appelée à la suite d’un événement. Un bouton `tkinter` reçoit une référence comme command=calculer et appelle la fonction au clic. Avec `calculer()`, vous exécuteriez la fonction pendant la création du bouton.|Funzione chiamata in seguito a un evento. Un pulsante `tkinter` riceve un riferimento come command=calculer e chiama la funzione al clic. Con `calculer()`, eseguiresti la funzione durante la creazione del pulsante.
Fichier que le système peut démarrer. `python.exe` est l’exécutable de l’interpréteur. `CalculateurP2S.exe` est le résultat attendu d’une construction sur Windows. Son mode de distribution indique quels fichiers doivent l’accompagner.|File che il sistema può avviare. `python.exe` è l’eseguibile dell’interprete. `CalculateurP2S.exe` è il risultato atteso di una costruzione su Windows. Il modo di distribuzione indica quali file devono accompagnarlo.
Objet construit à partir d’une classe. Deux instances d’`Impression` peuvent contenir des quantités différentes tout en partageant le même modèle. Une instance déjà utilisée dans un devis n’est pas modifiée quand vous en créez une nouvelle avec `replace`.|Oggetto costruito a partire da una classe. Due istanze di `Impression` possono contenere quantità diverse pur condividendo lo stesso modello. Un’istanza già usata in un preventivo non cambia quando ne crei una nuova con `replace`.
Extraction d’une partie d’une chaîne ou d’une liste avec `texte[debut:fin]`. Le début est inclus et la fin exclue : `"Python"[0:2]` donne `"Py"`. Omettre une borne signifie « depuis le début » ou « jusqu’à la fin ».|Estrazione di una parte di una stringa o di una lista con `texte[debut:fin]`. L’inizio è incluso e la fine esclusa: `"Python"[0:2]` dà `"Py"`. Omettere un limite significa «dall’inizio» o «fino alla fine».
Un chemin comme `"C:\nouveau"` contient `\n`, que Python lit comme un retour à la ligne ! Écrivez plutôt `r"C:\nouveau"` (le `r` signifie raw, « brut ») ou utilisez des barres obliques normales `"C:/nouveau"`. Le chapitre 20 présente `pathlib`, encore plus simple.|Un percorso come `"C:\nouveau"` contiene `\n`, che Python legge come un a capo! Scrivi piuttosto `r"C:\nouveau"` (la `r` significa raw, «grezzo») o usa barre normali `"C:/nouveau"`. Il capitolo 20 presenta `pathlib`, ancora più semplice.
Une chaîne est une suite de caractères. `len()` donne sa longueur, `texte[0]` son premier caractère, `texte[-1]` le dernier.|Una stringa è una sequenza di caratteri. `len()` dà la sua lunghezza, `texte[0]` il primo carattere, `texte[-1]` l’ultimo.
Trois endroits utilisent la borne : le tirage (`random.randint(1, maximum)`), la vérification (`if nombre < 1 or nombre > maximum:`) et les messages affichés (`f"Choisissez un nombre entre 1 et {maximum}"`). Passez la même variable aux trois, plutôt que d’écrire 20 en dur à plusieurs endroits. Testez ensuite 20 (accepté) et 21 (refusé).|Tre punti usano il limite: l’estrazione (`random.randint(1, maximum)`), la verifica (`if nombre < 1 or nombre > maximum:`) e i messaggi mostrati (`f"Choisissez un nombre entre 1 et {maximum}"`). Passa la stessa variabile a tutti e tre, invece di scrivere 20 a mano in più punti. Poi prova 20 (accettato) e 21 (rifiutato).
Parce que `continue` relance la boucle avant la ligne `tentatives += 1`.|Perché `continue` fa ripartire il ciclo prima della riga `tentatives += 1`.
afficher `type(valeur)`|mostrare `type(valeur)`
`Path("taches.txt")` est un chemin relatif : le fichier est créé dans le dossier où le terminal se trouve au lancement. Si vous ne le trouvez pas, tapez `Get-Location` dans le terminal. Le chapitre 17 explique comment rendre ce choix plus robuste.|`Path("taches.txt")` è un percorso relativo: il file viene creato nella cartella in cui si trova il terminale all’avvio. Se non lo trovi, scrivi `Get-Location` nel terminale. Il capitolo 17 spiega come rendere più robusta questa scelta.
Ajouter une option `4. Tout effacer`, avec une confirmation `o/n`.|Aggiungere un’opzione `4. Tout effacer`, con una conferma `o/n`.
Marquer une tâche comme « faite » au lieu de la supprimer, en stockant des dictionnaires `{"texte": ..., "faite": False}`. Le format JSON du chapitre 20 deviendra alors pratique.|Segnare un compito come «fatto» invece di eliminarlo, salvando dei dizionari `{"texte": ..., "faite": False}`. Il formato JSON del capitolo 20 diventerà allora pratico.
Avec un dictionnaire ordinaire, `pieces[nom] += quantite` provoquerait un `KeyError` la première fois qu’un nom apparaît. Le `defaultdict` crée la clé à `0` juste avant l’addition.|Con un dizionario normale, `pieces[nom] += quantite` causerebbe un `KeyError` la prima volta che compare un nome. Il `defaultdict` crea la chiave a `0` subito prima dell’addizione.
Les sources (`calculs.py`, `stockage.py`…) : c’est votre travail. Sauvegardez-les précieusement.|I sorgenti (`calculs.py`, `stockage.py`…): è il tuo lavoro. Conservali con cura.
Les données (tarifs, historique) : ce sont les résultats de l’utilisateur. Le calculateur les range dans un dossier à part, `%LOCALAPPDATA%\CalculateurP2S`, pour qu’une mise à jour du programme ne les efface jamais.|I dati (tariffe, storico): sono i risultati dell’utente. Il calcolatore li mette in una cartella a parte, `%LOCALAPPDATA%\CalculateurP2S`, così un aggiornamento del programma non li cancella mai.
Un fichier `.py` de votre projet peut être importé comme un module. Si vous l’appelez `csv.py`, `json.py`, `random.py` ou `tkinter.py`, Python chargera votre fichier à la place du module officiel, avec des erreurs très déroutantes. Choisissez des noms à vous : `calculs.py`, `essai_csv.py`.|Un file `.py` del tuo progetto può essere importato come un modulo. Se lo chiami `csv.py`, `json.py`, `random.py` o `tkinter.py`, Python caricherà il tuo file al posto del modulo ufficiale, con errori molto sconcertanti. Scegli nomi tuoi: `calculs.py`, `essai_csv.py`.
Si le texte n’est pas un nombre, `Decimal` lève `InvalidOperation`. On la transforme en `ValueError` avec un message clair. Le `from erreur` garde la trace de l’erreur d’origine pour le débogage.|Se il testo non è un numero, `Decimal` solleva `InvalidOperation`. La trasformiamo in `ValueError` con un messaggio chiaro. Il `from erreur` conserva la traccia dell’errore originale per il debug.
Écrivez `lire_quantite(texte)` qui renvoie un entier entre 1 et 1000, ou lève `ValueError` avec un message clair. Testez `"3"`, `" 12 "`, `"0"` et `"2,5"`.|Scrivi `lire_quantite(texte)`, che restituisce un intero tra 1 e 1000 oppure solleva `ValueError` con un messaggio chiaro. Prova `"3"`, `" 12 "`, `"0"` e `"2,5"`.
Un module est un fichier `.py` ; `from fichier import fonction` le réutilise.|Un modulo è un file `.py`; `from fichier import fonction` lo riutilizza.
`cobra.poids_total()` appelle la méthode sur l’objet `cobra`.|`cobra.poids_total()` chiama il metodo sull’oggetto `cobra`.
Le calculateur utilise exactement ces techniques. Sa classe `Impression` (dans `calculs.py`) a six champs : `nom`, `grammes`, `minutes`, `quantite`, `travail_minutes` et `consommables_chf`. Son `__post_init__` refuse un nom vide, une quantité hors de 1 à 1000 et toute valeur négative ou non finie.|Il calcolatore usa proprio queste tecniche. La sua classe `Impression` (in `calculs.py`) ha sei campi: `nom`, `grammes`, `minutes`, `quantite`, `travail_minutes` e `consommables_chf`. Il suo `__post_init__` rifiuta un nome vuoto, una quantità fuori da 1 a 1000 e ogni valore negativo o non finito.
Rendez la bobine immuable (`frozen=True`), refusez un poids négatif dans `__post_init__`, puis écrivez `consommer(bobine, poids_g)` qui renvoie une nouvelle bobine grâce à `replace`.|Rendi immutabile la bobina (`frozen=True`), rifiuta un peso negativo in `__post_init__`, poi scrivi `consommer(bobine, poids_g)`, che restituisce una nuova bobina grazie a `replace`.
`GROUP BY nom` crée une ligne de résultat par nom.|`GROUP BY nom` crea una riga di risultato per ogni nome.
Mauvaise adresse (`autre.json`)|Indirizzo sbagliato (`autre.json`)
Programme : le chemin complet de `.venv\Scripts\python.exe`, par exemple `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.|Programma: il percorso completo di `.venv\Scripts\python.exe`, per esempio `C:\Users\Vous\calculateur-p2s\.venv\Scripts\python.exe`.
PyInstaller construit l’application dans `dist\CalculateurP2S`. L’option `--windowed` évite l’ouverture d’une console noire derrière la fenêtre.|PyInstaller costruisce l’applicazione in `dist\CalculateurP2S`. L’opzione `--windowed` evita l’apertura di una console nera dietro la finestra.
Le dossier `dist\CalculateurP2S` complet est dans l’archive, pas seulement le `.exe`.|L’intera cartella `dist\CalculateurP2S` è nell’archivio, non solo il `.exe`.
`raise ValueError(...) from erreur` enrichit un message sans perdre l’erreur d’origine.|`raise ValueError(...) from erreur` arricchisce un messaggio senza perdere l’errore originale.
Modifiez le filtre pour qu’une recherche vide affiche toutes les lignes, et vérifiez avec `"serpent"`, `"renard"` et `""`.|Modifica il filtro in modo che una ricerca vuota mostri tutte le righe, e verifica con `"serpent"`, `"renard"` e `""`.
Écrivez `ajouter(stock, bobine, grammes=1000)` qui ajoute une bobine neuve, ou augmente le poids si elle existe déjà. Refusez un poids négatif ou nul.|Scrivi `ajouter(stock, bobine, grammes=1000)`, che aggiunge una bobina nuova o aumenta il peso se esiste già. Rifiuta un peso negativo o nullo.
`stock.get(bobine, 0)` renvoie 0 si la bobine n’existe pas encore : une seule ligne gère les deux cas.|`stock.get(bobine, 0)` restituisce 0 se la bobina non esiste ancora: una sola riga gestisce i due casi.
Dans `rapport`, ajoutez `print(f"Taux d’impayés     : {taux_impayes(seances)} %")`. Avec les données fictives, vous obtenez 8,1 % (38 sur 468). Le test : `self.assertEqual(taux_impayes(EXEMPLE), Decimal("33.3"))`.|In `rapport`, aggiungi `print(f"Taux d’impayés     : {taux_impayes(seances)} %")`. Con i dati fittizi ottieni 8,1 % (38 su 468). Il test: `self.assertEqual(taux_impayes(EXEMPLE), Decimal("33.3"))`.
Si une valeur est refusée avant l’affichage, lisez d’abord convertir dans `application.py` et `lire_decimal` dans `calculs.py`. Si la valeur est acceptée mais que le prix est faux, suivez resume puis detail. Si l’écran est correct et que l’historique ne change pas, inspectez le bouton utilisé et l’appel enregistrer. Ce parcours vous donne une méthode plus rapide que la lecture de tous les fichiers de haut en bas.|Se un valore viene rifiutato prima della visualizzazione, leggi prima convertir in `application.py` e `lire_decimal` in `calculs.py`. Se il valore è accettato ma il prezzo è sbagliato, segui resume e poi detail. Se lo schermo è corretto e lo storico non cambia, controlla il pulsante usato e la chiamata enregistrer. Questo percorso è più rapido che leggere tutti i file dall’alto in basso.
Avec une f-string : `f"Je suis {nom}…"`|Con una f-string: `f"Je suis {nom}…"`
Parcours la liste et arrête-toi dès que tu trouves `Vigie`. Affiche : `Trouvé en position 3`|Scorri la lista e fermati appena trovi `Vigie`. Mostra: `Trouvé en position 3`
La phrase doit être exactement : `Trouvé en position 3`|La frase deve essere esattamente: `Trouvé en position 3`
Si la saisie n’est pas un entier, affiche `Ce n’est pas un nombre` au lieu de planter.|Se l’input non è un intero, mostra `Ce n’est pas un nombre` invece di bloccarti.
Avec douze, affiche `Ce n’est pas un nombre`.|Con «douze», mostra `Ce n’est pas un nombre`.
Avec 8, il faut toujours `Merci : 8`.|Con 8 serve sempre `Merci : 8`.
Le nombre secret est 37. Affiche `Plus grand`, `Plus petit` ou `Gagné`, et continue jusqu’à la victoire.|Il numero segreto è 37. Mostra `Plus grand`, `Plus petit` o `Gagné`, e continua fino alla vittoria.
Avec 50, le secret est plus petit : affiche `Plus petit`.|Con 50, il segreto è più piccolo: mostra `Plus petit`.
Avec 20, le secret est plus grand : affiche `Plus grand`.|Con 20, il segreto è più grande: mostra `Plus grand`.
Ajoute un compteur. À la fin, affiche : `Gagné en 3 essais`|Aggiungi un contatore. Alla fine, mostra: `Gagné en 3 essais`
`terminer(taches, 2)` doit enlever la deuxième tâche.|`terminer(taches, 2)` deve togliere il secondo compito.
La liste est vide. La forme est `[calcul for n in range(…) if condition]`.|La lista è vuota. La forma è `[calcul for n in range(…) if condition]`.
Écris `lire_quantite(texte)` : elle renvoie un entier de 1 à 1000, ou lève ValueError.|Scrivi `lire_quantite(texte)`: restituisce un intero da 1 a 1000, oppure solleva ValueError.
Affiche la couleur : `bleu`.|Mostra il colore: `bleu`.
Crée la classe `Robot` avec `nom` et `batterie` (100 au départ), et une méthode `avancer()` qui enlève 10 à la batterie.|Crea la classe `Robot` con `nom` e `batterie` (100 all’inizio), e un metodo `avancer()` che toglie 10 alla batteria.
Un robot neuf doit avoir `self.batterie = 100`, dans __init__.|Un robot nuovo deve avere `self.batterie = 100`, in __init__.
Que fait le mode `"w"` à un fichier existant ?|Che cosa fa la modalità `"w"` a un file esistente?
Il le vide dès l’ouverture.|Lo svuota appena lo apre.
Il gère correctement un séparateur placé à l’intérieur d’un champ entre guillemets.|Gestisce correttamente un separatore posto dentro un campo tra virgolette.
age doit valoir 3, sans guillemets : c’est un nombre.|age deve valere 3, senza virgolette: è un numero.
`masse_lot(121, 3)` renvoie 363, utilisable dans un autre calcul.|`masse_lot(121, 3)` restituisce 363, utilizzabile in un altro calcolo.
`1`, la valeur par défaut.|`1`, il valore predefinito.
`sorted` renvoie une nouvelle liste : `commandes` garde son ordre d’origine.|`sorted` restituisce una nuova lista: `commandes` conserva il suo ordine originale.
Une moyenne divise par un nombre d’éléments. Si la liste est vide, ce nombre vaut zéro et Python lève `ZeroDivisionError`. Testez d’abord `if nb_pieces == 0:` et affichez « aucune pièce ».|Una media divide per un numero di elementi. Se la lista è vuota, quel numero vale zero e Python solleva `ZeroDivisionError`.
Le total n’est pas bon. Multiplie prix par quantite avec le signe *.|Il totale non è giusto. Moltiplica prix per quantite con il segno *.
Utilise la variable nom dans la phrase, au lieu de réécrire Bouille.|Usa la variabile nom nella frase, invece di riscrivere Bouille.
input() rend toujours du texte. Entoure-le de `int(…)`.|input() dà sempre del testo. Racchiudilo in `int(…)`.
Prix estimés. Jamais de 5 V sur une broche d’une carte en 3,3 V.|Prezzi stimati. Mai 5 V su un pin di una scheda a 3,3 V.
Pour brancher un fil sur une broche, pique-le dans la même petite colonne qu’elle.|Per collegare un filo a un pin, infilalo nella stessa piccola colonna del pin.
La carte fait clignoter la LED avec sa broche D13.|La scheda fa lampeggiare la LED con il suo pin D13.
Une broche de l’ESP32 est un interrupteur commandé par ton programme, en 3,3 V.|Un pin dell’ESP32 è un interruttore comandato dal tuo programma, a 3,3 V.
Certaines anciennes bibliothèques de broches ne marchent pas : utilise gpiozero|Alcune vecchie librerie per i pin non funzionano: usa gpiozero
Une moyenne divise par un nombre d’éléments. Si la liste est vide, ce nombre vaut zéro et Python lève `ZeroDivisionError`. Testez d’abord `if nb_pieces == 0:` et affichez « aucune pièce ».|Una media divide per un numero di elementi. Se la lista è vuota, quel numero vale zero e Python solleva `ZeroDivisionError`. Verifica prima `if nb_pieces == 0:` e mostra «nessun pezzo».
Avec les 2 100 minutes ci-dessus :|Con i 2100 minuti qui sopra:
S’il recule, inverse le signe de x dans la fonction patte.|Se indietreggia, inverti il segno di x nella funzione patte.
Larges : chaque pied dépasse le centre du corps|Larghi: ogni piede supera il centro del corpo
L’araignée à six pattes|Il ragno a sei zampe
Lance la marche en tripode, suspendu.|Avvia l’andatura a tripode, sospeso.
Trois pattes portent 750 g|Tre zampe reggono 750 g
Au neutre : hanche droit vers l’extérieur, cuisse horizontale, tibia à angle droit vers le bas.|Al neutro: anca dritta verso l’esterno, coscia orizzontale, tibia a 90° verso il basso.
Remplis REGLAGE patte par patte, pied posé sur un gabarit en carton.|Compila REGLAGE zampa per zampa, con il piede appoggiato su una dima di cartone.
Le poids s’affiche, mais la fonction renvoie `None` : impossible de le réutiliser.|Il peso viene mostrato, ma la funzione restituisce `None`: impossibile riutilizzarlo.
La masse : le « moins » commun à tout le montage.|La massa: il « negativo » comune a tutto il circuito.
Sur une vraie carte, on commence par les pièces les plus basses et on finit par les connecteurs.|Su una vera scheda si inizia dai componenti più bassi e si finisce con i connettori.
Pose la pointe noire sur une broche, par exemple un moins.|Posa la punta nera su un pin, per esempio un negativo.
La patte longue, marquée +, va du côté du plus. {0}|Il piedino lungo, segnato +, va dalla parte del positivo. {0}
Un ordinateur complet, grand comme une carte de crédit. Dans ces robots, il pense, voit et parle.|Un computer completo, grande come una carta di credito. In questi robot pensa, vede e parla.
Tu as trouvé la plus légère : retourne le signe de comparaison.|Hai trovato il più leggero: inverti il segno di confronto.
Trie les commandes du plus lourd au plus léger (g × quantite) et affiche les deux premiers noms.|Ordina gli ordini dal più pesante al più leggero (g × quantite) e mostra i primi due nomi.
Serpent est le plus lourd à l’unité, ou le plus léger en lot. Il faut trier selon g × quantite, avec `reverse=True`.|Serpent è il più pesante all’unità, o il più leggero come lotto. Bisogna ordinare secondo g × quantite, con `reverse=True`.
Pour connaître la matière totale, on parcourt les commandes et on accumule :|Per conoscere la materia totale si scorrono gli ordini e si accumula:
{0} : pas de moins|{0}: manca il negativo
Le plus spectaculaire, et le plus long à régler. À garder pour la fin.|Il più spettacolare, e il più lungo da regolare. Da tenere per ultimo.
'''
for l, bloc in SEUL.items():
    for x in bloc.strip().split('\n'):
        f, v = x.split('|'); R[l][f] = v
# Les nouveautés, une ligne par texte : français|anglais|allemand|espagnol|italien (rangées par ajouter.py)
for x in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ajouts.txt'), encoding='utf8').read().split('\n'):
    if x:
        f, *v = x.split('|')
        for l, t in zip(('en', 'de', 'es', 'it'), v): R[l][f] = t
json.dump(R, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'corrections.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=0); print(len(R['en']), 'corrections')
