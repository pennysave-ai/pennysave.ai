import Image, { type StaticImageData } from "next/image";
import type { Copy } from "./i18n";
import { dailyBars, type MockData } from "./mock-data";
import { CheckIcon, ContactlessIcon } from "./icons";

const APP_GRADIENT =
  "bg-[linear-gradient(163deg,#B838B4_0%,#A93FC6_44%,#8A4BD0_100%)]";
const CARD_SURFACE = "border border-card-edge bg-card";
const glassPill = "rounded-full border border-white/48 bg-[rgba(12,12,28,.22)]";

const BARS = dailyBars(1);
const MINI_BARS = dailyBars(0.7);

type Props = { t: Copy; m: MockData };

/** iPhone frame showing the app's monthly dashboard. */
export function PhoneMockup({ t, m }: Props) {
  return (
    // Sample content only, so screen readers skip it. Below 400px the whole
    // device zooms down to fit the column instead of clipping.
    <div
      aria-hidden
      className="relative flex justify-center py-2.5 max-[400px]:[zoom:.85]"
    >
      <div className="dash-frame relative h-[686px] w-[328px] flex-none rounded-[54px] border border-[#3A3A5C] bg-[#26264A] p-[11px] shadow-[0_40px_90px_rgba(0,0,0,.6)]">
        <div className="relative h-[664px] w-[306px] overflow-hidden rounded-[44px] bg-card">
          <div className="absolute top-0 left-0 h-[852px] w-[393px] origin-top-left scale-[.7786] bg-card text-white">
            <div
              className={`absolute inset-x-0 top-0 h-[520px] ${APP_GRADIENT}`}
            />
            <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(120%_62%_at_88%_0%,rgba(225,85,224,.22),transparent_66%),linear-gradient(180deg,rgba(12,12,28,.14),rgba(12,12,28,.04)_58%)]" />

            <div className="relative flex flex-col">
              {/* Dynamic Island, without a made-up clock */}
              <div className="flex h-[54px] items-start justify-center pt-[11px]">
                <span className="h-[37px] w-[126px] rounded-full bg-black" />
              </div>

              <div className="flex h-[54px] items-center gap-2.5 px-4 pb-3.5">
                <div
                  className={`flex size-10 flex-none flex-col items-center justify-center gap-1 ${glassPill}`}
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-[1.6px] w-4 rounded-sm bg-white"
                    />
                  ))}
                </div>
                <div
                  className={`flex h-10 min-w-0 flex-1 items-center gap-[9px] pr-1.5 pl-3 ${glassPill}`}
                >
                  <span className="size-2 flex-none rounded-full bg-[#6FA8FF]" />
                  <span className="flex min-w-0 flex-1 flex-col gap-px">
                    <span className="text-[13.5px] whitespace-nowrap">
                      {t.ph.all}
                    </span>
                    <span className="text-[10px] font-medium whitespace-nowrap">
                      {t.ph.meta}
                    </span>
                  </span>
                  <span className="flex-none pr-2 pl-0.5 text-[11px] font-medium">
                    ▾
                  </span>
                </div>
                <div
                  className={`flex size-10 flex-none items-center justify-center ${glassPill}`}
                >
                  <span className="flex h-[15px] w-[19px] items-center justify-center rounded border-[1.4px] border-white">
                    <span className="size-[7px] rounded-full border-[1.4px] border-white" />
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 px-5 pb-3.5">
                <div className="flex size-[34px] flex-none items-center justify-center rounded-full border border-white/44 bg-[rgba(12,12,28,.2)] text-sm">
                  ‹
                </div>
                <span className="flex-1 text-center text-[14.5px] font-medium">
                  {t.ph.month}
                </span>
                <div className="flex size-[34px] flex-none items-center justify-center rounded-full border border-white/44 bg-[rgba(12,12,28,.2)] text-sm opacity-40">
                  ›
                </div>
              </div>

              <div className="flex flex-col gap-2.5 px-5 pt-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-[11px] font-medium tracking-[.14em]">
                    {t.ph.spent}
                  </span>
                  <span className="flex-1" />
                  <span className="text-[10.5px] font-medium">
                    {t.ph.partial}
                  </span>
                </div>
                <span className="dash-amount text-[40px] leading-none font-medium tracking-[-.025em] tabular-nums">
                  {m.money.spent}
                </span>
                <div className="flex h-14 items-end gap-[1.5px]">
                  {BARS.map((style, i) => (
                    <span
                      key={i}
                      className="flex h-14 min-w-0 flex-1 items-end"
                    >
                      <span
                        className="dash-bar block w-full rounded-t-[2px]"
                        style={{ ...style, ["--i" as string]: i }}
                      />
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-medium">
                  <span>{t.ph.daily}</span>
                  <span>{t.ph.payments}</span>
                </div>
              </div>

              <div className="mx-5 mt-3.5 flex border-t border-white/38 pt-3.5">
                <Stat label={`${t.ph.in} ›`} value={m.money.in} />
                <span className="mx-3.5 w-px flex-none bg-white/36" />
                <Stat label={`${t.ph.out} ›`} value={m.money.spent} />
                <span className="mx-3.5 w-px flex-none bg-white/36" />
                <Stat
                  label={t.ph.net}
                  value={m.money.net}
                  valueClassName="text-[#7CE0B0]"
                />
              </div>
            </div>

            <div className="pay-banner absolute inset-x-3 top-[58px] z-10 flex items-center gap-3 rounded-[22px] border border-white/14 bg-[rgba(27,27,51,.86)] px-3.5 py-3 shadow-[0_18px_40px_rgba(0,0,0,.45)] backdrop-blur-xl">
              <span className="flex size-[38px] flex-none items-center justify-center rounded-[10px] bg-white text-card">
                <ContactlessIcon width={20} height={20} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[13px] font-medium">PennySave</span>
                <span className="truncate text-[12px] text-ink-label">
                  {m.transactions[0].n} · {m.money.coffee} · {t.cat.eat}
                </span>
              </span>
              <span className="self-start text-[11px] text-ink-quiet">
                {t.hero.now}
              </span>
            </div>

            <div className="dash-sheet absolute inset-x-0 top-[418px] bottom-0 flex flex-col overflow-hidden rounded-t-[32px] border-t border-white/14 bg-[#1B1B33] shadow-[0_-18px_44px_rgba(0,0,0,.45)]">
              <div className="flex justify-center pt-2.5 pb-1.5">
                <span className="h-1 w-10 rounded-full bg-white/30" />
              </div>
              <div className="flex items-center gap-2 px-[18px] pt-1 pb-1.5">
                <span className="text-[11px] font-medium tracking-[.1em]">
                  {t.ph.tx}
                </span>
                <span className="flex-1" />
                <span className="text-[11px] text-[#7E7E8F]">{t.ph.hold}</span>
              </div>
              <div className="flex items-center px-[18px] pt-2.5 pb-1 text-[11.5px]">
                <span className="flex-1 text-ink-label">{t.ph.today}</span>
                <span className="text-ink-faint">{m.money.today}</span>
              </div>
              {m.transactions.map((r) => (
                <div
                  key={r.n}
                  className={`mx-2 flex items-center gap-3 px-2.5 py-[9px] ${
                    r.applePay
                      ? "pay-row rounded-[16px] border border-orchid-mist/35 bg-orchid/12"
                      : ""
                  }`}
                >
                  <span className="relative flex size-[42px] flex-none items-center justify-center rounded-[14px] border border-white/12 bg-white/7 text-[17px]">
                    {r.e}
                    {r.other && (
                      <span className="absolute -right-[5px] -bottom-[5px] flex size-5 items-center justify-center rounded-full border-2 border-[#1B1B33] bg-rose text-[7.5px] font-medium text-card">
                        AK
                      </span>
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                    <span className="truncate text-[13.5px]">{r.n}</span>
                    <span className="flex min-w-0 items-center gap-1 truncate text-[11px] text-[#7E7E8F]">
                      {r.applePay && (
                        <ContactlessIcon
                          width={11}
                          height={11}
                          className="flex-none text-mint"
                        />
                      )}
                      {r.applePay ? t.hero.paid : r.c}
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-[3px]">
                    <span
                      className={`text-[13.5px] font-medium whitespace-nowrap tabular-nums ${r.income ? "text-[#7CE0B0]" : "text-white"}`}
                    >
                      {r.a}
                    </span>
                    <span className="text-[10px] text-[#5F5F72]">{r.time}</span>
                  </span>
                  <span className="text-[13px] text-[#5F5F72]">›</span>
                </div>
              ))}
            </div>

            <div className="dash-fab absolute right-[18px] bottom-[26px] flex size-[70px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#E4829B,#E155E0,#AE66E8)] text-[34px] leading-none shadow-[0_14px_30px_rgba(225,85,224,.42)]">
              +
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  valueClassName = "",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="text-[10.5px] font-medium tracking-[.1em]">{label}</span>
      <span
        className={`text-lg font-medium whitespace-nowrap tabular-nums ${valueClassName}`}
      >
        {value}
      </span>
    </div>
  );
}

/**
 * Step 1: amount entry with keypad. On a loop it plays the three taps the copy
 * promises (amount, category, save); the dots count them. Without motion it
 * rests on the finished entry.
 */
export function AddMockup({ t, m }: Props) {
  return (
    <div
      role="img"
      aria-label={t.ways.tapsAria}
      className="flex w-[230px] flex-col gap-2 rounded-[20px] border border-white/14 bg-[#1B1B33] p-3.5"
    >
      <div className="flex items-center gap-1">
        <span className="tap-amount text-[28px] leading-none font-medium tracking-[-.02em]">
          {m.money.coffee}
        </span>
        <span className="ml-0.5 h-6 w-0.5 bg-orchid" />
        <span className="ml-auto flex gap-1">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`tap-dot-${n} size-1.5 rounded-full bg-orchid`}
            />
          ))}
        </span>
      </div>
      <span className="tap-category flex h-6 items-center self-start rounded-full bg-[rgba(225,85,224,.18)] px-2.5 text-[11px] whitespace-nowrap text-orchid-mist">
        ☕ {t.cat.eat}
      </span>
      <div className="grid grid-cols-3 gap-1">
        {m.keys.map((k) => (
          <span
            key={k}
            className={`flex h-[22px] items-center justify-center rounded-[8px] bg-white/7 text-xs text-ink-label ${
              k === "4" ? "tap-key" : ""
            }`}
          >
            {k}
          </span>
        ))}
      </div>
      <span className="tap-save flex h-7 items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#E4829B,#E155E0,#AE66E8)] text-xs font-medium text-white">
        <CheckIcon width={12} height={12} className="tap-done" />
        {t.ph.save}
      </span>
    </div>
  );
}

