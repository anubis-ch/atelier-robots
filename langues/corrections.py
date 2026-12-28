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
Rendez-vous sur `https://code.visualstudio.com/.`|Go to `https://code.visualstudio.com/.`|Gehen Sie auf `https://code.visualstudio.com/.`|Vaya a `https://code.visualstudio.com/.`|Andate su `https://code.visualstudio.com/.`
`splitlines()` découpe le texte en lignes. La ligne entre crochets est une compréhension de liste : elle garde chaque ligne non vide. Vous pouvez la lire comme « la liste des `ligne` pour chaque `ligne` du contenu, si elle n’est pas vide ». `encoding="utf-8"` garantit que les accents survivent à l’enregistrement.|`splitlines()` splits the text into lines. The line in square brackets is a list comprehension: it keeps every line that is not empty. You can read it as “the list of `ligne` for each `ligne` in the content, if it is not empty”. `encoding="utf-8"` makes sure accents survive saving.|`splitlines()` zerlegt den Text in Zeilen. Die Zeile in eckigen Klammern ist eine List Comprehension: Sie behält jede nicht leere Zeile. Sie können sie lesen als «die Liste der `ligne` für jede `ligne` des Inhalts, falls sie nicht leer ist». `encoding="utf-8"` sorgt dafür, dass Akzente das Speichern überstehen.|`splitlines()` divide el texto en líneas. La línea entre corchetes es una comprensión de lista: conserva cada línea no vacía. Puede leerla como «la lista de `ligne` para cada `ligne` del contenido, si no está vacía». `encoding="utf-8"` garantiza que los acentos sobrevivan al guardado.|`splitlines()` divide il testo in righe. La riga tra parentesi quadre è una list comprehension: conserva ogni riga non vuota. Potete leggerla come «la lista delle `ligne` per ogni `ligne` del contenuto, se non è vuota». `encoding="utf-8"` garantisce che gli accenti sopravvivano al salvataggio.
Triez les commandes par poids total du lot (`g × quantite`), du plus lourd au plus léger, et affichez les deux premières avec leur rang.|Sort the orders by total batch weight (`g × quantite`), from heaviest to lightest, and display the first two with their rank.|Sortieren Sie die Bestellungen nach Gesamtgewicht (`g × quantite`), vom schwersten zum leichtesten, und zeigen Sie die ersten zwei mit ihrem Rang an.|Ordene los pedidos por peso total del lote (`g × quantite`), del más pesado al más ligero, y muestre los dos primeros con su posición.|Ordinate gli ordini per peso totale del lotto (`g × quantite`), dal più pesante al più leggero, e mostrate i primi due con la loro posizione.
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
Ajoutez à la fin de `conversions.py` une démonstration qui affiche `Démo : 1 kg = 1000 g`. Elle doit s’afficher quand vous lancez `conversions.py`, mais pas quand vous lancez `essai_conversions.py`.|At the end of `conversions.py`, add a demo that displays `Démo : 1 kg = 1000 g`. It must appear when you run `conversions.py`, but not when you run `essai_conversions.py`.|Fügen Sie am Ende von `conversions.py` eine Demo hinzu, die `Démo : 1 kg = 1000 g` anzeigt. Sie soll erscheinen, wenn Sie `conversions.py` starten, aber nicht, wenn Sie `essai_conversions.py` starten.|Añada al final de `conversions.py` una demostración que muestre `Démo : 1 kg = 1000 g`. Debe aparecer cuando ejecute `conversions.py`, pero no cuando ejecute `essai_conversions.py`.|Aggiungete alla fine di `conversions.py` una dimostrazione che mostra `Démo : 1 kg = 1000 g`. Deve apparire quando avviate `conversions.py`, ma non quando avviate `essai_conversions.py`.
`most_common(3)` renvoie une liste de paires `(pseudonyme, nombre)` triée du plus grand au plus petit. Parcourez-la avec `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` returns a list of pairs `(pseudonyme, nombre)` sorted from largest to smallest. Loop over it with `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` gibt eine Liste von Paaren `(pseudonyme, nombre)` zurück, vom grössten zum kleinsten sortiert. Durchlaufen Sie sie mit `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` devuelve una lista de pares `(pseudonyme, nombre)` ordenada de mayor a menor. Recórrala con `for patient, nombre in plus_fideles(seances):`.|`most_common(3)` restituisce una lista di coppie `(pseudonyme, nombre)` ordinata dal più grande al più piccolo. Scorretela con `for patient, nombre in plus_fideles(seances):`.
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
json.dump(R, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'corrections.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=0); print(len(R['en']), 'corrections')
