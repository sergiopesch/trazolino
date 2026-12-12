// Paper-first demonstrations. Each caption belongs to the gesture(s) immediately
// below it. The three English voices share the first written version.
// Locales in order: en, es-419, es-ES, fr-FR, de-DE, it-IT, nl-NL.
const ink = "#32332e", snow = "#fffaf0", ice = "#bce5ed", sky = "#81bfdb"
const pine = "#26775d", mint = "#70bc94", red = "#e74e46", berry = "#b73340"
const gold = "#ffbd43", lemon = "#ffec98", blush = "#ffa699", toast = "#ce8044"
const ginger = "#985130", blue = "#335383"

// Where one outline ends against another, only demonstrate the new line.
// The remaining contour closes the colouring region without tracing over it.
function joined(d, contour, fill, width = 4.8) {
  return [d, fill, ink, width, `${d} ${contour} Z`]
}

const turn = (cue, text, ...marks) => ({ cue, text, marks })
const line = (d, width = 3.5, stroke = ink) => [d, null, stroke, width]
function oval(x, y, rx, ry, fill, width = 4) {
  const dx = Math.round(0.5523 * rx * 10) / 10
  const dy = Math.round(0.5523 * ry * 10) / 10
  return [
    `M${x} ${y-ry} C${x+dx} ${y-ry} ${x+rx} ${y-dy} ${x+rx} ${y} ` +
    `C${x+rx} ${y+dy} ${x+dx} ${y+ry} ${x} ${y+ry} ` +
    `C${x-dx} ${y+ry} ${x-rx} ${y+dy} ${x-rx} ${y} ` +
    `C${x-rx} ${y-dy} ${x-dx} ${y-ry} ${x} ${y-ry}Z`,
    fill, ink, width,
  ]
}
const dot = (x, y, r = 3, fill = ink, width = 2) => oval(x, y, r, r, fill, width)
const sparkle = (x, y, r) => [
  `M${x} ${y-r} q2 ${r-2} ${r} ${r} q${-r+2} 2 ${-r} ${r} q-2 ${2-r} ${-r} ${-r} q${r-2} -2 ${r} ${-r}Z`,
  lemon, ink, 3,
]

// Notice how the point of the roof lines up with the door.
const cottage = {
  id: "cottage",
  title: ["Gingerbread cottage", "Casita de jengibre", "Casita de jengibre", "Maison en pain d’épices", "Lebkuchenhaus", "Casetta di pan di zenzero", "Peperkoekhuisje"],
  steps: [
    turn("roof", [
      "Draw a wide upside-down V. Leave space above for icing.",
      "Traza una V ancha al revés. Deja espacio arriba para el glaseado.",
      "Dibuja una V ancha del revés. Deja sitio arriba para el glaseado.",
      "Trace un grand V à l’envers. Laisse de la place au-dessus pour le glaçage.",
      "Zeichne ein breites, umgedrehtes V. Lass oben Platz für Zuckerguss.",
      "Disegna una V larga capovolta. Lascia spazio sopra per la glassa.",
      "Teken een brede V op z’n kop. Laat bovenaan ruimte voor glazuur.",
    ], ["M62 138 L160 55 L258 138", toast]),

    turn("wall", [
      "Drop two walls from the tips. Join them along the ground.",
      "Baja una pared desde cada extremo. Únelas por el piso.",
      "Baja una pared desde cada extremo. Únelas por el suelo.",
      "Fais descendre les murs des deux bouts. Relie-les au sol.",
      "Zieh von beiden Enden die Wände nach unten. Verbinde sie am Boden.",
      "Fai scendere due pareti dalle estremità. Uniscile alla base.",
      "Trek vanaf beide uiteinden een muur omlaag. Verbind ze onderaan.",
    ], ["M62 138 L63 237 Q63 244 71 244 H249 Q257 244 257 237 L258 138", toast]),

    turn("parallel", [
      "Follow the roof a finger above it. Curl both ends back to the walls.",
      "Repite la forma del techo un dedo más arriba. Curva las puntas hacia las paredes.",
      "Repite la forma del tejado un dedo más arriba. Curva las puntas hacia las paredes.",
      "Suis le toit un doigt plus haut. Arrondis les bouts jusqu’aux murs.",
      "Folge dem Dach einen Fingerbreit darüber. Biege die Enden zu den Wänden.",
      "Segui il tetto un dito più in alto. Curva le punte fino ai muri.",
      "Volg het dak een vingerbreed hoger. Buig de uiteinden terug naar de muren.",
    ], joined("M62 138 C42 155 27 130 43 116 L151 26 Q160 18 169 26 L277 116 C293 130 278 155 258 138", "L160 55", snow)),

    turn("chimney", [
      "Build a little chimney on the right slope. Give it a thick rim.",
      "Levanta una chimenea a la derecha del techo. Ponle un borde grueso.",
      "Levanta una chimenea a la derecha del tejado. Ponle un borde grueso.",
      "Pose une cheminée sur la pente de droite. Ajoute un bord épais.",
      "Setz einen Schornstein auf die rechte Dachseite. Gib ihm einen breiten Rand.",
      "Sul lato destro del tetto disegna un comignolo con un bordo spesso.",
      "Zet een schoorsteen op de rechterkant van het dak. Geef hem een dikke rand.",
    ], ["M217 66 V39 H245 V89", ginger], ["M213 39 Q208 39 208 31 Q208 23 214 23 H248 Q254 23 254 31 Q254 39 249 39 Z", snow, ink, 4]),

    turn("door", [
      "For the door, start low in the middle and arch back down.",
      "Para la puerta, empieza abajo en el centro. Sube en arco y vuelve al piso.",
      "Para la puerta, empieza abajo en el centro. Haz un arco hasta el suelo.",
      "Pour la porte, pars du bas au milieu. Dessine un pont qui revient au sol.",
      "Fang unten in der Mitte an. Zeichne einen hohen Bogen als Tür.",
      "Per la porta parti in basso al centro. Sali ad arco e torna giù.",
      "Begin onderaan in het midden. Teken een hoge boog voor de deur.",
    ], ["M133 244 V187 C133 150 187 150 187 187 V244", red]),

    turn("window", [
      "Add a square window on each side. Look across to line up the tops.",
      "Agrega una ventana cuadrada a cada lado. Mira si los bordes de arriba se alinean.",
      "Añade una ventana cuadrada a cada lado. Fíjate en la altura de los bordes de arriba.",
      "Dessine une fenêtre carrée de chaque côté. Regarde si le haut des deux fenêtres est au même niveau.",
      "Zeichne auf jeder Seite ein quadratisches Fenster. Schau, ob beide oben gleich hoch sind.",
      "Disegna una finestra quadrata per lato. Guarda se iniziano alla stessa altezza.",
      "Teken aan elke kant een vierkant raam. Kijk hoe hoog de bovenkanten zitten.",
    ], ["M81 161 H117 V199 H81 Z", gold, ink, 4], ["M203 161 H239 V199 H203 Z", gold, ink, 4]),

    turn("pane", [
      "Cross each window through its middle to make four panes.",
      "Dibuja una cruz en el centro de cada ventana para formar cuatro vidrios.",
      "Traza una cruz en el centro de cada ventana para hacer cuatro cristales.",
      "Trace une croix au milieu de chaque fenêtre pour former quatre carreaux.",
      "Teile jedes Fenster mit einem Kreuz in vier Scheiben.",
      "Fai una croce al centro di ogni finestra per ottenere quattro vetri.",
      "Teken een kruis midden in elk raam. Zo krijg je vier ruitjes.",
    ], line("M99 161 V199"), line("M81 180 H117"), line("M221 161 V199"), line("M203 180 H239")),

    turn("inner", [
      "Centre a round sweet above the door. Swirl towards its middle.",
      "Centra un caramelo redondo sobre la puerta. Traza una espiral hacia adentro.",
      "Centra un caramelo redondo sobre la puerta. Dibuja una espiral hacia dentro.",
      "Au-dessus de la porte, dessine un bonbon rond puis une spirale vers le centre.",
      "Zeichne über der Tür ein rundes Bonbon. Dreh eine Spirale zur Mitte.",
      "Disegna una caramella tonda sopra la porta. Fai una spirale verso il centro.",
      "Teken recht boven de deur een rond snoepje. Draai naar binnen in een spiraal.",
    ], dot(160, 113, 23, snow, 4), line("M160 90 C188 95 173 136 150 127 C134 120 143 99 156 102 C171 105 163 120 156 115", 5, red)),

    turn("pattern", [
      "Take turns inventing sweets for the icing. Try circles along both slopes.",
      "Túrnense para inventar dulces. Prueba con círculos a los dos lados del techo.",
      "Turnaos para inventar dulces. Prueba con círculos a los dos lados del tejado.",
      "Inventez des bonbons à tour de rôle. Essaie des ronds des deux côtés du toit.",
      "Denkt euch abwechselnd Süßigkeiten aus. Probier Kreise auf beiden Dachseiten.",
      "Inventate un dolcetto a turno. Prova con dei cerchi sui due lati del tetto.",
      "Bedenk om de beurt een snoepje. Probeer rondjes op beide kanten van het dak.",
    ], ...[[55,126],[88,99],[123,70],[160,39],[197,70],[232,99],[265,126]].map(([x,y], i) => dot(x,y,7,[red,pine,gold][i%3],3))),

    turn("tiny", [
      "Try a tiny round door handle. Who might live inside?",
      "Prueba con una manija redonda. ¿Quién vivirá aquí?",
      "Prueba con un pomo redondo. ¿Quién vivirá aquí?",
      "Essaie une petite poignée ronde. Qui pourrait habiter ici ?",
      "Zeichne einen runden Türknauf. Wer könnte hier wohnen?",
      "Prova un piccolo pomello tondo. Chi ci abiterà?",
      "Probeer een klein rond deurknopje. Wie zou hier wonen?",
    ], dot(173, 207, 5, gold, 3)),
  ],
}

