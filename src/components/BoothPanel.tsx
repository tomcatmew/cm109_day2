"use client";

import { ExternalLink, MapPin, X } from "lucide-react";
import { memo } from "react";
import { useT } from "@/i18n";
import { useData } from "@/i18n/data";
import { describeSpot } from "@/lib/halls";
import { plan, type PlanState } from "@/lib/store";
import type { Circle, Recommendation } from "@/lib/types";
import { onDay2, xProfile } from "@/lib/util";
import { CircleInfo, CircleLead } from "./CircleDetail";
import { NewsList } from "./News";
import { ShikishiGallery, type OpenPhotos } from "./ShikishiGallery";
import { BoothBadge, DoneButton, Ext, StarButton } from "./bits";
import { furi } from "@/lib/furigana";

/**
 * Everything known about the table picked on the map, shown right under it:
 * pictures, price list, 色紙 photos and rules, and cautions for my circles; the short reason for a
 * suggestion, and its 色紙 photos.
 */
export const BoothPanel = memo(function BoothPanel({
  circle,
  rec,
  planState,
  onClose,
  onImages,
  onPhotos,
}: {
  circle?: Circle;
  rec?: Recommendation;
  planState: PlanState;
  onClose: () => void;
  onImages: (c: Circle, index: number) => void;
  /** Opens the 色紙 photos enlarged. */
  onPhotos: OpenPhotos;
}) {
  const t = useT();
  const data = useData();
  const who = circle ?? rec;
  const booth = circle?.booth ?? rec?.booth;
  if (!who || !booth) return null;
  /** The 色紙 this table has shown, when the photo file has an entry for it. */
  const shown = data.shikishiShown[who.id];
  const photos = shown && (
    <section>
      <h3 className="mb-1.5 text-sm font-bold">{t.shikishi.photosHeading}</h3>
      <ShikishiGallery title={`${who.artist} — ${who.boothLabel}`} shown={shown} onImages={onPhotos} fitBox />
    </section>
  );
  const active = circle ? onDay2(circle) : true;
  const added = rec ? !!planState.added[rec.id] : false;

  return (
    <section
      aria-label={t.booth.panel(who.artist)}
      className="card-surface animate-fade-up @container border-brand-300 p-3 shadow-md sm:p-4 dark:border-brand-500/40"
    >
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <BoothBadge hall={booth.hall} label={who.boothLabel} muted={!active} />
            {rec && <span className="chip border-sky-300 bg-sky-50 !py-0.5 text-sky-700 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">{t.booth.suggested}</span>}
            {circle && !active && (
              <span className="chip border-rose-300 bg-rose-50 !py-0.5 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                {t.status[circle.status]}
              </span>
            )}
          </div>
          <h2 className="mt-1 text-lg leading-tight font-extrabold sm:text-xl">{who.artist}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {who.circle ? `${who.circle} · ` : ""}
            <Ext href={xProfile(who.handle)} className="hover:text-brand-600 hover:underline">
              @{who.handle}
            </Ext>
          </p>
        </div>
        {active && (
          <>
            <StarButton on={!!planState.star[who.id]} onClick={() => plan.toggleStar(who.id)} />
            <DoneButton on={!!planState.done[who.id]} onClick={() => plan.toggleDone(who.id)} />
          </>
        )}
        <button
          type="button"
          onClick={onClose}
          className="grid size-9 shrink-0 place-items-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/10"
          aria-label={t.booth.closeDetails}
          title={t.booth.closeDetails}
        >
          <X className="size-5" />
        </button>
      </header>

      <p className="mt-2 flex items-start gap-1.5 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
        <MapPin className="mt-px size-3.5 shrink-0 text-brand-500" />
        <span>
          {describeSpot(booth, t)}
          {circle?.otherDays ? ` · ${circle.otherDays}` : ""}
        </span>
      </p>

      <div className="mt-3 space-y-4">
        {circle && (
          <>
            <CircleLead c={circle} />
            <CircleInfo c={circle} planState={planState} onImages={onImages} bleed="-mx-3 px-3 sm:-mx-4 sm:px-4" roomy shikishiPhotos={photos} />
          </>
        )}

        {rec && (
          <>
            <NewsList id={rec.id} />
            <p className="text-sm leading-relaxed">{furi(rec.what)}</p>
            <p className="text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">
              <span className="font-semibold text-brand-600 dark:text-brand-300">{t.common.why}</span>
              {furi(rec.why)}
            </p>
            {rec.shikishi && (
              <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[13px] leading-snug dark:border-white/10 dark:bg-white/5">
                <span className="font-semibold">{t.common.shikishiLabel}</span>
                {furi(rec.shikishi)}
              </p>
            )}
            {photos}
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={added ? "btn-ghost !py-1.5" : "btn-primary !py-1.5"} onClick={() => plan.toggleAdded(rec.id)}>
                {added ? t.booth.remove : t.booth.keep}
              </button>
              <Ext href={rec.source.url} className="btn-ghost !py-1.5">
                {rec.source.label} <ExternalLink className="size-3.5" />
              </Ext>
            </div>
            <p className="text-xs leading-snug text-zinc-500 dark:text-zinc-400">{t.booth.suggestionNote}</p>
          </>
        )}
      </div>
    </section>
  );
});
