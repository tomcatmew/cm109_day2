"use client";

import { Bookmark, Check, Moon, Star, Sun } from "lucide-react";
import { useT } from "@/i18n";
import { setLang, useLang } from "@/lib/lang";
import type { HallId, ItemKind } from "@/lib/types";
import { HALL_NAME } from "@/lib/types";

export const HALL_TONE: Record<HallId, string> = {
  E1: "bg-orange-500",
  E2: "bg-pink-500",
  E3: "bg-violet-500",
  E7: "bg-blue-500",
  W2: "bg-teal-500",
};

export const HALL_TEXT: Record<HallId, string> = {
  E1: "text-orange-600 dark:text-orange-300",
  E2: "text-pink-600 dark:text-pink-300",
  E3: "text-violet-600 dark:text-violet-300",
  E7: "text-blue-600 dark:text-blue-300",
  W2: "text-teal-600 dark:text-teal-300",
};

export function BoothBadge({ hall, label, muted }: { hall?: HallId; label: string; muted?: boolean }) {
  const tone = muted || !hall ? "bg-zinc-400 dark:bg-zinc-600" : HALL_TONE[hall];
  return (
    <span className={`inline-flex items-center rounded-lg px-2 py-1 text-[13px] leading-none font-bold tracking-tight text-white ${tone}`}>
      {label}
    </span>
  );
}

export function HallDot({ hall }: { hall: HallId }) {
  return <span className={`inline-block size-2 rounded-full ${HALL_TONE[hall]}`} aria-label={HALL_NAME[hall]} />;
}

const KIND_TONE: Record<ItemKind, string> = {
  new: "bg-brand-500 text-white",
  set: "bg-rose-500 text-white",
  old: "bg-zinc-200 text-zinc-700 dark:bg-white/15 dark:text-zinc-200",
  goods: "bg-sky-500 text-white",
  free: "bg-emerald-500 text-white",
  consign: "bg-amber-500 text-white",
};

export function KindTag({ kind }: { kind: ItemKind }) {
  const t = useT();
  return (
    <span className={`inline-flex shrink-0 items-center rounded-md px-1.5 py-0.5 text-[10px] leading-none font-bold ${KIND_TONE[kind]}`}>
      {t.kind[kind]}
    </span>
  );
}

export function StarButton({ on, onClick, size = "md" }: { on: boolean; onClick: () => void; size?: "sm" | "md" }) {
  const t = useT();
  const box = size === "sm" ? "size-8" : "size-9";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-pressed={on}
      aria-label={on ? t.buttons.starOn : t.buttons.starOff}
      title={on ? t.buttons.starOnTitle : t.buttons.starOff}
      className={`grid ${box} shrink-0 place-items-center rounded-xl border transition active:scale-95 ${
        on
          ? "border-amber-400 bg-amber-400 text-white shadow-sm shadow-amber-400/30"
          : "border-zinc-200 bg-white text-zinc-400 hover:text-amber-500 dark:border-white/10 dark:bg-white/5"
      }`}
    >
      <Star className="size-4" fill={on ? "currentColor" : "none"} />
    </button>
  );
}

/** Colour of a 色紙 bookmark, here and on the map. No hall and no kind of marker uses it. */
export const BOOKMARK_TEXT = "text-fuchsia-600 dark:text-fuchsia-400";

/** Bookmarks a 色紙 to go for. The table it is handed out at gets a flag on the map. */
export function BookmarkButton({ on, onClick, size = "md" }: { on: boolean; onClick: () => void; size?: "sm" | "md" }) {
  const t = useT();
  const box = size === "sm" ? "size-8" : "size-9";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-pressed={on}
      aria-label={on ? t.buttons.bookmarkOn : t.buttons.bookmarkOff}
      title={on ? t.buttons.bookmarkOnTitle : t.buttons.bookmarkOff}
      className={`grid ${box} shrink-0 place-items-center rounded-xl border transition active:scale-95 ${
        on
          ? "border-fuchsia-600 bg-fuchsia-600 text-white shadow-sm shadow-fuchsia-600/30"
          : "border-zinc-200 bg-white text-zinc-400 hover:text-fuchsia-600 dark:border-white/10 dark:bg-white/5"
      }`}
    >
      <Bookmark className="size-4" fill={on ? "currentColor" : "none"} />
    </button>
  );
}

export function DoneButton({ on, onClick, size = "md" }: { on: boolean; onClick: () => void; size?: "sm" | "md" }) {
  const t = useT();
  const box = size === "sm" ? "size-8" : "size-9";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-pressed={on}
      aria-label={on ? t.buttons.doneOn : t.buttons.doneOff}
      title={on ? t.buttons.doneOnTitle : t.buttons.doneOff}
      className={`grid ${box} shrink-0 place-items-center rounded-xl border transition active:scale-95 ${
        on
          ? "border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-500/30"
          : "border-zinc-200 bg-white text-zinc-400 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5"
      }`}
    >
      <Check className="size-4" strokeWidth={3} />
    </button>
  );
}

export function ThemeToggle() {
  const t = useT();
  const toggle = () => {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("cm109:theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.header.theme}
      title={t.header.theme}
      className="grid size-9 place-items-center rounded-xl text-zinc-600 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10"
    >
      <Sun className="hidden size-[18px] dark:block" />
      <Moon className="size-[18px] dark:hidden" />
    </button>
  );
}

/** Switches between Chinese and English. The button is labelled with the language it switches to. */
export function LangToggle() {
  const t = useT();
  const lang = useLang();
  const other = lang === "zh" ? "en" : "zh";
  return (
    <button
      type="button"
      onClick={() => setLang(other)}
      lang={other === "zh" ? "zh-CN" : "en"}
      aria-label={t.header.langLabel}
      title={t.header.langLabel}
      className="grid h-9 min-w-9 place-items-center rounded-xl px-2 text-[13px] font-bold text-zinc-600 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10"
    >
      {t.header.langButton}
    </button>
  );
}

/** External link that opens in a new tab without leaking the referrer. */
export function Ext({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={(e) => e.stopPropagation()}>
      {children}
    </a>
  );
}
