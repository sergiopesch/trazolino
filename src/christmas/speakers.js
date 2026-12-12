// These are identities for the Christmas release only. The original course
// keeps its own voices and media manifests in the shared locale registry.
export const speakers = {
  "en-GB": { model: "en_GB-cori-medium", speaker: 0, pace: 1.20 },
  "en-IE": { model: "en_GB-jenny_dioco-medium", speaker: 0, pace: 1.26 },
  "en-GB-x-scotland": { model: "en_GB-vctk-medium", speaker: 80, pace: 1.52 },
  "es-419": { model: "es_MX-claude-high", speaker: 0, pace: 1.04 },
  "es-ES": { model: "es_ES-sharvard-medium", speaker: 1, pace: 1.12 },
  "fr-FR": { model: "fr_FR-siwis-medium", speaker: 0, pace: 1.19 },
  "de-DE": { model: "de_DE-thorsten-medium", speaker: 0, pace: 1.16 },
  "it-IT": { model: "it_IT-paola-medium", speaker: 0, pace: 1.19 },
  "nl-NL": { model: "nl_NL-pim-medium", speaker: 0, pace: 1.00 },
};
export const identity = ({ model, speaker }) => "piper/" + model + "/" + speaker;

export const greetings = [
  "Hello, artists! Find a pencil and a piece of paper each. Let’s draw together!",
  "¡Hola, artistas! Cada uno con su lápiz y su hoja. ¡Vamos a dibujar juntos!",
  "¡Hola, artistas! Coged un lápiz y una hoja cada uno. ¡Vamos a dibujar juntos!",
  "Bonjour les artistes ! Prenez chacun une feuille et un crayon. On dessine ensemble ?",
  "Hallo, ihr beiden! Nehmt euch jeder ein Blatt und einen Stift. Wir zeichnen zusammen!",
  "Ciao, artisti! Prendete un foglio e una matita a testa. Disegniamo insieme!",
  "Hallo kunstenaars! Pak allebei een potlood en een vel papier. We gaan samen tekenen!",
];
