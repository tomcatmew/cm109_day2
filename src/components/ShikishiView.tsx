"use client";

import { Bookmark, ExternalLink, MapPin } from "lucide-react";
import { useMemo } from "react";
import { useT } from "@/i18n";
import { useData, type SiteData } from "@/i18n/data";
import { plan, type PlanState } from "@/lib/store";
import type { Circle, NamedBy, ShikishiMode, ShikishiShown } from "@/lib/types";
import { SHIKISHI_TONE, boothKey, shikishiAtTable } from "@/lib/util";
import { ShikishiBox } from "./CircleDetail";
import { NewsMark, NewsNote } from "./News";
import { NamedByMark, ShikishiGallery, type OpenPhotos } from "./ShikishiGallery";
import { BOOKMARK_TEXT, BookmarkButton, BoothBadge, Ext } from "./bits";
import { furi } from "@/lib/furigana";

const byBooth = (a: Circle, b: Circle) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja");

/** The lists this page is made of, in the language of `d`. */
function lists(d: SiteData) {
  return {
    /** Handed out at the table on Day 2. */
    atTable: d.circles.filter(shikishiAtTable).sort(byBooth),
    /** Held online instead, so there is nothing to queue for at the venue. */
    online: d.circles.filter((c) => c.shikishi?.online).sort(byBooth),
    /** Handed out on another day, at another table: nothing to get on Day 2. */
    otherDay: d.circles.filter((c) => c.shikishi?.otherDay).sort(byBooth),
    recs: d.recs.filter((r) => r.shikishi),
  };
}

const MODE_ORDER: ShikishiMode[] = ["first-come", "lottery-buy", "lottery-free", "auction", "tba"];

/** The order of the key that explains the marks under the photos. */
const NAMED_BY: NamedBy[] = ["artist", "replies", "look"];