// Let the edge of the globe frame a miniature landscape.
const globe = {
  id: "globe",
  title: ["Snow globe", "Bola de nieve", "Bola de nieve", "Boule à neige", "Schneekugel", "Palla di neve", "Sneeuwbol"],
  steps: [
    turn("circle", [
      "Swing a big circle high on the page. Save room below.",
      "Haz un círculo grande en la parte alta de la hoja. Deja espacio abajo.",
      "Haz un círculo grande en la parte alta de la hoja. Deja sitio debajo.",
      "Trace un grand rond en haut de la feuille. Garde de la place en bas.",
      "Zeichne weit oben einen großen Kreis. Lass unten Platz.",
      "Disegna un cerchio grande in alto sul foglio. Lascia spazio sotto.",
      "Teken hoog op je papier een grote cirkel. Laat onderaan ruimte vrij.",
    ], dot(160, 118, 100, sky, 4.8)),

    turn("spread", [
      "Under the globe, draw a stand that widens towards the bottom.",
      "Debajo de la bola, dibuja una base más ancha abajo.",
      "Bajo la bola, dibuja un soporte que se ensanche hacia abajo.",
      "Sous la boule, dessine un socle qui s’élargit vers le bas.",
      "Unter die Kugel kommt ein Sockel. Mach ihn unten breiter.",
      "Sotto la palla disegna una base che si allarga in basso.",
      "Teken onder de bol een voet die onderaan breder wordt.",
    ], joined("M107 203 H88 L70 247 Q68 256 78 256 H242 Q252 256 250 247 L232 203 H213", "Q160 233 107 203", red)),

    turn("wideBox", [
      "Fit a long, narrow strip across the foot of the stand.",
      "Agrega una franja larga y delgada al pie de la base.",
      "Añade una franja larga y estrecha al pie del soporte.",
      "Ajoute une longue bande fine au bas du socle.",
      "Setz unten an den Sockel einen langen, schmalen Streifen.",
      "Aggiungi una striscia lunga e sottile in fondo alla base.",
      "Zet een lange, smalle strook onder aan de voet.",
    ], joined("M70 245 H250", "L250 247 Q252 256 242 256 H78 Q68 256 70 247", gold, 4)),

    turn("wavy", [
      "Inside, sweep a snowy hill from one edge to the other.",
      "Dentro de la bola, traza una colina de nieve de lado a lado.",
      "Dentro, traza una colina nevada de un lado al otro.",
      "Dans la boule, dessine une colline enneigée d’un bord à l’autre.",
      "Zeichne in die Kugel einen Schneehügel von Rand zu Rand.",
      "Dentro la palla traccia una collina innevata da un bordo all’altro.",
      "Teken in de bol een sneeuwheuvel van rand tot rand.",
    ], joined("M75 171 C122 143 190 193 245 171", "C208 234 113 234 75 171", snow, 4)),

    turn("triangle", [
      "Make a tall triangle above the hill for a fir tree.",
      "Haz un triángulo alto sobre la colina para el abeto.",
      "Traza un triángulo alto sobre la colina para el abeto.",
      "Trace un haut triangle au-dessus de la colline pour le sapin.",
      "Zeichne über dem Hügel ein hohes Dreieck als Tanne.",
      "Disegna un triangolo alto sopra la collina per fare l’abete.",
      "Teken boven de heuvel een hoge driehoek voor een dennenboom.",
    ], ["M95 147 L140 60 L185 147 Z", pine]),

    turn("secondLine", [
      "Join tree and snow with two short lines for the trunk.",
      "Une el árbol a la nieve con dos líneas cortas para el tronco.",
      "Une el árbol a la nieve con dos líneas cortas para el tronco.",
      "Relie le sapin à la neige par deux petits traits pour le tronc.",
      "Verbinde Baum und Schnee mit zwei kurzen Strichen für den Stamm.",
      "Unisci l’albero alla neve con due tratti corti per il tronco.",
      "Verbind boom en sneeuw met twee korte lijnen voor de stam.",
    ], ["M134 147 V164", ginger, ink, 4, "M134 164 V147 H146 V167Z"], line("M146 147 V167", 4)),

    turn("distance", [
      "Draw a smaller fir to the right. Which looks farther away?",
      "Dibuja un abeto más pequeño a la derecha. ¿Cuál parece más lejano?",
      "Dibuja un abeto más pequeño a la derecha. ¿Cuál parece más lejano?",
      "Dessine un plus petit sapin à droite. Lequel semble plus loin ?",
      "Zeichne rechts eine kleinere Tanne. Welche wirkt weiter weg?",
      "Disegna un abete più piccolo a destra. Quale sembra più lontano?",
      "Teken rechts een kleinere den. Welke lijkt verder weg?",
    ], ["M190 148 L212 100 L234 148 Z", mint, ink, 4], ["M208 148 V179", ginger, ink, 3.5, "M208 179 V148 H216 V178Z"], line("M216 148 V178", 3.5)),

    turn("shine", [
      "Follow the glass just inside the upper left edge for a shine.",
      "Sigue el borde por dentro, arriba a la izquierda, para dar brillo al vidrio.",
      "Sigue el borde por dentro, arriba a la izquierda, para dar brillo al cristal.",
      "Pour le reflet, suis le bord à l’intérieur, en haut à gauche.",
      "Für einen Lichtschein folge oben links dem inneren Glasrand.",
      "Per il riflesso segui il bordo interno in alto a sinistra.",
      "Volg linksboven de binnenkant van de rand. Zo glanst het glas.",
    ], line("M79 103 Q88 59 132 42", 8, snow)),

    turn("dotPattern", [
      "Take turns pointing to empty spaces. Let snow fall there.",
      "Túrnense para señalar espacios libres. Dibuja nieve allí.",
      "Turnaos para señalar huecos. Dibuja nieve en ellos.",
      "Montrez chacun à votre tour un espace vide. Fais-y tomber la neige.",
      "Zeigt abwechselnd auf freie Stellen. Lass dort Schnee fallen.",
      "Indicate a turno uno spazio vuoto. Fai cadere la neve lì.",
      "Wijs om de beurt een leeg plekje aan. Laat daar sneeuw vallen.",
    ], ...[[88,132],[109,92],[170,47],[184,97],[222,77],[245,118],[174,160]].map(([x,y]) => dot(x,y,4,snow,2.5))),
  ],
}

// Build the front edge first so no ribbon crosses the sleigh.
const sleigh = {
  id: "sleigh",
  title: ["Santa’s sleigh", "Trineo de Santa", "Trineo de Papá Noel", "Traîneau du père Noël", "Weihnachtsschlitten", "Slitta di Babbo Natale", "Kerstslee"],
  steps: [
    turn("band", [
      "High on the left, start a long dip. Curl up on the right.",
      "Empieza arriba a la izquierda. Baja en una curva larga y sube a la derecha.",
      "Empieza arriba a la izquierda. Baja en una curva larga y sube a la derecha.",
      "Pars en haut à gauche. Descends en une longue courbe puis remonte à droite.",
      "Beginne links oben. Schwinge in einem langen Bogen nach unten und rechts wieder hoch.",
      "Parti in alto a sinistra. Scendi con una lunga curva e risali a destra.",
      "Begin linksboven. Buig in een lange bocht omlaag en ga rechts weer omhoog.",
    ], ["M48 86 C92 85 86 150 163 150 Q228 150 257 111"]),

    turn("insideCurve", [
      "Follow that dip just below. Join the ends into a thick rim.",
      "Repite la curva un poco más abajo. Une los extremos para formar un borde grueso.",
      "Repite la curva justo debajo. Une los extremos para formar un borde grueso.",
      "Suis la courbe juste dessous. Relie les bouts pour faire un bord épais.",
      "Folge dem Schwung knapp darunter. Verbinde die Enden zu einem dicken Rand.",
      "Ripeti la curva appena sotto. Unisci le estremità per fare un bordo spesso.",
      "Volg de bocht vlak eronder. Verbind de uiteinden tot een dikke rand.",
    ], joined("M48 86 Q29 93 44 104 C76 103 79 168 163 168 Q239 168 272 122 Q278 106 257 111", "Q228 150 163 150 C86 150 92 85 48 86", gold, 4)),

    turn("bottom", [
      "Curve down from the rim, glide across a flat bottom and turn up.",
      "Desde el borde baja en curva, sigue recto por la base y sube.",
      "Desde el borde baja en curva, sigue recto por la base y sube.",
      "Descends du bord en courbe, glisse tout droit sur le fond et remonte.",
      "Biege vom Rand nach unten ab, gleite gerade hinüber und schwinge hoch.",
      "Dal bordo scendi in curva, prosegui sul fondo piatto e risali.",
      "Buig vanaf de rand omlaag, glijd langs de platte bodem en buig omhoog.",
    ], joined("M44 104 Q63 130 69 174 Q73 201 103 201 H199 Q245 201 268 127", "Q237 168 163 168 C79 168 76 103 44 104", red)),

    turn("secondLine", [
      "Drop two short supports. Leave a wide gap between them.",
      "Baja dos soportes cortos. Deja bastante espacio entre ellos.",
      "Dibuja dos soportes cortos hacia abajo. Deja bastante espacio entre ellos.",
      "Fais descendre deux petits supports bien espacés.",
      "Zieh zwei kurze Stützen nach unten. Lass viel Platz dazwischen.",
      "Fai scendere due sostegni corti, ben distanti tra loro.",
      "Teken twee korte steunen naar beneden, ver uit elkaar.",
    ], ["M94 201 V226 H108 V201", ginger, ink, 4], ["M188 201 V226 H202 V201", ginger, ink, 4]),

    turn("bend", [
      "Glide under both supports and curl the runner up like a wave.",
      "Pasa por debajo de los soportes y curva el patín hacia arriba como una ola.",
      "Pasa bajo los soportes y curva el patín hacia arriba como una ola.",
      "Glisse sous les supports et relève le bout du patin comme une vague.",
      "Gleite unter beiden Stützen entlang. Biege die Kufe wie eine Welle nach oben.",
      "Passa sotto i sostegni e arriccia la punta del pattino come un’onda.",
      "Glijd onder de steunen door en krul de slee aan het einde omhoog als een golf.",
    ], ["M48 226 H226 C251 226 261 214 260 199 C258 172 301 177 291 210 Q282 242 235 242 H48 Q32 234 48 226Z", gold], line("M275 204 Q277 195 270 197")),

    turn("hiddenPart", [
      "Tuck a tall present behind the rim. Stop both sides at the rim.",
      "Esconde parte de un regalo alto detrás del borde. Detén los lados al llegar a la franja.",
      "Esconde parte de un regalo alto tras el borde. Para los lados al llegar a la franja.",
      "Glisse un grand cadeau derrière le bord. Arrête chaque côté à la bande.",
      "Versteck ein hohes Paket hinter dem Rand. Lass die Seiten am Streifen enden.",
      "Infila un regalo alto dietro il bordo. Ferma i due lati alla striscia.",
      "Stop een hoog cadeau achter de rand. Laat elke kant stoppen bij de strook.",
    ], joined("M108 135 V61 H183 V149", "Q134 154 108 135", pine)),

    turn("lines", [
      "Run two ribbon lines straight down the middle of the present.",
      "Traza dos líneas rectas por el centro del regalo para la cinta.",
      "Traza dos líneas rectas por el centro del regalo para la cinta.",
      "Pour le ruban, trace deux traits droits au milieu du cadeau.",
      "Zieh für das Band zwei gerade Linien in der Mitte des Pakets nach unten.",
      "Per il nastro traccia due linee dritte al centro del regalo.",
      "Trek voor het lint twee rechte lijnen omlaag door het midden van het pak.",
    ], ["M138 61 V146", gold, ink, 3.5, "M138 146 V61 H153 V150Z"], line("M153 61 V150", 3.5)),

    turn("loops", [
      "Pinch two loops together above the ribbon. Try one wider than the other.",
      "Junta dos lazos sobre la cinta. Puedes hacer uno más ancho.",
      "Junta dos lazadas sobre la cinta. Prueba a hacer una más ancha.",
      "Au-dessus du ruban, joins deux boucles. Essaie d’en élargir une.",
      "Lass zwei Schlaufen über dem Band zusammentreffen. Probiere eine breitere aus.",
      "Unisci due anelli sopra il nastro. Provane uno più largo.",
      "Laat boven het lint twee lussen samenkomen. Probeer één bredere lus.",
    ], ["M146 60 C91 59 115 3 146 60Z", gold, ink, 4], ["M146 60 C176 -1 211 55 146 60Z", gold, ink, 4]),

    turn("smallInside", [
      "Add a smaller parcel to the right. Fit its ribbon inside.",
      "Agrega un paquete más pequeño a la derecha. Dibuja su cinta adentro.",
      "Añade un paquete más pequeño a la derecha. Dibuja su cinta dentro.",
      "Ajoute un paquet plus petit à droite. Dessine son ruban à l’intérieur.",
      "Zeichne rechts ein kleineres Paket. Pass sein Band ein.",
      "Aggiungi un pacco più piccolo a destra. Disegna il nastro al suo interno.",
      "Zet rechts een kleiner pakje. Teken het lint tussen de randen.",
    ], joined("M191 147 L188 93 L236 86 L242 127", "Q227 140 191 147", ice, 4), ["M204 91 L207 144", red, ink, 3.5, "M207 144 L204 91 L216 89 L219 139Z"], line("M216 89 L219 139", 3.5)),

    turn("pattern", [
      "Invent a sign for each sleigh. Can you guess whose is whose?",
      "Inventen un símbolo para cada trineo. ¿Adivinan de quién es cada uno?",
      "Inventad un símbolo para cada trineo. ¿Adivináis de quién es cada uno?",
      "Inventez un symbole par traîneau. Devinez à qui appartient chacun.",
      "Denkt euch je ein Zeichen für euren Schlitten aus. Wem gehört welcher?",
      "Inventate un simbolo per ogni slitta. Indovinate di chi è ciascuna.",
      "Bedenk voor elke slee een teken. Kunnen jullie raden welke van wie is?",
    ], sparkle(106, 169, 17), dot(140,183,4,gold), dot(160,184,4,gold), dot(180,183,4,gold)),
  ],
}

