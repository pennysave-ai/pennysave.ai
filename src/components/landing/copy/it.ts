import type { Copy } from "../i18n";
import { FREE_TRIAL_DAYS } from "./shared";

/** Italian landing-page copy (mirrors ./en.ts). */
const it: Copy = {
  meta: {
    title: "PennySave: gestione spese automatica con Apple Pay",
    description:
      "I pagamenti Apple Pay arrivano da soli nel tuo budget, senza accedere alla banca. Condividi i budget con il tuo partner. Inizia gratis su iPhone.",
    imageAlt:
      "PennySave su iPhone: un pagamento Apple Pay di $4.80 da Corner Café si registra da solo, accanto alla frase «Pay with Apple Pay. It’s already in your budget.»",
  },
  nav: {
    how: "Come funziona",
    together: "In due",
    plans: "Piani",
    getApp: "Scarica l’app",
    language: "Lingua",
    skip: "Vai al contenuto",
    opensStore: "(apre l’App Store)",
  },
  hero: {
    badge: "I pagamenti Apple Pay, registrati da soli",
    h1a: "Paga con Apple Pay.",
    h1b: "È già nel tuo budget.",
    sub: "Ogni pagamento Apple Pay arriva da solo in PennySave, senza accedere alla banca. Condividi il mese con il tuo partner e sai sempre quanto ti resta.",
    start: "Scarica gratis",
    how: "Come funziona",
    meta: "Gratis per sempre · Nessun accesso alla banca · Solo per iPhone",
    now: "ora",
    logged: "Registrato come {category}",
  },
  problem: {
    title: "Il giorno di paga è bellissimo. Il 24, meno.",
    body: "Non sei negato con i soldi. Le altre app volevano un’ora di digitazione a settimana, così hai smesso di aprirle. PennySave annota quasi tutto per te, e il resto sono tre tocchi.",
  },
  ways: {
    title: "Tre modi per aggiungere. Nessuno è un compito.",
    autoTag: "0 tocchi · Gratis",
    autoH: "Apple Pay, registrato da solo",
    autoP:
      "Configuralo una volta in Comandi e ogni pagamento Apple Pay arriva nel conto che scegli, con una categoria presa dai tuoi pagamenti passati. I pagamenti fatti con l’iPhone bloccato compaiono appena apri l’app.",
    steps: [
      "Scegli il conto in cui devono arrivare",
      "Salva l’automazione in Comandi",
      "Paga con Apple Pay. Fatto.",
    ],
    tapsTag: "3 tocchi · Gratis",
    tapsH: "Contanti o carta? Tre tocchi.",
    tapsP:
      "Importo, categoria, salva. Oppure da un widget nella schermata Home, senza aprire l’app.",
    tapsAria: "Tre tocchi: importo, categoria, salva",
    receiptTag: "1 foto",
    receiptH: "Fotografa lo scontrino",
    receiptP: "Importo, negozio e categoria si compilano da soli.",
  },
  together: {
    title: "Un budget, due telefoni.",
    body: "Condividi un conto con il tuo partner o i coinquilini. Tutti vedono ogni pagamento e chi l’ha aggiunto, così nessuno deve più chiedere chi deve cosa.",
    list: [
      "Budget condivisi: settimanali, mensili, trimestrali o annuali",
      "Ogni pagamento mostra chi l’ha aggiunto",
      "Invitali con un codice",
    ],
    premium: "I conti condivisi fanno parte di Premium",
  },
  month: {
    title: "Tutto il tuo mese, a colpo d’occhio.",
    body: "Cosa è entrato, cosa è uscito e quanto resta in ogni budget. Anche sulla schermata di blocco.",
    example: "Report di esempio",
    widgetsH: "Widget",
    widgetsP:
      "Il tuo mese, quanto resta nei budget e un pulsante per aggiungere al volo sulla schermata Home e di blocco.",
    widgetLeft: "rimasti",
  },
  pricing: {
    eyebrow: "PIANI",
    title: "Inizia gratis. Passa a Premium quando ti convince.",
    free: "Gratis",
    freeSub: "Per sempre. Nessuna carta richiesta.",
    freeList: [
      "Importazione automatica Apple Pay",
      "Transazioni illimitate",
      "Conti e categorie",
      "Dashboard mensile: speso, entrate, uscite, netto",
      "Budget settimanali, mensili, trimestrali o annuali",
      "Widget per la schermata Home e di blocco",
    ],
    premiumSub: `Provalo gratis per ${FREE_TRIAL_DAYS} giorni.`,
    premiumList: [
      "Lettura degli scontrini",
      "Conti e budget condivisi",
      "Report mensili generati dall’IA",
      "Avvisi di budget prima di sforare",
    ],
    cta: "Scarica gratis e prova Premium nell’app",
    trust: [
      "Solo per iPhone",
      "Nessun accesso alla banca",
      "Disdici quando vuoi dall’App Store",
    ],
    note: "Avvia la prova dall’app. Addebito tramite l’App Store, disdici quando vuoi.",
    badge: `${FREE_TRIAL_DAYS} giorni gratis`,
  },
  road: {
    soon: "In arrivo",
    items: [
      "Parla con Siri dei tuoi budget",
      "Collegamento delle carte bancarie (USA)",
    ],
    ask: "Ti manca qualcosa? Dicci cosa costruire",
  },
  community: {
    eyebrow: "AIUTACI A MIGLIORARE",
    title: "Ti manca qualcosa? Diccelo.",
    sub: "La roadmap qui sopra è nata da persone come te. Raccontaci cosa renderebbe PennySave più utile per te: leggiamo ogni richiesta.",
    idea: "La tua idea",
    ideaPh: "Mi piacerebbe che PennySave potesse…",
    email: "Email (facoltativa)",
    emailPh: "tu@esempio.com",
    emailNote: "Solo se vuoi ricevere una risposta.",
    send: "Invia richiesta",
    sending: "Invio in corso…",
    sent: "Grazie! La tua richiesta è in viaggio verso il team.",
    another: "Inviane un’altra",
    error: "Qualcosa è andato storto. Riprova o scrivi a support@pennysave.ai.",
    limit: "Quante idee! Riprova tra un po’.",
    tooShort: "Scrivi almeno 10 caratteri.",
    badEmail: "Inserisci un indirizzo email valido o lascia il campo vuoto.",
  },
  final: {
    title: "Da «dove sono finiti?» a «ho tutto sotto controllo».",
    body: "Il tuo primo mese sereno inizia con un download. Il prossimo pagamento Apple Pay è già contato.",
    cta: "Scarica PennySave, è gratis",
  },
  foot: { terms: "Termini", privacy: "Privacy", support: "Assistenza" },
  ph: {
    save: "Salva",
  },
  cat: {
    eat: "Mangiare fuori",
    groc: "Spesa",
  },
  names: {
    cafe: "Corner Café",
    market: "Mercato Fresco",
  },
};

export default it;
