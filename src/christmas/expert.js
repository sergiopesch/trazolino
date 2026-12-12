// Paper-first demonstrations. Each caption belongs to the gesture(s) immediately
// below it. The three English voices share the first written version.
// Locales in order: en, es-419, es-ES, fr-FR, de-DE, it-IT, nl-NL.
const ink = "#32332e", snow = "#fffaf0", ice = "#bce5ed", sky = "#81bfdb"
const pine = "#26775d", mint = "#70bc94", red = "#e74e46", berry = "#b73340"
const gold = "#ffbd43", lemon = "#ffec98", blush = "#ffa699", toast = "#ce8044"
const ginger = "#985130", blue = "#244565", cream = "#ffdfa8", lagoon = "#3bd3b2"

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
      "Let’s give our cottage sturdy walls. Draw a wide rectangle low on the page, with room for a roof.",
      "Vamos a darle paredes firmes a la casita. Dibuja un rectángulo ancho abajo y deja espacio para el techo.",
      "Vamos a darle paredes firmes a la casita. Dibuja un rectángulo ancho abajo y deja sitio para el tejado.",
      "Pour des murs solides, trace un large rectangle en bas de ta feuille. Laisse de la place pour le toit.",
      "Unser Häuschen braucht feste Wände. Zeichne unten ein breites Rechteck. Lass oben Platz fürs Dach.",
      "Diamo alla casetta dei muri robusti. Disegna un rettangolo largo in basso e lascia spazio per il tetto.",
      "Ons huisje krijgt stevige muren. Teken onderaan een brede rechthoek. Laat ruimte voor het dak.",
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
      "Give the roof a coat of icing. Curl out from one corner, follow the peak, then curl back in.",
      "Cubre el techo con glaseado. Sal en curva desde una esquina, sigue la punta y vuelve en curva.",
      "Cubre el tejado de glaseado. Sal en curva de una esquina, sigue el pico y vuelve en curva.",
      "Pour le glaçage, arrondis le premier coin, suis la pointe du toit et arrondis l’autre coin.",
      "Für den Zuckerguss biegst du an einer Ecke nach außen, folgst dem Dach und biegst zur anderen Ecke zurück.",
      "Per la glassa, fai una curva all’angolo, segui la punta del tetto e curva verso l’altro angolo.",
      "Maak een laag glazuur. Krul bij de hoek naar buiten, volg de dakpunt en krul weer naar binnen.",
    ], joined("M62 138 C42 155 27 130 43 116 L151 26 Q160 18 169 26 L277 116 C293 130 278 155 258 138", "L160 55", snow)),

    turn("chimney", [
      "Build a little chimney on the right slope. Give it a thick rim.",
      "Levanta una chimenea a la derecha del techo. Ponle un borde grueso.",
      "Levanta una chimenea a la derecha del tejado. Ponle un borde grueso.",
      "Pose une cheminée sur la pente de droite. Ajoute un bord épais.",
      "Setz einen Schornstein auf die rechte Dachseite. Gib ihm einen breiten Rand.",
      "Sul lato destro del tetto disegna un comignolo con un bordo spesso.",
      "Zet een schoorsteen op de rechterkant van het dak. Geef hem een dikke rand.",
    ], joined("M217 66 V39 H245 V89", "L217 66", ginger, 4), ["M217 39 Q207 39 207 31 Q207 23 215 23 H248 Q255 23 255 31 Q255 39 245 39", snow, ink, 4]),

    turn("bumps", [
      "Let icing drip under the roof. Join little round dips from wall to wall.",
      "Deja que el glaseado gotee bajo el techo. Une curvitas de pared a pared.",
      "Deja que el glaseado gotee bajo el tejado. Une pequeñas curvas de pared a pared.",
      "Fais couler le glaçage sous le toit. Relie des petits creux arrondis d’un mur à l’autre.",
      "Lass den Zuckerguss tropfen. Zeichne kleine Bögen von einer Wand zur anderen unter das Dach.",
      "Fai gocciolare la glassa sotto il tetto. Unisci piccoli archi verso il basso da un muro all’altro.",
      "Laat het glazuur onder het dak druipen. Maak een rij boogjes omlaag van muur tot muur.",
    ], joined("M62 138 Q72 157 82 141 Q96 164 108 142 Q121 155 134 141 Q148 162 160 141 Q172 158 183 141 Q198 163 211 141 Q224 154 232 141 Q246 162 258 138", "H62", snow, 3.4)),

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
    ], ["M81 165 H117 V203 H81 Z", gold, ink, 4]),

    turn("windowRight", [
      "Set another window on the right. Look across to line up the tops.",
      "Agrega otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "Añade otra ventana a la derecha. Compara la altura de los bordes de arriba.",
      "À droite, ajoute une fenêtre. Regarde si le haut des deux fenêtres est au même niveau.",
      "Setz rechts ein weiteres Fenster ein. Schau, ob beide oben gleich hoch sind.",
      "Aggiungi una finestra a destra. Guarda se iniziano alla stessa altezza.",
      "Zet rechts nog een raam. Kijk of de bovenkanten even hoog zitten.",
    ], ["M203 165 H239 V203 H203 Z", gold, ink, 4]),

    turn("pane", [
      "Draw a short line down each window. Stop at the bottom edge.",
      "Traza una línea vertical en cada ventana. Detente en el borde de abajo.",
      "Traza una línea vertical en cada ventana. Detente en el borde de abajo.",
      "Trace un trait vertical dans chaque fenêtre. Arrête-toi au bord du bas.",
      "Zieh in jedem Fenster einen kurzen Strich von oben bis zum unteren Rand.",
      "Traccia una linea verticale in ogni finestra. Fermati al bordo in basso.",
      "Trek in elk raam een kort lijntje omlaag. Stop bij de onderrand.",
    ], line("M99 165 V203", 3), line("M221 165 V203", 3)),

    turn("lines", [
      "Now draw across each window. How many little panes can you count?",
      "Ahora cruza cada ventana de lado a lado. ¿Cuántos cuadritos cuentas?",
      "Ahora cruza cada ventana de lado a lado. ¿Cuántos cuadritos cuentas?",
      "Trace un trait en travers de chaque fenêtre. Combien de petits carreaux vois-tu ?",
      "Zieh jetzt einen Querstrich durch jedes Fenster. Wie viele kleine Scheiben zählst du?",
      "Ora traccia una linea da un lato all’altro di ogni finestra. Quanti vetri conti?",
      "Trek nu een streep dwars door elk raam. Hoeveel kleine ruitjes tel je?",
    ], line("M81 184 H117", 3), line("M203 184 H239", 3)),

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
    ], line("M160 88 C183 96 176 125 156 122 C140 120 142 99 155 98 C167 97 168 112 157 110", 4, red)),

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

    turn("heart", [
      "A tiny heart can welcome a visitor. Join two bumps to a point inside the door.",
      "Un corazón para dar la bienvenida. Dentro de la puerta, une dos curvas en una punta abajo.",
      "Un corazón para dar la bienvenida. Dentro de la puerta, une dos curvas en una punta abajo.",
      "Un cœur pour dire bienvenue ! Dans la porte, réunis deux bosses en une pointe vers le bas.",
      "Ein Herz heißt Gäste willkommen. Zeichne auf die Tür zwei Bögen, die sich unten in einer Spitze treffen.",
      "Un cuoricino dà il benvenuto. Sulla porta fai due gobbe che si uniscono in una punta in basso.",
      "Een hartje heet je welkom. Zet twee boogjes op de deur en laat ze onderaan in een punt samenkomen.",
    ], ["M160 182 C152 172 140 184 160 196 C180 184 168 172 160 182Z", snow, ink, 2.8]),
  ],
}

