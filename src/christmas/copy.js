// A column is a written locale. The three English speakers share captions.
const columns = ["en-GB", "es-419", "es-ES", "fr-FR", "de-DE", "it-IT", "nl-NL"];
export const textIndex = locale => Math.max(0, columns.indexOf(locale));

// The classic catalogue uses the same language ID with a different speaker.
export const speakerFlag = locale => locale.id === "es-419" ? "🇲🇽" : locale.flag;

export const messages = {
  draw: ["Let’s draw", "¡Dibujemos la", "¡Dibujemos la", "Dessinons", "Wir malen", "Disegniamo il", "We tekenen"],
  christmas: ["Christmas!", "Navidad!", "Navidad!", "Noël !", "Weihnachten!", "Natale!", "Kerstmis!"],
  together: ["Watch here and draw together on paper.", "Miren aquí y dibujen juntos en papel.", "Mirad aquí y dibujad juntos en papel.", "Regardez ici et dessinez ensemble sur papier.", "Schaut zu und zeichnet zusammen auf Papier.", "Guardate qui e disegnate insieme su carta.", "Kijk hier en teken samen op papier."],
  lessons: ["Drawing lessons", "Clases de dibujo", "Clases de dibujo", "Cours de dessin", "Zeichenkurse", "Lezioni di disegno", "Tekenlessen"],
  beginner: ["Beginner", "Inicial", "Inicial", "Débutant", "Einstieg", "Principiante", "Beginner"],
  intermediate: ["Intermediate", "Intermedio", "Intermedio", "Intermédiaire", "Mittelstufe", "Intermedio", "Gemiddeld"],
  expert: ["Expert", "Avanzado", "Avanzado", "Expert", "Profi", "Esperto", "Gevorderd"],
  steps: ["steps", "pasos", "pasos", "étapes", "Schritte", "passaggi", "stappen"],
  step: ["Step # of %", "Paso # de %", "Paso # de %", "Étape # sur %", "Schritt # von %", "Passaggio # di %", "Stap # van %"],
  see: ["Look together", "Observen juntos", "Mirad juntos", "Observons ensemble", "Schaut genau hin", "Osserviamo insieme", "Kijk samen"],
  drawing: ["Draw together", "Dibujen juntos", "Dibujad juntos", "Dessinons ensemble", "Zeichnet zusammen", "Disegniamo insieme", "Teken samen"],
  colour: ["Add colour", "Ponle color", "Dale color", "Ajoute des couleurs", "Jetzt kommt Farbe", "Aggiungi colore", "Geef het kleur"],
  explore: ["Make it yours", "Hazlo a tu manera", "Hazlo a tu manera", "À toi d’inventer", "Deine eigene Idee", "Fallo a modo tuo", "Maak het van jou"],
  return: ["Back to lessons", "Volver a las clases", "Volver a las clases", "Retour aux cours", "Zurück zur Auswahl", "Torna alle lezioni", "Terug naar de lessen"],
  audio: ["Teacher’s voice", "Voz del profe", "Voz del profe", "Voix du prof", "Erzählstimme", "Voce guida", "Vertelstem"],
  paperSteps: ["Step pictures", "Dibujos por pasos", "Dibujos por pasos", "Étapes en images", "Schrittbilder", "Passaggi illustrati", "Stappen in beeld"],
  guideContinue: [
    "Continue with step pictures", "Continuar con dibujos por pasos", "Seguir con dibujos por pasos",
    "Continuer en images", "Mit Schrittbildern weiter", "Continua con le immagini", "Verder met stapplaatjes"
  ],
  guideTip: [
    "Start at the little dot. Try the new lines in red.",
    "Empieza en el puntito. Prueba las líneas nuevas que ves en rojo.",
    "Empieza en el puntito. Prueba las líneas nuevas que ves en rojo.",
    "Pars du petit point. Essaie de tracer les nouveaux traits en rouge.",
    "Beginne am kleinen Punkt. Probiere die neuen roten Linien aus.",
    "Parti dal puntino. Prova a tracciare le nuove linee rosse.",
    "Begin bij de stip. Probeer de nieuwe rode lijnen te tekenen."
  ],
  coach: [
    "Look together first. Start at the dot and follow the red lines on your own paper. Tiny details are optional.",
    "Primero miren juntos. Empiecen en el puntito y sigan las líneas rojas en su hoja. Pueden saltarse los detalles pequeños.",
    "Primero mirad juntos. Empezad en el puntito y seguid las líneas rojas en el papel. Podéis saltaros los detalles pequeños.",
    "Observez ensemble. Sur le papier, partez du petit point et suivez les traits rouges. Vous pouvez laisser de côté les petits détails.",
    "Schaut erst gemeinsam hin. Beginnt am Punkt und zeichnet die roten Linien auf eurem Papier nach. Kleine Details könnt ihr weglassen.",
    "Prima osservate insieme. Partite dal puntino e seguite le linee rosse sul vostro foglio. Potete saltare i piccoli dettagli.",
    "Kijk eerst samen. Begin bij de stip en volg de rode lijnen op je eigen papier. Kleine details mag je overslaan."
  ],
  invite: [
    "Draw on separate sheets. Let your child pick a detail for both of you to try.",
    "Usen hojas separadas. Deja que tu niño elija un detalle para que lo prueben juntos.",
    "Usad hojas distintas. Deja que tu peque elija un detalle para que lo probéis juntos.",
    "Dessinez chacun sur une feuille. Laissez votre enfant choisir un détail à essayer ensemble.",
    "Nehmt je ein Blatt. Lass dein Kind ein Detail auswählen, das ihr beide ausprobiert.",
    "Usate due fogli diversi. Lascia che il tuo bambino scelga un dettaglio da provare insieme.",
    "Teken ieder op een eigen vel. Laat je kind een detail kiezen om samen te proberen."
  ],
  togetherOnPaper: [
    "Each of you needs paper and a pencil. Bring colours if you like.",
    "Cada uno necesita papel y lápiz. Pueden traer colores.",
    "Necesitáis papel y lápiz para cada uno. Podéis traer colores.",
    "Prenez chacun une feuille et un crayon. Ajoutez des couleurs si vous voulez.",
    "Nehmt euch je ein Blatt und einen Bleistift. Wenn ihr mögt, auch Buntstifte.",
    "Prendete un foglio e una matita a testa. Se volete, anche i colori.",
    "Pak allebei papier en een potlood. Pak er gerust kleurpotloden bij."
  ],
};
