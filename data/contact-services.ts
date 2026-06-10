export type ContactField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  half?: boolean;
};

export type ContactStep = {
  num: string;
  title: string;
  description: string;
};

export type ContactService = {
  slug: string;
  eyebrow: string;
  title: string;
  titleMuted: string;
  description: string;
  steps: ContactStep[];
  fields: ContactField[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
};

export const contactServices: ContactService[] = [
  {
    slug: "estimation",
    eyebrow: "Estimation",
    title: "Évaluez",
    titleMuted: "votre bien.",
    description:
      "Recevez une estimation confidentielle de votre propriété, réalisée par nos experts du marché azuréen. Réponse personnalisée sous 48h.",
    steps: [
      { num: "01", title: "Analyse du marché", description: "Étude comparative des transactions récentes sur votre secteur." },
      { num: "02", title: "Visite confidentielle", description: "Prise en compte des atouts, de l'état et du potentiel de votre bien." },
      { num: "03", title: "Rapport sous 48h", description: "Fourchette de valeur argumentée et stratégie de mise en marché." },
    ],
    fields: [
      { name: "firstName", label: "Prénom", type: "text", required: true, placeholder: "Camille", half: true },
      { name: "lastName", label: "Nom", type: "text", required: true, placeholder: "Rousseau", half: true },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "vous@exemple.fr" },
      { name: "phone", label: "Téléphone", type: "tel", placeholder: "+33 6 00 00 00 00" },
      { name: "address", label: "Adresse du bien", type: "text", required: true, placeholder: "12 Chemin des Oliviers" },
      { name: "city", label: "Ville", type: "text", required: true, placeholder: "Saint-Tropez", half: true },
      {
        name: "propertyType",
        label: "Type de bien",
        type: "select",
        required: true,
        options: ["Villa", "Appartement", "Terrain", "Autre"],
        half: true,
      },
      { name: "surface", label: "Surface (m²)", type: "text", placeholder: "320", half: true },
      {
        name: "project",
        label: "Votre projet",
        type: "select",
        options: ["Vente", "Location", "Simple estimation"],
        half: true,
      },
      {
        name: "message",
        label: "Précisions",
        type: "textarea",
        placeholder: "État du bien, travaux, délai souhaité…",
      },
    ],
    submitLabel: "Demander une estimation",
    successTitle: "Demande envoyée",
    successMessage:
      "Merci. Un expert Elegencia étudiera votre bien et vous contactera sous 48h.",
  },
  {
    slug: "recherche",
    eyebrow: "Recherche",
    title: "Confiez-nous",
    titleMuted: "votre recherche.",
    description:
      "Décrivez le bien de vos rêves. Nous activons notre réseau off-market pour vous proposer des propriétés d'exception, en toute discrétion.",
    steps: [
      { num: "01", title: "Brief sur mesure", description: "Définition précise de vos critères, budget et horizon d'acquisition." },
      { num: "02", title: "Accès off-market", description: "Activation de notre réseau de mandats exclusifs et opportunités privées." },
      { num: "03", title: "Accompagnement complet", description: "Visites sélectionnées, négociation et suivi jusqu'à la signature." },
    ],
    fields: [
      { name: "firstName", label: "Prénom", type: "text", required: true, placeholder: "Julien", half: true },
      { name: "lastName", label: "Nom", type: "text", required: true, placeholder: "Moreau", half: true },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "vous@exemple.fr" },
      { name: "phone", label: "Téléphone", type: "tel", placeholder: "+33 6 00 00 00 00" },
      {
        name: "zone",
        label: "Zone recherchée",
        type: "text",
        required: true,
        placeholder: "Côte d'Azur, Monaco, Italie…",
      },
      {
        name: "budget",
        label: "Budget",
        type: "text",
        required: true,
        placeholder: "3 000 000 €",
        half: true,
      },
      {
        name: "propertyType",
        label: "Type de bien",
        type: "select",
        required: true,
        options: ["Villa", "Appartement", "Les deux"],
        half: true,
      },
      { name: "beds", label: "Chambres min.", type: "text", placeholder: "4", half: true },
      { name: "surface", label: "Surface min. (m²)", type: "text", placeholder: "200", half: true },
      {
        name: "message",
        label: "Votre recherche",
        type: "textarea",
        required: true,
        placeholder: "Vue mer, proximité plage, standing, critères essentiels…",
      },
    ],
    submitLabel: "Lancer ma recherche",
    successTitle: "Recherche enregistrée",
    successMessage:
      "Votre mandat de recherche est pris en compte. Un conseiller dédié vous recontacte sous 24h.",
  },
  {
    slug: "rejoindre",
    eyebrow: "Carrières",
    title: "Rejoignez",
    titleMuted: "notre maison.",
    description:
      "Vous partagez notre exigence et notre passion du bel immobilier ? Transmettez-nous votre candidature. Chaque profil est étudié avec attention.",
    steps: [
      { num: "01", title: "Premier échange", description: "Entretien confidentiel pour comprendre votre parcours et vos ambitions." },
      { num: "02", title: "Immersion", description: "Découverte de nos méthodes, de l'agence et de notre culture maison." },
      { num: "03", title: "Intégration", description: "Accompagnement personnalisé pour rejoindre une équipe d'excellence." },
    ],
    fields: [
      { name: "firstName", label: "Prénom", type: "text", required: true, placeholder: "Sophie", half: true },
      { name: "lastName", label: "Nom", type: "text", required: true, placeholder: "Laurent", half: true },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "vous@exemple.fr" },
      { name: "phone", label: "Téléphone", type: "tel", required: true, placeholder: "+33 6 00 00 00 00" },
      {
        name: "position",
        label: "Poste souhaité",
        type: "select",
        required: true,
        options: ["Conseiller immobilier", "Chargé de clientèle", "Marketing", "Autre"],
      },
      {
        name: "experience",
        label: "Expérience",
        type: "select",
        options: ["Moins de 2 ans", "2 à 5 ans", "Plus de 5 ans"],
        half: true,
      },
      {
        name: "location",
        label: "Agence souhaitée",
        type: "select",
        options: ["Cannes", "Monaco", "Saint-Tropez", "Flexible"],
        half: true,
      },
      {
        name: "message",
        label: "Motivation",
        type: "textarea",
        required: true,
        placeholder: "Parlez-nous de votre parcours et de vos ambitions…",
      },
    ],
    submitLabel: "Envoyer ma candidature",
    successTitle: "Candidature reçue",
    successMessage:
      "Merci pour l'intérêt porté à Elegencia. Notre équipe RH reviendra vers vous prochainement.",
  },
];

export function getContactService(slug: string): ContactService | undefined {
  return contactServices.find((s) => s.slug === slug);
}
