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
    turn("wall", [
      "Draw a wide rectangle for the walls in the lower half of the page.",
      "Dibuja un rectángulo ancho para las paredes en la mitad de abajo de la hoja.",
      "Dibuja un rectángulo ancho para las paredes en la mitad de abajo de la hoja.",
      "Trace un grand rectangle pour les murs dans la moitié basse de la feuille.",
      "Zeichne in der unteren Blatthälfte ein breites Rechteck für die Wände.",
      "Disegna un rettangolo largo per le pareti nella metà inferiore del foglio.",
      "Teken op de onderste helft van je papier een brede rechthoek voor de muren.",
    ], ["M62 138 H258 V237 Q258 244 249 244 H71 Q62 244 62 237 Z", toast]),

    turn("roofLeft", [
      "From the top left corner, slope up to a point above the middle.",
      "Desde la esquina de arriba a la izquierda, sube en diagonal hasta una punta sobre el centro.",
      "Desde la esquina de arriba a la izquierda, sube en diagonal hasta una punta sobre el centro.",
      "Du coin en haut à gauche, monte en biais vers une pointe au-dessus du milieu.",
      "Zieh von der linken oberen Ecke eine Linie schräg hoch bis über die Mitte.",
      "Dall’angolo in alto a sinistra sali in diagonale fino a una punta sopra il centro.",
      "Ga vanaf de linkerbovenhoek schuin omhoog naar een punt boven het midden.",
    ], ["M62 138 L160 55", toast, ink, 4.8, "M62 138 L160 55 L258 138Z"]),

    turn("roofRight", [
      "Slope down to the top right corner. Can you both see the triangle?",
      "Baja en diagonal hasta la esquina superior derecha. ¿Ven el triángulo?",
      "Baja en diagonal hasta la esquina superior derecha. ¿Veis el triángulo?",
      "Redescends jusqu’au coin supérieur droit. Voyez-vous le triangle ?",
      "Geh schräg hinunter zur rechten oberen Ecke. Seht ihr das Dreieck?",
      "Scendi in diagonale fino all’angolo in alto a destra. Vedete il triangolo?",
      "Ga schuin omlaag naar de rechterbovenhoek. Zien jullie de driehoek?",
    ], ["M160 55 L258 138"]),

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

    turn("sideWindow", [
      "Fit a small rectangle to the left of the door. Leave wall all around it.",
      "Dibuja una ventana rectangular a la izquierda de la puerta. Deja pared alrededor.",
      "Dibuja una ventana rectangular a la izquierda de la puerta. Deja pared alrededor.",
      "Dessine une fenêtre rectangulaire à gauche de la porte. Laisse du mur tout autour.",
      "Zeichne ein kleines Rechteck links neben die Tür. Lass rundherum etwas Wand frei.",
      "Disegna una finestra rettangolare a sinistra della porta. Lascia un po’ di parete intorno.",
      "Zet een klein rechthoekig raam links van de deur. Laat rondom wat muur vrij.",
    ], ["M81 161 H117 V199 H81 Z", gold, ink, 4]),

    turn("windowRight", [
      "Set another window on the right. Look across to line up the tops.",
      "Agrega otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "Añade otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "À droite, ajoute une fenêtre. Regarde si le haut des deux fenêtres est au même niveau.",
      "Setz rechts ein weiteres Fenster ein. Schau, ob beide oben gleich hoch sind.",
      "Aggiungi una finestra a destra. Guarda se iniziano alla stessa altezza.",
      "Zet rechts nog een raam. Kijk of de bovenkanten even hoog zitten.",
    ], ["M203 161 H239 V199 H203 Z", gold, ink, 4]),

    turn("pane", [
      "Draw a short line down each window. Stop at the bottom edge.",
      "Traza una línea vertical en cada ventana. Detente en el borde de abajo.",
      "Traza una línea vertical en cada ventana. Detente en el borde de abajo.",
      "Trace un trait vertical dans chaque fenêtre. Arrête-toi au bord du bas.",
      "Zieh in jedem Fenster einen kurzen Strich von oben bis zum unteren Rand.",
      "Traccia una linea verticale in ogni finestra. Fermati al bordo in basso.",
      "Trek in elk raam een kort lijntje omlaag. Stop bij de onderrand.",
    ], line("M99 161 V199"), line("M221 161 V199")),

    turn("littleCircle", [
      "Draw a round sweet above the door. Leave a little space around it.",
      "Dibuja un caramelo redondo sobre la puerta. Deja un poco de espacio alrededor.",
      "Dibuja un caramelo redondo sobre la puerta. Deja un poco de espacio alrededor.",
      "Dessine un bonbon rond au-dessus de la porte. Laisse un peu de place autour.",
      "Zeichne ein rundes Bonbon über die Tür. Lass ein wenig Platz darum.",
      "Disegna una caramella tonda sopra la porta. Lascia spazio intorno.",
      "Teken een rond snoepje boven de deur. Laat er wat ruimte omheen.",
    ], dot(160,108,20,snow,4)),

    turn("inner", [
      "Start at the top of the sweet. Follow the curve and spiral inwards.",
      "Empieza arriba del caramelo. Sigue la curva en espiral hacia adentro.",
      "Empieza en lo alto del caramelo. Sigue la curva en espiral hacia dentro.",
      "Pars du haut du bonbon. Suis la courbe et tourne en spirale vers le centre.",
      "Beginn oben am Bonbon. Folge dem Bogen und dreh eine Spirale nach innen.",
      "Parti dall’alto della caramella. Segui la curva a spirale verso il centro.",
      "Begin bovenaan het snoepje. Volg de bocht en draai naar binnen in een spiraal.",
    ], line("M160 88 C184 94 171 128 151 120 C138 113 145 95 156 98 C170 100 164 116 156 110", 4, red)),

    turn("pattern", [
      "Take turns inventing sweets for the icing. Try circles along both slopes.",
      "Túrnense para inventar dulces. Prueba con círculos a los dos lados del techo.",
      "Turnaos para inventar dulces. Prueba con círculos a los dos lados del tejado.",
      "Inventez des bonbons à tour de rôle. Essaie des ronds des deux côtés du toit.",
      "Denkt euch abwechselnd Süßigkeiten aus. Probier Kreise auf beiden Dachseiten.",
      "Inventate un dolcetto a turno. Prova con dei cerchi sui due lati del tetto.",
      "Bedenk om de beurt een snoepje. Probeer rondjes op beide kanten van het dak.",
    ], ...[[55,126],[88,99],[123,70],[160,39],[197,70],[232,99],[265,126]].map(([x,y], i) => dot(x,y,7,[red,pine,gold][i%3],3))),

    turn("doorHandle", [
      "Add a tiny round handle inside the door, a little way from its edge.",
      "Pon una manija redonda en la puerta, un poquito alejada del borde.",
      "Dibuja un pomo redondo en la puerta, un poco separado del borde.",
      "Ajoute une petite poignée ronde sur la porte, un peu à l’écart du bord.",
      "Setz einen kleinen runden Knauf auf die Tür, mit etwas Abstand zum Rand.",
      "Metti un pomello tondo sulla porta, un po’ distante dal bordo.",
      "Zet een rond knopje op de deur, een stukje van de rand.",
    ], dot(173,207,5,gold,3)),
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

    turn("lines", [
      "Draw a straight stripe along the foot of the stand. Leave a narrow gap below it.",
      "Traza una línea recta cerca de la base del soporte. Deja una franja delgada debajo.",
      "Traza una línea recta cerca de la base del soporte. Deja una franja delgada debajo.",
      "Trace une ligne droite au bas du socle. Garde une bande fine dessous.",
      "Zieh unten am Sockel eine gerade Linie. Lass darunter einen schmalen Streifen frei.",
      "Traccia una linea dritta in fondo alla base. Lascia una striscia sottile sotto.",
      "Trek onder aan de voet een rechte lijn. Laat eronder een smalle strook vrij.",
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

    turn("trunk", [
      "From the snow, draw two short lines up to the tree for its trunk.",
      "Desde la nieve, sube con dos líneas cortas hasta el árbol para formar el tronco.",
      "Desde la nieve, sube con dos líneas cortas hasta el árbol para formar el tronco.",
      "Pour le tronc, pars de la neige et monte jusqu’au sapin avec deux petits traits.",
      "Zieh für den Stamm zwei kurze Linien vom Schnee hinauf zum Baum.",
      "Dalla neve sali con due tratti corti fino all’albero per fare il tronco.",
      "Trek voor de stam twee korte lijntjes vanaf de sneeuw omhoog naar de boom.",
    ], ["M134 164 Q133 157 134 147", ginger, ink, 4, "M134 164 V147 H146 V167Z"], line("M146 167 Q147 157 146 147", 4)),

    turn("distance", [
      "Draw a smaller fir to the right. Which looks farther away?",
      "Dibuja un abeto más pequeño a la derecha. ¿Cuál parece más lejano?",
      "Dibuja un abeto más pequeño a la derecha. ¿Cuál parece más lejano?",
      "Dessine un plus petit sapin à droite. Lequel semble plus loin ?",
      "Zeichne rechts eine kleinere Tanne. Welche wirkt weiter weg?",
      "Disegna un abete più piccolo a destra. Quale sembra più lontano?",
      "Teken rechts een kleinere den. Welke lijkt verder weg?",
    ], ["M190 148 L212 100 L234 148 Z", mint, ink, 4], ["M208 177 V148 H216 V177", ginger, ink, 3.5]),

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
      "Take turns finding free spaces. Try a few snowy dots or leave the sky clear.",
      "Túrnense para buscar espacios. Prueba unos puntos de nieve o deja el cielo despejado.",
      "Turnaos para buscar huecos. Prueba unos puntos de nieve o deja el cielo despejado.",
      "À tour de rôle, cherchez des espaces vides. Essaie des points de neige ou laisse le ciel dégagé.",
      "Sucht abwechselnd freie Stellen. Tupfe Schnee hinein oder lass den Himmel frei.",
      "Cercate a turno spazi liberi. Prova qualche puntino di neve o lascia il cielo libero.",
      "Zoek om de beurt lege plekjes. Zet wat stipjes sneeuw of laat de lucht leeg.",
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
      "Under the sleigh, draw two short U shapes. Leave a wide gap between them.",
      "Debajo del trineo, traza dos letras U cortas y bien separadas.",
      "Debajo del trineo, traza dos letras U cortas y bien separadas.",
      "Sous le traîneau, dessine deux petits U bien espacés.",
      "Zeichne unter den Schlitten zwei kurze U mit viel Abstand.",
      "Sotto la slitta disegna due piccole U ben distanti.",
      "Teken twee korte U’s onder de slee. Laat er veel ruimte tussen.",
    ], ["M94 201 V226 H108 V201", ginger, ink, 4], ["M188 201 V226 H202 V201", ginger, ink, 4]),

    turn("bend", [
      "Glide under the supports and curl the runner up on the right.",
      "Pasa por debajo de los soportes y curva el patín hacia arriba a la derecha.",
      "Pasa por debajo de los soportes y curva el patín hacia arriba a la derecha.",
      "Passe sous les supports et relève le patin à droite.",
      "Gleite unter den Stützen hindurch und biege die Kufe rechts nach oben.",
      "Passa sotto i sostegni e curva il pattino verso l’alto a destra.",
      "Ga onder de steunen door en krul de slee rechts omhoog.",
    ], ["M48 226 H226 C251 226 261 214 260 199"]),

    turn("round", [
      "Curve round the tip of the runner. Come back along the bottom to your start.",
      "Rodea la punta del patín. Vuelve por abajo hasta donde empezaste.",
      "Rodea la punta del patín. Vuelve por abajo hasta donde empezaste.",
      "Arrondis le bout du patin. Reviens par le bas au point de départ.",
      "Runde die Spitze der Kufe ab. Kehre unten zum Anfang zurück.",
      "Arrotonda la punta del pattino. Torna al punto di partenza passando sotto.",
      "Rond de punt af. Ga onderlangs terug naar waar je begon.",
    ], joined("M260 199 C258 172 301 177 291 210 Q282 242 235 242 H48 Q32 234 48 226", "H226 C251 226 261 214 260 199", gold)),

    turn("hiddenPart", [
      "Tuck a tall present behind the rim. Stop both sides at the rim.",
      "Esconde parte de un regalo alto detrás del borde. Detén los lados al llegar a la franja.",
      "Esconde parte de un regalo alto tras el borde. Para los lados al llegar a la franja.",
      "Glisse un grand cadeau derrière le bord. Arrête chaque côté à la bande.",
      "Versteck ein hohes Paket hinter dem Rand. Lass die Seiten am Streifen enden.",
      "Infila un regalo alto dietro il bordo. Ferma i due lati alla striscia.",
      "Stop een hoog cadeau achter de rand. Laat elke kant stoppen bij de strook.",
    ], joined("M108 135 V61 H183 V149", "Q134 154 108 135", pine)),

    turn("parallel", [
      "Run two ribbon lines straight down the middle of the present.",
      "Traza dos líneas rectas por el centro del regalo para la cinta.",
      "Traza dos líneas rectas por el centro del regalo para la cinta.",
      "Pour le ruban, trace deux traits droits au milieu du cadeau.",
      "Zieh für das Band zwei gerade Linien in der Mitte des Pakets nach unten.",
      "Per il nastro traccia due linee dritte al centro del regalo.",
      "Trek voor het lint twee rechte lijnen omlaag door het midden van het pak.",
    ], ["M138 61 V146", gold, ink, 3.5, "M138 146 V61 H153 V150Z"], line("M153 61 V150", 3.5)),

    turn("littleCircle", [
      "Put a small round knot on top of the present, just above the ribbon.",
      "Pon un nudo redondo pequeño encima del regalo, justo sobre la cinta.",
      "Pon un nudo redondo pequeño encima del regalo, justo sobre la cinta.",
      "Pose un petit nœud rond en haut du cadeau, juste au-dessus du ruban.",
      "Setz direkt über das Band einen kleinen runden Knoten auf das Paket.",
      "Metti un piccolo nodo tondo sul regalo, proprio sopra il nastro.",
      "Zet boven op het cadeau een klein rond knoopje, recht boven het lint.",
    ], dot(146,54,7,gold,3.5)),

    turn("loops", [
      "Curve a loop out from the knot and back. Try a second one on the other side.",
      "Saca una lazada del nudo y vuelve a él. Prueba otra del otro lado.",
      "Haz una lazada desde el nudo y vuelve a él. Prueba otra al otro lado.",
      "Pars du nœud, fais une boucle et reviens. Essaie une autre boucle de l’autre côté.",
      "Zieh vom Knoten eine Schlaufe und komm zurück. Probiere eine zweite auf der anderen Seite.",
      "Dal nodo disegna un anello e torna al nodo. Provane un altro dall’altro lato.",
      "Maak vanaf de knoop een lus en ga terug. Probeer er nog een aan de andere kant.",
    ], ["M139 56 C91 59 115 3 141 49", gold, ink, 4], ["M151 49 C176 -1 211 55 153 56", gold, ink, 4]),

    turn("smallInside", [
      "Fit a smaller gift inside the sleigh on the right. Draw two lines for its ribbon.",
      "Coloca un regalo más pequeño a la derecha del trineo. Haz dos líneas para la cinta.",
      "Coloca un regalo más pequeño a la derecha del trineo. Haz dos líneas para la cinta.",
      "Glisse un cadeau plus petit à droite dans le traîneau. Trace deux traits pour son ruban.",
      "Setz rechts ein kleineres Paket in den Schlitten. Zieh zwei Linien für das Band.",
      "Metti un regalo più piccolo a destra nella slitta. Traccia due linee per il nastro.",
      "Zet rechts een kleiner pakje in de slee. Trek twee lijnen voor het lint.",
    ], joined("M191 147 L188 93 L236 86 L242 127", "Q227 140 191 147", ice, 4), ["M204 91 L207 144", red, ink, 3.5, "M207 144 L204 91 L216 89 L219 139Z"], line("M216 89 L219 139", 3.5)),

    turn("pattern", [
      "Each of you can invent a pattern on the sleigh. Try a star and three dots.",
      "Inventen un diseño para cada trineo. Prueba una estrella y tres puntos.",
      "Inventad un dibujo para cada trineo. Prueba una estrella y tres puntos.",
      "Inventez chacun un motif sur le traîneau. Essaie une étoile et trois points.",
      "Erfindet je ein Muster für euren Schlitten. Probier einen Stern und drei Punkte.",
      "Inventate un motivo per ogni slitta. Prova una stella e tre puntini.",
      "Bedenk elk een patroon voor de slee. Probeer een ster en drie stippen.",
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

    turn("firstEye", [
      "Place one little eye above and to the left of the muzzle.",
      "Coloca un ojo pequeño arriba y a la izquierda del hocico.",
      "Coloca un ojo pequeño arriba y a la izquierda del hocico.",
      "Place un petit œil au-dessus du museau, à gauche.",
      "Setz ein kleines Auge links oberhalb der Schnauze.",
      "Metti un occhietto in alto a sinistra del muso.",
      "Zet links boven de snuit een klein oogje.",
    ], dot(119,83,5)),

    turn("secondEye", [
      "Look across to the right for the other eye. Leave a space between them.",
      "Mira hacia la derecha para colocar el otro ojo. Deja espacio entre los dos.",
      "Mira hacia la derecha para colocar el otro ojo. Deja espacio entre los dos.",
      "Regarde à droite pour placer le deuxième œil. Garde de la place entre les yeux.",
      "Schau nach rechts zum zweiten Auge. Lass Platz zwischen den Augen.",
      "Guarda a destra per il secondo occhio. Lascia spazio tra gli occhi.",
      "Kijk naar rechts voor het andere oog. Laat ruimte tussen de ogen.",
    ], dot(201,83,5)),

    turn("nose", [
      "Round the corners of a little upside-down triangle for the nose.",
      "Redondea las esquinas de un triángulo pequeño al revés para la nariz.",
      "Redondea las esquinas de un triángulo pequeño del revés para la nariz.",
      "Pour le nez, arrondis les coins d’un petit triangle à l’envers.",
      "Runde für die Nase die Ecken eines kleinen umgedrehten Dreiecks ab.",
      "Per il naso arrotonda gli angoli di un triangolino capovolto.",
      "Rond de hoekjes van een omgekeerd driehoekje af voor de neus.",
    ], ["M150 102 Q147 97 160 97 Q173 97 170 102 Q160 120 150 102Z", ink, ink, 3]),

    turn("smileSoft", [
      "Try a little smile under the nose, or leave it out. Copy your bears’ faces together.",
      "Prueba una sonrisa bajo la nariz o déjala fuera. Imiten las caras de sus osos.",
      "Prueba una sonrisa bajo la nariz o déjala fuera. Imitad las caras de vuestros osos.",
      "Tu peux ajouter un sourire sous le nez ou le laisser de côté. Imitez vos ours.",
      "Du kannst unter der Nase ein Lächeln ergänzen oder es weglassen. Macht eure Bären nach.",
      "Puoi fare un sorriso sotto il naso oppure no. Imitate le facce dei vostri orsi.",
      "Je mag een lachje onder de neus tekenen of weglaten. Doe samen jullie beren na.",
    ], line("M146 117 Q160 131 174 117")),

    turn("body", [
      "Start at one cheek. Curve down and across for a jumper wider than the head.",
      "Empieza en una mejilla. Baja en curva y cruza para hacer un suéter más ancho que la cabeza.",
      "Empieza en una mejilla. Baja en curva y cruza para hacer un jersey más ancho que la cabeza.",
      "Pars d’une joue. Descends en courbe, puis dessine un pull plus large que la tête.",
      "Fang an einer Wange an. Zieh einen Bogen hinunter und mach den Pulli breiter als den Kopf.",
      "Parti da una guancia. Scendi in curva e disegna un maglione più largo della testa.",
      "Begin bij een wang. Buig omlaag en teken een trui die breder is dan de kop.",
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

    turn("lines", [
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
    turn("trainBase", [
      "Draw a long rectangle low on the page. Leave room for two wheels below.",
      "Traza un rectángulo largo en la parte baja de la hoja. Deja espacio para dos ruedas debajo.",
      "Traza un rectángulo largo en la parte baja de la hoja. Deja sitio para dos ruedas debajo.",
      "Trace un long rectangle en bas de la feuille. Laisse de la place pour deux roues dessous.",
      "Zeichne unten ein langes Rechteck. Lass darunter Platz für zwei Räder.",
      "Disegna un rettangolo lungo in basso. Lascia spazio sotto per due ruote.",
      "Teken laag op het papier een lange rechthoek. Laat eronder ruimte voor twee wielen.",
    ], ["M46 162 H274 Q283 162 283 174 Q283 186 274 186 H46 Q37 186 37 174 Q37 162 46 162Z", gold]),

    turn("trainCab", [
      "Build a tall cab on the left. Stop halfway down its right side.",
      "Dibuja una cabina alta a la izquierda. Detente a mitad del lado derecho.",
      "Dibuja una cabina alta a la izquierda. Detente a mitad del lado derecho.",
      "Dessine une cabine haute à gauche. Arrête-toi à mi-hauteur du côté droit.",
      "Zeichne links das hohe Führerhaus. Halte rechts auf halber Höhe an.",
      "Disegna una cabina alta a sinistra. Fermati a metà del lato destro.",
      "Teken links een hoge cabine. Stop halverwege de rechterkant.",
    ], joined("M52 162 V59 H145 V104", "L200 162", red)),

    turn("trainBoiler", [
      "Fit a long oval on the base. Let it cover the open corner of the cab.",
      "Dibuja un óvalo largo sobre la base. Cubre la esquina abierta de la cabina.",
      "Dibuja un óvalo largo sobre la base. Cubre la esquina abierta de la cabina.",
      "Pose un long ovale sur la base. Couvre le coin ouvert de la cabine.",
      "Setz ein langes Oval auf den Boden. Es verdeckt die offene Ecke des Führerhauses.",
      "Disegna un ovale lungo sulla base. Copri l’angolo aperto della cabina.",
      "Zet een lang ovaal op de bodem. Laat het de open hoek van de cabine bedekken.",
    ], oval(200,128,76,34,pine,4.8)),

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
      "Draw a little rectangle high in the cab. Leave space all round.",
      "Dibuja un rectángulo pequeño en lo alto de la cabina. Deja espacio alrededor.",
      "Dibuja un rectángulo pequeño en lo alto de la cabina. Deja espacio alrededor.",
      "Trace un petit rectangle en haut de la cabine. Laisse de la place autour.",
      "Zeichne oben ins Führerhaus ein kleines Rechteck. Lass ringsum Platz.",
      "Disegna un rettangolino nella parte alta della cabina. Lascia spazio intorno.",
      "Teken een kleine rechthoek hoog in de cabine. Laat rondom ruimte vrij.",
    ], ["M69 67 H111 V90 H69 Z", ice, ink, 4]),

    turn("trainChimney", [
      "Stand a tall, narrow chimney on top of the oval.",
      "Levanta una chimenea alta y estrecha sobre el óvalo.",
      "Levanta una chimenea alta y estrecha sobre el óvalo.",
      "Dresse une cheminée haute et fine sur l’ovale.",
      "Stell einen hohen, schmalen Schornstein auf das Oval.",
      "Sull’ovale disegna un fumaiolo alto e stretto.",
      "Zet een lange, smalle schoorsteen op het ovaal.",
    ], ["M204 94 V39 H236 V98", red]),

    turn("trainFirstWheel", [
      "Draw the front wheel on the right. Let its top touch the base.",
      "Dibuja la rueda delantera a la derecha. Haz que toque la base por arriba.",
      "Dibuja la rueda delantera a la derecha. Haz que toque la base por arriba.",
      "Dessine la roue avant à droite. Le haut touche la base.",
      "Zeichne rechts das Vorderrad. Oben berührt es den Boden der Lok.",
      "Disegna la ruota davanti a destra. La parte alta tocca la base.",
      "Teken rechts het voorwiel. Laat de bovenkant de bodem raken.",
    ], dot(221,218,32,red,4.8)),

    turn("trainSecondWheel", [
      "Add the back wheel below the cab. Look across to line up the bottoms.",
      "Agrega la otra rueda bajo la cabina. Compara la altura de los bordes de abajo.",
      "Añade la otra rueda bajo la cabina. Compara la altura de los bordes de abajo.",
      "Ajoute l’autre roue sous la cabine. Regarde si le bas des roues est au même niveau.",
      "Zeichne das Hinterrad unter das Führerhaus. Schau, ob beide Räder unten gleich hoch sind.",
      "Disegna l’altra ruota sotto la cabina. Confronta l’altezza dei bordi in basso.",
      "Zet het achterwiel onder de cabine. Kijk of de onderkanten op dezelfde hoogte zitten.",
    ], dot(99,218,32,red,4.8)),

    turn("trainHub", [
      "Find the centre of the front wheel. Draw a much smaller circle there.",
      "Busca el centro de la rueda delantera. Dibuja allí un círculo mucho más pequeño.",
      "Busca el centro de la rueda delantera. Dibuja allí un círculo mucho más pequeño.",
      "Repère le centre de la roue avant. Trace un cercle bien plus petit à cet endroit.",
      "Such die Mitte des Vorderrads. Zeichne dort einen viel kleineren Kreis.",
      "Trova il centro della ruota anteriore. Disegna lì un cerchio molto più piccolo.",
      "Zoek het midden van het voorwiel. Teken daar een veel kleinere cirkel.",
    ], dot(221,218,13,gold,4)),

    turn("trainBackHub", [
      "Repeat the small circle in the middle of the back wheel.",
      "Repite el círculo pequeño en el centro de la rueda trasera.",
      "Repite el círculo pequeño en el centro de la rueda trasera.",
      "Refais le petit cercle au milieu de la roue arrière.",
      "Zeichne auch in die Mitte des Hinterrads einen kleinen Kreis.",
      "Ripeti il cerchietto al centro della ruota posteriore.",
      "Herhaal het rondje midden in het achterwiel.",
    ], dot(99,218,13,gold,4)),

    turn("trainRail", [
      "Glide one rail under the wheels. Where do they touch?",
      "Traza un riel debajo de las ruedas. ¿Dónde se tocan?",
      "Traza un raíl bajo las ruedas. ¿Dónde se tocan?",
      "Glisse un rail sous les roues. Où se touchent-ils ?",
      "Zieh eine Schiene unter den Rädern entlang. Wo berühren sie sich?",
      "Traccia un binario sotto le ruote. Dove si toccano?",
      "Trek een spoor onder de wielen. Waar raken ze elkaar?",
    ], line("M25 250 H295",5)),

    turn("littleDetails", [
      "Choose a tiny Christmas detail together. Try a star in the oval.",
      "Elijan un detalle navideño pequeño. Prueba una estrella dentro del óvalo.",
      "Elegid un detalle navideño pequeño. Prueba una estrella dentro del óvalo.",
      "Choisissez un petit détail de Noël. Essaie une étoile dans l’ovale.",
      "Wählt ein kleines Weihnachtsmotiv. Probiere einen Stern im Oval.",
      "Scegliete un piccolo simbolo di Natale. Prova una stella nell’ovale.",
      "Kies samen een klein kerstfiguurtje. Probeer een ster in het ovaal.",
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

    turn("roofLeft", [
      "From the top left corner, slope up to a point above the middle.",
      "Desde la esquina de arriba a la izquierda, sube en diagonal hasta una punta sobre el centro.",
      "Desde la esquina de arriba a la izquierda, sube en diagonal hasta una punta sobre el centro.",
      "Du coin en haut à gauche, monte en biais vers une pointe au-dessus du milieu.",
      "Zieh von der linken oberen Ecke eine Linie schräg hoch bis über die Mitte.",
      "Dall’angolo in alto a sinistra sali in diagonale fino a una punta sopra il centro.",
      "Ga vanaf de linkerbovenhoek schuin omhoog naar een punt boven het midden.",
    ], ["M40 133 L92 68", snow, ink, 4.8, "M40 133 L92 68 L145 133Z"]),

    turn("roofRight", [
      "Slope down to the top right corner. Can you both see the triangle?",
      "Baja en diagonal hasta la esquina superior derecha. ¿Ven el triángulo?",
      "Baja en diagonal hasta la esquina superior derecha. ¿Veis el triángulo?",
      "Redescends jusqu’au coin supérieur droit. Voyez-vous le triangle ?",
      "Geh schräg hinunter zur rechten oberen Ecke. Seht ihr das Dreieck?",
      "Scendi in diagonale fino all’angolo in alto a destra. Vedete il triangolo?",
      "Ga schuin omlaag naar de rechterbovenhoek. Zien jullie de driehoek?",
    ], ["M92 68 L145 133"]),

    turn("houseDoor", [
      "Stand a narrow rectangle on the bottom edge. Save space for windows.",
      "Apoya un rectángulo estrecho en el borde de abajo. Deja espacio para las ventanas.",
      "Apoya un rectángulo estrecho en el borde de abajo. Deja sitio para las ventanas.",
      "Pose un rectangle étroit sur le bord du bas. Garde de la place pour les fenêtres.",
      "Stell ein schmales Rechteck auf die Unterkante. Lass Platz für die Fenster.",
      "Appoggia un rettangolo stretto sul bordo in basso. Lascia spazio per le finestre.",
      "Zet een smalle rechthoek op de onderrand. Laat ruimte voor de ramen.",
    ], ["M79 206 V160 H105 V206", pine, ink, 4]),

    turn("sideWindow", [
      "Fit a small rectangle to the left of the door. Leave wall all around it.",
      "Dibuja una ventana rectangular a la izquierda de la puerta. Deja pared alrededor.",
      "Dibuja una ventana rectangular a la izquierda de la puerta. Deja pared alrededor.",
      "Dessine une fenêtre rectangulaire à gauche de la porte. Laisse du mur tout autour.",
      "Zeichne ein kleines Rechteck links neben die Tür. Lass rundherum etwas Wand frei.",
      "Disegna una finestra rettangolare a sinistra della porta. Lascia un po’ di parete intorno.",
      "Zet een klein rechthoekig raam links van de deur. Laat rondom wat muur vrij.",
    ], ["M50 154 H69 V177 H50 Z", gold, ink, 3.5]),

    turn("windowRight", [
      "Set another window on the right. Look across to line up the tops.",
      "Agrega otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "Añade otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "À droite, ajoute une fenêtre. Regarde si le haut des deux fenêtres est au même niveau.",
      "Setz rechts ein weiteres Fenster ein. Schau, ob beide oben gleich hoch sind.",
      "Aggiungi una finestra a destra. Guarda se iniziano alla stessa altezza.",
      "Zet rechts nog een raam. Kijk of de bovenkanten even hoog zitten.",
    ], ["M115 154 H134 V177 H115 Z", gold, ink, 3.5]),

    turn("pathLeft", [
      "From the left foot of the door, curve down and out towards you.",
      "Desde la esquina inferior izquierda de la puerta, baja en curva hacia afuera.",
      "Desde la esquina inferior izquierda de la puerta, baja en curva hacia fuera.",
      "Pars du bas de la porte à gauche. Descends en courbe vers l’extérieur.",
      "Zieh von der linken unteren Türecke einen Bogen nach unten und außen.",
      "Dall’angolo in basso a sinistra della porta scendi in curva verso l’esterno.",
      "Ga vanaf de linkeronderhoek van de deur in een bocht omlaag naar buiten.",
    ], line("M79 206 Q84 226 46 256",4)),

    turn("pathRight", [
      "Start at the other corner. Let the path grow wider as it comes closer.",
      "Empieza en la otra esquina. Ensancha el camino a medida que se acerca.",
      "Empieza en la otra esquina. Ensancha el camino a medida que se acerca.",
      "Pars de l’autre coin. Élargis le chemin en venant vers toi.",
      "Beginne an der anderen Ecke. Lass den Weg zu dir hin breiter werden.",
      "Parti dall’altro angolo. Allarga il sentiero man mano che si avvicina.",
      "Begin bij de andere hoek. Maak het pad naar je toe steeds breder.",
    ], line("M105 206 Q115 225 148 256",4)),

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
      "Take turns dotting distant lights in the sky. Even one little star is enough.",
      "Túrnense para poner puntos de luz en el cielo. Una sola estrella basta.",
      "Turnaos para poner puntos de luz en el cielo. Con una estrella basta.",
      "À tour de rôle, ajoutez des points de lumière dans le ciel. Une seule étoile suffit.",
      "Tupft abwechselnd Lichtpunkte an den Himmel. Ein einziger Stern reicht.",
      "Aggiungete a turno puntini di luce in cielo. Basta anche una stella.",
      "Zet om de beurt lichtstipjes aan de hemel. Eén ster is al genoeg.",
    ], dot(54,48,5,gold), sparkle(148,39,18), dot(213,56,4,gold)),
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

    turn("legs", [
      "Slant the front leg left, along the rocker and back up to the tummy.",
      "Inclina la pata delantera a la izquierda. Sigue la base y vuelve a subir hasta la barriga.",
      "Inclina la pata delantera a la izquierda. Sigue la base y vuelve a subir hasta la barriga.",
      "Baisse la patte avant vers la gauche, longe la bascule et remonte jusqu’au ventre.",
      "Zieh das Vorderbein schräg nach links, kurz an der Kufe entlang und zurück zum Bauch.",
      "Inclina la zampa davanti a sinistra. Segui il dondolo e risali alla pancia.",
      "Ga voor het voorbeen schuin naar links, langs de boog en terug naar de buik.",
    ], ["M102 171 L74 223 Q86 230 103 230 L129 177", toast]),

    turn("spread", [
      "Slant the back leg right. The gap between the feet gets wider.",
      "Inclina la pata trasera a la derecha para separar más los cascos.",
      "Inclina la pata trasera a la derecha para separar más los cascos.",
      "Penche la patte arrière à droite. L’espace entre les sabots s’élargit.",
      "Neige das Hinterbein nach rechts. So stehen die Hufe weiter auseinander.",
      "Inclina la zampa dietro a destra. Così gli zoccoli sono più distanti.",
      "Laat het achterbeen naar rechts leunen. Zo staan de hoeven verder uit elkaar.",
    ], ["M181 177 L209 232 Q224 231 238 225 L208 171", toast]),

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
      "Above the left end of the oval, curve a long nose out to the left.",
      "Sobre el extremo izquierdo del óvalo, curva un hocico largo hacia la izquierda.",
      "Sobre el extremo izquierdo del óvalo, curva un hocico largo hacia la izquierda.",
      "Au-dessus du bout gauche de l’ovale, arrondis un long museau vers la gauche.",
      "Runde über dem linken Ende des Ovals eine lange Schnauze nach links ab.",
      "Sopra l’estremità sinistra dell’ovale arrotonda un muso lungo verso sinistra.",
      "Teken boven de linkerkant van het ovaal een lange ronde snuit naar links.",
    ], ["M103 83 L72 103 C47 120 25 92 46 73 L84 42", toast]),

    turn("point", [
      "Go up from the top of the nose to a pointed ear and back down.",
      "Desde la parte alta del hocico, sube hasta la punta de la oreja y vuelve a bajar.",
      "Desde la parte alta del hocico, sube hasta la punta de la oreja y vuelve a bajar.",
      "En haut du museau, monte jusqu’à la pointe de l’oreille, puis redescends.",
      "Geh oben von der Schnauze zur Ohrspitze hoch und wieder hinunter.",
      "Dalla parte alta del muso sali alla punta dell’orecchio e ridiscendi.",
      "Ga van boven op de snuit omhoog naar een puntig oor en weer omlaag.",
    ], ["M84 42 L88 18 Q107 22 109 42", toast]),

    turn("bend", [
      "Bend down from the ear to the body. Join the chin to the body too.",
      "Baja en curva desde la oreja hasta el cuerpo. Une también la barbilla al cuerpo.",
      "Baja en curva desde la oreja hasta el cuerpo. Une también la barbilla al cuerpo.",
      "Descends en courbe de l’oreille au corps. Relie aussi le menton au corps.",
      "Zieh vom Ohr einen Bogen zum Körper. Verbinde auch das Kinn mit dem Körper.",
      "Scendi in curva dall’orecchio al corpo. Unisci anche il mento al corpo.",
      "Buig van het oor naar het lijf. Verbind ook de kin met het lijf.",
    ], joined("M109 42 C134 49 142 78 147 107", "Q115 106 93 119 Q107 101 103 83 L84 42", toast), line("M103 83 Q107 101 93 119",4.8)),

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

    turn("bottom", [
      "Curve down from the back and up again to make a saddle.",
      "Desde el lomo, baja en curva y vuelve a subir para hacer la silla de montar.",
      "Desde el lomo, baja en curva y vuelve a subir para hacer la silla de montar.",
      "Pars du dos, descends en courbe et remonte pour la selle.",
      "Zieh vom Rücken einen Bogen nach unten und wieder hoch für den Sattel.",
      "Dal dorso scendi in curva e risali per fare la sella.",
      "Buig vanaf de rug omlaag en weer omhoog voor het zadel.",
    ], joined("M125 109 C122 184 202 183 197 112", "Q165 103 125 109", pine, 4)),

    turn("pattern", [
      "Each of you can invent a Christmas pattern for the saddle. Try a star.",
      "Inventen un diseño navideño para la silla de montar. Prueba una estrella.",
      "Inventad un motivo navideño para la silla de montar. Prueba una estrella.",
      "Inventez chacun un motif de Noël pour la selle. Essaie une étoile.",
      "Denkt euch je ein Weihnachtsmuster für den Sattel aus. Probier einen Stern.",
      "Inventate un motivo natalizio per la sella. Prova una stella.",
      "Bedenk elk een kerstpatroon voor het zadel. Probeer een ster.",
    ], sparkle(161,132,15)),
  ],
}