// Let the edge of the globe frame a miniature landscape.
const globe = {
  id: "globe",
  title: ["Snow globe", "Bola de nieve", "Bola de nieve", "Boule à neige", "Schneekugel", "Palla di neve", "Sneeuwbol"],
  steps: [
    turn("circle", [
      "Try a circle in the air. Now draw it big on your page, with room below for the stand.",
      "Prueba un círculo en el aire. Ahora hazlo grande en la hoja y deja espacio abajo para la base.",
      "Prueba a hacer un círculo en el aire. Ahora hazlo grande en la hoja y deja sitio debajo para la base.",
      "Fais un rond en l’air. Trace-le en grand sur ta feuille et garde de la place en bas pour le socle.",
      "Mach einen Kreis in der Luft. Zeichne ihn jetzt groß aufs Blatt und lass unten Platz für den Sockel.",
      "Fai un cerchio in aria. Ora disegnalo grande sul foglio e lascia spazio sotto per la base.",
      "Maak een cirkel in de lucht. Teken hem nu groot op je papier en laat onderaan ruimte voor de voet.",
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
      "On the left, put a tall triangle above the snow for a fir tree. Save room on the right.",
      "A la izquierda, dibuja un triángulo alto sobre la nieve para el abeto. Deja espacio a la derecha.",
      "A la izquierda, dibuja un triángulo alto sobre la nieve para el abeto. Deja espacio a la derecha.",
      "À gauche, pose un haut triangle au-dessus de la neige pour le sapin. Garde de la place à droite.",
      "Setz links ein hohes Dreieck als Tanne über den Schnee. Lass rechts noch Platz.",
      "A sinistra fai un triangolo alto sopra la neve per l’abete. Lascia spazio a destra.",
      "Zet links een hoge driehoek als den boven de sneeuw. Laat rechts wat ruimte vrij.",
    ], ["M83 147 L111 84 L139 147 Z", pine, ink, 4]),

    turn("trunk", [
      "From the snow, draw two short lines up to the tree for its trunk.",
      "Desde la nieve, sube con dos líneas cortas hasta el árbol para formar el tronco.",
      "Desde la nieve, sube con dos líneas cortas hasta el árbol para formar el tronco.",
      "Pour le tronc, pars de la neige et monte jusqu’au sapin avec deux petits traits.",
      "Zieh für den Stamm zwei kurze Linien vom Schnee hinauf zum Baum.",
      "Dalla neve sali con due tratti corti fino all’albero per fare il tronco.",
      "Trek voor de stam twee korte lijntjes vanaf de sneeuw omhoog naar de boom.",
    ], ["M106 163 V147", ginger, ink, 3.5, "M106 163 V147 H116 V162Z"], line("M116 162 V147", 3.5)),

    turn("houseWalls", [
      "Let’s tuck a cabin into the globe. Start a little box on the snow beside your tree.",
      "Vamos a meter una cabaña en la bola. Dibuja una cajita sobre la nieve junto al árbol.",
      "Vamos a meter una cabaña en la bola. Dibuja una caja pequeña sobre la nieve junto al árbol.",
      "Glissons un chalet dans la boule. Trace un petit rectangle sur la neige à côté du sapin.",
      "In die Kugel passt noch eine Hütte. Setz neben die Tanne ein kleines Rechteck auf den Schnee.",
      "Mettiamo una baita nella sfera. Disegna un piccolo rettangolo sulla neve accanto all’abete.",
      "Er past nog een huisje in de bol. Zet een kleine rechthoek op de sneeuw naast de den.",
    ], joined("M146 166 V127 H195 V175", "Q168 171 146 166", red, 3.6)),

    turn("roof", [
      "Bring both top corners up to a peak. That triangle is the cabin’s snowy roof.",
      "Une las dos esquinas de arriba con una punta. Ese triángulo es el techo nevado.",
      "Une las dos esquinas de arriba con un pico. Ese triángulo es el tejado nevado.",
      "Relie les coins du haut à une pointe. Ce triangle, c’est le toit enneigé du chalet.",
      "Verbinde die oberen Ecken mit einer Spitze. Dieses Dreieck ist das verschneite Dach.",
      "Unisci i due angoli in alto a una punta. Quel triangolo è il tetto innevato della baita.",
      "Trek van de bovenhoeken lijnen naar een punt. Die driehoek is het besneeuwde dak.",
    ], ["M146 127 L170 99 L195 127", snow, ink, 3.6]),

    turn("littleDetails", [
      "Draw a tiny window on the cabin. Later you can make it glow with colour.",
      "Haz una ventanita en la cabaña. Más tarde, dale luz con un color.",
      "Dibuja una ventanita en la cabaña. Luego podrás iluminarla con un color.",
      "Dessine une petite fenêtre au chalet. Tout à l’heure, tu pourras l’éclairer avec de la couleur.",
      "Zeichne ein winziges Fenster in die Hütte. Später kannst du es mit Farbe leuchten lassen.",
      "Disegna una finestrella nella baita. Più tardi potrai illuminarla con il colore.",
      "Teken een raampje in het huisje. Straks kun je het met kleur laten stralen.",
    ], ["M162 137 H179 V154 H162Z", gold, ink, 3]),

    turn("distance", [
      "Give the little cabin a fir on the right, too. Try a smaller triangle and a short trunk. Which tree feels farther away?",
      "Dale a la cabaña un abeto a la derecha. Prueba un triángulo menor y un tronco corto. ¿Qué árbol parece más lejano?",
      "Pon un abeto a la derecha. Prueba con un triángulo más pequeño y un tronco corto. ¿Qué árbol parece más lejano?",
      "À droite du chalet, fais un triangle plus petit et un tronc court. Quel sapin semble plus loin ?",
      "Setz rechts neben die Hütte ein kleineres Dreieck mit einem kurzen Stamm. Welche Tanne wirkt weiter weg?",
      "A destra della baita fai un triangolo più piccolo e un tronco corto. Quale abete sembra più lontano?",
      "Zet rechts een kleinere driehoek met een korte stam. Welke den lijkt verder weg?",
    ], ["M202 161 L218 117 L234 161 Z", mint, ink, 3.5], line("M218 161 V177", 4, ginger)),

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
    ], ...[[82,118],[134,98],[161,63],[199,92],[221,76],[245,118]].map(([x,y]) => dot(x,y,3.5,snow,2))),

    turn("pattern", [
      "Would you like a star on the stand? Try four points or invent a design together.",
      "¿Una estrella en la base? Prueba con cuatro puntas o inventen juntos un diseño.",
      "¿Una estrella en la base? Prueba con cuatro puntas o inventad juntos un diseño.",
      "Une étoile sur le socle ? Essaie quatre pointes ou inventez un dessin ensemble.",
      "Ein Stern auf dem Sockel? Versuch es mit vier Spitzen oder erfindet zusammen ein Muster.",
      "Una stella sulla base? Prova con quattro punte o inventate insieme un disegno.",
      "Een ster op de voet? Probeer vier punten of verzin samen een patroon.",
    ], sparkle(160, 232, 8)),
  ],
}

// Build the front edge first so no ribbon crosses the sleigh.
const sleigh = {
  id: "sleigh",
  title: ["Santa’s sleigh", "Trineo de Santa", "Trineo de Papá Noel", "Traîneau du père Noël", "Weihnachtsschlitten", "Slitta di Babbo Natale", "Kerstslee"],
  steps: [
    turn("band", [
      "Let’s start with the sleigh’s rim. Dip down from the left and curl up on the right. Save space above.",
      "Empieza por el borde del trineo. Baja en curva desde la izquierda y sube a la derecha. Deja espacio arriba.",
      "Empieza por el borde del trineo. Baja en curva desde la izquierda y sube a la derecha. Deja sitio arriba.",
      "Pour le bord du traîneau, descends en courbe à gauche, puis remonte à droite. Laisse de la place au-dessus.",
      "Für den Schlittenrand schwingst du von links nach unten und rechts wieder hoch. Lass oben Platz.",
      "Inizia dal bordo della slitta. Scendi in curva da sinistra e risali a destra. Lascia spazio sopra.",
      "Begin met de rand van de slee. Ga in een bocht omlaag vanaf links en rechts weer omhoog. Laat boven ruimte.",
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
      "Debajo del trineo, traza dos curvas cortas en forma de U, bien separadas.",
      "Debajo del trineo, traza dos curvas cortas en forma de U, bien separadas.",
      "Sous le traîneau, dessine deux petits U bien espacés.",
      "Zeichne unter den Schlitten zwei kurze U mit viel Abstand.",
      "Sotto la slitta disegna due piccole U ben distanti.",
      "Teken twee korte U’s onder de slee. Laat er veel ruimte tussen.",
    ], ["M94 201 V215 C94 229 108 229 108 215 V201", ginger, ink, 4],
       ["M188 201 V215 C188 229 202 229 202 215 V201", ginger, ink, 4]),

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
    ], joined("M260 199 C260 173 301 173 293 207 Q286 242 235 242 H48 Q32 234 48 226", "H226 C251 226 261 214 260 199", gold)),

    turn("hiddenPart", [
      "Tuck a tall present behind the rim. Stop both sides at the rim.",
      "Esconde parte de un regalo alto detrás del borde. Detén los lados al llegar a la franja.",
      "Esconde parte de un regalo alto tras el borde. Para los lados al llegar a la franja.",
      "Glisse un grand cadeau derrière le bord. Arrête chaque côté à la bande.",
      "Versteck ein hohes Paket hinter dem Rand. Lass die Seiten am Streifen enden.",
      "Infila un regalo alto dietro il bordo. Ferma i due lati alla striscia.",
      "Stop een hoog cadeau achter de rand. Laat elke kant stoppen bij de strook.",
    ], joined("M108 133 V61 H183 V149", "Q134 154 108 133", pine)),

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
      "Tilt a smaller present on the right. Let the curved rim hide its bottom too.",
      "Inclina un regalo más pequeño a la derecha. Deja que el borde curvo tape la parte de abajo.",
      "Inclina un regalo más pequeño a la derecha. Deja que el borde curvo oculte la parte de abajo.",
      "Penche un petit cadeau à droite. Le bord du traîneau cache aussi le bas de ce paquet.",
      "Kipp rechts ein kleineres Geschenk zur Seite. Der Schlittenrand verdeckt auch hier den unteren Teil.",
      "Inclina un pacchetto più piccolo a destra. Lascia che il bordo nasconda anche la sua base.",
      "Zet rechts een kleiner pakje schuin. Laat de rand ook hier de onderkant verbergen.",
    ], joined("M195 147 L188 93 L236 86 L242 126", "Q227 140 195 147", ice, 4)),

    turn("textureLine", [
      "Follow the tilt with two ribbon lines. Lift your pencil between the lines.",
      "Sigue la inclinación con dos líneas para la cinta. Levanta el lápiz entre las dos.",
      "Sigue la inclinación con dos líneas para la cinta. Levanta el lápiz entre ambas.",
      "Incline les deux traits du ruban comme le cadeau. Lève ton crayon entre les traits.",
      "Zieh zwei schräge Linien als Band, so schräg wie das Päckchen. Heb den Stift dazwischen ab.",
      "Per il nastro fai due linee inclinate come il pacchetto. Alza la matita tra una linea e l’altra.",
      "Zet twee strepen voor het lint, net zo schuin als het pakje. Til je potlood tussendoor op.",
    ], ["M205 90 L212 142", red, ink, 3.4, "M212 142 L205 90 L217 89 L224 137Z"], line("M217 89 L224 137", 3.4)),

    turn("pattern", [
      "Each of you can invent a pattern on the sleigh. Try a star and three dots.",
      "Inventen un diseño para cada trineo. Prueba una estrella y tres puntos.",
      "Inventad un dibujo para cada trineo. Prueba una estrella y tres puntos.",
      "Inventez chacun un motif sur le traîneau. Essaie une étoile et trois points.",
      "Erfindet je ein Muster für euren Schlitten. Probier einen Stern und drei Punkte.",
      "Inventate un motivo per ogni slitta. Prova una stella e tre puntini.",
      "Bedenk elk een patroon voor de slee. Probeer een ster en drie stippen.",
    ], sparkle(95, 171, 12), dot(133,182,4,gold), dot(160,184,4,gold), dot(187,182,4,gold)),

    turn("spacedLines", [
      "Can you make the sleigh fly? Flick a few short lines behind it, on the left.",
      "¿Cómo harías volar el trineo? Traza unas rayitas detrás, a la izquierda.",
      "¿Cómo harías volar el trineo? Traza unas rayitas detrás, a la izquierda.",
      "Comment faire voler le traîneau ? Fais quelques traits rapides derrière lui, à gauche.",
      "Fliegt der Schlitten? Setz links hinter den Schlitten ein paar kurze, schnelle Striche.",
      "Come puoi far volare la slitta? Fai qualche trattino veloce dietro, a sinistra.",
      "Hoe laat je de slee vliegen? Maak links achter de slee een paar snelle streepjes.",
    ], line("M49 155 H26", 4), line("M51 174 H36", 4), line("M60 193 H20", 4)),
  ],
}

