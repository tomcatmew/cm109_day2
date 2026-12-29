"use client";

import { ExternalLink, MapPin, Search, TriangleAlert, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { EVENT, clockMs } from "@/data/event";
import { useT, type Messages } from "@/i18n";
import { useData, type SiteData } from "@/i18n/data";
import { useNews } from "@/lib/news";
import { plan, type PlanState } from "@/lib/store";
import type { Circle, HallId } from "@/lib/types";
import { HALL_NAME, HALL_ORDER } from "@/lib/types";
import { useNow } from "@/lib/useMounted";
import { SHIKISHI_TONE, boothKey, onDay2, shikishiAtTable, shikishiTitle, xImg } from "@/lib/util";
import { NewsFeed, NewsMark, NewsNote, StockTag, stockName } from "./News";
import { BoothBadge, DoneButton, Ext, HALL_TONE, KindTag, StarButton } from "./bits";
import { furi } from "@/lib/furigana";

const TAGS = ["超かぐや姫！", "プリキュア", "上伊那ぼたん", "アニメーター", "イラスト本", "グッズ"];

interface ClockRow {
  at: string;
  what: string;
  who?: Circle;
}

/** The lists this page is made of, in the language of `d`. */
function lists(d: SiteData) {
  const day2 = d.circles.filter(onDay2);
  const other = d.circles.filter((c) => !onDay2(c));
  const early = [...d.goEarly].sort((a, b) => boothKey(d.byId.get(a.id)?.booth).localeCompare(boothKey(d.byId.get(b.id)?.booth), "ja"));
  /**
   * Entry times plus every clock time an artist attached to a 色紙 lottery, whether it is held at the table or online.
   * Another day's 色紙 are left out: their times are not Day 2 times.
   */
  const clock: ClockRow[] = [
    ...d.entry.map((e) => ({ at: e.at, what: e.what })),
    ...d.circles.filter((c) => shikishiAtTable(c) || c.shikishi?.online).flatMap((c) => (c.shikishi?.times ?? []).map((x) => ({ at: x.at, what: x.what, who: c }))),
  ].sort((a, b) => a.at.localeCompare(b.at));
  return { day2, other, early, clock };
}

function haystack(c: Circle, t: Messages): string {
  return [c.artist, c.handle, c.circle ?? "", c.boothLabel, ...c.tags, ...c.tags.map(t.tag), c.summary, ...c.items.map((i) => `${i.name} ${i.detail ?? ""}`)]
    .join(" ")
    .toLowerCase();
}

export function CirclesView({
  planState,
  onOpen,
  onMap,
  onImages,
  onShikishi,
}: {
  planState: PlanState;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
  onImages: (c: Circle, index: number) => void;
  onShikishi: () => void;
}) {
  const t = useT();
  const data = useData();
  const { day2, other, early, clock } = useMemo(() => lists(data), [data]);
  const [hall, setHall] = useState<HallId | "all">("all");
  const [tag, setTag] = useState<string | null>(null);
  const [onlyShikishi, setOnlyShikishi] = useState(false);
  const [onlyStar, setOnlyStar] = useState(false);
  const [hideDone, setHideDone] = useState(false);
  const [onlyNews, setOnlyNews] = useState(false);
  const [q, setQ] = useState("");
  const now = useNow();
  const news = useNews();

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return day2
      .filter((c) => {
        if (hall !== "all" && c.booth?.hall !== hall) return false;
        if (tag && !c.tags.includes(tag)) return false;
        if (onlyShikishi && !c.shikishi) return false;
        if (onlyStar && !planState.star[c.id]) return false;
        if (hideDone && planState.done[c.id]) return false;
        if (onlyNews && !news.byId.has(c.id)) return false;
        if (needle && !haystack(c, t).includes(needle)) return false;
        return true;
      })
      .sort((a, b) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja"));
  }, [day2, t, hall, tag, onlyShikishi, onlyStar, hideDone, onlyNews, news, q, planState]);

  const doneCount = day2.filter((c) => planState.done[c.id]).length;
  const newsCount = day2.filter((c) => news.byId.has(c.id)).length;
  const shikishiCount = day2.filter(shikishiAtTable).length;
  const eventDay = now !== null && now > clockMs("06:00") && now < clockMs("18:00");
  const nextIdx = eventDay ? clock.findIndex((r) => clockMs(r.at) > (now ?? 0)) : -1;

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pt-4 sm:px-4">
      {/* summary */}
      <section className="card-surface animate-fade-up overflow-hidden">
        <div className="bg-gradient-to-br from-brand-500 to-rose-500 px-4 py-4 text-white sm:px-6 sm:py-5">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-90">
            {data.event.name} · {data.event.day}
          </p>
          <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight sm:text-3xl">{t.circles.heading(data.event.dateLabel)}</h1>
          <p className="mt-1 text-sm opacity-95">
            {data.event.hours} · {data.event.venue}
          </p>
          <Countdown now={now} />
        </div>
        <div className="grid grid-cols-2 gap-px bg-zinc-200/80 sm:grid-cols-4 dark:bg-white/10">
          <Stat big={String(day2.length)} label={t.circles.statCircles} />
          <Stat
            big={HALL_ORDER.map((h) => day2.filter((c) => c.booth?.hall === h).length).join(" · ")}
            label={HALL_ORDER.map((h) => HALL_NAME[h]).join(" · ")}
            dense
          />
          <Stat big={String(shikishiCount)} label={t.circles.statShikishi} onClick={onShikishi} />
          <Stat big={`${doneCount} / ${day2.length}`} label={t.circles.statDone} />
        </div>
      </section>

      {/* what the circles posted since their cards were written */}
      <NewsFeed onOpen={onOpen} onMap={onMap} />

      {/* clock */}
      <section className="mt-4">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold">
          <Zap className="size-4 text-brand-500" /> {t.circles.times}
        </h2>
        <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0">
          {clock.map((r, i) => {
            const past = eventDay && clockMs(r.at) <= (now ?? 0);
            const next = i === nextIdx;
            return (
              <button
                key={`${r.at}-${i}`}
                type="button"
                disabled={!r.who}
                onClick={() => r.who && onOpen(r.who.id)}
                className={`card-surface w-44 shrink-0 p-2.5 text-left transition ${r.who ? "hover:border-brand-300" : ""} ${
                  next ? "border-brand-400 ring-2 ring-brand-500/20" : ""
                } ${past ? "opacity-50" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-extrabold tabular-nums">{r.at}</span>
                  {next && <span className="text-[10px] font-bold text-brand-600 uppercase">{t.common.next}</span>}
                </div>
                {r.who && (
                  <p className="mt-0.5 truncate text-xs font-semibold">
                    <span
                      className={`mr-1 inline-block size-2 rounded-full ${r.who.shikishi?.online ? "bg-zinc-400" : r.who.booth ? HALL_TONE[r.who.booth.hall] : ""}`}
                    />
                    {r.who.artist} · {r.who.shikishi?.online ? t.common.online : r.who.boothLabel.replace(/^東\d |^西\d /, "")}
                  </p>
                )}
                <p className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-300">{furi(r.what)}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* go early */}
      <section className="mt-4">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold">
          <TriangleAlert className="size-4 text-amber-500" /> {t.circles.limited}
          <span className="font-normal text-zinc-500">{t.circles.byHall}</span>
        </h2>
        <div className="card-surface divide-y divide-zinc-100 dark:divide-white/5">
          {early.map(({ id, why }) => {
            const c = data.byId.get(id);
            if (!c) return null;
            const done = !!planState.done[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpen(id)}
                className={`flex w-full flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 text-left text-sm transition hover:bg-zinc-50 sm:flex-nowrap dark:hover:bg-white/5 ${done ? "opacity-45" : ""}`}
              >
                <BoothBadge hall={c.booth?.hall} label={c.boothLabel} />
                <span className="shrink-0 font-semibold">{c.artist}</span>
                <span className={`min-w-0 basis-full text-[13px] leading-snug text-zinc-600 sm:flex-1 sm:basis-auto sm:truncate sm:text-sm dark:text-zinc-300 ${done ? "line-through" : ""}`}>{why}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* filters */}
      <div className="relative mt-5">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
        <input className="input !py-2 !pl-9" placeholder={t.circles.search} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t.circles.searchLabel} />
      </div>
      <section className="sticky top-[52px] z-10 -mx-3 mt-2 border-y border-zinc-200/80 bg-[var(--bg)]/95 px-3 py-2 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border dark:border-white/10">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto sm:flex-wrap">
          <button type="button" className={`chip shrink-0 ${hall === "all" ? "chip-on" : "chip-off"}`} onClick={() => setHall("all")}>
            {t.circles.all(day2.length)}
          </button>
          {HALL_ORDER.map((h) => (
            <button key={h} type="button" className={`chip shrink-0 ${hall === h ? "chip-on" : "chip-off"}`} onClick={() => setHall(hall === h ? "all" : h)}>
              <span className={`size-2 rounded-full ${hall === h ? "bg-white" : HALL_TONE[h]}`} />
              {HALL_NAME[h]} {day2.filter((c) => c.booth?.hall === h).length}
            </button>
          ))}
          <span className="mx-1 w-px shrink-0 self-stretch bg-zinc-200 dark:bg-white/10" />
          {(newsCount > 0 || onlyNews) && (
            <button type="button" className={`chip shrink-0 ${onlyNews ? "chip-on" : "chip-off"}`} onClick={() => setOnlyNews(!onlyNews)}>
              <span className={`size-2 rounded-full ${onlyNews ? "bg-white" : "bg-rose-500"}`} />
              {t.news.filter(newsCount)}
            </button>
          )}
          <button type="button" className={`chip shrink-0 ${onlyShikishi ? "chip-on" : "chip-off"}`} onClick={() => setOnlyShikishi(!onlyShikishi)}>
            {t.common.shikishi}
          </button>
          <button type="button" className={`chip shrink-0 ${onlyStar ? "chip-on" : "chip-off"}`} onClick={() => setOnlyStar(!onlyStar)}>
            {t.circles.starred}
          </button>
          <button type="button" className={`chip shrink-0 ${hideDone ? "chip-on" : "chip-off"}`} onClick={() => setHideDone(!hideDone)}>
            {t.circles.hideDone}
          </button>
          <span className="mx-1 w-px shrink-0 self-stretch bg-zinc-200 dark:bg-white/10" />
          {TAGS.map((name) => (
            <button key={name} type="button" className={`chip shrink-0 ${tag === name ? "chip-on" : "chip-off"}`} onClick={() => setTag(tag === name ? null : name)}>
              {furi(t.tag(name))}
            </button>
          ))}
        </div>
      </section>

      {/* cards */}
      <section className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((c) => (
          <CircleCard key={c.id} c={c} planState={planState} onOpen={onOpen} onMap={onMap} onImages={onImages} />
        ))}
      </section>
      {list.length === 0 && <p className="card-surface mt-2 p-6 text-center text-sm text-zinc-500">{t.circles.none}</p>}

      {/* not on day 2 */}
      <section className="mt-8">
        <h2 className="mb-1 text-base font-bold">{t.circles.otherHeading}</h2>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{t.circles.otherIntro}</p>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {other.map((c) => (
            <CircleCard key={c.id} c={c} planState={planState} onOpen={onOpen} onMap={onMap} onImages={onImages} />
          ))}
        </div>
      </section>
    </div>
  );
}

/** `dense` sets the figure a size smaller: five hall counts in a row would not fit half a phone screen otherwise. */
function Stat({ big, label, onClick, dense }: { big: string; label: string; onClick?: () => void; dense?: boolean }) {
  const body = (
    <>
      <p className={`${dense ? "text-lg" : "text-xl"} font-extrabold tracking-tight tabular-nums`}>{big}</p>
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{label}</p>
    </>
  );
  return onClick ? (
    <button type="button" onClick={onClick} className="bg-white px-4 py-3 text-left transition hover:bg-brand-50 dark:bg-zinc-900 dark:hover:bg-white/5">
      {body}
    </button>
  ) : (
    <div className="bg-white px-4 py-3 dark:bg-zinc-900">{body}</div>
  );
}

function Countdown({ now }: { now: number | null }) {
  const t = useT();
  if (now === null) return <p className="mt-2 h-5 text-sm" />;
  const opens = new Date(EVENT.opens).getTime();
  const closes = new Date(EVENT.closes).getTime();
  const fmt = (ms: number) => {
    const m = Math.max(0, Math.round(ms / 60_000));
    return t.circles.duration(Math.floor(m / 1440), Math.floor((m % 1440) / 60), m % 60);
  };
  const text = now < opens ? t.circles.opensIn(fmt(opens - now)) : now < closes ? t.circles.openNow(fmt(closes - now)) : t.circles.finished;
  return <p className="mt-2 inline-block rounded-full bg-white/20 px-3 py-0.5 text-sm font-semibold">{text}</p>;
}

export function CircleCard({
  c,
  planState,
  onOpen,
  onMap,
  onImages,
}: {
  c: Circle;
  planState: PlanState;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
  onImages: (c: Circle, index: number) => void;
}) {
  const t = useT();
  const done = !!planState.done[c.id];
  const star = !!planState.star[c.id];
  const active = onDay2(c);
  const thumb = c.images[0];
  const ratio = thumb?.ratio ?? 0.71;
  // A landscape picture goes across the card; a portrait one stands beside the text, unless the card is very narrow.
  const landscape = !!thumb && ratio > 1.15;
  const boxRatio = landscape ? Math.min(Math.max(ratio, 1.2), 2) : Math.min(Math.max(ratio, 0.55), 1.15);
  const frame = !thumb
    ? "grid-cols-1"
    : landscape
      ? "grid-cols-1 @md:grid-cols-[60%_minmax(0,1fr)]"
      : "grid-cols-1 @xs:grid-cols-[min(46%,14rem)_minmax(0,1fr)]";
  return (
    <article
      className={`card-surface @container flex flex-col overflow-hidden transition ${done ? "opacity-60" : ""} ${star ? "ring-2 ring-amber-400/60" : ""}`}
    >
      <div className="flex items-start gap-2 p-3 pb-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <BoothBadge hall={c.booth?.hall} label={c.boothLabel} muted={!active} />
            {!active && (
              <span className="chip border-rose-300 bg-rose-50 !py-0.5 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                {t.status[c.status]}
              </span>
            )}
            <NewsMark id={c.id} />
          </div>
          <h3 className="mt-1.5 text-base leading-tight font-bold">
            <button type="button" className="text-left hover:text-brand-600" onClick={() => onOpen(c.id)}>
              {c.artist}
            </button>
          </h3>
          <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
            {c.circle ? `${c.circle} · ` : ""}
            <Ext href={`https://x.com/${c.handle}`} className="hover:text-brand-600 hover:underline">
              @{c.handle}
            </Ext>
          </p>
        </div>
        {active && (
          <div className="flex gap-1.5">
            <StarButton on={star} onClick={() => plan.toggleStar(c.id)} />
            <DoneButton on={done} onClick={() => plan.toggleDone(c.id)} />
          </div>
        )}
      </div>

      {c.myNote && (
        <p className="mx-3 mb-2 rounded-lg bg-amber-100 px-2.5 py-1.5 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
          {t.common.yourNote(c.myNote)}
        </p>
      )}
      {c.statusNote && (
        <p className="mx-3 mb-2 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs leading-snug text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">{furi(c.statusNote)}</p>
      )}
      <NewsNote id={c.id} max={2} onMore={() => onOpen(c.id)} className="mx-3 mb-2" />

      <div className={`grid gap-x-3 px-3 ${frame}`}>
        {thumb && (
          <button
            type="button"
            onClick={() => onImages(c, 0)}
            style={{ aspectRatio: String(boxRatio) }}
            className="group relative block w-full cursor-zoom-in self-start overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800"
            aria-label={t.circles.openMenu(c.artist)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={xImg(thumb.id, "small")}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="size-full object-cover object-top transition duration-200 group-hover:scale-[1.03]"
            />
            {c.images.length > 1 && (
              <span className="absolute right-1.5 bottom-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[11px] font-semibold text-white">+{c.images.length - 1}</span>
            )}
          </button>
        )}
        {/* Narrow card: text and item list are their own rows. Wide card with a portrait picture: both stack beside it. */}
        <div className={thumb && !landscape ? "contents @md:block" : "contents"}>
          <div className={`min-w-0 ${!thumb ? "" : landscape ? "mt-2.5 @md:mt-0" : "mt-2.5 @xs:mt-0"}`}>
            <p className="text-[13px] leading-snug text-zinc-700 dark:text-zinc-200">{furi(c.summary)}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {c.tags.slice(0, 4).map((name) => (
                <span key={name} className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                  {furi(t.tag(name))}
                </span>
              ))}
            </div>
          </div>

          <ul className={`mt-2.5 min-w-0 space-y-1 ${!thumb ? "" : landscape ? "@md:col-span-2" : "@xs:col-span-2"}`}>
            {c.items.map((it, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[13px] leading-snug">
                <span className="mt-0.5">
                  <KindTag kind={it.kind} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={stockName(it.stock)}>{furi(it.name)}</span>
                  {it.stock && <StockTag stock={it.stock} />}
                  {it.limit && <span className="ml-1 text-[11px] font-semibold text-rose-600 dark:text-rose-300">· {furi(it.limit)}</span>}
                </span>
                {it.price && <span className={`shrink-0 font-semibold tabular-nums ${stockName(it.stock)}`}>{it.price}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {c.shikishi && (
        <button
          type="button"
          onClick={() => onOpen(c.id)}
          className={`mx-3 mt-2.5 rounded-xl border px-2.5 py-2 text-left text-xs leading-snug ${SHIKISHI_TONE[c.shikishi.mode]}`}
        >
          <span className="font-bold">
            {t.common.shikishi} · {shikishiTitle(c.shikishi, t)}
          </span>
          <span className="mt-0.5 block opacity-90">{furi(c.shikishi.headline)}</span>
        </button>
      )}

      {c.alerts[0] && (
        <p className="mx-3 mt-2 flex items-start gap-1.5 text-xs leading-snug text-amber-800 dark:text-amber-200">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
          <span>{c.alerts[0]}</span>
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 p-3 pt-3">
        <button type="button" className="btn-primary !py-1.5" onClick={() => onOpen(c.id)}>
          {t.common.details}
        </button>
        {c.booth && c.status !== "day3" && (
          <button type="button" className="btn-ghost !py-1.5" onClick={() => onMap(c.id)}>
            <MapPin className="size-4" /> {t.common.map}
          </button>
        )}
        <Ext href={c.sources[0].url} className="btn-ghost !py-1.5">
          {t.common.post} <ExternalLink className="size-3.5" />
        </Ext>
      </div>
    </article>
  );
}
