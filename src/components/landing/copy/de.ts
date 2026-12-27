import type { Copy } from "../i18n";
import { FREE_TRIAL_DAYS } from "./shared";

/** German landing-page copy (mirrors ./en.ts). */
const de: Copy = {
  meta: {
    title: "PennySave: Haushaltsbuch, das Apple Pay selbst einträgt",
    description:
      "Apple-Pay-Zahlungen landen von selbst in deinem Haushaltsbuch, ganz ohne Bank-Login. Teile Budgets mit deinem Partner. Kostenlos starten auf dem iPhone.",
    imageAlt:
      "PennySave auf dem iPhone: Eine Apple-Pay-Zahlung von $4.80 bei Corner Café trägt sich selbst ein, daneben der Satz „Pay with Apple Pay. It’s already in your budget.“",
  },
  nav: {
    how: "So funktioniert’s",
    together: "Gemeinsam",
    plans: "Pläne",
    getApp: "App laden",
    language: "Sprache",
    skip: "Zum Inhalt springen",
    opensStore: "(öffnet den App Store)",
  },
  hero: {
    badge: "Apple-Pay-Zahlungen, ganz von selbst erfasst",
    h1a: "Mit Apple Pay zahlen.",
    h1b: "Schon im Budget.",
    sub: "Jede Apple-Pay-Zahlung landet von selbst in PennySave, ganz ohne Bank-Login. Teile den Monat mit deinem Partner und wisse immer, was noch übrig ist.",
    start: "Kostenlos laden",
    how: "So funktioniert’s",
    meta: "Für immer kostenlos · Kein Bank-Login · Nur für iPhone",
    now: "jetzt",
    logged: "Eingetragen als {category}",
  },
  problem: {
    title: "Zahltag fühlt sich super an. Der 24. nicht.",
    body: "Du bist nicht schlecht mit Geld. Die anderen Apps wollten eine Stunde Tipparbeit pro Woche, also hast du sie nicht mehr geöffnet. PennySave schreibt das meiste für dich auf, der Rest dauert drei Taps.",
  },
  ways: {
    title: "Drei Wege rein. Keiner davon ist Hausaufgabe.",
    autoTag: "0 Taps · Kostenlos",
    autoH: "Apple Pay, ganz von selbst erfasst",
    autoP:
      "Einmal in Kurzbefehle einrichten, und jede Apple-Pay-Zahlung landet im Konto deiner Wahl, mit einer Kategorie aus deinen bisherigen Zahlungen. Zahlungen bei gesperrtem iPhone erscheinen, sobald du die App öffnest.",
    steps: [
      "Wähle das Konto, in dem sie landen sollen",
      "Sichere die Automation in Kurzbefehle",
      "Mit Apple Pay zahlen. Fertig.",
    ],
    tapsTag: "3 Taps · Kostenlos",
    tapsH: "Bar oder Karte? Drei Taps.",
    tapsP:
      "Betrag, Kategorie, sichern. Oder direkt über ein Widget auf dem Home-Bildschirm, ohne die App zu öffnen.",
    tapsAria: "Drei Taps: Betrag, Kategorie, sichern",
    receiptTag: "1 Foto",
    receiptH: "Beleg fotografieren",
    receiptP: "Betrag, Geschäft und Kategorie füllen sich von selbst aus.",
  },
  together: {
    title: "Ein Budget, zwei iPhones.",
    body: "Teile ein Konto mit deinem Partner oder deinen Mitbewohnern. Alle sehen jede Zahlung und wer sie hinzugefügt hat, also muss niemand mehr fragen, wer wem was schuldet.",
    list: [
      "Gemeinsame Budgets: pro Woche, Monat, Quartal oder Jahr",
      "Jede Zahlung zeigt, wer sie hinzugefügt hat",
      "Mit einem Code einladen",
    ],
    premium: "Geteilte Konten gehören zu Premium",
  },
  month: {
    title: "Dein ganzer Monat auf einen Blick.",
    body: "Was reinkam, was rausging und was in jedem Budget übrig ist. Auch auf dem Sperrbildschirm.",
    example: "Beispielbericht",
    widgetsH: "Widgets",
    widgetsP:
      "Dein Monat, was in deinen Budgets übrig ist, und ein Schnell-Hinzufügen-Button auf Home- und Sperrbildschirm.",
    widgetLeft: "übrig",
  },
  pricing: {
    eyebrow: "PLÄNE",
    title: "Kostenlos starten. Premium, wenn es passt.",
    free: "Kostenlos",
    freeSub: "Für immer. Keine Karte nötig.",
    freeList: [
      "Apple-Pay-Import",
      "Unbegrenzte Transaktionen",
      "Konten & Kategorien",
      "Monats-Dashboard: ausgegeben, rein, raus, netto",
      "Budgets: pro Woche, Monat, Quartal oder Jahr",
      "Widgets für Home- und Sperrbildschirm",
    ],
    premiumSub: `${FREE_TRIAL_DAYS} Tage kostenlos testen.`,
    premiumList: [
      "Belege scannen",
      "Geteilte Konten und Budgets",
      "KI-Monatsberichte",
      "Budget-Warnungen, bevor du drüber bist",
    ],
    cta: "Kostenlos laden – Premium in der App testen",
    trust: [
      "Nur für iPhone",
      "Kein Bank-Login nötig",
      "Jederzeit im App Store kündbar",
    ],
    note: "Die Testphase startest du in der App. Abrechnung über den App Store, jederzeit kündbar.",
    badge: `${FREE_TRIAL_DAYS} Tage gratis`,
  },
  road: {
    soon: "Bald verfügbar",
    items: [
      "Mit Siri über deine Budgets sprechen",
      "Bankkarten verknüpfen (USA)",
    ],
    ask: "Fehlt dir etwas? Sag uns, was wir bauen sollen",
  },
  community: {
    eyebrow: "GESTALTE MIT",
    title: "Fehlt dir etwas? Sag es uns.",
    sub: "Die Roadmap oben stammt von Leuten wie dir. Erzähl uns, was PennySave für dich besser machen würde – wir lesen jede Anfrage.",
    idea: "Deine Idee",
    ideaPh: "Ich fände es toll, wenn PennySave …",
    email: "E-Mail (optional)",
    emailPh: "du@beispiel.de",
    emailNote: "Nur, wenn du eine Antwort von uns möchtest.",
    send: "Anfrage senden",
    sending: "Wird gesendet …",
    sent: "Danke! Deine Anfrage ist beim Team angekommen.",
    another: "Noch eine senden",
    error:
      "Da ist etwas schiefgelaufen. Bitte versuch es erneut oder schreib an support@pennysave.ai.",
    limit: "So viele Ideen! Bitte versuch es etwas später noch einmal.",
    tooShort: "Bitte schreib mindestens 10 Zeichen.",
    badEmail:
      "Bitte gib eine gültige E-Mail-Adresse ein oder lass das Feld leer.",
  },
  final: {
    title: "Von „Wo ist es hin?“ zu „Ich hab’s im Griff.“",
    body: "Dein erster entspannter Monat beginnt mit einem Download. Die nächste Apple-Pay-Zahlung ist schon gezählt.",
    cta: "PennySave laden – kostenlos",
  },
  foot: {
    terms: "Nutzungsbedingungen",
    privacy: "Datenschutz",
    support: "Support",
  },
  ph: {
    save: "Speichern",
  },
  cat: {
    eat: "Essen gehen",
    groc: "Lebensmittel",
  },
  names: {
    cafe: "Corner Café",
    market: "Frischmarkt",
  },
};

export default de;