// Keep the face legible with generous negative space. Echo the curve of the jumper.
const bear = {
  id: "bear",
  title: ["Christmas polar bear", "Oso polar navideño", "Oso polar navideño", "Ours polaire de Noël", "Weihnachtseisbär", "Orso polare di Natale", "Kerstijsbeer"],
  steps: [
    turn("head", [
      "High on your paper, round the bear’s head out at the cheeks. Save the lower half for a jumper.",
      "Arriba en la hoja, haz la cabeza redonda y ancha en las mejillas. Deja la mitad de abajo para el suéter.",
      "Arriba en la hoja, haz la cabeza redonda y ancha en las mejillas. Reserva la mitad de abajo para el jersey.",
      "En haut de la feuille, arrondis la tête de l’ours en élargissant les joues. Garde la moitié du bas pour le pull.",
      "Zeichne oben einen runden Bärenkopf mit breiten Wangen. Lass die untere Hälfte für den Pulli frei.",
      "In alto disegna la testa tonda dell’orso, più larga alle guance. Lascia la metà in basso per il maglione.",
      "Teken bovenaan een ronde berenkop. Maak hem breed bij de wangen. Bewaar de onderste helft voor de trui.",
    ], ["M160 28 C107 28 71 62 71 103 C71 171 249 171 249 103 C249 62 213 28 160 28Z", snow]),

    turn("ears", [
      "Pop a round ear out on each side of the head. How far apart are yours?",
      "Dibuja una oreja redonda a cada lado de la cabeza. ¿Qué espacio quedó entre ellas?",
      "Para las orejas, dibuja un arco a cada lado de la cabeza. ¿Cuánto espacio has dejado entre ellas?",
      "Fais dépasser une oreille ronde de chaque côté de la tête. Quel espace reste entre les deux ?",
      "Lass an jeder Seite des Kopfes ein rundes Ohr abstehen. Wie weit liegen deine Ohren auseinander?",
      "Fai spuntare un orecchio tondo per lato. Quanto spazio c’è tra le orecchie?",
      "Laat aan elke kant van de kop een rond oor uitsteken. Hoe ver staan jouw oren uit elkaar?",
    ], ["M82 65 C32 32 93 -11 116 37", snow], ["M204 37 C227 -11 288 32 238 65", snow]),

    turn("insideCurve", [
      "Nest a little curved line in each ear. Follow the outer edge with your eyes.",
      "Traza una curva pequeña en cada oreja. Sigue el borde de afuera con la mirada.",
      "Traza una pequeña curva en cada oreja. Sigue el borde exterior con la mirada.",
      "Glisse un petit arc dans chaque oreille. Suis le bord de l’œil.",
      "Setz einen kleinen Bogen in jedes Ohr. Folge dem äußeren Rand mit den Augen.",
      "Disegna un piccolo arco dentro ogni orecchio. Segui il bordo esterno con lo sguardo.",
      "Zet in elk oor een klein boogje. Volg de buitenrand met je ogen.",
    ], ["M89 55 C70 41 93 26 105 43", blush, ink, 3.6], ["M215 43 C227 26 250 41 231 55", blush, ink, 3.6]),

    turn("wideOval", [
      "Nest a wide oval low on the face for a soft muzzle.",
      "Coloca un óvalo ancho en la parte baja de la cara para el hocico.",
      "Dibuja un óvalo ancho en la parte baja de la cara para el hocico.",
      "Place un ovale large en bas de la tête pour le museau.",
      "Zeichne für die Schnauze ein breites Oval in die untere Gesichtshälfte.",
      "Per il muso disegna un ovale largo nella parte bassa del viso.",
      "Teken onderaan de kop een breed ovaal voor de snuit.",
    ], oval(160, 111, 34, 25, cream, 3.5)),

    turn("firstEye", [
      "Place one little eye above and to the left of the muzzle.",
      "Coloca un ojo pequeño arriba y a la izquierda del hocico.",
      "Coloca un ojo pequeño arriba y a la izquierda del hocico.",
      "Place un petit œil au-dessus du museau, à gauche.",
      "Setz ein kleines Auge links oberhalb der Schnauze.",
      "Metti un occhietto in alto a sinistra del muso.",
      "Zet links boven de snuit een klein oogje.",
    ], dot(118, 80, 9, ink, 2.5)),

    turn("secondEye", [
      "Look across to the right for the other eye. Leave a space between them.",
      "Mira hacia la derecha para colocar el otro ojo. Deja espacio entre los dos.",
      "Mira hacia la derecha para colocar el otro ojo. Deja espacio entre los dos.",
      "Regarde à droite pour placer le deuxième œil. Garde de la place entre les yeux.",
      "Schau nach rechts zum zweiten Auge. Lass Platz zwischen den Augen.",
      "Guarda a destra per il secondo occhio. Lascia spazio tra gli occhi.",
      "Kijk naar rechts voor het andere oog. Laat ruimte tussen de ogen.",
    ], dot(202, 80, 9, ink, 2.5)),

    turn("tiny", [
      "Save a tiny circle of white high in each eye. See how the eyes sparkle?",
      "Reserva un circulito blanco arriba en cada ojo. ¿Ves cómo se iluminan?",
      "Deja un circulito blanco en la parte alta de cada ojo. ¿Ves cómo brillan?",
      "Garde un petit rond blanc en haut de chaque œil. Tu vois comme les yeux brillent ?",
      "Lass oben in jedem Auge einen kleinen Kreis weiß. Siehst du die Augen funkeln?",
      "Lascia un cerchietto bianco in alto in ogni occhio. Vedi come brillano gli occhi?",
      "Laat boven in elk oog een klein rondje wit. Zie je de oogjes glinsteren?",
    ], ["M115 73 C119 73 119 79 115 79 C111 79 111 73 115 73Z", snow, snow, 1.4],
       ["M199 73 C203 73 203 79 199 79 C195 79 195 73 199 73Z", snow, snow, 1.4]),

    turn("nose", [
      "Round the corners of a little upside-down triangle for the nose.",
      "Redondea las esquinas de un triángulo pequeño al revés para la nariz.",
      "Redondea las esquinas de un triángulo pequeño del revés para la nariz.",
      "Pour le nez, arrondis les coins d’un petit triangle à l’envers.",
      "Runde für die Nase die Ecken eines kleinen umgedrehten Dreiecks ab.",
      "Per il naso arrotonda gli angoli di un triangolino capovolto.",
      "Rond de hoekjes van een omgekeerd driehoekje af voor de neus.",
    ], ["M148 103 Q142 96 160 96 Q178 96 172 103 Q160 118 148 103Z", ink, ink, 3]),

    turn("smileSoft", [
      "For a smile, try two little curves under the nose, or leave them out. Can you make that face too?",
      "Para la sonrisa, prueba dos curvitas bajo la nariz o déjala sin dibujar. ¿Puedes poner esa cara?",
      "Para la sonrisa, prueba dos curvitas bajo la nariz o déjala sin dibujar. ¿Puedes poner esa cara?",
      "Pour le sourire, essaie deux courbes sous le nez ou laisse le museau tel quel. Peux-tu faire la même tête ?",
      "Zwei Bögen unter der Nase zaubern ein Lächeln. Du darfst sie auch weglassen. Kannst du so schauen wie dein Bär?",
      "Prova due piccole curve sotto il naso per il sorriso, o lascialo così. Riesci a fare la stessa faccia?",
      "Twee boogjes onder de neus maken een glimlach. Je mag ze ook weglaten. Kun jij net zo kijken als je beer?",
    ], line("M144 117 Q151 127 160 116 Q169 127 176 117", 3.5)),

    turn("spots", [
      "What if the cold made our bear blush? Try two soft ovals for cheeks.",
      "¿Y si el frío le pone los cachetes rosados? Prueba con dos óvalos suaves.",
      "¿Y si el frío le pone las mejillas rosas? Prueba con dos óvalos suaves.",
      "Et si le froid faisait rougir notre ours ? Essaie deux petits ovales pour les joues.",
      "Hat der Bär vor Kälte rote Wangen? Versuch es mit zwei kleinen Ovalen.",
      "E se il freddo facesse arrossire l’orso? Prova due piccoli ovali per le guance.",
      "Krijgt de beer rode wangen van de kou? Probeer twee kleine ovalen voor de wangetjes.",
    ], oval(102, 107, 11, 6, blush, 2.5), oval(218, 107, 11, 6, blush, 2.5)),

    turn("body", [
      "Start below one cheek. Curve out and down, sweep across, then up to the other cheek. A cosy jumper!",
      "Empieza debajo de un cachete. Baja en curva, cruza y sube al otro cachete. ¡Un suéter calentito!",
      "Empieza bajo una mejilla. Baja en curva, cruza y sube hasta la otra mejilla. ¡Un jersey calentito!",
      "Pars sous une joue. Descends en arrondi, traverse et remonte sous l’autre joue. Un pull bien chaud !",
      "Fang unter einer Wange an. Mach einen Bogen nach unten, dann quer und wieder hoch. Ein kuscheliger Pulli!",
      "Parti sotto una guancia. Scendi in curva, vai di lato e risali sotto l’altra guancia. Che bel maglione caldo!",
      "Begin onder één wang. Buig naar buiten en omlaag, steek over en ga omhoog naar de andere wang. Een warme trui!",
    ], joined("M105 144 Q48 155 39 225 Q36 248 64 250 Q160 263 256 250 Q284 248 281 225 Q272 155 215 144", "Q160 165 105 144", red)),

    turn("band", [
      "Follow the chin with a dipping collar. Leave a narrow gap.",
      "Sigue la curva de la barbilla con el cuello del suéter. Deja un espacio pequeño.",
      "Sigue la curva de la barbilla con el cuello del jersey. Deja un hueco pequeño.",
      "Dessine le col en suivant le menton à une petite distance.",
      "Folge mit dem Kragen der Kinnlinie. Lass einen schmalen Abstand.",
      "Segui il mento con la curva del colletto. Lascia un po’ di spazio.",
      "Volg de kin met een gebogen kraag. Laat een smalle ruimte ertussen.",
    ], joined("M105 144 Q160 202 215 144", "Q160 165 105 144", pine, 4)),

    turn("lines", [
      "Draw two sleeve seams up from the hem. Let them lean in.",
      "Traza las costuras de las mangas desde abajo. Inclínalas hacia adentro.",
      "Traza las costuras de las mangas desde abajo. Inclínalas hacia dentro.",
      "Remonte du bas du pull pour les coutures des manches. Incline-les vers le centre.",
      "Zeichne die Ärmelnähte von unten nach oben. Neige sie zur Mitte.",
      "Disegna le cuciture delle maniche dal basso. Inclinale verso il centro.",
      "Trek de mouwnaden vanaf de onderrand omhoog. Laat ze naar binnen leunen.",
    ], line("M83 252 Q84 222 95 196",4), line("M237 252 Q236 222 225 196",4)),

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
    ], ...[[112,179],[114,211],[125,236],[208,179],[206,211],[195,236],[72,202],[248,202]].map(([x,y]) => dot(x,y,4,snow,2))),

    turn("spacedLines", [
      "To make a knitted collar, try a few little stitches. Tilt the outer ones towards the middle.",
      "Para el cuello tejido, haz unas puntadas cortas. Inclina las de afuera hacia el centro.",
      "Para el cuello de punto, haz unas puntadas cortas. Inclina las de los lados hacia el centro.",
      "Pour un col en tricot, essaie quelques petits traits. Incline ceux des côtés vers le milieu.",
      "Für den Strickkragen reichen ein paar kurze Striche. Neige die äußeren zur Mitte.",
      "Per il collo di lana fai qualche punto corto. Inclina quelli ai lati verso il centro.",
      "Teken een paar korte streepjes voor de gebreide kraag. Laat de buitenste naar het midden wijzen.",
    ], line("M134 154 L131 164", 2.6, mint), line("M147 156 L145 170", 2.6, mint), line("M160 156 V171", 2.6, mint),
       line("M173 156 L175 170", 2.6, mint), line("M186 154 L189 164", 2.6, mint)),
  ],
}