export function ShikishiView({
  planState,
  onOpen,
  onMap,
  onImages,
}: {
  planState: PlanState;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
  onImages: OpenPhotos;
}) {
  const t = useT();
  const data = useData();
  const { atTable, online, otherDay, recs } = useMemo(() => lists(data), [data]);
  const shownFor = (id: string): ShikishiShown | undefined => data.shikishiShown[id];
  /** A 色紙 can be bookmarked when it is handed out at a Day 2 table: those are the ones the map can flag. */
  const marked = (id: string) => !!planState.bookmark[id];
  const markedCount = atTable.filter((c) => marked(c.id)).length + recs.filter((r) => marked(r.id)).length;
  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <h1 className="text-2xl font-extrabold tracking-tight">{t.shikishi.heading}</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{t.shikishi.intro(atTable.length, online.length)}</p>
      <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <Bookmark className={`mt-1 size-4 shrink-0 ${BOOKMARK_TEXT}`} fill="currentColor" aria-hidden />
        <span>{t.shikishi.bookmarkHelp(markedCount)}</span>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{t.shikishi.photosLegend}</p>
      <ul className="mt-1 space-y-0.5">
        {NAMED_BY.map((by) => (
          <li key={by}>
            <NamedByMark by={by}>
              <span className="font-normal text-zinc-600 dark:text-zinc-300"> — {t.shikishi.namedByHelp[by]}</span>
            </NamedByMark>
          </li>
        ))}
      </ul>

      {/* at a glance */}
      <ul className="card-surface mt-4 divide-y divide-zinc-100 dark:divide-white/5">
        {[...atTable, ...online, ...otherDay].map((c) => {
          const s = c.shikishi!;
          const clock = s.times ? s.times.map((x) => x.at).join(" → ") : s.mode === "first-come" ? t.shikishi.fromOpening : t.shikishi.noTime;
          return (
            <li key={c.id} className={`flex items-center gap-2 py-2.5 pr-2 pl-3 text-sm ${planState.done[c.id] ? "opacity-45" : ""}`}>
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                <Where c={c} />
                <button type="button" className="font-semibold hover:text-brand-600 hover:underline" onClick={() => onOpen(c.id)}>
                  {c.artist}
                </button>
                <span className={`chip !py-0.5 whitespace-nowrap ${SHIKISHI_TONE[s.mode]}`}>{t.shikishiMode[s.mode]}</span>
                <NewsMark id={c.id} />
                <span className="basis-full text-xs text-zinc-600 tabular-nums sm:ml-auto sm:basis-auto dark:text-zinc-300">
                  {s.price ?? (s.mode === "lottery-free" ? t.shikishi.freeGift : t.shikishi.noPrice)} · {clock}
                </span>
              </div>
              {/* Online and other-day 色紙 have no Day 2 table to flag: an empty box keeps the rows in line. */}
              {shikishiAtTable(c) ? (
                <BookmarkButton size="sm" on={marked(c.id)} onClick={() => plan.toggleBookmark(c.id)} />
              ) : (
                <span className="size-8 shrink-0" />
              )}
            </li>
          );
        })}
      </ul>

      {MODE_ORDER.map((mode) => {
        const group = atTable.filter((c) => c.shikishi!.mode === mode);
        if (!group.length) return null;
        return (
          <section key={mode} className="mt-6">
            <h2 className="text-lg font-bold">{t.shikishiMode[mode]}</h2>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{t.shikishi.help[mode]}</p>
            <div className="space-y-3">
              {group.map((c) => (
                <Entry key={c.id} c={c} shown={shownFor(c.id)} marked={marked(c.id)} onOpen={onOpen} onMap={onMap} onImages={onImages} />
              ))}
            </div>
          </section>
        );
      })}

      {online.length > 0 && (
        <section className="mt-6">
          <h2 className="text-lg font-bold">{t.shikishi.onlineHeading}</h2>
          <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{t.shikishi.onlineIntro}</p>
          <div className="space-y-3">
            {online.map((c) => (
              <Entry key={c.id} c={c} shown={shownFor(c.id)} marked={marked(c.id)} onOpen={onOpen} onMap={onMap} onImages={onImages} />
            ))}
          </div>
        </section>
      )}

      {otherDay.length > 0 && (
        <section className="mt-6">
          <h2 className="text-lg font-bold">{t.shikishi.otherDayHeading}</h2>
          <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{t.shikishi.otherDayIntro}</p>
          <div className="space-y-3">
            {otherDay.map((c) => (
              <Entry key={c.id} c={c} shown={shownFor(c.id)} marked={marked(c.id)} onOpen={onOpen} onMap={onMap} onImages={onImages} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-bold">{t.shikishi.recHeading}</h2>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{t.shikishi.recIntro}</p>
        <div className="card-surface divide-y divide-zinc-100 dark:divide-white/5">
          {recs.map((r) => {
            const shown = shownFor(r.id);
            return (
              <div key={r.id} className="px-3 py-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <BoothBadge hall={r.booth.hall} label={r.boothLabel} />
                  <span className="font-semibold">{r.artist}</span>
                  {/* On a phone the button ends the first line; from tablet width up it ends the row. */}
                  <span className="ml-auto flex sm:order-last sm:ml-0">
                    <BookmarkButton size="sm" on={marked(r.id)} onClick={() => plan.toggleBookmark(r.id)} />
                  </span>
                  <span className="min-w-0 flex-1 basis-56 text-zinc-600 dark:text-zinc-300">{furi(r.shikishi)}</span>
                  <Ext href={r.source.url} className="inline-flex items-center gap-0.5 text-xs font-semibold text-brand-600 hover:underline">
                    {t.common.post} <ExternalLink className="size-3" />
                  </Ext>
                </div>
                <NewsNote id={r.id} max={2} className="mt-2" />
                {shown && (
                  <div className="mt-2">
                    <ShikishiGallery title={`${r.artist} — ${r.boothLabel}`} shown={shown} onImages={onImages} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/** The table to go to, "Online" when the 色紙 never reaches the table, or the other day's table when it is not a Day 2 one. */
function Where({ c }: { c: Circle }) {
  const t = useT();
  if (c.shikishi?.online) return <BoothBadge label={t.common.onlineBadge} muted />;
  if (c.shikishi?.otherDay) return <BoothBadge label={c.shikishi.otherDay} muted />;
  return <BoothBadge hall={c.booth?.hall} label={c.boothLabel} />;
}

function Entry({
  c,
  shown,
  marked,
  onOpen,
  onMap,
  onImages,
}: {
  c: Circle;
  /** The 色紙 this circle has shown, when the photo file has an entry for it. */
  shown?: ShikishiShown;
  /** Bookmarked as a 色紙 to go for. */
  marked: boolean;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
  onImages: OpenPhotos;
}) {
  const t = useT();
  const s = c.shikishi!;
  /** Handed out at the Day 2 table, so there is a table to show and to flag on the map. */
  const atTable = shikishiAtTable(c);
  return (
    <article className={`card-surface p-3 ${atTable && marked ? "ring-2 ring-fuchsia-500/60" : ""}`}>
      {/* The buttons keep the top right corner; a long name wraps beside them. */}
      <div className="mb-2 flex items-start gap-2">
        <div className="flex min-h-8 min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <Where c={c} />
          <button type="button" className="text-left text-base font-bold hover:text-brand-600" onClick={() => onOpen(c.id)}>
            {c.artist}
          </button>
          {c.circle && <span className="text-xs text-zinc-500">{c.circle}</span>}
        </div>
        {atTable && (
          <div className="flex shrink-0 items-center gap-1.5">
            <BookmarkButton size="sm" on={marked} onClick={() => plan.toggleBookmark(c.id)} />
            <button type="button" className="btn-ghost !px-2.5 !py-1 !text-xs" onClick={() => onMap(c.id)}>
              <MapPin className="size-3.5" /> {t.common.map}
            </button>
          </div>
        )}
      </div>
      <NewsNote id={c.id} max={2} onMore={() => onOpen(c.id)} className="mb-3" />
      {shown && (
        <section className="mb-3">
          <h3 className="mb-1.5 text-sm font-bold">{t.shikishi.photosHeading}</h3>
          <ShikishiGallery title={`${c.artist} — ${c.boothLabel}`} shown={shown} onImages={onImages} />
        </section>
      )}
      <ShikishiBox s={s} />
    </article>
  );
}
