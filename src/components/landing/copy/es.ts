import type { Copy } from "../i18n";
import { FREE_TRIAL_DAYS } from "./shared";

/** Spanish landing-page copy (mirrors ./en.ts). */
const es: Copy = {
  meta: {
    title: "PennySave: control de gastos automático con Apple Pay",
    description:
      "Tus pagos con Apple Pay llegan solos a tu presupuesto, sin conectar el banco. Comparte presupuestos con tu pareja. Empieza gratis en iPhone.",
    imageAlt:
      "PennySave en iPhone: un pago con Apple Pay de $4.80 en Corner Café se registra solo, junto a la frase «Pay with Apple Pay. It’s already in your budget.»",
  },
  nav: {
    how: "Cómo funciona",
    together: "En pareja",
    plans: "Planes",
    getApp: "Descargar la app",
    language: "Idioma",
    skip: "Saltar al contenido",
    opensStore: "(abre el App Store)",
  },
  hero: {
    badge: "Tus pagos con Apple Pay, anotados solos",
    h1a: "Paga con Apple Pay.",
    h1b: "Ya está en tu presupuesto.",
    sub: "Cada pago con Apple Pay llega solo a PennySave, sin conectar tu banco. Comparte el mes con tu pareja y sabe siempre cuánto te queda.",
    start: "Descarga gratis",
    how: "Cómo funciona",
    meta: "Gratis para siempre · Sin conectar tu banco · Solo para iPhone",
    now: "ahora",
    logged: "Registrado como {category}",
  },
  problem: {
    title: "El día de cobro sienta genial. El 24, no tanto.",
    body: "No se te da mal el dinero. Las otras apps pedían una hora de tecleo a la semana, así que dejaste de abrirlas. PennySave anota casi todo por ti, y el resto son tres toques.",
  },
  ways: {
    title: "Tres formas de añadir. Ninguna es deberes.",
    autoTag: "0 toques · Gratis",
    autoH: "Apple Pay, anotado solo",
    autoP:
      "Configúralo una vez en Atajos y cada pago con Apple Pay llega a la cuenta que elijas, con una categoría sacada de tus pagos anteriores. Los pagos hechos con el iPhone bloqueado aparecen en cuanto abres la app.",
    steps: [
      "Elige la cuenta a la que deben llegar",
      "Guarda la automatización en Atajos",
      "Paga con Apple Pay. Ya está.",
    ],
    tapsTag: "3 toques · Gratis",
    tapsH: "¿Efectivo o tarjeta? Tres toques.",
    tapsP:
      "Importe, categoría, guardar. O desde un widget de la pantalla de inicio, sin abrir la app.",
    tapsAria: "Tres toques: importe, categoría, guardar",
    receiptTag: "1 foto",
    receiptH: "Haz una foto al ticket",
    receiptP: "Importe, tienda y categoría se rellenan solos.",
  },
  together: {
    title: "Un presupuesto, dos móviles.",
    body: "Comparte una cuenta con tu pareja o con tus compañeros de piso. Todos ven cada pago y quién lo añadió, así que nadie tiene que volver a preguntar quién debe qué.",
    list: [
      "Presupuestos compartidos: semanales, mensuales, trimestrales o anuales",
      "Cada pago muestra quién lo añadió",
      "Invítalos con un código",
    ],
    premium: "Las cuentas compartidas son parte de Premium",
  },
  month: {
    title: "Todo tu mes, de un vistazo.",
    body: "Lo que entró, lo que salió y lo que queda en cada presupuesto. También en la pantalla de bloqueo.",
    example: "Informe de ejemplo",
    widgetsH: "Widgets",
    widgetsP:
      "Tu mes, lo que queda en tus presupuestos y un botón para añadir rápido en la pantalla de inicio y de bloqueo.",
    widgetLeft: "quedan",
  },
  pricing: {
    eyebrow: "PLANES",
    title: "Empieza gratis. Pásate a Premium cuando quieras.",
    free: "Gratis",
    freeSub: "Para siempre. Sin tarjeta.",
    freeList: [
      "Importación automática de Apple Pay",
      "Transacciones ilimitadas",
      "Cuentas y categorías",
      "Panel mensual: gastado, entradas, salidas, neto",
      "Presupuestos semanales, mensuales, trimestrales o anuales",
      "Widgets para la pantalla de inicio y de bloqueo",
    ],
    premiumSub: `Pruébalo gratis durante ${FREE_TRIAL_DAYS} días.`,
    premiumList: [
      "Lectura de tickets",
      "Cuentas y presupuestos compartidos",
      "Informes mensuales con IA",
      "Avisos de presupuesto antes de pasarte",
    ],
    cta: "Descarga gratis y prueba Premium en la app",
    trust: [
      "Solo para iPhone",
      "Sin conectar tu banco",
      "Cancela cuando quieras en el App Store",
    ],
    note: "Inicia la prueba desde la app. Se factura a través del App Store, cancela cuando quieras.",
    badge: `${FREE_TRIAL_DAYS} días gratis`,
  },
  road: {
    soon: "Próximamente",
    items: [
      "Habla con Siri sobre tus presupuestos",
      "Vincular tarjetas bancarias (EE. UU.)",
    ],
    ask: "¿Echas algo en falta? Dinos qué construir",
  },
  community: {
    eyebrow: "AYÚDANOS A MEJORAR",
    title: "¿Echas algo de menos? Cuéntanoslo.",
    sub: "La hoja de ruta de arriba salió de personas como tú. Cuéntanos qué haría que PennySave te funcionara mejor: leemos cada propuesta.",
    idea: "Tu idea",
    ideaPh: "Me encantaría que PennySave pudiera…",
    email: "Email (opcional)",
    emailPh: "tu@ejemplo.com",
    emailNote: "Solo si quieres que te respondamos.",
    send: "Enviar propuesta",
    sending: "Enviando…",
    sent: "¡Gracias! Tu propuesta ya va de camino al equipo.",
    another: "Enviar otra",
    error:
      "Algo ha fallado. Inténtalo de nuevo o escribe a support@pennysave.ai.",
    limit: "¡Cuántas ideas! Vuelve a intentarlo un poco más tarde.",
    tooShort: "Escribe al menos 10 caracteres.",
    badEmail: "Introduce un correo válido o deja el campo vacío.",
  },
  final: {
    title: "De «¿a dónde se fue?» a «lo tengo controlado».",
    body: "Tu primer mes tranquilo empieza con una descarga. Tu próximo pago con Apple Pay ya está contado.",
    cta: "Consigue PennySave, es gratis",
  },
  foot: { terms: "Términos", privacy: "Privacidad", support: "Soporte" },
  ph: {
    save: "Guardar",
  },
  cat: {
    eat: "Comer fuera",
    groc: "Supermercado",
  },
  names: {
    cafe: "Corner Café",
    market: "Mercado Fresco",
  },
};

export default es;
