import { FREE_TRIAL_DAYS } from "./shared";

/**
 * English copy for the landing page, mirrored from the "Landing Page" design.
 * The other languages are typed against this one.
 */
const en = {
  /** Search result and link preview (the preview image is English). */
  meta: {
    title: "PennySave: the budget app that logs Apple Pay for you",
    description:
      "Apple Pay payments land in your budget on their own, with no bank login. Share budgets with your partner and see what’s left. Free to start on iPhone.",
    imageAlt:
      "PennySave on iPhone: a $4.80 Apple Pay payment at Corner Café logs itself as Eating out, next to the line “Pay with Apple Pay. It’s already in your budget.”",
  },
  nav: {
    how: "How it works",
    together: "Together",
    plans: "Plans",
    getApp: "Get the app",
    language: "Language",
    skip: "Skip to content",
    opensStore: "(opens the App Store)",
  },
  hero: {
    badge: "Apple Pay payments, logged by themselves",
    h1a: "Pay with Apple Pay.",
    h1b: "It’s already in your budget.",
    sub: "Every Apple Pay payment lands in PennySave on its own, with no bank login. Share the month with your partner and always know what’s left.",
    start: "Download free",
    how: "See how it works",
    meta: "Free plan forever · No bank login · iPhone only",
    now: "now",
    logged: "Logged as {category}",
  },
  problem: {
    title: "Payday feels great. The 24th doesn’t.",
    body: "You’re not bad with money. The other apps wanted an hour of typing a week, so you stopped opening them. PennySave writes most of it down for you, and the rest takes three taps.",
  },
  ways: {
    title: "Three ways in. None of them homework.",
    autoTag: "0 taps · Free",
    autoH: "Apple Pay, logged by itself",
    autoP:
      "Set it up once in Shortcuts and every Apple Pay payment arrives in the account you pick, with a category from your past payments. Payments made while your phone is locked show up the next time you open it.",
    steps: [
      "Pick the account it should land in",
      "Save the automation in Shortcuts",
      "Pay with Apple Pay. That’s it.",
    ],
    tapsTag: "3 taps · Free",
    tapsH: "Cash or card? Three taps.",
    tapsP:
      "Amount, category, save. Or add it from a Home Screen widget without opening the app.",
    tapsAria: "Three taps: amount, category, save",
    receiptTag: "1 photo",
    receiptH: "Snap the receipt",
    receiptP: "Amount, shop and category fill themselves in.",
  },
  together: {
    title: "One budget, both phones.",
    body: "Share an account with your partner or flatmates. Everyone sees every payment and who added it, so nobody has to ask “who owes what?” again.",
    list: [
      "Shared budgets: weekly, monthly, quarterly or yearly",
      "Every payment shows who added it",
      "Invite them with a code",
    ],
    premium: "Shared accounts are part of Premium",
  },
  month: {
    title: "Your whole month, one glance away.",
    body: "What came in, what went out, and what’s left in each budget. On your Lock Screen too.",
    example: "Example report",
    widgetsH: "Widgets",
    widgetsP:
      "Your month, what’s left in your budgets and a quick-add button on the Home Screen and Lock Screen.",
    widgetLeft: "left",
  },
  pricing: {
    eyebrow: "PLANS",
    title: "Start free. Go Premium when it clicks.",
    free: "Free",
    freeSub: "Forever. No card needed.",
    freeList: [
      "Apple Pay auto-import",
      "Unlimited transactions",
      "Accounts & categories",
      "Monthly dashboard: spent, in, out, net",
      "Budgets: weekly, monthly, quarterly or yearly",
      "Home Screen and Lock Screen widgets",
    ],
    premiumSub: `Try it free for ${FREE_TRIAL_DAYS} days.`,
    premiumList: [
      "Receipt recognition",
      "Shared accounts and budgets",
      "AI-generated monthly reports",
      "Budget alerts before you go over",
    ],
    cta: "Download free — try Premium in the app",
    trust: [
      "iPhone only",
      "No bank login needed",
      "Cancel any time in the App Store",
    ],
    note: "Start the trial from inside the app. Billed through the App Store, cancel any time.",
    badge: `${FREE_TRIAL_DAYS} days free`,
  },
  road: {
    soon: "Coming soon",
    items: ["Talk to Siri about your budgets", "Bank card linking (US)"],
    ask: "Missing something? Tell us what to build",
  },
  community: {
    eyebrow: "HELP SHAPE IT",
    title: "Missing something? Tell us.",
    sub: "The roadmap above came from people like you. Tell us what would make PennySave work better for you — we read every request.",
    idea: "Your idea",
    ideaPh: "I’d love it if PennySave could…",
    email: "Email (optional)",
    emailPh: "you@example.com",
    emailNote: "Only if you’d like to hear back from us.",
    send: "Send request",
    sending: "Sending…",
    sent: "Thanks! Your request is on its way to the team.",
    another: "Send another",
    error:
      "Something went wrong. Please try again, or write to support@pennysave.ai.",
    limit: "That’s a lot of ideas! Please try again a little later.",
    tooShort: "Please write at least 10 characters.",
    badEmail: "Please enter a valid email address, or leave it empty.",
  },
  final: {
    title: "From “where did it go?” to “I’ve got this.”",
    body: "Your first calm month starts with one download. The next Apple Pay payment is already counted.",
    cta: "Get PennySave — it’s free",
  },
  foot: { terms: "Terms", privacy: "Privacy", support: "Support" },
  ph: {
    save: "Save",
  },
  cat: {
    eat: "Eating out",
    groc: "Groceries",
  },
  names: {
    cafe: "Corner Café",
    market: "Fresh Market",
  },
};

export default en;
