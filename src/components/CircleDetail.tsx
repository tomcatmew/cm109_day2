"use client";

import { ExternalLink, MapPin, TriangleAlert, X } from "lucide-react";
import { useEffect } from "react";
import { useT } from "@/i18n";
import { describeSpot } from "@/lib/halls";
import { plan, type PlanState } from "@/lib/store";
import type { Circle, Shikishi } from "@/lib/types";
import { SHIKISHI_TONE, onDay2, shikishiTitle, xImg } from "@/lib/util";
import { NewsList, StockTag, stockName } from "./News";
import { BoothBadge, DoneButton, Ext, KindTag, StarButton } from "./bits";
import { furi } from "@/lib/furigana";

export function ShikishiBox({ s }: { s: Shikishi }) {
  const t = useT();
  return (
    <div className={`rounded-2xl border p-3 ${SHIKISHI_TONE[s.mode]}`}>
      <p className="text-sm font-bold">
        {t.common.shikishi} · {shikishiTitle(s, t)}
      </p>
      <p className="mt-1 text-sm leading-snug">{furi(s.headline)}</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-[13px] leading-snug">
        {s.steps.map((st, i) => (
          <li key={i}>{furi(st)}</li>
        ))}
      </ol>
      {s.times && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {s.times.map((time) => (
            <span key={time.at + time.what} className="rounded-lg bg-white/70 px-2 py-1 text-xs font-semibold dark:bg-black/25">
              <span className="tabular-nums">{time.at}</span> · {furi(time.what)}
            </span>
          ))}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        <span className="font-semibold opacity-80">{t.common.source}</span>
        {s.sources.map((l) => (
          <Ext key={l.url} href={l.url} className="inline-flex items-center gap-0.5 font-semibold underline underline-offset-2">
            {l.label} <ExternalLink className="size-3" />
          </Ext>
        ))}
      </div>
    </div>
  );
}

/** What the circle posted since the card was written, the user's own note, any "not on Day 2" warning, and the short description. */
export function CircleLead({ c }: { c: Circle }) {
  const t = useT();
  return (
    <>
      <NewsList id={c.id} />
      {c.myNote && (
        <p className="rounded-xl bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">{t.common.yourNote(c.myNote)}</p>
      )}
      {c.statusNote && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm leading-snug text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">{furi(c.statusNote)}</p>}
      <p className="text-sm leading-relaxed">{furi(c.summary)}</p>
    </>
  );
}

/**
 * Pictures, price list, 色紙 rules, cautions, memo and source posts.
 * Shared by the detail sheet and the panel under the map.
 */
export function CircleInfo({
  c,
  planState,
  onImages,
  bleed,
  roomy,
  shikishiPhotos,
}: {
  c: Circle;
  planState: PlanState;
  onImages: (c: Circle, index: number) => void;
  /** Classes that let the picture strip run to the edges of its padded parent. */
  bleed: string;
  /** Larger pictures, and two columns of text once the nearest @container is wide enough. */
  roomy?: boolean;
  /** The 色紙 the circle has shown, printed right above the rules for getting one. */
  shikishiPhotos?: React.ReactNode;
}) {
  const t = useT();
  const active = onDay2(c);
  return (
    <>
      {c.images.length > 0 && (
        <div className={`no-scrollbar flex gap-2 overflow-x-auto ${bleed}`}>
          {c.images.map((im, i) => (
            <button
              key={im.id}
              type="button"
              onClick={() => onImages(c, i)}
              style={{ aspectRatio: String(Math.min(2, Math.max(0.5, im.ratio ?? 0.71))) }}
              className={`relative max-w-full shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800 ${
                roomy ? "h-52 sm:h-64" : "h-44"
              }`}
              aria-label={t.detail.openImage(im.caption)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={xImg(im.id, "small")} alt={im.caption} loading="lazy" referrerPolicy="no-referrer" className="size-full object-cover object-top" />
              <span className="absolute inset-x-0 bottom-0 truncate bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white">{im.caption}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-4 ${roomy && c.items.length > 0 ? "@2xl:grid-cols-2 @2xl:items-start" : ""}`}>
        {c.items.length > 0 && (
          <section className="min-w-0">
            <h3 className="mb-1.5 text-sm font-bold">{t.detail.bring}</h3>
            <ul className="card-surface divide-y divide-zinc-100 dark:divide-white/5">
              {c.items.map((it, i) => (
                <li key={i} className="flex items-start gap-2 px-3 py-2">
                  <span className="mt-0.5">
                    <KindTag kind={it.kind} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug font-semibold">
                      <span className={stockName(it.stock)}>{furi(it.name)}</span>
                      {it.stock && <StockTag stock={it.stock} />}
                    </p>
                    {it.detail && <p className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-300">{furi(it.detail)}</p>}
                    {it.limit && <p className="mt-0.5 text-xs font-semibold text-rose-600 dark:text-rose-300">{furi(it.limit)}</p>}
                  </div>
                  {it.price && <span className={`max-w-[45%] shrink-0 text-right text-sm font-bold tabular-nums ${stockName(it.stock)}`}>{it.price}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="grid min-w-0 gap-4">
          {shikishiPhotos}
          {c.shikishi && <ShikishiBox s={c.shikishi} />}

          {c.alerts.length > 0 && (
            <section className="rounded-2xl border border-amber-300 bg-amber-50 p-3 dark:border-amber-400/30 dark:bg-amber-400/10">
              <h3 className="mb-1 flex items-center gap-1.5 text-sm font-bold text-amber-900 dark:text-amber-200">
                <TriangleAlert className="size-4" /> {t.detail.goodToKnow}
              </h3>
              <ul className="list-disc space-y-1 pl-5 text-[13px] leading-snug text-amber-900 dark:text-amber-100">
                {c.alerts.map((a) => (
                  <li key={a}>{furi(a)}</li>
                ))}
              </ul>
            </section>
          )}

          {c.notes.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">
              {c.notes.map((n) => (
                <li key={n}>{furi(n)}</li>
              ))}
            </ul>
          )}

          {active && (
            <section>
              <h3 className="mb-1.5 text-sm font-bold">{t.detail.memo}</h3>
              <textarea
                className="input min-h-[4.5rem]"
                placeholder={t.detail.memoPlaceholder}
                defaultValue={planState.memo[c.id] ?? ""}
                onBlur={(e) => plan.setMemo(c.id, e.target.value)}
                aria-label={t.detail.memoLabel}
              />
            </section>
          )}

          <section>
            <h3 className="mb-1.5 text-sm font-bold">{t.detail.sources}</h3>
            <div className="flex flex-wrap gap-2">
              {c.sources.map((l) => (
                <Ext key={l.url} href={l.url} className="btn-ghost !py-1.5 !text-[13px]">
                  {l.label} <ExternalLink className="size-3.5" />
                </Ext>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export function CircleDetail({
  c,
  planState,
  onClose,
  onMap,
  onImages,
}: {
  c: Circle;
  planState: PlanState;
  onClose: () => void;
  onMap: (id: string) => void;
  onImages: (c: Circle, index: number) => void;
}) {
  const t = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const active = onDay2(c);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.detail.dialog(c.artist)}
        className="animate-fade-up flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-[var(--bg)] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start gap-2 border-b border-zinc-200/80 bg-white px-4 py-3 dark:border-white/10 dark:bg-zinc-900">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <BoothBadge hall={c.booth?.hall} label={c.boothLabel} muted={!active} />
              {!active && (
                <span className="chip border-rose-300 bg-rose-50 !py-0.5 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                  {t.status[c.status]}
                </span>
              )}
            </div>
            <h2 className="mt-1 text-xl leading-tight font-extrabold">{c.artist}</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {c.circle ? `${c.circle} · ` : ""}
              <Ext href={`https://x.com/${c.handle}`} className="hover:text-brand-600 hover:underline">
                @{c.handle}
              </Ext>
            </p>
          </div>
          {active && (
            <>
              <StarButton on={!!planState.star[c.id]} onClick={() => plan.toggleStar(c.id)} />
              <DoneButton on={!!planState.done[c.id]} onClick={() => plan.toggleDone(c.id)} />
            </>
          )}
          <button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/10" aria-label={t.common.close}>
            <X className="size-5" />
          </button>
        </header>

        <div className="space-y-4 overflow-y-auto px-4 py-4">
          <CircleLead c={c} />

          {c.booth && c.status !== "day3" && (
            <div className="card-surface flex items-center gap-3 p-3">
              <MapPin className="size-5 shrink-0 text-brand-500" />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold">{c.boothLabel}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{describeSpot(c.booth, t)}</p>
                {c.otherDays && <p className="text-xs text-zinc-500 dark:text-zinc-400">{c.otherDays}</p>}
              </div>
              <button type="button" className="btn-primary !py-1.5" onClick={() => onMap(c.id)}>
                {t.detail.showOnMap}
              </button>
            </div>
          )}

          <CircleInfo c={c} planState={planState} onImages={onImages} bleed="-mx-4 px-4" />
        </div>
      </div>
    </div>
  );
}
