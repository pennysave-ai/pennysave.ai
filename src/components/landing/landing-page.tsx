import Image from "next/image";
import logo from "@/app/public/pennysave_logo.png";
import screenBudgets from "@/app/public/screens/budgets.webp";
import screenDashboard from "@/app/public/screens/dashboard-apple-pay.webp";
import screenReport from "@/app/public/screens/report.webp";
import type { StorePrices } from "@/lib/appStorePrice";
import {
  LOCALE,
  PRICE_PERIOD,
  PRICE_PERIOD_SPOKEN,
  STORE_TERRITORY,
  type Copy,
  type Lang,
} from "./i18n";
import { mockData } from "./mock-data";
import {
  AddMockup,
  PhoneMockup,
  AutoImportMockup,
  ReceiptMockup,
  ScreenPhone,
  SeeMockup,
  TogetherMockup,
  WidgetMockup,
} from "./mockups";
import { CommunitySection } from "./community";
import { CheckIcon } from "./icons";
import { SiteFooter, SiteHeader, StoreLink } from "./site-chrome";
import {
  CARD,
  GHOST_BUTTON,
  GRADIENT_TEXT,
  PAGE,
  PRIMARY_BUTTON,
  PRIMARY_BUTTON_FLAT,
} from "./styles";

const H2 =
  "text-[clamp(32px,4.4vw,52px)] leading-[1.1] font-medium tracking-[-.03em] text-balance";
const LEAD = "text-lg leading-[1.7] text-pretty text-ink-lead";
const FREE_TAG =
  "flex h-7 items-center self-start rounded-full border border-mint/40 px-2.5 text-[13px] text-mint";
const PREMIUM_BADGE =
  "flex h-5 items-center rounded-full bg-orchid/18 px-2 text-[10.5px] font-normal text-orchid-mist";

/**
 * The landing page, rendered on the server in the visitor's language. Only the
 * language switcher, the Stakes toggle and the feature-request form run in the
 * browser.
 */
