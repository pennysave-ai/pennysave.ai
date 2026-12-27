import type { Copy } from "../i18n";
import { FREE_TRIAL_DAYS } from "./shared";

/** French landing-page copy (mirrors ./en.ts). */
const fr: Copy = {
  meta: {
    title: "PennySave : le budget qui note vos paiements Apple Pay",
    description:
      "Vos paiements Apple Pay arrivent tout seuls dans votre budget, sans connexion bancaire. Partagez vos budgets à deux. Commencez gratuitement sur iPhone.",
    imageAlt:
      "PennySave sur iPhone : un paiement Apple Pay de $4.80 chez Corner Café s’enregistre tout seul, à côté de la phrase « Pay with Apple Pay. It’s already in your budget. »",
  },
  nav: {
    how: "Comment ça marche",
    together: "À deux",
    plans: "Offres",
    getApp: "Obtenir l’appli",
    language: "Langue",
    skip: "Aller au contenu",
    opensStore: "(ouvre l’App Store)",
  },
  hero: {
    badge: "Vos paiements Apple Pay, notés tout seuls",
    h1a: "Payez avec Apple Pay.",
    h1b: "C’est déjà dans votre budget.",
    sub: "Chaque paiement Apple Pay arrive tout seul dans PennySave, sans connexion bancaire. Partagez le mois avec votre partenaire et sachez toujours ce qu’il reste.",
    start: "Télécharger gratuitement",
    how: "Comment ça marche",
    meta: "Gratuit pour toujours · Aucune connexion bancaire · iPhone uniquement",
    now: "maintenant",
    logged: "Enregistré en {category}",
  },
  problem: {
    title: "Le jour de paie, tout va bien. Le 24, beaucoup moins.",
    body: "Vous n’êtes pas mauvais avec l’argent. Les autres applis demandaient une heure de saisie par semaine, alors vous avez arrêté de les ouvrir. PennySave note l’essentiel pour vous, et le reste prend trois touches.",
  },
  ways: {
    title: "Trois façons d’ajouter. Aucune corvée.",
    autoTag: "0 touche · Gratuit",
    autoH: "Apple Pay, noté tout seul",
    autoP:
      "Configurez-le une fois dans Raccourcis : chaque paiement Apple Pay arrive dans le compte de votre choix, avec une catégorie tirée de vos paiements passés. Les paiements faits iPhone verrouillé apparaissent dès que vous ouvrez l’appli.",
    steps: [
      "Choisissez le compte de destination",
      "Enregistrez l’automatisation dans Raccourcis",
      "Payez avec Apple Pay. C’est tout.",
    ],
    tapsTag: "3 touches · Gratuit",
    tapsH: "Espèces ou carte ? Trois touches.",
    tapsP:
      "Montant, catégorie, enregistrer. Ou depuis un widget de l’écran d’accueil, sans ouvrir l’appli.",
    tapsAria: "Trois touches : montant, catégorie, enregistrer",
    receiptTag: "1 photo",
    receiptH: "Photographiez le ticket",
    receiptP: "Montant, magasin et catégorie se remplissent tout seuls.",
  },
  together: {
    title: "Un budget, deux téléphones.",
    body: "Partagez un compte avec votre partenaire ou vos colocataires. Chacun voit chaque paiement et qui l’a ajouté : plus besoin de demander qui doit quoi.",
    list: [
      "Budgets partagés : à la semaine, au mois, au trimestre ou à l’année",
      "Chaque paiement indique qui l’a ajouté",
      "Invitez-les avec un code",
    ],
    premium: "Les comptes partagés font partie de Premium",
  },
  month: {
    title: "Tout votre mois, en un coup d’œil.",
    body: "Ce qui est entré, ce qui est sorti et ce qu’il reste dans chaque budget. Aussi sur l’écran verrouillé.",
    example: "Exemple de rapport",
    widgetsH: "Widgets",
    widgetsP:
      "Votre mois, ce qu’il reste dans vos budgets et un bouton d’ajout rapide sur l’écran d’accueil et l’écran verrouillé.",
    widgetLeft: "restants",
  },
  pricing: {
    eyebrow: "OFFRES",
    title: "Commencez gratuitement. Passez à Premium quand vous voulez.",
    free: "Gratuit",
    freeSub: "Pour toujours. Sans carte bancaire.",
    freeList: [
      "Import automatique Apple Pay",
      "Transactions illimitées",
      "Comptes et catégories",
      "Tableau de bord mensuel : dépensé, entrées, sorties, net",
      "Budgets à la semaine, au mois, au trimestre ou à l’année",
      "Widgets pour l’écran d’accueil et l’écran verrouillé",
    ],
    premiumSub: `Essayez-le gratuitement pendant ${FREE_TRIAL_DAYS} jours.`,
    premiumList: [
      "Lecture des tickets",
      "Comptes et budgets partagés",
      "Rapports mensuels par IA",
      "Alertes de budget avant le dépassement",
    ],
    cta: "Télécharger gratuitement — essayer Premium dans l’appli",
    trust: [
      "iPhone uniquement",
      "Aucune connexion bancaire",
      "Résiliable à tout moment dans l’App Store",
    ],
    note: "L’essai démarre dans l’appli. Facturation via l’App Store, résiliable à tout moment.",
    badge: `${FREE_TRIAL_DAYS} jours offerts`,
  },
  road: {
    soon: "Bientôt",
    items: [
      "Parler de vos budgets à Siri",
      "Liaison de carte bancaire (États-Unis)",
    ],
    ask: "Il vous manque quelque chose ? Dites-nous quoi construire",
  },
  community: {
    eyebrow: "CONSTRUISONS-LE ENSEMBLE",
    title: "Il vous manque quelque chose ? Dites-le-nous.",
    sub: "La feuille de route ci-dessus vient de personnes comme vous. Dites-nous ce qui rendrait PennySave plus utile pour vous — nous lisons chaque demande.",
    idea: "Votre idée",
    ideaPh: "J’aimerais que PennySave puisse…",
    email: "E-mail (facultatif)",
    emailPh: "vous@exemple.fr",
    emailNote: "Seulement si vous souhaitez une réponse.",
    send: "Envoyer la demande",
    sending: "Envoi…",
    sent: "Merci ! Votre demande a bien été transmise à l’équipe.",
    another: "En envoyer une autre",
    error:
      "Une erreur s’est produite. Réessayez ou écrivez à support@pennysave.ai.",
    limit: "Que d’idées ! Merci de réessayer un peu plus tard.",
    tooShort: "Écrivez au moins 10 caractères, s’il vous plaît.",
    badEmail: "Saisissez une adresse e-mail valide, ou laissez le champ vide.",
  },
  final: {
    title: "De « où est-il passé ? » à « je gère ».",
    body: "Votre premier mois serein commence par un téléchargement. Votre prochain paiement Apple Pay est déjà compté.",
    cta: "Obtenir PennySave — gratuit",
  },
  foot: {
    terms: "Conditions",
    privacy: "Confidentialité",
    support: "Assistance",
  },
  ph: {
    save: "Enregistrer",
  },
  cat: {
    eat: "Restaurants",
    groc: "Courses",
  },
  names: {
    cafe: "Corner Café",
    market: "Marché frais",
  },
};

export default fr;