// Use one long horizontal as a reference for the small parts.
const train = {
  id: "train",
  title: ["Toy train", "Tren de juguete", "Tren de juguete", "Petit train", "Spielzeugzug", "Trenino", "Speelgoedtrein"],
  steps: [
    turn("trainBase", [
      "Let’s make a platform for our toy train. Draw a long, thin rectangle with room for two wheels below.",
      "Para la base del tren, dibuja un rectángulo largo y delgado. Deja espacio abajo para dos ruedas.",
      "Para la base del tren, dibuja un rectángulo largo y estrecho. Deja sitio debajo para dos ruedas.",
      "Pour la base du petit train, trace un rectangle long et fin. Garde de la place en dessous pour deux roues.",
      "Zeichne ein langes, schmales Rechteck für den Boden der Lok. Lass darunter Platz für zwei Räder.",
      "Per la base del trenino disegna un rettangolo lungo e stretto. Lascia spazio sotto per due ruote.",
      "Teken een lange, smalle rechthoek voor de bodem van de trein. Laat eronder ruimte voor twee wielen.",
    ], ["M46 162 H274 Q283 162 283 174 Q283 186 274 186 H46 Q37 186 37 174 Q37 162 46 162Z", gold]),

    turn("trainCab", [
      "Build a tall cab on the left. Stop halfway down its right side.",
      "Dibuja una cabina alta a la izquierda. Detente a mitad del lado derecho.",
      "Dibuja una cabina alta a la izquierda. Detente a mitad del lado derecho.",
      "Dessine une cabine haute à gauche. Arrête-toi à mi-hauteur du côté droit.",
      "Zeichne links das hohe Führerhaus. Halte rechts auf halber Höhe an.",
      "Disegna una cabina alta a sinistra. Fermati a metà del lato destro.",
      "Teken links een hoge cabine. Stop halverwege de rechterkant.",
    ], joined("M52 162 V59 H145 V101", "L162 162", red)),

    turn("trainBoiler", [
      "Rest a long, rounded boiler on the base. Curve it over the cab’s open corner.",
      "Apoya una caldera larga sobre la base. Redondea los extremos y tapa la esquina abierta de la cabina.",
      "Apoya una caldera larga sobre la base. Redondea los extremos y tapa la esquina abierta de la cabina.",
      "Pose une longue chaudière sur la base. Arrondis les bouts et cache le coin ouvert de la cabine.",
      "Setz einen langen Kessel auf die Platte. Runde die Enden ab und verdecke die offene Ecke des Führerhauses.",
      "Appoggia una lunga caldaia sulla base. Arrotonda le estremità e copri l’angolo aperto della cabina.",
      "Zet een lange ketel op de onderkant. Maak de uiteinden rond en bedek de open hoek van de cabine.",
    ], ["M162 162 C124 162 115 119 145 101 Q154 94 174 94 H244 C287 94 287 162 244 162", pine]),

    turn("insideCurve", [
      "Follow the front curve on the right, just inside the boiler. Leave a band for gold paint.",
      "Sigue la curva de la derecha por dentro de la caldera. Deja una franja para pintar de dorado.",
      "Sigue la curva de la derecha por dentro de la caldera. Deja una franja para pintar de dorado.",
      "Suis la courbe de droite à l’intérieur de la chaudière. Garde une bande pour le doré.",
      "Folge innen der rechten Rundung des Kessels. Lass einen Streifen für goldene Farbe.",
      "Segui la curva a destra dentro la caldaia. Lascia una fascia per il colore dorato.",
      "Volg de bocht rechts aan de binnenkant van de ketel. Laat een strook vrij om goud te kleuren.",
    ], joined("M226 94 C265 96 265 160 226 162", "H244 C287 162 287 94 244 94", gold, 4)),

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
    ], ["M69 70 Q69 66 74 66 H113 Q118 66 118 70 V99 Q118 104 113 104 H74 Q69 104 69 99Z", ice, ink, 4]),

    turn("trainChimney", [
      "Let’s stand a narrow chimney on top of the boiler. Leave a little space above for steam.",
      "Dibuja una chimenea angosta sobre la caldera. Deja un espacio arriba para el vapor.",
      "Dibuja una chimenea estrecha sobre la caldera. Deja un hueco arriba para el vapor.",
      "Dresse une cheminée étroite sur la chaudière. Laisse un peu de place au-dessus pour la vapeur.",
      "Setz einen schmalen Schornstein auf den Kessel. Lass oben etwas Platz für den Dampf.",
      "Disegna un fumaiolo stretto sulla caldaia. Lascia un po’ di spazio in alto per il vapore.",
      "Zet een smalle schoorsteen op de ketel. Houd bovenaan wat ruimte vrij voor de stoom.",
    ], ["M195 94 V52 H225 V94", red, ink, 4.2]),

    turn("band", [
      "Let the chimney flare out. Draw a wide lip around the top.",
      "Ensánchala arriba. Dibuja un borde que sobresalga a los lados de la chimenea.",
      "Ensánchala arriba. Dibuja un borde que sobresalga a los lados de la chimenea.",
      "Élargis le haut de la cheminée. Fais un rebord qui dépasse des deux côtés.",
      "Mach den Schornstein oben breiter. Zeichne einen Rand, der an beiden Seiten übersteht.",
      "Allarga la cima del fumaiolo. Fai un bordo che sporga da entrambi i lati.",
      "Maak de schoorsteen bovenaan breder. Laat de rand aan beide kanten uitsteken.",
    ], ["M195 52 Q184 52 184 44 Q184 37 192 37 H228 Q236 37 236 44 Q236 52 225 52", gold, ink, 4]),

    turn("bumps", [
      "Puff, puff! Join little bumps above the chimney for a cloud of steam.",
      "¡Chu, chu! Une curvas encima de la chimenea para hacer una nube de vapor.",
      "¡Chucu, chucu! Une curvas sobre la chimenea para hacer una nube de vapor.",
      "Tchou, tchou ! Relie des bosses au-dessus de la cheminée pour le nuage de vapeur.",
      "Tschu, tschu! Verbinde über dem Schornstein kleine Bögen zu einer Dampfwolke.",
      "Ciuf, ciuf! Unisci tante gobbe sopra il fumaiolo per una nuvola di vapore.",
      "Tjoek, tjoek! Maak met een rij boogjes een stoomwolkje boven de schoorsteen.",
    ], ["M212 26 Q192 29 184 23 C155 35 145 8 170 12 Q189 2 195 14 Q215 9 212 26Z", ice, ink, 3.3]),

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

    turn("spacedLines", [
      "Try four short spokes around each hub. Lift your pencil between them.",
      "Prueba con cuatro rayos cortos alrededor del centro de cada rueda. Levanta el lápiz entre uno y otro.",
      "Prueba con cuatro radios cortos alrededor del centro de cada rueda. Levanta el lápiz entre uno y otro.",
      "Essaie quatre petits rayons autour du milieu de chaque roue. Lève ton crayon entre les rayons.",
      "Versuch es mit vier kurzen Speichen um jede Radmitte. Heb den Stift dazwischen ab.",
      "Prova quattro raggi corti attorno al centro di ogni ruota. Alza la matita tra un raggio e l’altro.",
      "Probeer vier korte spaken rond het midden van elk wiel. Til je potlood tussendoor op.",
    ], ...[221, 99].flatMap(x => [line(`M${x} 186 V205`, 3), line(`M${x+13} 218 H${x+32}`, 3),
         line(`M${x} 231 V250`, 3), line(`M${x-13} 218 H${x-32}`, 3)])),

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
      "Where could a Christmas star fit? Try the side of the boiler or the cab.",
      "¿Dónde cabe una estrella navideña? Prueba en la caldera o en la cabina.",
      "¿Dónde cabe una estrella de Navidad? Prueba en la caldera o en la cabina.",
      "Où mettre une étoile de Noël ? Essaie sur la chaudière ou la cabine.",
      "Wohin passt ein Weihnachtsstern? Versuch es auf dem Kessel oder am Führerhaus.",
      "Dove può stare una stella di Natale? Prova sul lato della caldaia o sulla cabina.",
      "Waar past een kerstster? Probeer de zijkant van de ketel of van de cabine.",
    ], sparkle(187,127,21)),
  ],
}