/** Step 2: monthly summary card with an AI report note. */
export function SeeMockup({ t, m }: Props) {
  return (
    <div aria-hidden className="flex w-[250px] flex-col gap-2.5">
      <div
        className={`flex flex-col gap-2 rounded-[20px] px-4 py-3.5 shadow-[0_14px_34px_rgba(0,0,0,.35)] ${APP_GRADIENT}`}
      >
        <span className="text-[9.5px] font-medium tracking-[.14em]">
          {t.ph.spent} · {t.ph.partial}
        </span>
        <span className="text-[26px] leading-none font-medium tracking-[-.02em]">
          {m.money.spent}
        </span>
        <div className="flex h-10 items-end gap-[1.5px]">
          {MINI_BARS.map((style, i) => (
            <span key={i} className="flex-1 rounded-t-[2px]" style={style} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1 rounded-[14px] border border-[rgba(240,168,239,.45)] bg-[#1B1B33] px-3 py-[9px] shadow-[0_12px_30px_rgba(0,0,0,.45)]">
        <span className="flex items-center gap-1.5 text-[10px] font-medium text-orchid-mist">
          ✦ {t.month.aiLabel} · Premium
        </span>
        <span className="text-[10.5px] leading-normal text-pretty text-ink-label">
          {t.month.aiText}
        </span>
      </div>
    </div>
  );
}

/** A shared account: the budget both people fill, and who added each payment. */
export function TogetherMockup({ t, m }: Props) {
  return (
    <div
      aria-hidden
      className={`flex w-full max-w-[460px] flex-col gap-5 rounded-[32px] p-[30px] shadow-[0_40px_90px_rgba(0,0,0,.45)] ${CARD_SURFACE}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex">
          <span className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-rose text-sm font-medium text-card">
            A
          </span>
          <span className="-ml-2.5 flex size-9 items-center justify-center rounded-full border-2 border-card bg-violet text-sm font-medium text-card">
            M
          </span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col text-[15px]">
          {t.cat.family}
          <span className="text-xs text-ink-quiet">
            {t.together.sharedWith}
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <span>{t.cat.groc}</span>
          <span className="text-ink-lead tabular-nums">
            {m.money.budgetLeft} {t.together.left} {m.money.budget}
          </span>
        </div>
        <div className="flex h-2.5 overflow-hidden rounded-full bg-white/8">
          <span className="w-[38%] bg-rose" />
          <span className="w-[26%] bg-violet" />
        </div>
      </div>
      <div className="flex flex-col">
        {m.shared.map((s) => (
          <div
            key={s.n}
            className="flex items-center gap-3 border-t border-white/6 py-3"
          >
            <span
              className="flex size-[26px] flex-none items-center justify-center rounded-full text-[10px] font-medium text-card"
              style={{ background: s.bg }}
            >
              {s.i.slice(0, 1)}
            </span>
            <span className="flex min-w-0 flex-1 flex-col text-sm">
              <span className="truncate">{s.n}</span>
              <span className="flex items-center gap-1 text-[11.5px] text-ink-quiet">
                {s.applePay && (
                  <ContactlessIcon
                    width={11}
                    height={11}
                    className="flex-none text-mint"
                  />
                )}
                {s.by}
              </span>
            </span>
            <span className="text-sm whitespace-nowrap tabular-nums">
              {s.a}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A Home Screen widget: what's left in one budget. */
export function WidgetMockup({ t, m }: Props) {
  return (
    <div
      aria-hidden
      className={`flex size-[140px] flex-none flex-col gap-1 rounded-[30px] p-4 ${APP_GRADIENT}`}
    >
      <span className="text-[11px] opacity-90">{t.cat.groc}</span>
      <span className="text-[26px] leading-none font-medium tracking-[-.02em] tabular-nums">
        {m.money.budgetLeft}
      </span>
      <span className="text-[11px] opacity-90">{t.month.widgetLeft}</span>
      <span className="mt-auto h-1.5 overflow-hidden rounded-full bg-white/25">
        <span className="block h-full w-[64%] bg-white" />
      </span>
    </div>
  );
}

/** Apple Pay card: a Wallet card tap turning into a categorised payment. */
export function AutoImportMockup({ t, m }: Props) {
  return (
    <div aria-hidden className="flex flex-wrap items-center gap-3">
      <span className="flex h-[74px] w-[116px] flex-none flex-col justify-between rounded-[14px] bg-[linear-gradient(135deg,#3A3A5C,#1B1B33)] p-3 shadow-[0_14px_30px_rgba(0,0,0,.4)] ring-1 ring-white/12">
        <ContactlessIcon width={18} height={18} className="text-white/80" />
        <span className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-1 w-3 rounded-full bg-white/35" />
          ))}
        </span>
      </span>
      <span className="h-px w-8 flex-none border-t border-dashed border-orchid-mist/60 max-sm:hidden" />
      <span className="flex min-w-[220px] flex-1 items-center gap-3 rounded-[16px] border border-orchid-mist/35 bg-orchid/12 px-3.5 py-3">
        <span className="flex size-9 flex-none items-center justify-center rounded-[12px] border border-white/12 bg-white/7 text-[15px]">
          {m.transactions[0].e}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-[13.5px]">{m.transactions[0].n}</span>
          <span className="flex items-center gap-1 truncate text-[11px] text-ink-quiet">
            <ContactlessIcon
              width={11}
              height={11}
              className="flex-none text-mint"
            />
            {t.cat.eat}
          </span>
        </span>
        <span className="text-[13.5px] font-medium tabular-nums">
          {m.money.coffee}
        </span>
      </span>
    </div>
  );
}

/** Receipt card: a paper receipt inside scan brackets, amount picked out. */
export function ReceiptMockup({ t, m }: Props) {
  return (
    <div
      aria-hidden
      className="relative flex h-[150px] w-[150px] flex-none items-center justify-center"
    >
      <span className="absolute top-0 left-0 size-5 rounded-tl-[10px] border-t-2 border-l-2 border-orchid" />
      <span className="absolute top-0 right-0 size-5 rounded-tr-[10px] border-t-2 border-r-2 border-orchid" />
      <span className="absolute bottom-0 left-0 size-5 rounded-bl-[10px] border-b-2 border-l-2 border-orchid" />
      <span className="absolute right-0 bottom-0 size-5 rounded-br-[10px] border-r-2 border-b-2 border-orchid" />
      <span className="flex w-[96px] -rotate-3 flex-col gap-1.5 rounded-t-[6px] bg-[#F1EEF8] px-2.5 pt-3 pb-3 text-card shadow-[0_14px_30px_rgba(0,0,0,.45)] [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/8px_100%]">
        <span className="truncate text-[8.5px] font-medium">
          {t.names.market}
        </span>
        <span className="h-1 w-[80%] rounded-full bg-card/15" />
        <span className="h-1 w-[60%] rounded-full bg-card/15" />
        <span className="h-1 w-[70%] rounded-full bg-card/15" />
        <span className="mt-1 self-start rounded-[4px] bg-orchid/20 px-1 text-[10px] font-medium text-[#8A1F89] tabular-nums ring-1 ring-orchid">
          {m.transactions[1].a}
        </span>
      </span>
    </div>
  );
}

/**
 * A real app screen (rendered by the iOS app itself, sample data) in the same
 * iPhone frame as the drawn dashboard. `banner` replays the Apple Pay
 * notification over it on load, as the drawn phone does.
 */
export function ScreenPhone({
  src,
  banner,
  priority = false,
  className = "",
}: {
  src: StaticImageData;
  banner?: { title: string; line: string; now: string };
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`relative flex justify-center py-2.5 max-[400px]:[zoom:.85] ${className}`}
    >
      <div className="dash-frame relative h-[686px] w-[328px] flex-none rounded-[54px] border border-[#3A3A5C] bg-[#26264A] p-[11px] shadow-[0_40px_90px_rgba(0,0,0,.6)]">
        <div className="relative h-[664px] w-[306px] overflow-hidden rounded-[44px] bg-card">
          <Image
            src={src}
            alt=""
            width={306}
            height={665}
            sizes="306px"
            priority={priority}
            className="block h-full w-full object-cover object-top"
          />
          <span className="absolute top-[9px] left-1/2 h-[29px] w-[98px] -translate-x-1/2 rounded-full bg-black" />
          {banner && (
            <div className="pay-banner absolute inset-x-2.5 top-[46px] z-10 flex items-center gap-2.5 rounded-[20px] border border-white/14 bg-[rgba(27,27,51,.88)] px-3 py-2.5 shadow-[0_18px_40px_rgba(0,0,0,.45)] backdrop-blur-xl">
              <span className="flex size-8 flex-none items-center justify-center rounded-[9px] bg-white text-card">
                <ContactlessIcon width={17} height={17} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[12px] font-medium">{banner.title}</span>
                <span className="truncate text-[11px] text-ink-label">
                  {banner.line}
                </span>
              </span>
              <span className="self-start text-[10px] text-ink-quiet">
                {banner.now}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
