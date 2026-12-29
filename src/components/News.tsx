"use client";

import { BellRing, ExternalLink, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "@/i18n";
import { useData } from "@/i18n/data";
import { useLive } from "@/lib/live";
import { SCAN_STALE_MS, jstShort, minutesAgo, topKind, useNews, useNewsOf, type News } from "@/lib/news";
import { seen, useIsUnread } from "@/lib/seen";
import type { Item, UpdateKind } from "@/lib/types";
import { useNow } from "@/lib/useMounted";
import { BoothBadge, Ext } from "./bits";
import { furi } from "@/lib/furigana";

/** Label colours. "Sold out" is the loudest: it is the one that saves a walk. */
const CHIP: Record<UpdateKind, string> = {
  soldout: "border-rose-600 bg-rose-600 text-white dark:border-rose-500 dark:bg-rose-600",
  low: "border-amber-400 bg-amber-300 text-amber-950 dark:border-amber-400 dark:bg-amber-400",
  change: "border-fuchsia-300 bg-fuchsia-100 text-fuchsia-800 dark:border-fuchsia-400/40 dark:bg-fuchsia-500/25 dark:text-fuchsia-100",
  result: "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/25 dark:text-emerald-100",
  info: "border-sky-300 bg-sky-100 text-sky-800 dark:border-sky-400/40 dark:bg-sky-500/25 dark:text-sky-100",
};

/** The same colours, quiet enough to sit behind a sentence. */
const BOX: Record<UpdateKind, string> = {
  soldout: "border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-100",
  low: "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100",
  change: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-950 dark:border-fuchsia-400/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-100",
  result: "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-100",
  info: "border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-100",
};

const READ_CHIP = "border-zinc-300 bg-zinc-100 text-zinc-600 dark:border-white/15 dark:bg-white/10 dark:text-zinc-300";

export function NewsChip({ kind }: { kind: UpdateKind }) {
  const t = useT();
  return (
    <span className={`inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 text-[10px] leading-none font-bold whitespace-nowrap ${CHIP[kind]}`}>
      {t.news.kind[kind]}
    </span>
  );
}

/** "Sold out" or "Few left" on one line of a price list. */
export function StockTag({ stock }: { stock: NonNullable<Item["stock"]> }) {
  const t = useT();
  return (
    <span
      className={`ml-1 inline-flex items-center rounded-md px-1.5 py-0.5 align-[1px] text-[10px] leading-none font-bold whitespace-nowrap no-underline ${
        stock === "soldout" ? "bg-rose-600 text-white" : "bg-amber-300 text-amber-950"
      }`}
    >
      {t.news.stock[stock]}
    </span>
  );
}

/** How an item's name is printed: struck through once it is sold out. */
export const stockName = (stock: Item["stock"]) => (stock === "soldout" ? "text-zinc-400 line-through dark:text-zinc-500" : "");

/** On a card: this booth has news. Coloured while some of it is unread here, grey once it is all read. */
export function NewsMark({ id }: { id: string }) {
  const t = useT();
  const list = useNewsOf(id);
  const isUnread = useIsUnread();
  if (list.length === 0) return null;
  const unread = list.filter((n) => isUnread(n.key));
  return (
    <span className={`chip !py-0.5 font-bold whitespace-nowrap ${unread.length ? CHIP[topKind(unread)] : READ_CHIP}`}>
      {unread.length > 0 && <span className="size-1.5 rounded-full bg-current" />}
      {t.news.updated(jstShort(list[0].ms))}
    </span>
  );
}

/** The newest updates of one booth in a line or two each, for a card or a stop on the route. */
export function NewsNote({ id, max = 2, onMore, className = "" }: { id: string; max?: number; onMore?: () => void; className?: string }) {
  const t = useT();
  const list = useNewsOf(id);
  const isUnread = useIsUnread();
  if (list.length === 0) return null;
  return (
    <ul className={`space-y-1 ${className}`}>
      {list.slice(0, max).map((n) => (
        <li key={n.key} className={`rounded-lg border px-2.5 py-1.5 text-xs leading-snug ${BOX[n.kind]}`}>
          <span className="mr-1.5 align-[1px]">
            <NewsChip kind={n.kind} />
          </span>
          <span className={isUnread(n.key) ? "font-semibold" : ""}>{furi(n.text)}</span> <span className="whitespace-nowrap tabular-nums opacity-70">{jstShort(n.ms)}</span>
        </li>
      ))}
      {list.length > max && onMore && (
        <li>
          <button type="button" className="text-xs font-semibold text-zinc-600 underline underline-offset-2 hover:text-brand-600 dark:text-zinc-300" onClick={onMore}>
            {t.news.more(list.length - max)}
          </button>
        </li>
      )}
    </ul>
  );
}

/**
 * Every update of one booth with its source post, for the detail sheet and the panel under the map.
 * Showing it counts as reading it: the booth's marks go grey everywhere else.
 */
export function NewsList({ id }: { id: string }) {
  const t = useT();
  const list = useNewsOf(id);
  const isUnread = useIsUnread();
  const now = useNow();
  // What was unread when this opened keeps its "new" tag for as long as it stays open.
  const [fresh] = useState(() => new Set(list.filter((n) => isUnread(n.key)).map((n) => n.key)));
  useEffect(() => {
    seen.mark(list.map((n) => n.key));
  }, [list]);
  if (list.length === 0) return null;
  return (
    <section>
      <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-bold">
        <BellRing className="size-4 text-rose-500" /> {t.news.heading}
      </h3>
      <ul className="space-y-1.5">
        {list.map((n) => (
          <li key={n.key} className={`rounded-xl border px-3 py-2 ${BOX[n.kind]}`}>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
              <NewsChip kind={n.kind} />
              {fresh.has(n.key) && <span className="font-extrabold text-rose-600 dark:text-rose-300">{t.news.newTag}</span>}
              <span className="tabular-nums opacity-80">
                {jstShort(n.ms)}
                {now !== null && ` · ${t.news.ago(minutesAgo(n.ms, now))}`}
              </span>
              <Ext href={n.url} className="ml-auto inline-flex items-center gap-0.5 font-semibold underline underline-offset-2">
                {t.common.post} <ExternalLink className="size-3" />
              </Ext>
            </div>
            <p className="mt-1 text-sm leading-snug">{furi(n.text)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FeedRow({ n, unread, now, onOpen, onMap }: { n: News; unread: boolean; now: number | null; onOpen: (id: string) => void; onMap: (id: string) => void }) {
  const t = useT();
  const data = useData();
  const circle = data.byId.get(n.id);
  const who = circle ?? data.recById.get(n.id);
  if (!who) return null;
  return (
    <li className={`flex items-start gap-2 px-3 py-2.5 ${unread ? "bg-rose-50/70 dark:bg-rose-500/10" : ""}`}>
      <button type="button" className="min-w-0 flex-1 text-left" onClick={() => (circle ? onOpen(n.id) : onMap(n.id))}>
        <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {unread && <span className="size-2 shrink-0 rounded-full bg-rose-500" />}
          <NewsChip kind={n.kind} />
          <BoothBadge hall={who.booth?.hall} label={who.boothLabel} muted={circle ? circle.status !== "day2" : false} />
          <span className="text-sm font-bold">{who.artist}</span>
          {!circle && <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-300">{t.news.suggestion}</span>}
          <span className="text-[11px] text-zinc-500 tabular-nums dark:text-zinc-400">
            {jstShort(n.ms)}
            {now !== null && ` · ${t.news.ago(minutesAgo(n.ms, now))}`}
          </span>
        </span>
        <span className={`mt-1 block text-[13px] leading-snug ${unread ? "font-semibold text-zinc-900 dark:text-zinc-50" : "text-zinc-700 dark:text-zinc-200"}`}>{furi(n.text)}</span>
      </button>
      <Ext href={n.url} className="mt-0.5 inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
        {t.common.post} <ExternalLink className="size-3" />
      </Ext>
    </li>
  );
}

/** Shown when updates were published after this copy of the page was loaded: one tap gets them. */
function ReloadRow({ n, className = "" }: { n: number; className?: string }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className={`flex w-full items-center gap-2 bg-rose-600 px-3 py-2.5 text-left text-sm font-bold text-white transition hover:bg-rose-700 ${className}`}
    >
      <RefreshCw className="size-4 shrink-0" />
      <span className="min-w-0 flex-1">{t.news.reload(n)}</span>
    </button>
  );
}

/** How many updates the list shows before "Show all". */
const FEED_SHORT = 5;

/** Every update from every booth, newest first, with when the accounts were last read. */
export function NewsFeed({ onOpen, onMap }: { onOpen: (id: string) => void; onMap: (id: string) => void }) {
  const t = useT();
  const { list } = useNews();
  const isUnread = useIsUnread();
  const now = useNow();
  const [all, setAll] = useState(false);
  const live = useLive();
  const unread = list.filter((n) => isUnread(n.key)).length;
  const stale = now !== null && now - live.ms > SCAN_STALE_MS;
  return (
    <section id="news" className="mt-4 scroll-mt-16">
      <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        <h2 className="flex items-center gap-1.5 text-sm font-bold">
          <BellRing className="size-4 text-rose-500" /> {t.news.heading}
        </h2>
        {unread > 0 && <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[11px] leading-none font-bold text-white">{t.news.unread(unread)}</span>}
        {unread > 0 && (
          <button
            type="button"
            className="ml-auto text-xs font-semibold text-zinc-600 underline underline-offset-2 hover:text-brand-600 dark:text-zinc-300"
            onClick={() => seen.mark(list.map((n) => n.key))}
          >
            {t.news.markAll}
          </button>
        )}
      </div>
      <div className="card-surface overflow-hidden">
        {live.newer > 0 && <ReloadRow n={live.newer} />}
        <p className={`px-3 py-2 text-xs leading-snug ${stale ? "bg-amber-100 font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200" : "text-zinc-500 dark:text-zinc-400"}`}>
          {stale ? t.news.stale(jstShort(live.ms)) : t.news.checked(jstShort(live.ms), live.accounts)}
          {!stale && live.unread > 0 && ` · ${t.news.notRead(live.unread)}`}
          {!stale && now !== null && ` · ${t.news.ago(minutesAgo(live.ms, now))}`}
        </p>
        {list.length === 0 ? (
          <p className="border-t border-zinc-100 px-3 py-4 text-sm text-zinc-500 dark:border-white/5 dark:text-zinc-400">{t.news.empty}</p>
        ) : (
          <ul className="divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-white/5 dark:border-white/5">
            {(all ? list : list.slice(0, FEED_SHORT)).map((n) => (
              <FeedRow key={n.key} n={n} unread={isUnread(n.key)} now={now} onOpen={onOpen} onMap={onMap} />
            ))}
          </ul>
        )}
        {list.length > FEED_SHORT && (
          <button
            type="button"
            className="w-full border-t border-zinc-100 py-2 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-50 dark:border-white/5 dark:text-zinc-300 dark:hover:bg-white/5"
            onClick={() => setAll(!all)}
          >
            {all ? t.news.showFewer : t.news.showAll(list.length)}
          </button>
        )}
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{t.news.how}</p>
    </section>
  );
}

/** One line above the other tabs while something is unread, so news is not missed on the route or the map. */
export function NewsBar({ onShow }: { onShow: () => void }) {
  const t = useT();
  const { list } = useNews();
  const isUnread = useIsUnread();
  const live = useLive();
  const unread = list.filter((n) => isUnread(n.key));
  if (unread.length === 0 && live.newer === 0) return null;
  return (
    <div className="mx-auto w-full max-w-6xl space-y-2 px-3 pt-3 sm:px-4">
      {live.newer > 0 && <ReloadRow n={live.newer} className="rounded-xl" />}
      {unread.length > 0 && (
        <button type="button" onClick={onShow} className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-semibold ${BOX[topKind(unread)]}`}>
          <BellRing className="size-4 shrink-0" />
          <span className="min-w-0 flex-1 truncate">{t.news.bar(unread.length)}</span>
          <span className="shrink-0 text-xs underline underline-offset-2">{t.news.show}</span>
        </button>
      )}
    </div>
  );
}
