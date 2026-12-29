import type { Messages } from "@/i18n/en";
import type { Booth, Circle, Shikishi, ShikishiMode } from "./types";
import { HALL_ORDER } from "./types";

/** pbs.twimg.com image at a given size. */
export function xImg(id: string, size: "small" | "medium" | "large" = "small"): string {
  return `https://pbs.twimg.com/media/${id}?format=jpg&name=${size}`;
}

export const xProfile = (handle: string) => `https://x.com/${handle}`;

/** Sort key that walks 東1 → 東2 → 東3 → 東7 → 西2, block by block. */
export function boothKey(b?: Booth): string {
  if (!b) return "9";
  return `${HALL_ORDER.indexOf(b.hall)}-${b.block}-${String(b.num).padStart(2, "0")}-${b.ab}`;
}

/**
 * "Lottery → buy · online · ¥12,000": how it is handed out, where that is when it is not the Day 2 table
 * ("online", or the other day's table), and the price.
 */
export function shikishiTitle(s: Shikishi, t: Messages): string {
  return [t.shikishiMode[s.mode], s.online ? t.common.online : null, s.otherDay, s.price].filter(Boolean).join(" · ");
}

/** True when the 色紙 can be had at the circle's own table on Day 2: not online, and not another day's. */
export function shikishiAtTable(c: Circle): boolean {
  return onDay2(c) && !!c.shikishi && !c.shikishi.online && !c.shikishi.otherDay;
}

export const SHIKISHI_TONE: Record<ShikishiMode, string> = {
  "lottery-buy": "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200",
  "lottery-free": "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200",
  "first-come": "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200",
  auction: "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200",
  tba: "border-zinc-300 bg-zinc-100 text-zinc-600 dark:border-white/15 dark:bg-white/10 dark:text-zinc-300",
};

export function onDay2(c: Circle): boolean {
  return c.status === "day2";
}

/** First price figure in a string like "¥1,000" or "各 ¥500" — used for the rough budget. */
export function firstYen(price?: string): number | null {
  if (!price) return null;
  const m = price.match(/¥\s?([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}