// Size, height on the page and occlusion work together to suggest distance.
const village = {
  id: "village",
  title: ["Snowy village", "Pueblo nevado", "Pueblo nevado", "Village enneigé", "Verschneites Dorf", "Villaggio innevato", "Besneeuwd dorp"],
  steps: [
    turn("houseWalls", [
      "Let’s build the nearest house first. Start a wide rectangle on the left, with space below for a path.",
      "Vamos a empezar por la casa más cercana. Haz un rectángulo ancho a la izquierda. Deja espacio abajo para un camino.",
      "Empecemos por la casa más cercana. Haz un rectángulo ancho a la izquierda. Deja sitio debajo para un camino.",
      "Commençons par la maison la plus proche. Trace un large rectangle à gauche. Laisse de la place dessous pour le chemin.",
      "Bau zuerst das Haus ganz vorn. Zeichne links ein breites Rechteck. Lass unten Platz für einen Weg.",
      "Iniziamo dalla casa più vicina. Disegna un rettangolo largo a sinistra. Lascia spazio sotto per un sentiero.",
      "Begin met het huis dat dichtbij staat. Teken links een brede rechthoek. Laat eronder ruimte voor een pad.",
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

    turn("chimney", [
      "On the left slope, raise a short chimney. Stop where the snow covers the bricks.",
      "A la izquierda del techo, dibuja una chimenea corta. Detente donde la nieve tapa los ladrillos.",
      "A la izquierda del tejado, dibuja una chimenea baja. Para donde la nieve tapa los ladrillos.",
      "À gauche sur le toit, dresse une petite cheminée. Arrête-toi là où la neige cache les briques.",
      "Bau links auf dem Dach einen kurzen Schornstein. Hör dort auf, wo der Schnee die Ziegel verdeckt.",
      "A sinistra sul tetto disegna un comignolo basso. Fermati dove la neve copre i mattoni.",
      "Teken links op het dak een korte schoorsteen. Stop waar de sneeuw de stenen bedekt.",
    ], ["M46 125 V82 H66 V100", toast, ink, 3.5]),

    turn("bumps", [
      "Try curling a puff of smoke into the cold air. Which way is the wind blowing?",
      "Prueba una curva de humo en el aire frío. ¿Hacia dónde sopla el viento?",
      "Prueba una curva de humo en el aire frío. ¿Hacia dónde sopla el viento?",
      "Essaie de faire onduler la fumée dans l’air froid. Dans quel sens souffle le vent ?",
      "Lass etwas Rauch durch die kalte Luft kringeln. Wohin weht der Wind?",
      "Fai arricciare un po’ di fumo nell’aria fredda. Da che parte soffia il vento?",
      "Laat een sliertje rook door de koude lucht krullen. Welke kant waait de wind op?",
    ], line("M55 73 C57 55 20 62 32 39", 4, sky)),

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

    turn("pane", [
      "Divide each window into two panes. Use the top and bottom as stopping places.",
      "Divide cada ventana en dos con una línea. Ve del borde de arriba hasta el de abajo.",
      "Divide cada ventana en dos con una línea. Ve del borde de arriba hasta el de abajo.",
      "Partage chaque fenêtre en deux carreaux. Pars du haut et arrête-toi en bas.",
      "Teil jedes Fenster in zwei Scheiben. Beginne am oberen Rand und halte am unteren Rand an.",
      "Dividi ogni finestra in due vetri. Parti dal bordo in alto e fermati a quello in basso.",
      "Verdeel elk raam in twee ruitjes. Begin bovenaan en stop bij de onderrand.",
    ], line("M59 154 V177", 2.6), line("M124 154 V177", 2.6)),

    turn("doorHandle", [
      "Add a little round doorknob, just inside one edge of the door. Imagine turning it.",
      "Agrega una manija redonda cerca de un borde de la puerta. Imagínate girándola.",
      "Añade un pomo redondo cerca del borde de la puerta. Imagínate girándolo.",
      "Ajoute une poignée ronde près du bord de la porte. Imagine que tu la tournes.",
      "Setz einen runden Knauf nah an den Türrand. Stell dir vor, wie du ihn drehst.",
      "Aggiungi un pomello tondo vicino al bordo della porta. Immagina di girarlo.",
      "Zet een ronde knop vlak bij de rand van de deur. Doe alsof je hem omdraait.",
    ], dot(98, 184, 3.3, gold, 2)),

    turn("pathLeft", [
      "From the left foot of the door, curve down and out towards you.",
      "Desde la esquina inferior izquierda de la puerta, baja en curva hacia afuera.",
      "Desde la esquina inferior izquierda de la puerta, baja en curva hacia fuera.",
      "Pars du bas de la porte à gauche. Descends en courbe vers l’extérieur.",
      "Zieh von der linken unteren Türecke einen Bogen nach unten und außen.",
      "Dall’angolo in basso a sinistra della porta scendi in curva verso l’esterno.",
      "Ga vanaf de linkeronderhoek van de deur in een bocht omlaag naar buiten.",
    ], line("M79 206 C85 228 52 230 45 259", 4)),

    turn("pathRight", [
      "Start at the other corner. Let the path grow wider as it comes closer.",
      "Empieza en la otra esquina. Ensancha el camino a medida que se acerca.",
      "Empieza en la otra esquina. Ensancha el camino a medida que se acerca.",
      "Pars de l’autre coin. Élargis le chemin en venant vers toi.",
      "Beginne an der anderen Ecke. Lass den Weg zu dir hin breiter werden.",
      "Parti dall’altro angolo. Allarga il sentiero man mano che si avvicina.",
      "Begin bij de andere hoek. Maak het pad naar je toe steeds breder.",
    ], joined("M105 206 C131 227 105 230 130 259", "H45 C52 230 85 228 79 206", ice, 4)),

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
      "Draw a hill under the little house. Lift your pencil where the house hides the hill.",
      "Haz una colina bajo la casita. Levanta el lápiz donde la casita tapa la colina.",
      "Haz una colina bajo la casita. Levanta el lápiz donde la casita tapa la colina.",
      "Trace une colline sous la petite maison. Lève ton crayon là où elle cache la colline.",
      "Zeichne einen Hügel unter dem kleinen Haus. Heb den Stift ab, wo das Haus den Hügel verdeckt.",
      "Traccia una collina sotto la casetta. Alza la matita dove la casetta nasconde la collina.",
      "Teken een heuvel onder het huisje. Til je potlood op waar het huisje de heuvel bedekt.",
    ], line("M145 158 Q175 145 217 139",4), line("M274 139 Q286 141 296 145",4)),

    turn("triangle", [
      "Fit a little triangular fir between the houses. Join it to the hill with a short trunk.",
      "Coloca un abeto triangular entre las casas. Únelo a la colina con un tronco corto.",
      "Coloca un abeto triangular entre las casas. Únelo a la colina con un tronco corto.",
      "Glisse un petit sapin triangulaire entre les maisons. Relie-le à la colline par un tronc court.",
      "Setz eine kleine dreieckige Tanne zwischen die Häuser. Lass den kurzen Stamm bis zum Hügel reichen.",
      "Fai un piccolo abete triangolare fra le case. Uniscilo alla collina con un tronco corto.",
      "Teken tussen de huizen een kleine driehoekige den. Laat een korte stam tot aan de heuvel komen.",
    ], ["M164 131 L183 83 L202 131 Z", mint, ink, 4], line("M183 131 V145", 5, ginger)),

    turn("height", [
      "Bring a bigger fir closer. Draw zigzag sides low on the right, with a short trunk below.",
      "Acerca un abeto grande. Abajo a la derecha, dibuja los lados en zigzag y un tronco corto debajo.",
      "Acerca un abeto grande. Abajo a la derecha, dibuja los lados en zigzag y un tronco corto debajo.",
      "Rapproche un plus grand sapin. En bas à droite, fais des côtés en zigzag, puis un petit tronc dessous.",
      "Hol eine größere Tanne näher heran. Zeichne rechts unten zwei Zickzackseiten und darunter einen kurzen Stamm.",
      "Avvicina un abete più grande. In basso a destra fai i lati a zigzag e un tronco corto sotto.",
      "Haal een grotere den dichterbij. Teken rechtsonder de zijkanten in zigzag en eronder een korte stam.",
    ], ["M173 238 L194 211 H185 L213 155 L241 211 H232 L253 238Z", pine, ink, 4], line("M213 238 V256", 5, ginger)),

    turn("wavy", [
      "Roll a hill from the right wall. Lift at the big tree and start again on the other side.",
      "Desde la pared derecha, dibuja una colina. Levanta el lápiz junto al árbol grande y sigue al otro lado.",
      "Desde la pared derecha, dibuja una colina. Levanta el lápiz junto al árbol grande y sigue al otro lado.",
      "Pars du mur de droite pour la colline. Lève ton crayon au grand sapin et reprends de l’autre côté.",
      "Zieh vom rechten Hausrand einen Hügel. Heb den Stift an der großen Tanne ab und setz dahinter wieder an.",
      "Dal muro a destra disegna una collina. Alza la matita al grande abete e riprendi dall’altra parte.",
      "Laat bij de rechtermuur een heuvel beginnen. Til je potlood op bij de grote den en ga aan de andere kant verder.",
    ], line("M145 192 Q171 192 197 187", 4.4), line("M227 183 Q264 174 297 195", 4.4)),

    turn("stars", [
      "Take turns dotting distant lights in the sky. Even one little star is enough.",
      "Túrnense para poner puntos de luz en el cielo. Una sola estrella basta.",
      "Turnaos para poner puntos de luz en el cielo. Con una estrella basta.",
      "À tour de rôle, ajoutez des points de lumière dans le ciel. Une seule étoile suffit.",
      "Tupft abwechselnd Lichtpunkte an den Himmel. Ein einziger Stern reicht.",
      "Aggiungete a turno puntini di luce in cielo. Basta anche una stella.",
      "Zet om de beurt lichtstipjes aan de hemel. Eén ster is al genoeg.",
    ], dot(81, 42, 4, gold), sparkle(148, 39, 16), dot(213, 48, 4, gold), sparkle(267, 33, 9)),
  ],
}