// Use a field of colour and a few feather marks to make a robin.
const robin = {
  id: "robin",
  title: ["Robin on holly", "Petirrojo en el acebo", "Petirrojo en el acebo", "Rouge-gorge sur le houx", "Rotkehlchen auf Stechpalme", "Pettirosso sull’agrifoglio", "Roodborstje op hulst"],
  steps: [
    turn("branchTop", [
      "Start low on the left. Sweep the branch gently up to the right.",
      "Empieza abajo a la izquierda. Traza la rama subiendo un poco hacia la derecha.",
      "Empieza abajo a la izquierda. Traza la rama subiendo un poco hacia la derecha.",
      "Pars en bas à gauche. Fais monter la branche doucement vers la droite.",
      "Fang links unten an. Lass den Ast nach rechts leicht ansteigen.",
      "Parti in basso a sinistra. Fai salire il ramo leggermente verso destra.",
      "Begin linksonder. Laat de tak een beetje oplopen naar rechts.",
    ], ["M37 215 Q149 201 284 195"]),

    turn("perch", [
      "Repeat the slope underneath. Join the ends to give your branch thickness.",
      "Repite la curva debajo. Une los extremos para darle grosor a la rama.",
      "Repite la curva debajo. Une los extremos para darle grosor a la rama.",
      "Suis la pente en dessous. Relie les bouts pour donner de l’épaisseur à la branche.",
      "Folge der Schräge darunter. Verbinde die Enden, damit der Ast dicker wird.",
      "Ripeti la pendenza sotto. Unisci le estremità per dare spessore al ramo.",
      "Volg de schuine lijn eronder. Verbind de uiteinden om de tak dikker te maken.",
    ], joined("M37 215 L38 232 Q148 213 276 204 L284 195", "Q149 201 37 215", ginger, 4)),

    turn("birdBody", [
      "Above the branch, curve a tilted oval. Leave a gap at the top right for the head.",
      "Sobre la rama, dibuja un óvalo inclinado. Deja una abertura arriba a la derecha para la cabeza.",
      "Sobre la rama, dibuja un óvalo inclinado. Deja una abertura arriba a la derecha para la cabeza.",
      "Au-dessus de la branche, trace un ovale penché. Laisse un espace en haut à droite pour la tête.",
      "Zeichne über dem Ast ein schräges Oval. Lass oben rechts eine Lücke für den Kopf.",
      "Sopra il ramo traccia un ovale inclinato. Lascia un’apertura in alto a destra per la testa.",
      "Teken boven de tak een schuin ovaal. Laat rechtsboven een opening voor de kop.",
    ], ["M149 60 C100 60 49 134 109 167 C156 193 236 169 240 92", toast]),

    turn("birdHead", [
      "Round a smaller head over the gap. Leave a tiny opening on the right for a beak.",
      "Haz una cabeza redonda más pequeña en la abertura. Deja un huequito a la derecha para el pico.",
      "Dibuja una cabeza redonda más pequeña en la abertura. Deja un hueco a la derecha para el pico.",
      "Arrondis une tête plus petite dans l’espace libre. Laisse une ouverture à droite pour le bec.",
      "Setz einen kleineren runden Kopf in die Lücke. Lass rechts Platz für den Schnabel.",
      "Nello spazio libero arrotonda una testa più piccola. Lascia a destra un’apertura per il becco.",
      "Teken een kleinere ronde kop boven de opening. Laat rechts een gaatje voor de snavel.",
    ], joined("M149 60 C162 9 235 10 247 59", "L245 83 L240 92", toast), line("M245 83 Q243 88 240 92",4.8)),

    turn("beak", [
      "From the gap, go right to a point and back to the head for a little beak.",
      "Desde la abertura, ve a una punta a la derecha y vuelve a la cabeza para formar el pico.",
      "Desde la abertura, ve a una punta a la derecha y vuelve a la cabeza para formar el pico.",
      "Pars de l’ouverture, va en pointe à droite et reviens vers la tête pour faire le bec.",
      "Geh von der Lücke nach rechts zur Spitze und zurück zum Kopf. Das ist der Schnabel.",
      "Dall’apertura vai verso destra fino alla punta del becco e torna alla testa.",
      "Ga vanaf de opening naar een punt rechts en terug naar de kop voor de snavel.",
    ], ["M247 59 L280 76 L245 83", gold]),

    turn("birdEye", [
      "Above and behind the beak, place one dark eye.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Place un œil foncé un peu au-dessus et en arrière du bec.",
      "Setz das dunkle Auge etwas höher und weiter hinten als den Schnabel.",
      "Metti un occhio scuro un po’ più in alto e dietro al becco.",
      "Zet een donker oog iets boven en achter de snavel.",
    ], dot(213,57,7,ink)),

    turn("wing", [
      "Inside the body, curve a leaf-shaped wing. Aim the tip down to the left.",
      "Dentro del cuerpo dibuja un ala en forma de hoja. La punta va hacia abajo a la izquierda.",
      "Dentro del cuerpo dibuja un ala en forma de hoja. La punta va hacia abajo a la izquierda.",
      "Dans le corps, dessine une aile en forme de feuille. Dirige la pointe en bas à gauche.",
      "Zeichne in den Körper einen Flügel wie ein Blatt. Lass die Spitze nach links unten zeigen.",
      "Dentro il corpo disegna un’ala a forma di foglia. Punta in basso a sinistra.",
      "Teken in het lijf een vleugel als een blad. Laat de punt naar linksonder wijzen.",
    ], ["M98 138 C106 72 170 62 169 104 Q168 146 98 138Z", ginger, ink, 4]),

    turn("feather", [
      "For a feather, try one light curve inside the wing, towards the tip.",
      "Para una pluma, prueba una curva suave dentro del ala, hacia la punta.",
      "Para una pluma, prueba una curva suave dentro del ala, hacia la punta.",
      "Pour une plume, essaie une courbe légère dans l’aile, vers la pointe.",
      "Für eine Feder zieh im Flügel einen leichten Bogen zur Spitze.",
      "Per una piuma prova una curva leggera dentro l’ala, verso la punta.",
      "Probeer voor een veer een licht boogje in de vleugel, richting de punt.",
    ], line("M150 103 Q144 120 119 123",4,gold)),

    turn("birdTail", [
      "Sweep a long tail down to the left. Stop where the body hides it.",
      "Traza una cola larga hacia abajo a la izquierda. Detente donde el cuerpo la tapa.",
      "Traza una cola larga hacia abajo a la izquierda. Detente donde el cuerpo la tapa.",
      "Trace une longue queue vers le bas à gauche. Arrête-toi là où le corps la cache.",
      "Schwing den Schwanz nach links unten. Hör dort auf, wo der Körper ihn verdeckt.",
      "Traccia una coda lunga verso il basso a sinistra. Fermati dove la copre il corpo.",
      "Buig de lange staart naar linksonder. Stop waar het lijf ervoor zit.",
    ], ["M82 115 Q53 134 25 173 Q51 178 94 156", ginger]),

    turn("birdLegs", [
      "Bring one short, thin leg down from the belly to the branch.",
      "Baja una pata corta y delgada desde la barriga hasta la rama.",
      "Baja una pata corta y delgada desde la barriga hasta la rama.",
      "Fais descendre une patte courte et fine du ventre jusqu’à la branche.",
      "Zieh ein kurzes, dünnes Bein vom Bauch bis zum Ast.",
      "Fai scendere una zampetta sottile dalla pancia fino al ramo.",
      "Trek een kort, dun pootje van de buik omlaag naar de tak.",
    ], line("M143 177 L147 204",4)),

    turn("birdSecondLeg", [
      "Leave a small gap. Draw the other leg in the same direction.",
      "Deja un espacio pequeño. Dibuja la otra pata en la misma dirección.",
      "Deja un espacio pequeño. Dibuja la otra pata en la misma dirección.",
      "Laisse un petit espace. Trace l’autre patte dans le même sens.",
      "Lass etwas Platz. Zieh das andere Bein in dieselbe Richtung.",
      "Lascia un piccolo spazio. Disegna l’altra zampa nella stessa direzione.",
      "Laat wat ruimte vrij. Teken de andere poot in dezelfde richting.",
    ], line("M174 175 L178 202",4)),

    turn("birdChest", [
      "Nest a smaller oval inside the right side of the body for a red breast.",
      "Haz un óvalo más pequeño dentro del cuerpo, a la derecha, para el pecho rojo.",
      "Haz un óvalo más pequeño dentro del cuerpo, a la derecha, para el pecho rojo.",
      "Trace un petit ovale à droite dans le corps pour la gorge rouge.",
      "Zeichne rechts im Körper ein kleineres Oval für die rote Brust.",
      "Fai un ovale più piccolo a destra dentro il corpo per il petto rosso.",
      "Teken rechts in het lijf een kleiner ovaal voor de rode borst.",
    ], oval(202,117,22,36,red,4)),

    turn("leafPoint", [
      "Below the branch, curve out to points and back to make two holly leaves.",
      "Debajo de la rama, traza curvas que se unen en puntas para hacer dos hojas de acebo.",
      "Debajo de la rama, traza curvas que se unen en puntas para hacer dos hojas de acebo.",
      "Sous la branche, relie des courbes en pointe pour former deux feuilles de houx.",
      "Zeichne unter dem Ast zwei Stechpalmenblätter. Verbinde die Bögen zu Spitzen.",
      "Sotto il ramo unisci curve a punta per disegnare due foglie di agrifoglio.",
      "Teken onder de tak twee hulstblaadjes met boogjes die samen puntjes vormen.",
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
    ], dot(208,219,7,red,3), dot(232,219,7,red,3), dot(220,236,7,berry,3)),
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
      "Hang a little rectangle on each side for stocking tops. Compare their bottom edges.",
      "Cuelga un rectángulo a cada lado para los bordes de las medias. Compara la altura de las bases.",
      "Cuelga un rectángulo a cada lado para los bordes de los calcetines. Compara la altura de las bases.",
      "Suspends un rectangle de chaque côté pour les revers des chaussettes. Compare les bords du bas.",
      "Häng an jede Seite ein Rechteck als Strumpfbündchen. Vergleiche die unteren Ränder.",
      "Appendi un rettangolo per lato per i risvolti delle calze. Confronta i bordi inferiori.",
      "Hang aan elke kant een rechthoek als boord van een sok. Vergelijk de onderkanten.",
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

    turn("rhythm", [
      "Repeat the curve the other way for the right stocking. Let the toes face each other.",
      "Repite la curva al revés para la media derecha. Haz que las puntas se miren.",
      "Repite la curva al revés para el calcetín derecho. Haz que las punteras se miren.",
      "Pour la chaussette de droite, inverse la courbe. Les bouts se font face.",
      "Zeichne den Bogen für den rechten Strumpf andersherum. Die Spitzen zeigen zueinander.",
      "Per la calza a destra ripeti la curva al contrario. Le punte si guardano.",
      "Maak de bocht voor de rechtersok andersom. Laat de tenen naar elkaar wijzen.",
    ], ["M257 83 V116 Q257 151 216 127 C193 114 208 91 223 101 V83", red, ink, 4]),

    turn("stone", [
      "Try a small rectangle beside the arch for a brick. One can suggest a whole wall.",
      "Prueba un rectángulo pequeño junto al arco para hacer un ladrillo. Con uno basta.",
      "Prueba un rectángulo pequeño junto al arco para hacer un ladrillo. Con uno basta.",
      "Essaie un petit rectangle à côté de l’arche pour une brique. Une seule suffit.",
      "Zeichne neben den Bogen ein kleines Rechteck für einen Ziegel. Einer reicht schon.",
      "Prova un rettangolino accanto all’arco per un mattone. Ne basta uno.",
      "Probeer een kleine rechthoek naast de boog als baksteen. Eén is al genoeg.",
    ], ["M57 173 H87 V188 H57 Z", ginger, ink, 3.5]),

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

    turn("trunk", [
      "From the snow, curve the short trunk upwards to meet the triangle.",
      "Desde la nieve, sube en curva con un tronco corto hasta tocar el triángulo.",
      "Desde la nieve, sube en curva con un tronco corto hasta tocar el triángulo.",
      "Pars de la neige et fais monter le petit tronc en courbe jusqu’au triangle.",
      "Zieh den kurzen Stamm mit einem leichten Bogen vom Schnee zum Dreieck hinauf.",
      "Dalla neve fai salire il tronco con una piccola curva fino al triangolo.",
      "Buig de korte stam vanaf de sneeuw omhoog tot aan de driehoek.",
    ], ["M82 205 Q81 196 82 186", ginger, ink, 3.5, "M82 205 V186 H94 V205Z"], line("M94 205 Q96 196 94 186",3.5)),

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
      "In the dip, make a fir with a zigzag pattern on both sides. Choose your own edges.",
      "En el valle, haz un abeto con un diseño en zigzag a ambos lados. Elige tus propios bordes.",
      "En el valle, haz un abeto con un diseño en zigzag a ambos lados. Elige tus propios bordes.",
      "Dans le creux, fais des zigzags des deux côtés du sapin. Choisis ton motif.",
      "Zeichne in die Mulde eine Tanne mit Zickzackmuster an beiden Seiten. Wähle dein Muster.",
      "Nella valle fai un abete con zigzag su entrambi i lati. Scegli il tuo motivo.",
      "Zet een den in het dal met aan beide kanten zigzaglijntjes. Kies je eigen patroon.",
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
    ], dot(182,54,4,lemon,2), dot(116,133,3,snow,2), dot(267,159,3,snow,2),
       sparkle(140,51,14), sparkle(186,136,12), sparkle(247,102,10)),
  ],
}

export default [cottage, globe, sleigh, bear, train, village, horse, robin, hearth, aurora]