// Keep the face legible with generous negative space. Echo the curve of the jumper.
const bear = {
  id: "bear",
  title: ["Christmas polar bear", "Oso polar navideño", "Oso polar navideño", "Ours polaire de Noël", "Weihnachtseisbär", "Orso polare di Natale", "Kerstijsbeer"],
  steps: [
    turn("head", [
      "Draw a wide, round head. Save half the page for a Christmas jumper.",
      "Haz una cabeza ancha y redonda. Reserva media hoja para el suéter navideño.",
      "Dibuja una cabeza ancha y redonda. Reserva media hoja para el jersey navideño.",
      "Dessine une tête large et ronde. Garde une demi-page pour le pull de Noël.",
      "Zeichne einen breiten, runden Kopf. Lass eine halbe Seite für den Weihnachtspulli.",
      "Disegna una testa larga e tonda. Lascia mezzo foglio per il maglione di Natale.",
      "Teken een brede, ronde kop. Houd een half vel vrij voor de kersttrui.",
    ], ["M160 32 C108 32 82 67 82 105 C82 167 238 167 238 105 C238 67 212 32 160 32Z", snow]),

    turn("ears", [
      "Pop a round ear out on each side, with a smaller curve inside.",
      "Agrega una oreja redonda a cada lado con una curva más pequeña adentro.",
      "Añade una oreja redonda a cada lado con una curva más pequeña dentro.",
      "Ajoute une oreille ronde de chaque côté, avec une courbe plus petite dedans.",
      "Setz an jede Seite ein rundes Ohr mit einem kleineren Bogen darin.",
      "Aggiungi un orecchio tondo per lato con un arco più piccolo dentro.",
      "Zet aan elke kant een rond oor met een kleiner boogje erin.",
    ], ["M87 75 C48 55 96 -2 120 41", snow], ["M96 59 Q84 39 106 47", blush, ink, 3.5],
       ["M200 41 C224 -2 272 55 233 75", snow], ["M214 47 Q236 39 224 59", blush, ink, 3.5]),

    turn("wideOval", [
      "Nest a wide oval low on the face for a soft muzzle.",
      "Coloca un óvalo ancho en la parte baja de la cara para el hocico.",
      "Dibuja un óvalo ancho en la parte baja de la cara para el hocico.",
      "Place un ovale large en bas de la tête pour le museau.",
      "Zeichne für die Schnauze ein breites Oval in die untere Gesichtshälfte.",
      "Per il muso disegna un ovale largo nella parte bassa del viso.",
      "Teken onderaan de kop een breed ovaal voor de snuit.",
    ], oval(160, 111, 33, 24, ice, 3.5)),

    turn("eyes", [
      "Set two dark eyes just above the muzzle, one on either side.",
      "Dibuja dos ojos oscuros un poco más arriba del hocico, uno a cada lado.",
      "Dibuja dos ojos oscuros justo por encima del hocico, uno a cada lado.",
      "Place deux yeux foncés juste au-dessus du museau, un de chaque côté.",
      "Setz zwei dunkle Augen knapp über die Schnauze, eins auf jeder Seite.",
      "Metti due occhi scuri appena sopra il muso, uno per lato.",
      "Zet twee donkere oogjes net boven de snuit, aan weerszijden.",
    ], dot(119, 83, 5), dot(201, 83, 5)),

    turn("nose", [
      "Round the corners of a little upside-down triangle for the nose.",
      "Redondea las esquinas de un triángulo pequeño al revés para la nariz.",
      "Redondea las esquinas de un triángulo pequeño del revés para la nariz.",
      "Pour le nez, arrondis les coins d’un petit triangle à l’envers.",
      "Runde für die Nase die Ecken eines kleinen umgedrehten Dreiecks ab.",
      "Per il naso arrotonda gli angoli di un triangolino capovolto.",
      "Rond de hoekjes van een omgekeerd driehoekje af voor de neus.",
    ], ["M150 102 Q147 97 160 97 Q173 97 170 102 Q160 120 150 102Z", ink, ink, 3]),

    turn("smile", [
      "Try two little curves under the nose. Can you each copy your bear’s face?",
      "Prueba dos curvas bajo la nariz. Imiten las caras de sus osos.",
      "Prueba dos curvas bajo la nariz. Imitad las caras de vuestros osos.",
      "Essaie deux courbes sous le nez. Amusez-vous à imiter vos ours.",
      "Probier zwei Bögen unter der Nase. Macht die Gesichter eurer Bären nach.",
      "Prova due curve sotto il naso. Imitate le facce dei vostri orsi.",
      "Probeer twee boogjes onder de neus. Doe elkaars berengezicht na.",
    ], line("M160 111 V117 Q153 125 146 117"), line("M160 117 Q167 125 174 117")),

    turn("body", [
      "From each cheek, slope out for shoulders. Curve down and join the jumper.",
      "Desde cada mejilla, abre los hombros hacia afuera. Baja y une el suéter con una curva.",
      "Desde cada mejilla abre los hombros hacia fuera. Baja y une el jersey con una curva.",
      "Pars des joues et élargis les épaules. Descends puis ferme le pull en arrondi.",
      "Geh von den Wangen zu breiten Schultern. Zieh den Pulli unten rund zusammen.",
      "Dalle guance allarga le spalle. Scendi e chiudi il maglione con una curva.",
      "Ga van de wangen naar buiten voor de schouders. Buig omlaag en sluit de trui.",
    ], joined("M104 138 Q52 156 41 224 Q36 249 65 249 Q160 263 255 249 Q284 249 279 224 Q268 156 216 138", "Q160 165 104 138", red)),

    turn("band", [
      "Follow the chin with a dipping collar. Leave a narrow gap.",
      "Sigue la curva de la barbilla con el cuello del suéter. Deja un espacio pequeño.",
      "Sigue la curva de la barbilla con el cuello del jersey. Deja un hueco pequeño.",
      "Dessine le col en suivant le menton à une petite distance.",
      "Folge mit dem Kragen der Kinnlinie. Lass einen schmalen Abstand.",
      "Segui il mento con la curva del colletto. Lascia un po’ di spazio.",
      "Volg de kin met een gebogen kraag. Laat een smalle ruimte ertussen.",
    ], joined("M104 138 Q160 202 216 138", "Q160 165 104 138", pine, 4)),

    turn("arms", [
      "Draw two sleeve seams up from the hem. Let them lean in.",
      "Traza las costuras de las mangas desde abajo. Inclínalas hacia adentro.",
      "Traza las costuras de las mangas desde abajo. Inclínalas hacia dentro.",
      "Remonte du bas du pull pour les coutures des manches. Incline-les vers le centre.",
      "Zeichne die Ärmelnähte von unten nach oben. Neige sie zur Mitte.",
      "Disegna le cuciture delle maniche dal basso. Inclinale verso il centro.",
      "Trek de mouwnaden vanaf de onderrand omhoog. Laat ze naar binnen leunen.",
    ], line("M83 251 Q84 222 95 196",4), line("M237 251 Q236 222 225 196",4)),

    turn("heart", [
      "Design a Christmas jumper together. Try a heart with two rounded bumps.",
      "Diseñen juntos un suéter navideño. Prueba un corazón con dos curvas arriba.",
      "Diseñad juntos un jersey navideño. Prueba un corazón con dos curvas arriba.",
      "Inventez ensemble un pull de Noël. Essaie un cœur avec deux bosses rondes.",
      "Entwerft zusammen einen Weihnachtspulli. Probiere ein Herz mit zwei runden Bögen.",
      "Inventate insieme un maglione di Natale. Prova un cuore con due curve in alto.",
      "Ontwerp samen een kersttrui. Probeer een hart met twee ronde bogen.",
    ], ["M160 200 C136 167 105 203 160 236 C215 203 184 167 160 200Z", snow, ink, 4]),

    turn("dotPattern", [
      "Scatter snowy dots around the heart or invent your own pattern.",
      "Agrega puntos de nieve alrededor del corazón o inventa tu propio diseño.",
      "Añade puntos de nieve alrededor del corazón o inventa tu propio diseño.",
      "Sème des points de neige autour du cœur ou invente ton motif.",
      "Streu Schneepunkte um das Herz oder erfinde dein eigenes Muster.",
      "Spargi puntini di neve attorno al cuore o inventa un motivo tuo.",
      "Strooi sneeuwstippen rond het hart of bedenk je eigen patroon.",
    ], ...[[110,180],[115,212],[128,237],[210,180],[205,212],[192,237],[72,202],[248,202]].map(([x,y]) => dot(x,y,4,snow,2))),
  ],
}