// Follow the rocker’s shallow arc and align each hoof with it.
const horse = {
  id: "horse",
  title: ["Rocking horse", "Caballito de madera", "Caballito balancín", "Cheval à bascule", "Schaukelpferd", "Cavallo a dondolo", "Hobbelpaard"],
  steps: [
    turn("lowCurve", [
      "Our horse will rock on a curve. Near the bottom, sweep a smile almost as wide as your paper.",
      "El caballo se mecerá sobre una curva. Abajo, dibuja una sonrisa casi tan ancha como la hoja.",
      "El caballo se balanceará sobre una curva. Abajo, dibuja una sonrisa casi tan ancha como la hoja.",
      "Le cheval va se balancer sur une courbe. En bas, trace un sourire presque aussi large que ta feuille.",
      "Unser Pferd schaukelt auf einem Bogen. Zeichne unten ein Lächeln, fast so breit wie dein Blatt.",
      "Il cavallino dondolerà su una curva. In basso disegna un sorriso largo quasi quanto il foglio.",
      "Ons paard schommelt op een boog. Teken onderaan een glimlach die bijna zo breed is als je papier.",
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
      "Under the front of the tummy, slant two lines down to the left. Stop at the rocker.",
      "Bajo la parte delantera de la barriga, baja con dos líneas hacia la izquierda. Para en la base curva.",
      "Bajo la parte delantera de la barriga, baja con dos líneas hacia la izquierda. Para en la base curva.",
      "À l’avant du ventre, fais descendre deux traits vers la gauche. Arrête-toi sur le patin.",
      "Zieh vorn am Bauch zwei schräge Linien nach links unten. Halte an der Kufe an.",
      "Davanti, sotto la pancia, traccia due linee verso il basso a sinistra. Fermati sulla base curva.",
      "Trek vooraan onder de buik twee lijnen schuin naar linksonder. Stop bij de gebogen plank.",
    ], joined("M102 170 L74 223", "Q86 227 103 230 L129 177", toast), line("M129 177 L103 230", 4.8)),

    turn("spread", [
      "Slant the back leg right. The gap between the feet gets wider.",
      "Inclina la pata trasera a la derecha para separar más los cascos.",
      "Inclina la pata trasera a la derecha para separar más los cascos.",
      "Penche la patte arrière à droite. L’espace entre les sabots s’élargit.",
      "Neige das Hinterbein nach rechts. So stehen die Hufe weiter auseinander.",
      "Inclina la zampa dietro a destra. Così gli zoccoli sono più distanti.",
      "Laat het achterbeen naar rechts leunen. Zo staan de hoeven verder uit elkaar.",
    ], joined("M181 177 L209 232", "Q224 230 238 225 L208 170", toast), line("M208 170 L238 225", 4.8)),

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
    ], ["M103 83 L73 103 C54 118 27 97 42 76 Q54 59 84 42", toast]),

    turn("point", [
      "Go up from the top of the nose to a pointed ear and back down.",
      "Desde la parte alta del hocico, sube hasta la punta de la oreja y vuelve a bajar.",
      "Desde la parte alta del hocico, sube hasta la punta de la oreja y vuelve a bajar.",
      "En haut du museau, monte jusqu’à la pointe de l’oreille, puis redescends.",
      "Geh oben von der Schnauze zur Ohrspitze hoch und wieder hinunter.",
      "Dalla parte alta del muso sali alla punta dell’orecchio e ridiscendi.",
      "Ga van boven op de snuit omhoog naar een puntig oor en weer omlaag.",
    ], ["M84 42 Q81 29 86 17 Q106 21 109 42", toast]),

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
    ], dot(89, 62, 6.5), dot(52, 83, 3.2)),

    turn("band", [
      "Give our horse a ribbon. Draw two sloping lines across the nose, with a narrow gap.",
      "Ponle una cinta al caballo. Cruza el hocico con dos líneas inclinadas y deja un espacio pequeño entre ellas.",
      "Ponle una cinta al caballo. Cruza el hocico con dos líneas inclinadas y deja un espacio pequeño entre ellas.",
      "Un ruban pour le cheval ! Trace deux traits penchés en travers du museau et laisse un petit espace entre eux.",
      "Gib unserem Pferd ein Band. Zieh zwei schräge Linien über die Schnauze. Lass ein wenig Platz dazwischen.",
      "Un nastro per il cavallo! Traccia due linee inclinate sul muso e lascia poco spazio tra loro.",
      "Geef ons paard een lint. Trek twee schuine lijnen over de snuit met een kleine ruimte ertussen.",
    ], ["M62 56 Q74 72 86 94", red, ink, 3, "M62 56 Q74 72 86 94 L77 100 Q64 80 54 63Z"], line("M54 63 Q64 80 77 100", 3)),

    turn("smile", [
      "Try a tiny smile near the end of the nose. A little curl can change the face.",
      "Prueba una sonrisita en la punta del hocico. ¡Una curva pequeña puede cambiarle la cara!",
      "Prueba una sonrisita en la punta del hocico. ¡Una curva pequeña puede cambiarle la cara!",
      "Essaie un sourire au bout du museau. Un petit trait courbe peut changer toute la tête !",
      "Versuch ein Lächeln vorn am Maul. Schon ein kleiner Bogen kann den Ausdruck ändern.",
      "Prova un sorrisetto in punta al muso. Basta una piccola curva per cambiare espressione.",
      "Probeer een glimlachje aan het eind van de snuit. Eén boogje kan het hele gezicht veranderen.",
    ], line("M47 104 Q61 103 62 94", 3)),

    turn("leafPoint", [
      "Sweep the tail out to a point, then curve back to the body.",
      "Lleva la cola hacia afuera hasta una punta. Vuelve al cuerpo en curva.",
      "Lleva la cola hacia fuera hasta una punta. Vuelve al cuerpo en curva.",
      "Étire la queue en pointe, puis reviens en courbe vers le corps.",
      "Schwing den Schweif bis zur Spitze hinaus, dann im Bogen zurück zum Körper.",
      "Allunga la coda fino alla punta e torna al corpo con una curva.",
      "Zwaai de staart naar een punt en buig terug naar het lijf.",
    ], ["M222 122 C261 80 265 151 301 153 Q271 197 258 161 Q245 135 237 143", ginger, ink, 4.5]),

    turn("texture", [
      "Follow the tail’s bend with one light line. See how it suggests hair?",
      "Sigue la curva de la cola con una línea suave. ¿Ves cómo parece pelo?",
      "Sigue la curva de la cola con una línea suave. ¿Ves cómo parece pelo?",
      "Suis la courbe de la queue d’un trait léger. Tu vois comme on imagine les crins ?",
      "Folge der Biegung des Schweifs mit einem leichten Strich. Siehst du die Haare?",
      "Segui la curva della coda con una linea leggera. Vedi come suggerisce i crini?",
      "Volg de bocht van de staart met een lichte lijn. Zie je de haren al?",
    ], line("M239 122 C255 119 266 164 281 158", 3.2, gold)),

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
    ], sparkle(161,135,15)),
  ],
}

