// Historique des versions : la plus récente en premier.
// Pour publier une version : ajouter une entrée en tête de tableau, puis
// incrémenter CACHE_NAME dans service-worker.js.
export const CHANGELOG = [
  {
    version: "1.2.0",
    date: "2026-12-01",
    changes: [
      "Ajout du numéro de version et de l'historique des mises à jour.",
      "Ajout d'un bouton pour relancer une roulette.",
    ],
  },
  {
    version: "1.0.4",
    date: "2026-11-25",
    changes: [
      "Première version publique : caisses, lots, collection et historique",
    ],
  },
  {
    version: "1.0.3",
    date: "2026-11-19",
    changes: [
      "Application installable et utilisable hors ligne.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-11-11",
    changes: [
      "Créeation du projet et mise en place de l'architecture de base.",
    ],
  },
];

export const APP_VERSION = CHANGELOG[0].version;