// Use one long horizontal as a reference for the small parts.
const train = {
  id: "train",
  title: ["Toy train", "Tren de juguete", "Tren de juguete", "Petit train", "Spielzeugzug", "Trenino", "Speelgoedtrein"],
  steps: [
    turn("wideBox", [
      "Draw a long, low rectangle. Leave room underneath for wheels.",
      "Dibuja un rectángulo largo y bajo. Deja espacio debajo para las ruedas.",
      "Dibuja un rectángulo largo y bajo. Deja sitio debajo para las ruedas.",
      "Dessine un rectangle long et plat. Laisse de la place dessous pour les roues.",
      "Zeichne ein langes, flaches Rechteck. Lass darunter Platz für Räder.",
      "Disegna un rettangolo lungo e basso. Lascia spazio sotto per le ruote.",
      "Teken een lange, lage rechthoek. Laat eronder ruimte voor de wielen.",
    ], ["M46 162 H274 Q283 162 283 174 Q283 186 274 186 H46 Q37 186 37 174 Q37 162 46 162Z", gold]),

    turn("trainCab", [
      "Stand a tall cab on the left end of the train.",
      "Levanta una cabina alta en el extremo izquierdo del tren.",
      "Levanta una cabina alta en el extremo izquierdo del tren.",
      "Dresse une grande cabine à l’extrémité gauche du train.",
      "Setz links auf den Zug ein hohes Führerhaus.",
      "Disegna una cabina alta all’estremità sinistra del treno.",
      "Zet een hoge cabine op het linkeruiteinde van de trein.",
    ], ["M52 162 L52 59 H145 V162", red]),

    turn("trainRoof", [
      "Arch a roof over the cab. Let both ends stick out.",
      "Haz un techo curvo sobre la cabina. Deja que sobresalga a ambos lados.",
      "Haz un tejado curvo sobre la cabina. Deja que sobresalga a ambos lados.",
      "Arrondis le toit de la cabine. Fais-le dépasser des deux côtés.",
      "Wölbe ein Dach über das Führerhaus. Lass beide Enden überstehen.",
      "Inarca il tetto della cabina. Fallo sporgere da entrambi i lati.",
      "Buig een dak over de cabine. Laat beide uiteinden uitsteken.",
    ], ["M52 59 H37 Q23 55 38 41 Q98 18 158 41 Q173 55 159 59 H145", pine]),

    turn("trainWindow", [
      "Frame a window inside. Leave a strip of wall all around it.",
      "Dibuja una ventana adentro. Deja un poco de pared a su alrededor.",
      "Dibuja una ventana dentro. Deja un poco de pared alrededor.",
      "Dessine une fenêtre dans la cabine. Laisse un peu de mur tout autour.",
      "Zeichne ein Fenster hinein. Lass rundherum ein Stück Wand stehen.",
      "Disegna una finestra dentro la cabina. Lascia un po’ di parete tutt’intorno.",
      "Teken een raam in de cabine. Laat rondom een randje muur over.",
    ], ["M75 80 H122 V133 H75 Z", ice], line("M99 80 V133", 4)),

    turn("height", [
      "Add a lower engine on the right. Round its front.",
      "Agrega un motor más bajo a la derecha. Redondea la parte delantera.",
      "Añade un motor más bajo a la derecha. Redondea la parte delantera.",
      "À droite, ajoute un moteur moins haut. Arrondis le devant.",
      "Rechts kommt ein niedrigerer Motor hin. Runde ihn vorne ab.",
      "A destra aggiungi un motore più basso. Arrotonda la parte davanti.",
      "Teken rechts een lagere motor. Maak de voorkant rond.",
    ], joined("M145 101 H242 Q268 101 268 129 V162", "H145", pine)),

    turn("trainChimney", [
      "Put a chimney on top, narrow at the neck and wide at the bottom.",
      "Arriba, haz una chimenea de cuello estrecho y base ancha.",
      "Encima, dibuja una chimenea de cuello estrecho y base ancha.",
      "Dessine dessus une cheminée fine au milieu et large à la base.",
      "Zeichne oben einen Schornstein mit dünnem Hals und breitem Fuß.",
      "Sopra disegna un camino dal collo stretto e dalla base larga.",
      "Teken bovenop een schoorsteen met een smalle hals en brede voet.",
    ], ["M202 101 L211 76 L201 53 H249 L239 76 L248 101", red], line("M211 76 H239")),

    turn("trainWheels", [
      "Space three wheels underneath. Aim for the same size so the train rolls.",
      "Separa tres ruedas debajo del tren. Prueba hacerlas del mismo tamaño para que ruede.",
      "Reparte tres ruedas debajo del tren. Prueba a hacerlas del mismo tamaño para que ruede.",
      "Répartis trois roues dessous. Essaie de les faire de même taille pour que le train roule.",
      "Verteile unten drei Räder. Damit der Zug rollt, versuch sie gleich groß zu machen.",
      "Distribuisci tre ruote sotto il treno. Prova a farle della stessa misura per farlo viaggiare.",
      "Verdeel drie wielen onder de trein. Probeer ze even groot te maken zodat de trein kan rijden.",
    ], ...[76,160,244].map(x => dot(x,218,32,red,4.8))),

    turn("trainHub", [
      "Spin a smaller circle inside each wheel. Find the middle first.",
      "Busca el centro de cada rueda. Dibuja un círculo más pequeño adentro.",
      "Busca el centro de cada rueda. Dibuja un círculo más pequeño dentro.",
      "Repère le centre de chaque roue. Trace un cercle plus petit dedans.",
      "Finde die Mitte jedes Rads. Dreh darin einen kleineren Kreis.",
      "Cerca il centro di ogni ruota. Traccia un cerchio più piccolo all’interno.",
      "Zoek het midden van elk wiel. Draai er een kleinere cirkel in.",
    ], ...[76,160,244].map(x => dot(x,218,13,gold,4))),

    turn("ground", [
      "Glide one rail under the wheels. Where do they touch?",
      "Traza un riel debajo de las ruedas. ¿Dónde se tocan?",
      "Traza un raíl bajo las ruedas. ¿Dónde se tocan?",
      "Glisse un rail sous les roues. Où se touchent-ils ?",
      "Zieh eine Schiene unter den Rädern entlang. Wo berühren sie sich?",
      "Traccia un binario sotto le ruote. Dove si toccano?",
      "Trek een spoor onder de wielen. Waar raken ze elkaar?",
    ], line("M25 250 H295",5)),

    turn("littleDetails", [
      "Choose a Christmas symbol together. A star could light the engine.",
      "Elijan un símbolo navideño. Una estrella puede iluminar el motor.",
      "Elegid un símbolo navideño. Una estrella puede iluminar el motor.",
      "Choisissez un symbole de Noël. Une étoile peut éclairer le moteur.",
      "Wählt zusammen ein Weihnachtszeichen. Ein Stern könnte den Motor erhellen.",
      "Scegliete un simbolo natalizio. Una stella può illuminare il motore.",
      "Kies samen een kerstteken. Een ster kan de motor verlichten.",
    ], sparkle(206,131,22)),
  ],
}