// Use a field of colour and a few feather marks to make a robin.
const robin = {
  id: "robin",
  title: ["Robin on holly", "Petirrojo en el acebo", "Petirrojo en el acebo", "Rouge-gorge sur le houx", "Rotkehlchen auf Stechpalme", "Pettirosso sull’agrifoglio", "Roodborstje op hulst"],
  steps: [
    turn("branchTop", [
      "Our robin needs a perch. Start low on the left and let a branch rise gently to the right.",
      "Vamos a darle una rama al petirrojo. Empieza abajo a la izquierda y sube suavemente hacia la derecha.",
      "Vamos a darle una rama al petirrojo. Empieza abajo a la izquierda y sube suavemente hacia la derecha.",
      "Un perchoir pour le rouge-gorge ! Pars en bas à gauche et fais monter une branche doucement vers la droite.",
      "Unser Rotkehlchen braucht einen Sitzplatz. Lass links unten einen Ast beginnen und nach rechts leicht ansteigen.",
      "Un ramo per il pettirosso! Parti in basso a sinistra e sali dolcemente verso destra.",
      "Ons roodborstje wil ergens zitten. Begin linksonder en laat een tak zachtjes naar rechts omhoog gaan.",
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
    ], ["M145 57 C86 63 55 139 111 169 C167 197 244 164 244 85", toast]),

    turn("birdHead", [
      "Round a smaller head over the gap. Leave a tiny opening on the right for a beak.",
      "Haz una cabeza redonda más pequeña en la abertura. Deja un huequito a la derecha para el pico.",
      "Dibuja una cabeza redonda más pequeña en la abertura. Deja un hueco a la derecha para el pico.",
      "Arrondis une tête plus petite dans l’espace libre. Laisse une ouverture à droite pour le bec.",
      "Setz einen kleineren runden Kopf in die Lücke. Lass rechts Platz für den Schnabel.",
      "Nello spazio libero arrotonda una testa più piccola. Lascia a destra un’apertura per il becco.",
      "Teken een kleinere ronde kop boven de opening. Laat rechts een gaatje voor de snavel.",
    ], joined("M145 57 C158 4 239 8 247 59", "L245 79 L244 85", toast), line("M245 79 Q244 82 244 85", 4.8)),

    turn("beak", [
      "From the gap, go right to a point and back to the head for a little beak.",
      "Desde la abertura, ve a una punta a la derecha y vuelve a la cabeza para formar el pico.",
      "Desde la abertura, ve a una punta a la derecha y vuelve a la cabeza para formar el pico.",
      "Pars de l’ouverture, va en pointe à droite et reviens vers la tête pour faire le bec.",
      "Geh von der Lücke nach rechts zur Spitze und zurück zum Kopf. Das ist der Schnabel.",
      "Dall’apertura vai verso destra fino alla punta del becco e torna alla testa.",
      "Ga vanaf de opening naar een punt rechts en terug naar de kop voor de snavel.",
    ], ["M247 59 L275 70 L245 79", gold, ink, 4]),

    turn("birdEye", [
      "Above and behind the beak, place one dark eye.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Un poco más arriba y detrás del pico, coloca un ojo oscuro.",
      "Place un œil foncé un peu au-dessus et en arrière du bec.",
      "Setz das dunkle Auge etwas höher und weiter hinten als den Schnabel.",
      "Metti un occhio scuro un po’ più in alto e dietro al becco.",
      "Zet een donker oog iets boven en achter de snavel.",
    ], dot(212, 54, 10, ink)),

    turn("shineLight", [
      "Save a little white circle near the top of the eye. See it catch the light?",
      "Deja un circulito blanco en la parte alta del ojo. ¿Ves el brillo?",
      "Deja un circulito blanco en la parte alta del ojo. ¿Ves el brillo?",
      "Garde un petit rond blanc en haut de l’œil. Tu vois comme il brille ?",
      "Lass oben im Auge einen kleinen Kreis weiß. Siehst du es glänzen?",
      "Lascia un cerchietto bianco in alto nell’occhio. Vedi come brilla?",
      "Laat boven in het oog een klein rondje wit. Zie je het oog glinsteren?",
    ], ["M209 47 C213 47 213 53 209 53 C205 53 205 47 209 47Z", snow, snow, 1.2]),

    turn("wing", [
      "Inside the body, curve a leaf-shaped wing. Aim the tip down to the left.",
      "Dentro del cuerpo dibuja un ala en forma de hoja. La punta va hacia abajo a la izquierda.",
      "Dentro del cuerpo dibuja un ala en forma de hoja. La punta va hacia abajo a la izquierda.",
      "Dans le corps, dessine une aile en forme de feuille. Dirige la pointe en bas à gauche.",
      "Zeichne in den Körper einen Flügel wie ein Blatt. Lass die Spitze nach links unten zeigen.",
      "Dentro il corpo disegna un’ala a forma di foglia. Punta in basso a sinistra.",
      "Teken in het lijf een vleugel als een blad. Laat de punt naar linksonder wijzen.",
    ], ["M99 137 C105 74 159 62 166 95 Q180 140 99 137Z", ginger, ink, 4]),

    turn("feather", [
      "For a feather, try one light curve inside the wing, towards the tip.",
      "Para una pluma, prueba una curva suave dentro del ala, hacia la punta.",
      "Para una pluma, prueba una curva suave dentro del ala, hacia la punta.",
      "Pour une plume, essaie une courbe légère dans l’aile, vers la pointe.",
      "Für eine Feder zieh im Flügel einen leichten Bogen zur Spitze.",
      "Per una piuma prova una curva leggera dentro l’ala, verso la punta.",
      "Probeer voor een veer een licht boogje in de vleugel, richting de punt.",
    ], line("M151 104 Q144 120 118 123", 4, gold)),

    turn("birdTail", [
      "Sweep a long tail down to the left. Stop where the body hides it.",
      "Traza una cola larga hacia abajo a la izquierda. Detente donde el cuerpo la tapa.",
      "Traza una cola larga hacia abajo a la izquierda. Detente donde el cuerpo la tapa.",
      "Trace une longue queue vers le bas à gauche. Arrête-toi là où le corps la cache.",
      "Schwing den Schwanz nach links unten. Hör dort auf, wo der Körper ihn verdeckt.",
      "Traccia una coda lunga verso il basso a sinistra. Fermati dove la copre il corpo.",
      "Buig de lange staart naar linksonder. Stop waar het lijf ervoor zit.",
    ], ["M84 111 Q51 127 22 168 Q61 169 98 159", ginger, ink, 4.4]),

    turn("birdLegs", [
      "Bring one short, thin leg down from the belly to the branch.",
      "Baja una pata corta y delgada desde la barriga hasta la rama.",
      "Baja una pata corta y delgada desde la barriga hasta la rama.",
      "Fais descendre une patte courte et fine du ventre jusqu’à la branche.",
      "Zieh ein kurzes, dünnes Bein vom Bauch bis zum Ast.",
      "Fai scendere una zampetta sottile dalla pancia fino al ramo.",
      "Trek een kort, dun pootje van de buik omlaag naar de tak.",
    ], line("M143 178 L147 204", 4)),

    turn("birdSecondLeg", [
      "Leave a small gap. Draw the other leg in the same direction.",
      "Deja un espacio pequeño. Dibuja la otra pata en la misma dirección.",
      "Deja un espacio pequeño. Dibuja la otra pata en la misma dirección.",
      "Laisse un petit espace. Trace l’autre patte dans le même sens.",
      "Lass etwas Platz. Zieh das andere Bein in dieselbe Richtung.",
      "Lascia un piccolo spazio. Disegna l’altra zampa nella stessa direzione.",
      "Laat wat ruimte vrij. Teken de andere poot in dezelfde richting.",
    ], line("M174 176 L178 202", 4)),

    turn("shortLine", [
      "Now give each foot a little toe. Curl it over the branch like a hook.",
      "Ahora haz un dedo en cada patita. Cúrvalo sobre la rama como un gancho.",
      "Ahora haz un dedo en cada pata. Cúrvalo sobre la rama como un gancho.",
      "Ajoute un doigt à chaque patte. Recourbe-le en crochet sur la branche.",
      "Gib jedem Fuß eine Zehe. Bieg sie wie einen Haken über den Ast.",
      "Aggiungi un dito a ogni zampetta. Piegalo sul ramo come un uncino.",
      "Geef elk pootje een teen. Krul die als een haakje over de tak.",
    ], line("M147 204 Q156 198 157 211", 3.3), line("M178 202 Q187 196 188 209", 3.3)),

    turn("birdChest", [
      "Nest a smaller oval inside the right side of the body for a red breast.",
      "Haz un óvalo más pequeño dentro del cuerpo, a la derecha, para el pecho rojo.",
      "Haz un óvalo más pequeño dentro del cuerpo, a la derecha, para el pecho rojo.",
      "Trace un petit ovale à droite dans le corps pour la gorge rouge.",
      "Zeichne rechts im Körper ein kleineres Oval für die rote Brust.",
      "Fai un ovale più piccolo a destra dentro il corpo per il petto rosso.",
      "Teken rechts in het lijf een kleiner ovaal voor de rode borst.",
    ], ["M209 74 C244 74 225 155 196 155 C168 155 170 74 209 74Z", red, ink, 4]),

    turn("texture", [
      "Try a few little dips on the breast. Lift your pencil between groups of feathers.",
      "Haz unas curvitas en el pecho. Levanta el lápiz entre un grupo de plumas y el siguiente.",
      "Haz unas curvitas en el pecho. Levanta el lápiz entre un grupo de plumas y el siguiente.",
      "Fais quelques petits creux sur le poitrail. Lève ton crayon entre les groupes de plumes.",
      "Versuch ein paar kleine Bögen auf der Brust. Heb den Stift zwischen den Federgruppen ab.",
      "Prova qualche archetto sul petto. Alza la matita tra un gruppo di piume e l’altro.",
      "Probeer een paar boogjes op de borst. Til je potlood op tussen de groepjes veren.",
    ], line("M190 103 Q193 111 199 104 Q203 113 209 105", 3, berry), line("M199 120 Q203 126 208 120", 3, berry)),

    turn("leafPoint", [
      "Below the branch, curve out to points and back to make two holly leaves.",
      "Debajo de la rama, traza curvas que se unen en puntas para hacer dos hojas de acebo.",
      "Debajo de la rama, traza curvas que se unen en puntas para hacer dos hojas de acebo.",
      "Sous la branche, relie des courbes en pointe pour former deux feuilles de houx.",
      "Zeichne unter dem Ast zwei Stechpalmenblätter. Verbinde die Bögen zu Spitzen.",
      "Sotto il ramo unisci curve a punta per disegnare due foglie di agrifoglio.",
      "Teken onder de tak twee hulstblaadjes met boogjes die samen puntjes vormen.",
    ], ["M204 217 Q187 207 165 221 Q178 233 156 245 Q181 238 184 256 Q191 232 204 217Z", pine, ink, 3.5],
       ["M235 216 Q246 200 265 211 Q257 226 286 232 Q261 234 259 251 Q246 229 235 216Z", mint, ink, 3.5]),

    turn("dots", [
      "Dot berries between the leaves. Tell each other where your robins might fly.",
      "Pon bayas entre las hojas. Cuéntense adónde volarán sus petirrojos.",
      "Pon bayas entre las hojas. Contaos adónde volarán vuestros petirrojos.",
      "Ajoute des baies entre les feuilles. Racontez-vous où iront vos rouges-gorges.",
      "Tupfe Beeren zwischen die Blätter. Erzählt euch, wohin eure Rotkehlchen fliegen.",
      "Metti delle bacche fra le foglie. Raccontatevi dove voleranno i vostri pettirossi.",
      "Zet besjes tussen de bladeren. Vertel elkaar waar jullie roodborstjes heen vliegen.",
    ], dot(209, 218, 9, red, 3), dot(228, 217, 9, red, 3), dot(219, 235, 9, berry, 3)),
  ],
}

