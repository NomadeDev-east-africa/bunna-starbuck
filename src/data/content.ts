/* Textes éditoriaux partagés entre les pages (repris du site v1, rien d'inventé). */

export const STATS = [
  { value: 2013, label: "Année d'ouverture de la première maison", format: false },
  { value: 6, label: "Maisons à Djibouti" },
  { value: 13, label: "Origines torréfiées" },
  { value: 100, label: "Arabica", suffix: " %" },
];

export const JOURNEY = [
  {
    title: "Cultivé",
    text: "Sur les hauts plateaux d'Éthiopie, entre 1 500 et 2 200 mètres, auprès de fermes avec qui nous travaillons en direct.",
  },
  {
    title: "Récolté",
    text: "Cerises cueillies à maturité, puis travaillées en nature, lavé ou anaérobie selon le profil recherché.",
  },
  {
    title: "Torréfié",
    text: "Dans notre atelier de Djibouti, en petits lots, pour révéler le caractère propre à chaque origine.",
  },
  {
    title: "Infusé",
    text: "Servi dans nos six maisons ou chez vous, fraîchement torréfié.",
  },
];

export const FACTORS = [
  { title: "L'origine", text: "Le terroir, l'altitude et la variété donnent à chaque café sa signature aromatique." },
  { title: "Le procédé", text: "Nature, lavé ou anaérobie : la façon de traiter la cerise transforme la tasse." },
  { title: "La torréfaction", text: "Nous ajustons chaque profil pour révéler l'origine plutôt que la masquer." },
];

export const PILLARS = [
  { title: "Le café", text: "Sourcé en direct auprès de fermes éthiopiennes, torréfié dans notre atelier de Djibouti." },
  { title: "La boulangerie", text: "Un fournil d'inspiration française, des produits faits maison chaque matin." },
  { title: "La cuisine", text: "Du petit-déjeuner au dîner, une carte simple et généreuse." },
  { title: "Les gens", text: "Des équipes formées avec soin, et des maisons pensées pour se retrouver." },
];

/* Références clients, reprises du site actuel (bunnahouse.com). */
export const CLIENTS = [
  { name: "Sheraton Hotels & Resorts", logo: "/images/clients/sheraton.png", w: 480, h: 480 },
  { name: "UNICEF", logo: "/images/clients/unicef.png", w: 480, h: 474 },
  { name: "PNUD (UNDP)", logo: "/images/clients/pnud.png", w: 480, h: 730 },
  { name: "Djibouti Ports & Free Zones Authority", logo: "/images/clients/djibouti-ports.jpg", w: 480, h: 413 },
  { name: "Bank of Africa", logo: "/images/clients/bank-of-africa.jpg", w: 480, h: 137 },
];

/* Avis clients (5 étoiles) repris du site actuel, traduits de l'anglais ; `original` = texte d'origine. */
export const REVIEWS = [
  {
    text: "Si vous êtes de passage à Djibouti sans avoir goûté le café de Bunna, vous avez vraiment manqué quelque chose. Ils servent le meilleur café de Djibouti, avec des grains éthiopiens. Tellement aromatique.",
    original: "If you are visiting Djibouti and not tasted the coffee of Bunna, you really missed it. The serve best coffee in Djibouti. The use Ethiopian beans, it's so aromatic",
    author: "Swaraj Shahid",
  },
  {
    text: "Agréablement surpris par la qualité du service. L'ambiance est calme.",
    original: "I'm pleasantly surprised by the quality of the service. The atmosphere is calm",
    author: "Abdi Rizzak",
  },
  {
    text: "Les croissants étaient feuilletés, parfaits ! Le café était superbe ! Nous reviendrons sans hésiter.",
    original: "The croissants were flaky and perfect! The coffee was superb! We will definitely be visiting more often",
    author: "Ilyas Mohamed",
  },
];