// Size, height on the page and occlusion work together to suggest distance.
const village = {
  id: "village",
  title: ["Snowy village", "Pueblo nevado", "Pueblo nevado", "Village enneigé", "Verschneites Dorf", "Villaggio innevato", "Besneeuwd dorp"],
  steps: [
    turn("houseWalls", [
      "Start low on the left. Draw a broad rectangle for the nearest house.",
      "Empieza abajo a la izquierda. Haz un rectángulo ancho para la casa más cercana.",
      "Empieza abajo a la izquierda. Haz un rectángulo ancho para la casa más cercana.",
      "Commence en bas à gauche. Trace un rectangle large pour la maison la plus proche.",
      "Beginne links unten. Zeichne ein breites Rechteck für das nächste Haus.",
      "Parti in basso a sinistra. Disegna un rettangolo largo per la casa più vicina.",
      "Begin linksonder. Teken een brede rechthoek voor het huis dat dichtbij staat.",
    ], ["M40 133 H145 V206 H40 Z", red]),

    turn("roof", [
      "Let a snowy roof reach a little beyond both walls.",
      "Deja que el techo nevado sobresalga un poco a los dos lados.",
      "Deja que el tejado nevado sobresalga un poco por los dos lados.",
      "Fais dépasser le toit enneigé un peu de chaque côté.",
      "Lass das verschneite Dach ein wenig über beide Wände hinausragen.",
      "Lascia che il tetto innevato sporga un poco da entrambi i lati.",
      "Laat het besneeuwde dak een beetje uitsteken aan beide kanten.",
    ], ["M40 133 H28 Q22 132 28 124 L85 71 Q92 64 99 71 L157 124 Q163 132 156 133 H145", snow]),

    turn("door", [
      "Stand a door on the bottom edge, near the middle.",
      "Apoya una puerta en la base, cerca del centro.",
      "Apoya una puerta en la base, cerca del centro.",
      "Pose une porte sur le bord du bas, vers le milieu.",
      "Stell eine Tür auf die Unterkante, ungefähr in die Mitte.",
      "Appoggia una porta sul bordo in basso, vicino al centro.",
      "Zet een deur op de onderrand, ongeveer in het midden.",
    ], ["M79 206 V171 Q92 146 105 171 V206", pine, ink, 4]),

    turn("window", [
      "Place two lit windows beside the door. Leave wall between them.",
      "Pon dos ventanas iluminadas a los lados de la puerta. Deja pared entre ellas.",
      "Coloca dos ventanas iluminadas a los lados de la puerta. Deja pared entre ellas.",
      "Place une fenêtre éclairée de chaque côté de la porte en laissant de l’espace.",
      "Setz je ein helles Fenster neben die Tür. Lass ein Stück Wand dazwischen.",
      "Metti una finestra accesa per lato. Lascia un po’ di parete tra loro e la porta.",
      "Zet aan weerszijden van de deur een verlicht raam. Laat wat muur ertussen.",
    ], ["M50 154 H69 V177 H50 Z", gold, ink, 3.5], ["M115 154 H134 V177 H115 Z", gold, ink, 3.5]),

    turn("path", [
      "Curve two tracks out from the door. Spread them as they come towards you.",
      "Traza dos curvas desde la puerta. Sepáralas a medida que se acercan a ti.",
      "Traza dos curvas desde la puerta. Sepáralas a medida que se acercan a ti.",
      "Trace deux courbes depuis la porte. Écarte-les en venant vers toi.",
      "Zieh von der Tür zwei Bögen zu dir. Lass den Weg dabei breiter werden.",
      "Traccia due curve dalla porta. Allargale man mano che vengono verso di te.",
      "Trek twee bochten vanaf de deur. Maak het pad breder naar je toe.",
    ], line("M79 206 Q84 226 46 256",4), line("M105 206 Q115 225 148 256",4)),

    turn("wavy", [
      "From behind the right wall, roll a low hill across the page.",
      "Desde atrás de la pared derecha, extiende una colina suave por la hoja.",
      "Desde detrás de la pared derecha, extiende una colina suave por la hoja.",
      "Fais onduler une colline sur la feuille en partant du mur de droite.",
      "Lass hinter der rechten Wand einen sanften Hügel bis zum Rand laufen.",
      "Parti da dietro il muro di destra e traccia una dolce collina sul foglio.",
      "Laat achter de rechtermuur een lage heuvel over het papier golven.",
    ], line("M145 192 C195 194 245 165 297 195", 4.8)),

    turn("distance", [
      "Higher on the right, draw a second house half as wide.",
      "Más arriba a la derecha, dibuja otra casa de la mitad del ancho.",
      "Más arriba a la derecha, dibuja otra casa de la mitad de anchura.",
      "Plus haut à droite, dessine une autre maison deux fois moins large.",
      "Zeichne weiter oben rechts ein zweites Haus, nur halb so breit.",
      "Più in alto a destra disegna un’altra casa larga la metà.",
      "Teken rechts wat hoger een tweede huis, half zo breed.",
    ], ["M217 97 H274 V139 H217 Z", sky, ink, 4], ["M217 97 H209 L245 61 L282 97 H274", snow, ink, 4]),

    turn("near", [
      "Shrink the door and window too. Which house seems farther away?",
      "Reduce también la puerta y la ventana. ¿Qué casa parece más lejana?",
      "Haz más pequeñas la puerta y la ventana. ¿Qué casa parece más lejana?",
      "Réduis aussi la porte et la fenêtre. Quelle maison paraît plus loin ?",
      "Mach auch Tür und Fenster kleiner. Welches Haus wirkt weiter weg?",
      "Rimpicciolisci anche porta e finestra. Quale casa sembra più lontana?",
      "Maak ook deur en raam kleiner. Welk huis lijkt verder weg?",
    ], ["M225 139 V115 H239 V139", berry, ink, 3.5], ["M251 110 H265 V124 H251 Z", gold, ink, 3.5]),

    turn("hiddenPart", [
      "Make another hill. Lift your pencil where the little house hides it.",
      "Haz otra colina. Levanta el lápiz donde la casita la tapa.",
      "Haz otra colina. Levanta el lápiz donde la casita la tapa.",
      "Ajoute une colline. Lève ton crayon là où la petite maison la cache.",
      "Zeichne noch einen Hügel. Heb den Stift, wo das kleine Haus ihn verdeckt.",
      "Traccia un’altra collina. Alza la matita dove la casetta la nasconde.",
      "Teken nog een heuvel. Til je potlood op waar het huisje ervoor staat.",
    ], line("M145 158 Q175 145 217 139",4), line("M274 139 Q286 141 296 145",4)),

    turn("triangle", [
      "Root a little triangular fir on the hill between the houses.",
      "Planta un abeto triangular en la colina entre las casas.",
      "Planta un abeto triangular en la colina entre las casas.",
      "Plante un sapin triangulaire sur la colline entre les maisons.",
      "Pflanze eine dreieckige Tanne auf den Hügel zwischen den Häusern.",
      "Pianta un abete triangolare sulla collina fra le case.",
      "Plant een driehoekige den op de heuvel tussen de huizen.",
    ], ["M167 129 L186 74 L205 129 Z", pine, ink, 4], line("M186 129 V145", 5)),

    turn("stars", [
      "Take turns filling the sky with stars. Who’s still awake in the village?",
      "Túrnense para llenar el cielo de estrellas. ¿Quién sigue despierto en el pueblo?",
      "Turnaos para llenar el cielo de estrellas. ¿Quién sigue despierto en el pueblo?",
      "À tour de rôle, ajoutez des étoiles. Qui veille encore au village ?",
      "Zeichnet abwechselnd Sterne in den Himmel. Wer ist im Dorf noch wach?",
      "Riempite a turno il cielo di stelle. Chi è ancora sveglio nel villaggio?",
      "Vul om de beurt de lucht met sterren. Wie is nog wakker in het dorp?",
    ], sparkle(54, 48, 12), sparkle(148, 39, 18), sparkle(213, 56, 9)),
  ],
}