// A frame within a frame. Point out how a smaller flame echoes a larger one.
const hearth = {
  id: "hearth",
  title: ["Christmas fireplace", "Chimenea navideña", "Chimenea de Navidad", "Cheminée de Noël", "Weihnachtskamin", "Camino di Natale", "Kersthaard"],
  steps: [
    turn("box", [
      "Let’s build our fireplace around a broad rectangle. Leave space for a shelf above and a step below.",
      "Empieza la chimenea con un rectángulo ancho. Deja espacio para una repisa arriba y un escalón abajo.",
      "Empieza la chimenea con un rectángulo ancho. Deja sitio para una repisa arriba y un escalón debajo.",
      "Commençons la cheminée par un large rectangle. Garde de la place pour une tablette en haut et une marche en bas.",
      "Beginne den Kamin mit einem breiten Rechteck. Lass oben Platz für ein Brett und unten für eine Stufe.",
      "Inizia il camino con un rettangolo largo. Lascia spazio per una mensola sopra e un gradino sotto.",
      "Begin de haard met een brede rechthoek. Laat bovenaan ruimte voor een plank en onderaan voor een opstapje.",
    ], ["M46 62 H274 V231 H46 Z", cream]),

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
    ], ["M99 231 V172 C99 93 221 93 221 172 V231", blue]),

    turn("lowCurve", [
      "Rest a log at the foot of your arch. Try a long shape with a rounded end.",
      "Pon un tronco al pie del arco. Haz una forma larga con un extremo redondeado.",
      "Pon un tronco al pie del arco. Haz una forma larga con un extremo redondeado.",
      "Pose une bûche au pied de l’arche. Essaie une forme longue avec un bout arrondi.",
      "Leg ein Holzscheit unten in den Bogen. Zeichne eine lange Form mit einem runden Ende.",
      "Appoggia un ceppo alla base dell’arco. Prova una forma lunga con un’estremità tonda.",
      "Leg een houtblok onder in de boog. Maak een lange vorm met een rond uiteinde.",
    ], ["M122 231 C109 231 109 210 122 210 H198 C211 210 211 231 198 231", ginger, ink, 3.5]),

    turn("insideCurve", [
      "Follow one end with a curve just inside. Now you can see the cut end of the log.",
      "Repite la curva de un extremo por dentro. Ya se ve el corte del tronco.",
      "Repite la curva de un extremo por dentro. Ya se ve el corte del tronco.",
      "Suis la courbe du bout à l’intérieur. On voit maintenant le bois coupé.",
      "Folge innen der Rundung an einem Ende. So wird die Schnittfläche sichtbar.",
      "Segui la curva di un’estremità all’interno. Ora puoi vedere il taglio del ceppo.",
      "Volg de bocht aan één kant vanbinnen. Nu zie je waar het hout is gezaagd.",
    ], joined("M122 210 C135 210 135 231 122 231", "C109 231 109 210 122 210", toast, 3)),

    turn("point", [
      "A flame on paper can dance! Sway up to a point, then bend down to the log.",
      "¡La llama de papel puede bailar! Sube en curva hasta una punta y baja hasta el tronco.",
      "¡La llama de papel puede bailar! Sube en curva hasta una punta y baja hasta el tronco.",
      "Notre flamme de papier danse ! Monte en courbe jusqu’à une pointe, puis redescends sur la bûche.",
      "Eine Flamme auf Papier kann tanzen! Schwing zu einer Spitze hoch und zum Holzscheit zurück.",
      "La fiamma di carta balla! Sali con una curva fino a una punta e ridiscendi verso il ceppo.",
      "Je papieren vlam danst! Zwaai omhoog naar een punt en buig terug naar het houtblok.",
    ], ["M146 210 C105 193 158 159 152 125 Q182 143 179 174 L193 161 C208 190 191 205 178 210", red, ink, 4]),

    turn("flame", [
      "Nest a smaller flame inside. Leave a border for a second colour.",
      "Agrega una llama más pequeña adentro. Deja un borde para otro color.",
      "Añade una llama más pequeña dentro. Deja un borde para otro color.",
      "Glisse une petite flamme dedans. Garde un bord pour une autre couleur.",
      "Zeichne eine kleinere Flamme hinein. Lass einen Rand für eine zweite Farbe.",
      "Disegna una fiamma più piccola dentro. Lascia un bordo per un secondo colore.",
      "Zet er een kleinere vlam in. Laat een rand voor een tweede kleur.",
    ], ["M161 164 C157 179 135 190 153 201 Q169 211 179 191 Q177 177 161 164Z", gold, ink, 3.3]),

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

    turn("mirror", [
      "Curve around the tip of each stocking. Let the curves face opposite ways, like a mirror.",
      "Rodea la punta de cada media con una curva. Ponlas de frente, como en un espejo.",
      "Rodea la punta de cada calcetín con una curva. Ponlas frente a frente, como en un espejo.",
      "Dessine une courbe au bout de chaque chaussette. Mets-les face à face comme dans un miroir.",
      "Zieh einen Bogen um jede Sockenspitze. Lass die Bögen wie im Spiegel zueinander zeigen.",
      "Segui la punta di ogni calza con una curva. Fai due curve una di fronte all’altra, come allo specchio.",
      "Maak een boogje bij de punt van elke sok. Laat de boogjes naar elkaar kijken, net als in een spiegel.",
    ], joined("M97 101 Q87 118 104 127", "C127 114 112 91 97 101", snow, 3.4),
       joined("M223 101 Q233 118 216 127", "C193 114 208 91 223 101", snow, 3.4)),

    turn("stone", [
      "Try a few little rectangular bricks beside the arch. Leave a gap between bricks.",
      "Prueba unos ladrillitos rectangulares a los lados del arco. Deja un espacio entre ellos.",
      "Prueba unos ladrillos rectangulares a los lados del arco. Deja hueco entre ellos.",
      "Essaie quelques petites briques rectangulaires de chaque côté de l’arche. Espace-les un peu.",
      "Zeichne ein paar rechteckige Ziegel neben den Bogen. Lass kleine Lücken dazwischen.",
      "Prova qualche mattoncino rettangolare ai lati dell’arco. Lascia un po’ di spazio tra i mattoni.",
      "Teken een paar rechthoekige stenen naast de boog. Laat kleine stukjes vrij tussen de stenen.",
    ], ["M57 162 H87 V177 H57Z", toast, ink, 3], ["M65 185 H92 V199 H65Z", toast, ink, 3],
       ["M228 183 H254 V198 H228Z", toast, ink, 3], ["M240 206 H264 V219 H240Z", toast, ink, 3]),

    turn("pattern", [
      "Decorate the shelf together. Take turns choosing the next shape.",
      "Decoren la repisa juntos. Túrnense para elegir la siguiente forma.",
      "Decorad la repisa juntos. Turnaos para elegir la siguiente forma.",
      "Décorez la tablette ensemble. Choisissez une forme chacun à votre tour.",
      "Schmückt das Brett zusammen. Wählt abwechselnd die nächste Form.",
      "Decorate insieme la mensola. Scegliete a turno la forma successiva.",
      "Versier samen de plank. Kies om de beurt de volgende vorm.",
    ], sparkle(95,48,8), dot(127,48,5,blush), sparkle(160,48,8), dot(193,48,5,blush), sparkle(225,48,8)),
  ],
}

// Let widths and spacing change together as the lights ripple across the sky.
const aurora = {
  id: "aurora",
  title: ["Northern lights", "Aurora boreal", "Aurora boreal", "Aurore boréale", "Nordlichter", "Aurora boreale", "Noorderlicht"],
  steps: [
    turn("wavy", [
      "Let’s save most of the page for the lights. Down low, sweep over a snowy hill and into a dip.",
      "Deja casi toda la hoja para las luces. Abajo, sube por una colina nevada y baja a un valle.",
      "Deja casi toda la hoja para las luces. Abajo, sube por una colina nevada y baja a un valle.",
      "Garde presque toute la feuille pour les lumières. En bas, monte sur une colline enneigée et redescends dans un creux.",
      "Lass viel Platz für die Lichter. Schwing unten auf dem Blatt über einen Schneehügel in eine Mulde.",
      "Lascia quasi tutto il foglio per le luci. In basso sali su una collina innevata e scendi a valle.",
      "Houd veel ruimte vrij voor het licht. Ga onderaan je papier over een sneeuwheuvel en dan omlaag het dal in.",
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
    ], joined("M51 111 C120 67 130 174 226 56", "C146 142 111 18 51 111", lagoon, 3.5)),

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

    turn("doubleCurve", [
      "Send a second ribbon above the first. Leave a sliver of dark sky between them.",
      "Pon otra cinta encima de la primera. Deja una tirita de cielo oscuro entre las dos.",
      "Dibuja otra cinta sobre la primera. Deja una franja de cielo oscuro entre las dos.",
      "Fais flotter un deuxième ruban au-dessus du premier. Laisse un filet de ciel sombre entre les deux.",
      "Lass ein zweites Band über dem ersten schweben. Lass dazwischen einen schmalen Streifen Himmel frei.",
      "Fai ondeggiare un altro nastro sopra il primo. Lascia una striscia di cielo scuro tra i due.",
      "Laat een tweede lint boven het eerste zweven. Houd een dun strookje donkere lucht vrij ertussen.",
    ], ["M100 61 C140 47 151 81 207 49 Q171 88 100 61Z", "#bfa6fa", ink, 3.2]),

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
      "Try a fir in the dip. Zigzag down both sides and add a trunk that reaches the snow.",
      "Prueba un abeto en el valle. Baja en zigzag por los dos lados y agrega un tronco que llegue a la nieve.",
      "Prueba un abeto en el valle. Baja en zigzag por los dos lados y añade un tronco que llegue a la nieve.",
      "Essaie un sapin dans le creux. Descends des deux côtés en zigzag et ajoute un tronc jusqu’à la neige.",
      "Setz eine Tanne in die Mulde. Zeichne die Seiten im Zickzack und den Stamm bis zum Schnee.",
      "Prova un abete nella valle. Scendi a zigzag sui due lati e aggiungi un tronco che arrivi alla neve.",
      "Probeer een den in het dal. Ga aan beide kanten zigzaggend omlaag en teken de stam tot aan de sneeuw.",
    ], joined("M226 113 L198 169 H208 L187 207", "H265 L244 169 H254 L226 113", pine, 4),
       line("M226 113 L254 169 H244 L265 207 H187", 4),
       ["M219 207 V230", ginger, ink, 4, "M219 230 V207 H233 V230Z"], line("M233 207 V230", 4)),

    turn("wavyLine", [
      "Imagine snow on the branches. Let a wavy line mark how far down it reaches.",
      "Imagina nieve en las ramas. Dibuja una línea ondulada para mostrar hasta dónde llega.",
      "Imagina nieve en las ramas. Dibuja una línea ondulada para mostrar hasta dónde llega.",
      "Imagine de la neige sur les branches. Fais onduler un trait là où la neige s’arrête.",
      "Stell dir Schnee auf den Zweigen vor. Zeig mit einer Wellenlinie, wie weit er reicht.",
      "Immagina la neve sui rami. Una linea ondulata mostra fin dove arriva.",
      "Denk aan sneeuw op de takken. Laat met een golflijn zien tot waar de sneeuw komt.",
    ], joined("M74 143 Q81 151 87 142 Q93 153 102 143", "L88 114", snow, 3),
       joined("M207 151 Q216 160 225 149 Q233 160 245 151", "L226 113", snow, 3)),

    turn("stars", [
      "Take turns adding stars. Try a tiny dot for the most distant one.",
      "Túrnense para agregar estrellas. Prueba un punto diminuto para la más lejana.",
      "Turnaos para añadir estrellas. Prueba un punto diminuto para la más lejana.",
      "Ajoutez des étoiles à tour de rôle. Essaie un petit point pour la plus lointaine.",
      "Setzt abwechselnd Sterne. Probier für den fernsten einen winzigen Punkt.",
      "Aggiungete a turno delle stelle. Prova un puntino per quella più lontana.",
      "Voeg om de beurt sterren toe. Probeer een stipje voor de verste ster.",
    ], dot(181, 39, 3.5, lemon, 2), dot(116, 133, 3, snow, 2), dot(263, 159, 3, snow, 2),
       sparkle(142, 40, 10), sparkle(182, 136, 12), sparkle(243, 106, 9)),
  ],
}

export default [cottage, globe, sleigh, bear, train, village, horse, robin, hearth, aurora]
