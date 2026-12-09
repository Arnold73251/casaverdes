// ===== À MODIFIER PAR LE PROPRIÉTAIRE =====

// Première date réservable (aucune réservation avant).
export const OPEN_FROM = "2027-01-01";

// Périodes déjà réservées : [arrivée, départ] au format AAAA-MM-JJ.
// La nuit du départ reste libre. Exemple : ["2027-02-06", "2027-02-13"]
export const bookedRanges = [
];

// Tarifs (affichés tels quels). Les prix 2025 sont repris ; à mettre à jour si besoin.
export const prices = [
  { fr: "Vacances de carnaval et de printemps", nl: "Carnaval- en lentevakantie", en: "Carnival & spring holidays", value: "550 €" },
  { fr: "Vacances d’été", nl: "Zomervakantie", en: "Summer holidays", value: "625 €" },
];

// Couchages affichés dans la section « La maison ».
export const sleeping = [
  { fr: "Rez-de-chaussée : 1 chambre avec grand lit double (1,60 × 2,00 m)", nl: "Gelijkvloers: 1 slaapkamer met groot tweepersoonsbed (1,60 × 2,00 m)", en: "Ground floor: 1 bedroom with a large double bed (1.60 × 2.00 m)" },
  { fr: "Étage : grande chambre avec 2 lits simples et 1 grand lit", nl: "Verdieping: grote slaapkamer met 2 eenpersoonsbedden en 1 groot bed", en: "Upstairs: large bedroom with 2 single beds and 1 large bed" },
];

// Envoi du formulaire : service FormSubmit. Au tout premier envoi, un e-mail d'activation
// arrive sur la boîte ci-dessous : il faut cliquer sur le lien. Ensuite, FormSubmit donne
// une adresse "aléatoire" qui cache l'e-mail : la mettre ici à la place.
export const FORM_ENDPOINT = "https://formsubmit.co/ajax/nexoradigital343@gmail.com";
