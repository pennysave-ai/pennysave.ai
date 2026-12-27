import Image, { type StaticImageData } from "next/image";
import type { Copy } from "./i18n";
import type { MockData } from "./mock-data";
import { CheckIcon, ContactlessIcon } from "./icons";
import appIcon from "@/app/public/screens/app-icon.webp";

const APP_GRADIENT =
  "bg-[linear-gradient(163deg,#B838B4_0%,#A93FC6_44%,#8A4BD0_100%)]";
type Props = { t: Copy; m: MockData };

type PayBannerProps = { title: string; body: string; now: string };

/**
 * The notification the app posts for an Apple Pay payment: app icon, signed
 * amount and merchant, then "Logged as …" (WALLET_NOTIFY_LOGGED_AS in the app).
 */
function PayBanner({ title, body, now }: PayBannerProps) {
  return (
    <div className="pay-banner absolute inset-x-3 top-[58px] z-10 flex items-center gap-3 rounded-[24px] border border-white/14 bg-[rgba(27,27,51,.88)] px-3.5 py-3 shadow-[0_18px_40px_rgba(0,0,0,.45)] backdrop-blur-xl">
      <Image
        src={appIcon}
        alt=""
        width={40}
        height={40}
        className="size-10 flex-none rounded-[10px] ring-1 ring-white/12"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-baseline gap-2">
          <span className="min-w-0 flex-1 truncate text-[15px] font-medium">
            {title}
          </span>
          <span className="flex-none text-[12px] text-ink-quiet">{now}</span>
        </span>
        <span className="truncate text-[14px] text-ink-label">{body}</span>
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
        🍽️ {t.cat.eat}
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
 * A real app screen (rendered by the iOS app itself, sample data) in an
 * iPhone frame. `banner` replays the Apple Pay notification over it on load.
 */
export function ScreenPhone({
  src,
  banner,
  priority = false,
  className = "",
}: {
  src: StaticImageData;
  banner?: PayBannerProps;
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
            // The app's 393pt layer, scaled to the frame.
            <div className="absolute top-0 left-0 h-[852px] w-[393px] origin-top-left scale-[.7786]">
              <PayBanner {...banner} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
