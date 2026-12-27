import { LOCALE, type Copy, type Lang } from "./i18n";

/**
 * Sample data for the drawn mockups. `currency`: the visitor's store currency,
 * so sample amounts match the price.
 */
export function mockData(lang: Lang, t: Copy, currency: string) {
  const nf = new Intl.NumberFormat(LOCALE[lang], {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  });
  const money = (v: number) => nf.format(v);
  const n = t.names;

  return {
    money: {
      coffee: money(4.1),
      budgetLeft: money(152),
    },
    keys: [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      lang === "en" ? "." : ",",
      "0",
      "⌫",
    ],
    transactions: [
      { e: "🍽️", n: n.cafe, a: money(4.1) },
      { e: "🛒", n: n.market, a: money(34.2) },
    ],
  };
}

export type MockData = ReturnType<typeof mockData>;