export default function LandingPage({
  prices,
  lang,
  t,
  territory,
}: {
  prices: StorePrices;
  lang: Lang;
  t: Copy;
  /** The visitor's App Store territory, when the server could tell. */
  territory: string | null;
}) {
  // Price follows the visitor's country; without one, the language's store.
  const premiumPrice = prices[territory ?? STORE_TERRITORY[lang]];
  const periodLabel = premiumPrice && PRICE_PERIOD[lang][premiumPrice.period];
  const currency = premiumPrice?.currency ?? (lang === "en" ? "USD" : "EUR");
  const m = mockData(lang, t, currency);
  // The real app screens are rendered in English with US dollars, so only
  // English visitors see them; every other language keeps the drawn,
  // translated phone.
  const realScreens = lang === "en";

  return (
    // The content carries its language from the server; the switcher keeps
    // <html lang> in step after hydration.
    <div lang={lang} className={PAGE}>
      <SiteHeader t={t} lang={lang} onHome />

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative px-6 pt-[72px] pb-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgba(225,85,224,.28),transparent_70%),radial-gradient(50%_50%_at_10%_60%,rgba(174,102,232,.18),transparent_70%)]" />
          <div className="relative mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14">
            <div className="flex flex-col gap-[26px]">
              <span className="flex min-h-[30px] items-center gap-2 self-start rounded-full border border-white/18 bg-white/6 px-3.5 py-1 text-[12.5px] text-ink-label">
                <span className="size-[7px] flex-none rounded-full bg-mint" />
                {t.hero.badge}
              </span>
              <h1 className="text-[clamp(40px,6vw,68px)] leading-[1.04] font-medium tracking-[-.035em] text-balance">
                {t.hero.h1a} <span className={GRADIENT_TEXT}>{t.hero.h1b}</span>
              </h1>
              <p className="max-w-[540px] text-lg leading-[1.65] text-pretty text-ink-lead">
                {t.hero.sub}
              </p>
              <div className="flex flex-wrap gap-3">
                <StoreLink
                  t={t}
                  className={`h-[54px] px-7 text-base ${PRIMARY_BUTTON}`}
                >
                  {t.hero.start}
                </StoreLink>
                <a
                  href="#how"
                  className={`h-[54px] px-6 text-base ${GHOST_BUTTON}`}
                >
                  {t.hero.how}
                </a>
              </div>
              <span className="text-[13px] text-ink-quiet">{t.hero.meta}</span>
            </div>
            {realScreens ? (
              <ScreenPhone
                src={screenDashboard}
                priority
                banner={{
                  title: "−$4.80 · Blue Door Coffee",
                  body: t.hero.logged.replace("{category}", t.cat.eat),
                  now: t.hero.now,
                }}
              />
            ) : (
              <PhoneMockup t={t} m={m} />
            )}
          </div>
        </section>

        {/* Problem: one plain statement instead of a list of worries */}
        <section className="border-y border-white/6 bg-night px-6 py-[72px]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-x-14 gap-y-8">
            <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.12] font-medium tracking-[-.03em] text-balance">
              {t.problem.title}
            </h2>
            <p className={`max-w-[560px] ${LEAD}`}>{t.problem.body}</p>
          </div>
        </section>

        {/* Three ways in: Apple Pay leads, manual and receipt follow */}
        <section id="how" className="scroll-mt-16 px-6 py-[104px]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
            <h2 className={`max-w-[760px] ${H2}`}>{t.ways.title}</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-5">
              <div
                className={`relative row-span-2 flex flex-col gap-[18px] overflow-hidden rounded-[32px] p-[34px] ${CARD}`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_100%,rgba(225,85,224,.22),transparent_70%)]" />
                <span className={`relative ${FREE_TAG}`}>{t.ways.autoTag}</span>
                <h3 className="relative text-[28px] leading-[1.2] font-medium tracking-[-.02em]">
                  {t.ways.autoH}
                </h3>
                <p className="relative max-w-[460px] text-[15px] leading-[1.7] text-pretty text-ink-muted">
                  {t.ways.autoP}
                </p>
                <div className="relative py-2">
                  <AutoImportMockup t={t} m={m} />
                </div>
                <ol className="relative mt-auto flex flex-col gap-2.5">
                  {t.ways.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/4 px-4 py-3.5 text-[14.5px] text-ink-strong"
                    >
                      <span className="flex size-7 flex-none items-center justify-center rounded-full border border-orchid-mist/50 text-[13px] text-orchid-mist">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div
                className={`flex flex-wrap items-center gap-6 rounded-[28px] p-[30px] ${CARD}`}
              >
                <div className="flex flex-[1_1_220px] flex-col gap-2.5">
                  <span className={FREE_TAG}>{t.ways.tapsTag}</span>
                  <h3 className="text-[22px] leading-[1.3] font-medium">
                    {t.ways.tapsH}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-pretty text-ink-muted">
                    {t.ways.tapsP}
                  </p>
                </div>
                <AddMockup t={t} m={m} />
              </div>
              <div
                className={`flex flex-wrap items-center gap-6 rounded-[28px] p-[30px] ${CARD}`}
              >
                <div className="flex flex-[1_1_220px] flex-col gap-2.5">
                  <span className="flex items-center gap-2 text-[13px] text-ink-muted">
                    {t.ways.receiptTag}
                    <span className={PREMIUM_BADGE}>Premium</span>
                  </span>
                  <h3 className="text-[22px] leading-[1.3] font-medium">
                    {t.ways.receiptH}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-pretty text-ink-muted">
                    {t.ways.receiptP}
                  </p>
                </div>
                <ReceiptMockup t={t} m={m} />
              </div>
            </div>
          </div>
        </section>

        {/* Together: shared accounts for couples and flatmates */}
        <section
          id="together"
          className="scroll-mt-16 border-t border-white/6 bg-night px-6 py-[104px]"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14">
            {realScreens ? (
              <ScreenPhone src={screenBudgets} />
            ) : (
              <TogetherMockup t={t} m={m} />
            )}
            <div className="flex flex-col gap-[22px]">
              <h2 className={H2}>{t.together.title}</h2>
              <p className={`max-w-[520px] ${LEAD}`}>{t.together.body}</p>
              <FeatureList
                items={t.together.list}
                checkClassName="text-orchid"
              />
              <span className="flex h-[26px] items-center self-start rounded-full bg-orchid/18 px-3 text-xs text-orchid-mist">
                {t.together.premium}
              </span>
            </div>
          </div>
        </section>

        {/* Month: the dashboard, the AI report and widgets */}
        <section className="px-6 py-[104px]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14">
            <div className="flex flex-col gap-5">
              <h2 className={H2}>{t.month.title}</h2>
              <p className={`max-w-[540px] ${LEAD}`}>{t.month.body}</p>
              <div className="mt-4 flex items-center gap-5">
                <WidgetMockup t={t} m={m} />
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium">{t.month.widgetsH}</h3>
                  <p className="max-w-[320px] text-[15px] leading-[1.7] text-pretty text-ink-muted">
                    {t.month.widgetsP}
                  </p>
                </div>
              </div>
            </div>
            <div className="relative flex flex-col items-center gap-4">
              <div className="pointer-events-none absolute inset-[-20%] bg-[radial-gradient(50%_50%_at_50%_45%,rgba(174,102,232,.2),transparent_70%)]" />
              {realScreens ? (
                <ScreenPhone src={screenReport} className="relative" />
              ) : (
                <div className="relative sm:[zoom:1.35]">
                  <SeeMockup t={t} m={m} />
                </div>
              )}
              <span className="text-xs text-ink-quiet">{t.month.example}</span>
            </div>
          </div>
        </section>

        {/* Pricing: two plans, one download (the trial starts in the app) */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-white/6 bg-night px-6 py-[104px]"
        >
          <div className="mx-auto flex max-w-[960px] flex-col gap-11">
            <h2 className={`text-center ${H2}`}>{t.pricing.title}</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
              <div
                className={`flex flex-col gap-[22px] rounded-[32px] p-[34px] ${CARD}`}
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-4xl font-medium tracking-[-.03em]">
                    {t.pricing.free}
                  </h3>
                  <span className="text-[13.5px] text-ink-quiet">
                    {t.pricing.freeSub}
                  </span>
                </div>
                <FeatureList
                  items={t.pricing.freeList}
                  checkClassName="text-mint"
                />
              </div>
              <div className="relative flex flex-col gap-[22px] rounded-[32px] border border-orchid-mist bg-[linear-gradient(180deg,rgba(225,85,224,.14),rgba(21,21,51,1)_60%)] p-[34px] shadow-[0_10px_50px_rgba(225,85,224,.25)]">
                <span className="absolute -top-[13px] right-7 flex h-[26px] items-center rounded-full bg-orchid px-3 text-xs font-medium text-white">
                  {t.pricing.badge}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-4xl font-medium tracking-[-.03em]">
                      Premium
                    </h3>
                    {premiumPrice && periodLabel && (
                      <span className="text-[13.5px] text-ink-quiet">
                        <span className="text-2xl font-medium tracking-[-.02em] text-white">
                          {new Intl.NumberFormat(LOCALE[lang], {
                            style: "currency",
                            currency: premiumPrice.currency,
                            // "$4.99", not en-IE's "US$4.99"
                            currencyDisplay: "narrowSymbol",
                          }).format(Number(premiumPrice.amount))}
                        </span>{" "}
                        <span aria-hidden>{periodLabel}</span>
                        <span className="sr-only">
                          {PRICE_PERIOD_SPOKEN[lang][premiumPrice.period]}
                        </span>
                      </span>
                    )}
                  </div>
                  <span className="text-[13.5px] text-ink-quiet">
                    {t.pricing.premiumSub}
                  </span>
                </div>
                <FeatureList
                  items={t.pricing.premiumList}
                  checkClassName="text-orchid"
                />
                <span className="mt-auto text-xs leading-normal text-pretty text-ink-quiet">
                  {t.pricing.note}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-5">
              <StoreLink
                t={t}
                className={`h-14 justify-center px-8 text-center text-base ${PRIMARY_BUTTON_FLAT}`}
              >
                {t.pricing.cta}
              </StoreLink>
              <TrustRow items={t.pricing.trust} />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 py-[104px]">
          <div
            className={`relative mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center overflow-hidden rounded-[40px] ${CARD}`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_50%,rgba(225,85,224,.16),transparent_70%)]" />
            <div className="relative flex flex-col items-start gap-6 p-[clamp(36px,6vw,72px)]">
              <h2 className="text-[clamp(34px,4.6vw,56px)] leading-[1.08] font-medium tracking-[-.035em] text-balance">
                {t.final.title}
              </h2>
              <p className={`max-w-[480px] ${LEAD}`}>{t.final.body}</p>
              <StoreLink
                t={t}
                className={`min-h-14 px-[30px] text-base ${PRIMARY_BUTTON}`}
              >
                {t.final.cta}
              </StoreLink>
            </div>
            <div className="relative flex min-h-[340px] items-center justify-center p-10">
              <div className="absolute size-[min(420px,88vw)] rounded-full border border-white/10 motion-safe:animate-ripple" />
              <div className="absolute size-[min(420px,88vw)] rounded-full border border-white/10 motion-safe:animate-ripple motion-safe:[animation-delay:-2s]" />
              <div className="absolute size-[min(420px,88vw)] rounded-full border border-white/10 motion-safe:animate-ripple motion-safe:[animation-delay:-4s]" />
              <Image
                src={logo}
                alt="PennySave.ai"
                width={180}
                height={180}
                className="relative rounded-[44px] border border-white/12 shadow-[0_30px_70px_rgba(0,0,0,.55),0_0_80px_rgba(225,85,224,.25)]"
              />
            </div>
          </div>
        </section>

        {/* Roadmap: one line after the close, so it never stands between
            the visitor and the download */}
        <section id="roadmap" className="border-t border-white/6 px-6 py-14">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-10 gap-y-4">
            <span className="flex h-6 items-center rounded-full border border-dashed border-white/30 px-2.5 text-[11px] text-ink-label">
              {t.road.soon}
            </span>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-[15px] text-ink-lead">
              {t.road.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href="#feedback"
              className="text-[15px] text-rose transition-colors hover:text-orchid-mist md:ml-auto"
            >
              {t.road.ask} →
            </a>
          </div>
        </section>

        <CommunitySection t={t} lang={lang} />
      </main>

      <SiteFooter t={t} />
    </div>
  );
}

function FeatureList({
  items,
  checkClassName,
}: {
  items: string[];
  checkClassName: string;
}) {
  return (
    <ul className="flex flex-col gap-3 text-[15px] text-ink-strong">
      {items.map((x) => (
        <li key={x} className="flex gap-2.5">
          <CheckIcon
            width={16}
            height={16}
            className={`mt-[3px] flex-none ${checkClassName}`}
          />
          {x}
        </li>
      ))}
    </ul>
  );
}

/** The three facts a hesitant visitor needs before leaving for the App Store. */
function TrustRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-ink-muted">
      {items.map((x) => (
        <li key={x} className="flex items-center gap-2">
          <CheckIcon width={14} height={14} className="flex-none text-mint" />
          {x}
        </li>
      ))}
    </ul>
  );
}