// Follow the rocker’s shallow arc and align each hoof with it.
const horse = {
  id: "horse",
  title: ["Rocking horse", "Caballito de madera", "Caballito balancín", "Cheval à bascule", "Schaukelpferd", "Cavallo a dondolo", "Hobbelpaard"],
  steps: [
    turn("lowCurve", [
      "Near the bottom, sweep a smile almost as wide as your paper.",
      "Cerca del borde de abajo, dibuja una sonrisa casi tan ancha como la hoja.",
      "Cerca del borde inferior, traza una sonrisa casi tan ancha como la hoja.",
      "En bas, trace un sourire presque aussi large que ta feuille.",
      "Zeichne unten ein Lächeln, fast so breit wie dein Papier.",
      "In basso traccia un sorriso largo quasi quanto il foglio.",
      "Teken onderaan een glimlach bijna zo breed als je papier.",
    ], ["M32 207 Q160 265 288 207"]),

    turn("insideCurve", [
      "Repeat the curve underneath. Round off the ends to make a rocker.",
      "Repite la curva debajo. Redondea las puntas para hacer el balancín.",
      "Repite la curva debajo. Redondea los extremos para hacer el balancín.",
      "Refais la courbe en dessous. Arrondis les bouts pour former la bascule.",
      "Wiederhole den Bogen darunter. Runde die Enden zur Kufe ab.",
      "Ripeti la curva sotto. Arrotonda le estremità per fare il dondolo.",
      "Herhaal de bocht eronder. Rond beide uiteinden af om een schommelboog te maken.",
    ], joined("M32 207 Q16 206 23 224 Q160 289 297 224 Q304 206 288 207", "Q160 265 32 207", red)),

    turn("flatOval", [
      "Float a long oval above the rocker. Save space for legs.",
      "Haz un óvalo alargado sobre el balancín. Deja espacio para las patas.",
      "Dibuja un óvalo alargado sobre el balancín. Deja sitio para las patas.",
      "Trace un long ovale au-dessus de la bascule. Laisse de la place pour les pattes.",
      "Zeichne ein langes Oval über die Kufe. Lass Platz für Beine.",
      "Disegna un ovale lungo sopra il dondolo. Lascia spazio per le zampe.",
      "Teken een lang ovaal boven de boog. Laat ruimte voor benen.",
    ], oval(155,143,82,36,toast,4.8)),

    turn("spread", [
      "Lean the front leg left and the back leg right, down to the rocker.",
      "Inclina la pata delantera a la izquierda y la trasera a la derecha, hasta el balancín.",
      "Inclina la pata delantera a la izquierda y la trasera a la derecha, hasta el balancín.",
      "Incline la patte avant à gauche, celle de derrière à droite, jusqu’à la bascule.",
      "Neige das Vorderbein nach links und das Hinterbein nach rechts bis zur Kufe.",
      "Inclina la zampa davanti a sinistra e quella dietro a destra, fino al dondolo.",
      "Laat het voorbeen links en het achterbeen rechts schuin op de boog steunen.",
    ], ["M102 171 L74 223 L103 230 L129 177", toast], ["M181 177 L209 232 L238 225 L208 171", toast]),

    turn("smallLines", [
      "Cross each leg just above the rocker to mark the hooves.",
      "Cruza cada pata con una línea cerca del balancín para marcar los cascos.",
      "Cruza cada pata con una línea junto al balancín para marcar los cascos.",
      "Barre chaque patte juste au-dessus de la bascule pour former les sabots.",
      "Zieh für die Hufe knapp über der Kufe einen Strich quer über jedes Bein.",
      "Per gli zoccoli traccia una riga su ogni zampa appena sopra il dondolo.",
      "Trek voor de hoeven een streepje dwars over elk been, net boven de boog.",
    ], joined("M82 209 L110 216", "L103 230 L74 223", ginger, 3.5), joined("M201 217 L230 210", "L238 225 L209 232", ginger, 3.5)),

    turn("sweep", [
      "Above the left shoulder, slope left and curve around a long nose.",
      "Sobre el hombro izquierdo, inclina el hocico a la izquierda y redondea la punta.",
      "Sobre el hombro izquierdo, inclina el hocico a la izquierda y redondea la punta.",
      "Au-dessus de l’épaule gauche, incline le museau vers la gauche et arrondis le bout.",
      "Neige die Schnauze über der linken Schulter nach links. Runde die Spitze ab.",
      "Sopra la spalla sinistra inclina il muso a sinistra e arrotonda la punta.",
      "Teken boven de linkerschouder een schuine snuit naar links met een ronde punt.",
    ], ["M103 83 L72 103 C47 120 25 92 46 73 L84 42", toast]),

    turn("point", [
      "Rise to one pointed ear. Bend down along the back of the neck.",
      "Sube hasta una oreja puntiaguda. Baja en curva por detrás del cuello.",
      "Sube hasta una oreja puntiaguda. Baja en curva por detrás del cuello.",
      "Monte en pointe pour l’oreille. Redescends en courbe derrière le cou.",
      "Geh hoch zum spitzen Ohr. Schwinge hinten am Hals hinunter.",
      "Sali fino alla punta dell’orecchio. Scendi in curva dietro il collo.",
      "Ga omhoog naar een puntig oor. Buig langs de achterkant van de hals omlaag.",
    ], ["M84 42 L88 18 Q107 22 109 42 C134 49 142 78 147 107 Q115 106 93 119 Q107 101 103 83", toast]),

    turn("bumps", [
      "Grow a bumpy mane along the back of the neck.",
      "Haz una crin ondulada por detrás del cuello.",
      "Dibuja una crin ondulada por detrás del cuello.",
      "Ajoute une crinière ondulée derrière le cou.",
      "Lass am Hals eine gewellte Mähne wachsen.",
      "Aggiungi una criniera ondulata dietro il collo.",
      "Laat golvende manen achter op de hals groeien.",
    ], joined("M109 42 Q137 28 147 52 Q173 52 170 77 Q193 91 180 109", "L147 107 C142 78 134 49 109 42", ginger, 4)),

    turn("eye", [
      "Give the horse a dark eye and a smaller nostril near the tip of its nose.",
      "Ponle un ojo oscuro y un punto más pequeño en la punta de la nariz.",
      "Dibuja un ojo oscuro y un punto más pequeño en la punta de la nariz.",
      "Ajoute un œil foncé et une narine plus petite au bout du nez.",
      "Gib dem Pferd ein dunkles Auge und ein kleineres Nasenloch an der Spitze der Nase.",
      "Fai un occhio scuro e una narice più piccola sulla punta del naso.",
      "Teken een donker oog en een kleiner neusgat bij het puntje van de neus.",
    ], dot(90,61,5), dot(56,86,3)),

    turn("leafPoint", [
      "Sweep the tail out to a point, then curve back to the body.",
      "Lleva la cola hacia afuera hasta una punta. Vuelve al cuerpo en curva.",
      "Lleva la cola hacia fuera hasta una punta. Vuelve al cuerpo en curva.",
      "Étire la queue en pointe, puis reviens en courbe vers le corps.",
      "Schwing den Schweif bis zur Spitze hinaus, dann im Bogen zurück zum Körper.",
      "Allunga la coda fino alla punta e torna al corpo con una curva.",
      "Zwaai de staart naar een punt en buig terug naar het lijf.",
    ], ["M225 124 C272 94 269 146 292 164 C255 193 256 139 237 143", ginger]),

    turn("pattern", [
      "Design a curved saddle together. What Christmas shape could go inside?",
      "Diseñen juntos una silla de montar curva. ¿Qué forma navideña le pondrían?",
      "Diseñad juntos una silla de montar curva. ¿Qué forma navideña pondríais dentro?",
      "Inventez une selle arrondie ensemble. Quel motif de Noël pourrait y tenir ?",
      "Entwerft zusammen einen runden Sattel. Welches Weihnachtsmotiv passt hinein?",
      "Inventate una sella arrotondata. Quale simbolo natalizio potrebbe starci dentro?",
      "Ontwerp samen een gebogen zadel. Welke kerstvorm past erin?",
    ], joined("M125 109 C122 184 202 183 197 112", "Q165 103 125 109", pine, 4), sparkle(161,132,15)),
  ],
}

// Use a field of colour and a few feather marks to make a robin.
const robin = {
  id: "robin",
  title: ["Robin on holly", "Petirrojo en el acebo", "Petirrojo en el acebo", "Rouge-gorge sur le houx", "Rotkehlchen auf Stechpalme", "Pettirosso sull’agrifoglio", "Roodborstje op hulst"],
  steps: [
    turn("outline", [
      "Curve over a round head and down the back. Let the back slope to the right.",
      "Redondea la cabeza por arriba y baja por la espalda inclinándote a la derecha.",
      "Redondea la cabeza por arriba y baja por la espalda inclinándote hacia la derecha.",
      "Arrondis le dessus de la tête et descends le long du dos vers la droite.",
      "Runde den Kopf oben ab. Lass den Rücken schräg nach rechts abfallen.",
      "Arrotonda la testa in alto e scendi lungo il dorso verso destra.",
      "Buig over een ronde kop en ga schuin naar rechts langs de rug omlaag.",
    ], ["M64 88 C63 23 147 3 179 61 Q193 89 225 134", toast]),

    turn("bottom", [
      "Join the ends with a full, plump curve for the belly.",
      "Une los extremos con una curva amplia para la barriga.",
      "Une los extremos con una curva amplia para la barriga.",
      "Relie les deux bouts avec une courbe bien ronde pour le ventre.",
      "Verbinde die Enden mit einem dicken, runden Bauchbogen.",
      "Unisci le estremità con una bella curva tonda per la pancia.",
      "Verbind de uiteinden met een bolle boog voor het buikje.",
    ], ["M225 134 C183 205 51 194 64 88", toast]),

    turn("beak", [
      "Point a short triangular beak out to the left.",
      "Agrega un pico triangular corto que apunte hacia la izquierda.",
      "Añade un pico triangular corto que apunte hacia la izquierda.",
      "Ajoute un petit bec triangulaire pointé vers la gauche.",
      "Lass einen kurzen dreieckigen Schnabel nach links zeigen.",
      "Fai un piccolo becco triangolare con la punta a sinistra.",
      "Laat een kort driehoekig snaveltje naar links wijzen.",
    ], ["M65 76 L32 89 L63 99", gold]),

    turn("birdEye", [
      "Above and behind the beak, place one dark eye.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Place un œil foncé un peu au-dessus et en arrière du bec.",
      "Setz das dunkle Auge etwas höher und weiter hinten als den Schnabel.",
      "Metti un occhio scuro un po’ più in alto e dietro al becco.",
      "Zet een donker oog iets boven en achter de snavel.",
    ], dot(101,70,7,ink)),

    turn("bend", [
      "Curve under the eye to the belly. Save this patch for the red breast.",
      "Haz una curva bajo el ojo hasta la barriga. Reserva este espacio para el pecho rojo.",
      "Traza una curva bajo el ojo hasta la barriga. Reserva este espacio para el pecho rojo.",
      "Trace une courbe sous l’œil jusqu’au ventre. Garde cet espace pour la gorge rouge.",
      "Zieh unter dem Auge einen Bogen zum Bauch. Lass hier Platz für die rote Brust.",
      "Fai una curva sotto l’occhio fino alla pancia. Tieni questo spazio per il petto rosso.",
      "Buig onder het oog naar de buik. Bewaar dit vlak voor de rode borst.",
    ], joined("M64 88 Q135 75 135 128 Q136 153 160 177", "C110 187 55 158 64 88", red, 4)),

    turn("wing", [
      "Shape a wing like a long leaf, pointing back towards the tail.",
      "Dibuja un ala como una hoja larga con la punta hacia la cola.",
      "Haz un ala como una hoja alargada con la punta hacia la cola.",
      "Donne à l’aile la forme d’une longue feuille pointée vers la queue.",
      "Forme den Flügel wie ein langes Blatt mit der Spitze zum Schwanz.",
      "Disegna un’ala come una foglia lunga con la punta verso la coda.",
      "Teken de vleugel als een lang blad met de punt naar de staart.",
    ], ["M206 133 C143 151 129 85 163 91 Q186 94 206 133Z", ginger, ink, 4]),

    turn("feather", [
      "Try a feather mark or two. Follow the direction of the wing.",
      "Prueba con uno o dos trazos para las plumas en la dirección del ala.",
      "Prueba con uno o dos trazos para las plumas en la dirección del ala.",
      "Essaie un ou deux traits de plume dans le sens de l’aile.",
      "Zeichne ein oder zwei Federstriche in Richtung der Flügelspitze.",
      "Prova uno o due tratti per le piume, seguendo la direzione dell’ala.",
      "Probeer een of twee veerstreepjes in de richting van de vleugel.",
    ], line("M160 111 Q164 119 175 122",3.5, gold), line("M172 105 L184 115",3.5,gold)),

    turn("parallel", [
      "Stretch a narrow tail past the body. Try a notch at the end.",
      "Extiende una cola delgada más allá del cuerpo. Prueba una muesca al final.",
      "Alarga una cola estrecha más allá del cuerpo. Prueba una muesca al final.",
      "Prolonge le corps par une queue fine. Essaie une encoche au bout.",
      "Lass einen schmalen Schwanz über den Körper hinausragen. Probiere am Ende eine Kerbe.",
      "Allunga una coda sottile oltre il corpo. Prova a fare una tacca in fondo.",
      "Laat een smalle staart voorbij het lijf uitsteken. Probeer een inkeping aan het eind.",
    ], ["M225 134 L286 155 L264 160 L276 177 L204 157", ginger]),

    turn("perch", [
      "Sweep a branch beneath the bird. Leave a little room for legs.",
      "Traza una rama debajo del pájaro. Deja un poco de espacio para las patas.",
      "Traza una rama debajo del pájaro. Deja algo de espacio para las patas.",
      "Trace une branche sous l’oiseau. Laisse un peu de place pour les pattes.",
      "Zieh einen Ast unter dem Vogel entlang. Lass etwas Platz für die Beine.",
      "Traccia un ramo sotto l’uccello. Lascia un po’ di spazio per le zampe.",
      "Teken een tak onder het vogeltje. Laat een beetje ruimte voor de poten.",
    ], ["M37 215 Q149 201 284 195 L276 204 Q148 213 38 232 Z", ginger, ink, 4]),

    turn("birdLegs", [
      "Rest two short legs on the branch. Bend the toes over it.",
      "Apoya dos patas cortas en la rama. Curva los dedos sobre ella.",
      "Apoya dos patas cortas en la rama. Curva los dedos sobre ella.",
      "Pose deux pattes courtes sur la branche. Recourbe les doigts par-dessus.",
      "Setz zwei kurze Beine auf den Ast. Krümme die Zehen darüber.",
      "Appoggia due zampe corte sul ramo. Piega le dita sul ramo.",
      "Zet twee korte pootjes op de tak. Krul de tenen eromheen.",
    ], line("M121 179 L116 206 Q107 205 107 214",4), line("M116 206 Q118 206 118 213"),
       line("M150 179 L145 204 Q136 203 136 212",4), line("M145 204 Q147 204 147 211")),

    turn("leafPoint", [
      "For holly leaves, link scooped edges into points on each side.",
      "Para las hojas de acebo une curvas hacia adentro formando puntas a cada lado.",
      "Para las hojas de acebo une curvas hacia dentro formando puntas a cada lado.",
      "Pour les feuilles de houx, relie des creux pour former des pointes de chaque côté.",
      "Für Stechpalmenblätter verbinde kleine Bögen auf beiden Seiten zu Spitzen.",
      "Per le foglie di agrifoglio unisci curve verso l’interno formando punte ai lati.",
      "Maak hulstblaadjes met holle boogjes die aan beide kanten puntjes vormen.",
    ], ["M202 217 Q191 208 169 218 Q180 227 161 241 Q185 237 188 254 Q191 233 202 217Z", pine, ink, 4],
       ["M238 217 Q245 202 264 211 Q260 224 285 233 Q262 234 260 249 Q249 233 238 217Z", mint, ink, 4]),

    turn("dots", [
      "Dot berries between the leaves. Tell each other where your robins might fly.",
      "Pon bayas entre las hojas. Cuéntense adónde volarán sus petirrojos.",
      "Pon bayas entre las hojas. Contaos adónde volarán vuestros petirrojos.",
      "Ajoute des baies entre les feuilles. Racontez-vous où iront vos rouges-gorges.",
      "Tupfe Beeren zwischen die Blätter. Erzählt euch, wohin eure Rotkehlchen fliegen.",
      "Metti delle bacche fra le foglie. Raccontatevi dove voleranno i vostri pettirossi.",
      "Zet besjes tussen de bladeren. Vertel elkaar waar jullie roodborstjes heen vliegen.",
    ], dot(211,218,9,red,3.5), dot(229,218,9,red,3.5), dot(220,234,9,berry,3.5)),
  ],
}

// A frame within a frame. Point out how a smaller flame echoes a larger one.
const hearth = {
  id: "hearth",
  title: ["Christmas fireplace", "Chimenea navideña", "Chimenea de Navidad", "Cheminée de Noël", "Weihnachtskamin", "Camino di Natale", "Kersthaard"],
  steps: [
    turn("box", [
      "Draw a large rectangle. Leave space for a shelf above and a step below.",
      "Dibuja un rectángulo grande. Deja espacio arriba para una repisa y abajo para un escalón.",
      "Dibuja un rectángulo grande. Deja sitio arriba para una repisa y abajo para un escalón.",
      "Trace un grand rectangle. Garde de la place pour une tablette en haut et une marche en bas.",
      "Zeichne ein großes Rechteck. Lass oben Platz für ein Brett und unten für eine Stufe.",
      "Traccia un rettangolo grande. Lascia spazio per una mensola sopra e uno scalino sotto.",
      "Teken een grote rechthoek. Laat boven ruimte voor een plank en onder voor een opstapje.",
    ], ["M46 62 H274 V231 H46 Z", toast]),

    turn("wideBox", [
      "Rest a wide shelf on top. Let it stick out on both sides.",
      "Pon una repisa ancha arriba. Deja que sobresalga por los dos lados.",
      "Coloca una repisa ancha arriba. Deja que sobresalga por ambos lados.",
      "Pose une large tablette en haut. Fais-la dépasser des deux côtés.",
      "Leg ein breites Brett darauf. Lass es auf beiden Seiten überstehen.",
      "Metti sopra una mensola larga. Falla sporgere da entrambi i lati.",
      "Leg er een brede plank op. Laat hem aan beide kanten uitsteken.",
    ], ["M46 62 H32 Q24 62 24 48 Q24 34 32 34 H288 Q296 34 296 48 Q296 62 288 62 H274", pine]),

    turn("wideBase", [
      "Repeat the shelf shape below for a wide step.",
      "Repite la forma de la repisa abajo para hacer un escalón ancho.",
      "Repite la forma de la repisa abajo para hacer un escalón ancho.",
      "Reprends la forme de la tablette en bas pour faire une marche.",
      "Wiederhole die Form des Bretts unten als breite Stufe.",
      "Ripeti la forma della mensola in basso per fare un gradino largo.",
      "Herhaal de vorm van de plank onderaan voor een breed opstapje.",
    ], ["M46 231 H33 Q27 231 27 243 Q27 255 33 255 H287 Q293 255 293 243 Q293 231 287 231 H274", ginger]),

    turn("archWide", [
      "Start on the step. Make a tall arch in the middle for the fireplace.",
      "Empieza en el escalón. Haz un arco alto en el centro para la chimenea.",
      "Empieza en el escalón. Haz un arco alto en el centro para la chimenea.",
      "Pars de la marche. Trace une grande arche au centre pour la cheminée.",
      "Beginne auf der Stufe. Zeichne in der Mitte einen hohen Bogen für die Kaminöffnung.",
      "Parti dal gradino. Traccia un arco alto al centro per il camino.",
      "Begin op de opstap. Maak in het midden een hoge boog voor de haard.",
    ], ["M99 231 V170 C99 93 221 93 221 170 V231", blue]),

    turn("point", [
      "For a paper flame, sway up to a point and round the bottom.",
      "Para una llama de papel, sube en curva hasta una punta y redondea la base.",
      "Para una llama de papel, sube en curva hasta una punta y redondea la base.",
      "Pour une flamme en papier, ondule vers la pointe et arrondis le bas.",
      "Schwing für eine Papierflamme zu einer Spitze hoch. Runde sie unten ab.",
      "Per una fiamma di carta ondeggia fino alla punta e arrotonda la base.",
      "Teken een papieren vlam met een golvende punt en een ronde onderkant.",
    ], ["M124 196 C124 170 161 171 153 128 Q188 146 183 177 L198 163 C213 252 114 238 124 196Z", red, ink, 4]),

    turn("flame", [
      "Nest a smaller flame inside. Leave a border for a second colour.",
      "Agrega una llama más pequeña adentro. Deja un borde para otro color.",
      "Añade una llama más pequeña dentro. Deja un borde para otro color.",
      "Glisse une petite flamme dedans. Garde un bord pour une autre couleur.",
      "Zeichne eine kleinere Flamme hinein. Lass einen Rand für eine zweite Farbe.",
      "Disegna una fiamma più piccola dentro. Lascia un bordo per un secondo colore.",
      "Zet er een kleinere vlam in. Laat een rand voor een tweede kleur.",
    ], ["M162 170 C162 189 133 191 149 211 Q165 224 179 204 Q185 185 162 170Z", gold, ink, 3.5]),

    turn("sameHeight", [
      "Hang two little cuffs from the shelf, one on each side.",
      "Cuelga dos puños pequeños de la repisa, uno a cada lado.",
      "Cuelga dos puños pequeños de la repisa, uno a cada lado.",
      "Suspends deux petits revers à la tablette, un de chaque côté.",
      "Hänge zwei kleine Bündchen ans Brett, eins auf jeder Seite.",
      "Appendi due risvolti alla mensola, uno per lato.",
      "Hang twee kleine boordjes aan de plank, één aan elke kant.",
    ], ["M57 62 V83 H104 V62", snow, ink, 4], ["M216 62 V83 H263 V62", snow, ink, 4]),

    turn("return", [
      "Under the left cuff, drop down and bulge out a round stocking toe.",
      "Baja desde el puño izquierdo y haz una punta redonda para la media.",
      "Baja desde el puño izquierdo y redondea la puntera del calcetín.",
      "Pars du revers gauche, descends et arrondis le bout de la chaussette.",
      "Geh vom linken Bündchen nach unten und runde die Sockenspitze nach außen.",
      "Scendi dal risvolto sinistro e arrotonda la punta della calza.",
      "Ga vanaf het linkerboordje omlaag en laat de teen van de sok rond uitsteken.",
    ], ["M63 83 V116 Q63 151 104 127 C127 114 112 91 97 101 V83", red, ink, 4]),

    turn("air", [
      "Try the other stocking facing the first. Rehearse the turn in the air.",
      "Haz la otra media mirando hacia la primera. Ensaya la curva en el aire.",
      "Haz el otro calcetín mirando hacia el primero. Ensaya la curva en el aire.",
      "Tourne l’autre chaussette vers la première. Essaie la courbe en l’air.",
      "Lass die andere Socke zur ersten zeigen. Übe den Schwung in der Luft.",
      "Gira l’altra calza verso la prima. Prova la curva in aria.",
      "Laat de andere sok naar de eerste wijzen. Oefen de bocht in de lucht.",
    ], ["M257 83 V116 Q257 151 216 127 C193 114 208 91 223 101 V83", red, ink, 4]),

    turn("spacedLines", [
      "Space short rows of bricks beside the arch. You can skip these.",
      "Separa unas filas cortas de ladrillos a cada lado del arco. Puedes omitirlas.",
      "Deja espacio entre filas cortas de ladrillos junto al arco. Puedes saltártelas.",
      "Espace de petites rangées de briques près de l’arche. Tu peux les laisser de côté.",
      "Setz kurze Ziegelreihen neben den Bogen. Du kannst sie auch weglassen.",
      "Distanzia le file di mattoni ai lati dell’arco. Puoi anche saltarle.",
      "Zet korte rijen bakstenen naast de boog. Je mag ze ook weglaten.",
    ], line("M46 162 H99"), line("M46 196 H99"), line("M72 162 V196"),
       line("M221 162 H274"), line("M221 196 H274"), line("M248 162 V196")),

    turn("pattern", [
      "Decorate the shelf together. Take turns choosing the next shape.",
      "Decoren la repisa juntos. Túrnense para elegir la siguiente forma.",
      "Decorad la repisa juntos. Turnaos para elegir la siguiente forma.",
      "Décorez la tablette ensemble. Choisissez une forme chacun à votre tour.",
      "Schmückt das Brett zusammen. Wählt abwechselnd die nächste Form.",
      "Decorate insieme la mensola. Scegliete a turno la forma successiva.",
      "Versier samen de plank. Kies om de beurt de volgende vorm.",
    ], sparkle(95,48,10), dot(127,48,5,blush), sparkle(160,48,10), dot(193,48,5,blush), sparkle(225,48,10)),
  ],
}

// Let widths and spacing change together as the lights ripple across the sky.
const aurora = {
  id: "aurora",
  title: ["Northern lights", "Aurora boreal", "Aurora boreal", "Aurore boréale", "Nordlichter", "Aurora boreale", "Noorderlicht"],
  steps: [
    turn("wavy", [
      "Low on your paper, sweep over a snowy hill and into a dip.",
      "En la parte baja de la hoja, sube por una colina nevada y baja al valle.",
      "En la parte baja de la hoja, sube por una colina nevada y baja al valle.",
      "En bas de la feuille, monte sur une colline enneigée et redescends dans un creux.",
      "Schwing unten auf dem Blatt über einen Schneehügel in eine Mulde.",
      "In basso sul foglio sali su una collina innevata e scendi a valle.",
      "Ga onderaan je papier over een sneeuwheuvel en dan omlaag het dal in.",
    ], ["M25 218 Q96 192 160 218 Q229 242 295 218"]),

    turn("arch", [
      "Frame the night sky with one high arch between the ends.",
      "Une los extremos con un arco alto para enmarcar el cielo de noche.",
      "Une los extremos con un arco alto para enmarcar el cielo nocturno.",
      "Relie les bouts par un grand arc pour encadrer le ciel de nuit.",
      "Verbinde beide Enden mit einem hohen Bogen für den Nachthimmel.",
      "Unisci le estremità con un arco alto per incorniciare il cielo notturno.",
      "Verbind de uiteinden met een hoge boog om de nachtlucht.",
    ], joined("M25 218 C25 -46 295 -46 295 218", "Q229 242 160 218 Q96 192 25 218", blue)),

    turn("bottom", [
      "Close the snow underneath with a wide, shallow bowl shape.",
      "Cierra la nieve por debajo con una curva como un tazón ancho y bajo.",
      "Cierra la nieve por debajo con una curva como un cuenco ancho y bajo.",
      "Ferme la neige en dessous avec une courbe en forme de coupe large et basse.",
      "Schließe den Schnee unten mit einem Bogen wie eine flache Schale ab.",
      "Chiudi la neve sotto con una curva a forma di ciotola larga e bassa.",
      "Sluit de sneeuw onderaan met een boog in de vorm van een brede, lage kom.",
    ], joined("M25 218 Q160 295 295 218", "Q229 242 160 218 Q96 192 25 218", snow)),

    turn("bend", [
      "High inside the arch, send a wave of light up, down and up again.",
      "En lo alto del arco, dibuja una onda de luz que suba, baje y vuelva a subir.",
      "Dentro del arco, por arriba, dibuja una onda de luz que suba, baje y vuelva a subir.",
      "En haut sous l’arche, fais monter, descendre puis remonter une vague de lumière.",
      "Lass oben im Bogen eine Lichtwelle steigen, sinken und wieder steigen.",
      "In alto dentro l’arco fai salire, scendere e risalire un’onda di luce.",
      "Laat boven in de boog een lichtgolf stijgen, dalen en weer stijgen.",
    ], ["M51 111 C111 18 146 142 226 56"]),

    turn("ribbon", [
      "Follow it with a second wave. Vary the gap to make a twisting ribbon.",
      "Sigue la onda con otra. Varía la distancia para que la cinta parezca girar.",
      "Sigue la onda con otra. Cambia la separación para que la cinta parezca girar.",
      "Suis-la d’une deuxième vague. Varie l’écart pour donner l’impression que le ruban tourne.",
      "Folge mit einer zweiten Welle. Ändere den Abstand, damit das Band sich zu drehen scheint.",
      "Seguila con una seconda onda. Cambia la distanza per far sembrare che il nastro giri.",
      "Volg de golf met nog een golf. Wissel de afstand af zodat het lint lijkt te draaien.",
    ], joined("M51 111 C120 67 130 174 226 56", "C146 142 111 18 51 111", mint, 3.5)),

    turn("textureLine", [
      "Add short strokes across the ribbon, longer where it widens.",
      "Cruza la cinta con trazos cortos. Alárgalos donde la cinta se ensancha.",
      "Cruza la cinta con trazos cortos. Alárgalos donde la cinta se ensancha.",
      "Trace de petits traits en travers du ruban. Allonge-les où il s’élargit.",
      "Zieh kurze Striche quer über das Band. Mach sie an breiten Stellen länger.",
      "Traccia dei segni corti di traverso sul nastro. Allungali dove si allarga.",
      "Zet korte streepjes dwars over het lint. Maak ze langer waar het breder is.",
    ], line("M87 81 L86 94",3.5,lemon), line("M101 79 L100 94",3.5,lemon),
       line("M115 82 L114 98",3.5,lemon), line("M129 87 L128 105",3.5,lemon),
       line("M143 92 L142 109",3.5,lemon), line("M157 94 L156 109",3.5,lemon)),

    turn("triangle", [
      "Balance a tall triangular fir above the hill on the left.",
      "Coloca un abeto triangular alto sobre la colina de la izquierda.",
      "Coloca un abeto triangular alto sobre la colina de la izquierda.",
      "Pose un grand sapin triangulaire au-dessus de la colline de gauche.",
      "Zeichne links über dem Hügel eine hohe dreieckige Tanne.",
      "Metti un abete alto e triangolare sopra la collina di sinistra.",
      "Zet een hoge driehoekige den boven de heuvel links.",
    ], ["M54 186 L88 114 L122 186 Z", pine, ink, 4]),

    turn("secondLine", [
      "Plant its trunk between the middle of the triangle’s base and the snow.",
      "Traza el tronco desde el centro de la base del triángulo hasta la nieve.",
      "Traza el tronco desde el centro de la base del triángulo hasta la nieve.",
      "Trace le tronc du milieu de la base du triangle jusqu’à la neige.",
      "Zieh den Stamm von der Mitte der unteren Dreiecksseite bis zum Schnee.",
      "Traccia il tronco dal centro della base del triangolo fino alla neve.",
      "Teken de stam vanaf het midden van de onderkant van de driehoek tot aan de sneeuw.",
    ], ["M82 186 V205", ginger, ink, 3.5, "M82 205 V186 H94 V205Z"], line("M94 186 V205", 3.5)),

    turn("distance", [
      "Add a smaller fir nearby. See how it can look farther away.",
      "Agrega un abeto más pequeño al lado. Fíjate si parece más lejano.",
      "Añade un abeto más pequeño al lado. Fíjate si parece más lejano.",
      "Ajoute un plus petit sapin à côté. Semble-t-il plus loin ?",
      "Setz eine kleinere Tanne daneben. Scheint sie weiter weg zu sein?",
      "Aggiungi un abete più piccolo accanto. Sembra più lontano?",
      "Zet er een kleinere den naast. Lijkt die verder weg?",
    ], ["M132 192 L150 150 L168 192 Z", mint, ink, 4], line("M150 192 V214",5,ginger)),

    turn("pattern", [
      "Try a fir with zigzag edges in the dip. Which tree would you decorate?",
      "Prueba un abeto con bordes en zigzag en el valle. ¿Qué árbol decorarías?",
      "Prueba un abeto con bordes en zigzag en el valle. ¿Qué árbol decorarías?",
      "Essaie un sapin aux bords en zigzag dans le creux. Quel arbre décorerais-tu ?",
      "Probiere in der Mulde eine Tanne mit Zacken. Welchen Baum würdest du schmücken?",
      "Prova un abete con bordi a zigzag nella valle. Quale albero decoreresti?",
      "Probeer in het dal een den met zigzagranden. Welke boom zou je versieren?",
    ], ["M187 207 L208 169 H198 L226 113 L254 169 H244 L265 207 Z", pine, ink, 4],
       ["M219 207 V230", ginger, ink, 4, "M219 230 V207 H233 V230Z"], line("M233 207 V230", 4)),

    turn("stars", [
      "Take turns adding stars. Try a tiny dot for the most distant one.",
      "Túrnense para agregar estrellas. Prueba un punto diminuto para la más lejana.",
      "Turnaos para añadir estrellas. Prueba un punto diminuto para la más lejana.",
      "Ajoutez des étoiles à tour de rôle. Essaie un petit point pour la plus lointaine.",
      "Setzt abwechselnd Sterne. Probier für den fernsten einen winzigen Punkt.",
      "Aggiungete a turno delle stelle. Prova un puntino per quella più lontana.",
      "Voeg om de beurt sterren toe. Probeer een stipje voor de verste ster.",
    ], sparkle(140,51,14), sparkle(186,136,12), sparkle(247,102,10),
       dot(182,54,4,lemon,2), dot(116,133,3,snow,2), dot(267,159,3,snow,2)),
  ],
}

export default [cottage, globe, sleigh, bear, train, village, horse, robin, hearth, aurora]
