"use client";

import { BadgeCheck, ExternalLink, Eye, MessagesSquare } from "lucide-react";
import { useT } from "@/i18n";
import type { NamedBy, ShikishiFigure, ShikishiPhoto, ShikishiShown } from "@/lib/types";
import { xImg } from "@/lib/util";
import { Ext } from "./bits";
import { furi } from "@/lib/furigana";

/** Opens the photos of one circle enlarged, at the one that was tapped. */
export type OpenPhotos = (title: string, images: { id: string; caption: string }[], index: number) => void;

const NAMED_ICON: Record<NamedBy, typeof BadgeCheck> = {
  artist: BadgeCheck,
  replies: MessagesSquare,
  look: Eye,
};

const NAMED_TONE: Record<NamedBy, string> = {
  artist: "text-emerald-700 dark:text-emerald-300",
  replies: "text-sky-700 dark:text-sky-300",
  look: "text-amber-700 dark:text-amber-300",
};

/** Whose word a name is: the mark under a photo, and in the key at the top of the page. */
export function NamedByMark({ by, children }: { by: NamedBy; children?: React.ReactNode }) {
  const t = useT();
  const Icon = NAMED_ICON[by];
  return (
    <span className={`inline-flex items-start gap-1 text-[11px] leading-snug font-semibold ${NAMED_TONE[by]}`}>
      <Icon className="mt-px size-3.5 shrink-0" aria-hidden />
      <span>
        {t.shikishi.namedBy[by]}
        {children}
      </span>
    </span>
  );
}

/** Characters listed one after another that come from the same work, so its title is printed once. */
function byWork(who: ShikishiFigure[]) {
  const groups: { from: string; medium: string; figures: ShikishiFigure[] }[] = [];
  for (const f of who) {
    const last = groups[groups.length - 1];
    if (last && last.from === f.from) last.figures.push(f);
    else groups.push({ from: f.from, medium: f.medium, figures: [f] });
  }
  return groups;
}

/** "left 森亜るるか・right 明智あんな（名探偵プリキュア！） · First-come": one line, for the enlarged photo and for screen readers. */
function photoLine(p: ShikishiPhoto): string {
  if (p.who.length === 0) return p.caption;
  const who = byWork(p.who)
    .map((g) => `${g.figures.map((f) => (f.spot ? `${f.spot} ${f.name}` : f.name)).join("・")}（${g.from}）`)
    .join(" / ");
  return `${who} · ${p.caption}`;
}

/** A photo wider than this gets the whole row, like one that shows several 色紙. */
const WIDE = 1.2;

/** A photo narrower than this is a tall shot of the desk with one 色紙 in the middle of it. */
const TALL = 0.7;

/**
 * One circle's 色紙 photos. Under each: who is drawn on it, the work they come from,
 * and whose word that is.
 */
export function ShikishiGallery({
  title,
  shown,
  onImages,
  fitBox,
}: {
  /** Printed over an enlarged photo: the artist and the table. */
  title: string;
  shown: ShikishiShown;
  onImages: OpenPhotos;
  /**
   * Count the columns from the width of the box the gallery sits in, not from the window's.
   * For the panel under the map, which is half a column wide on a large screen.
   */
  fitBox?: boolean;
}) {
  const images = shown.photos.map((p) => ({ id: p.id, caption: photoLine(p) }));
  const list = shown.photos.length > 0 && (
    <ul className={`grid grid-cols-2 items-start gap-2 ${fitBox ? "@xl:grid-cols-3 @4xl:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-4"}`}>
      {shown.photos.map((p, i) => (
        <Photo key={p.id} p={p} fitBox={fitBox} onOpen={() => onImages(title, images, i)} />
      ))}
    </ul>
  );
  return (
    <>
      {fitBox && list ? <div className="@container">{list}</div> : list}
      {shown.note && <p className={`text-xs leading-snug text-zinc-600 dark:text-zinc-300 ${shown.photos.length > 0 ? "mt-2" : ""}`}>{furi(shown.note)}</p>}
    </>
  );
}

function Photo({ p, fitBox, onOpen }: { p: ShikishiPhoto; fitBox?: boolean; onOpen: () => void }) {
  const t = useT();
  const ratio = p.ratio ?? 1;
  const wide = ratio > WIDE || (p.count ?? 1) > 1;
  const line = photoLine(p);
  return (
    // A wide photo takes the whole row; from tablet width up its names sit beside it instead of under it.
    <li
      className={`min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/5 ${
        wide ? `col-span-full ${fitBox ? "@xl:flex @xl:items-start" : "sm:flex sm:items-start"}` : ""
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        // A wide photo keeps its shape. The others share a square, so the names line up across a row.
        style={{ aspectRatio: wide ? String(Math.min(ratio, 1.8)) : "1" }}
        className={`block w-full cursor-zoom-in bg-zinc-100 dark:bg-zinc-800 ${wide ? (fitBox ? "@xl:w-3/5 @xl:shrink-0" : "sm:w-3/5 sm:shrink-0") : ""}`}
        aria-label={t.detail.openImage(line)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={xImg(p.id, wide ? "medium" : "small")}
          alt={line}
          loading="lazy"
          referrerPolicy="no-referrer"
          // The whole photo is shown. Only a tall one is cropped, to its middle, which is where the 色紙 lies.
          className={`size-full ${wide || ratio >= TALL ? "object-contain" : "object-cover"} ${p.away ? "opacity-60 grayscale" : ""}`}
        />
      </button>
      <div className={`space-y-1.5 px-2 pt-1.5 pb-2 ${wide ? (fitBox ? "@xl:min-w-0 @xl:flex-1 @xl:px-3 @xl:pt-2.5" : "sm:min-w-0 sm:flex-1 sm:px-3 sm:pt-2.5") : ""}`}>
        <p className={`text-[11px] leading-snug font-semibold ${p.away ? "text-rose-600 dark:text-rose-300" : "text-zinc-500 dark:text-zinc-400"}`}>{furi(p.caption)}</p>
        {byWork(p.who).map((g) => (
          <div key={g.from}>
            <ul>
              {g.figures.map((f) => (
                <li key={`${f.spot ?? ""}${f.name}`} className="text-sm leading-snug font-bold [overflow-wrap:anywhere]">
                  {f.spot && <span className="mr-1 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">{f.spot} </span>}
                  {furi(f.name)}
                </li>
              ))}
            </ul>
            <p className="mt-0.5 text-xs leading-snug font-medium text-zinc-700 [overflow-wrap:anywhere] dark:text-zinc-200">{furi(g.from)}</p>
            <p className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{g.medium}</p>
          </div>
        ))}
        {p.who.length > 0 && (
          <p>
            <NamedByMark by={p.namedBy} />
          </p>
        )}
        {p.note && <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-300">{furi(p.note)}</p>}
        <Ext href={p.url} className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-brand-600 hover:underline dark:text-brand-400">
          {t.common.post} <ExternalLink className="size-3" />
        </Ext>
      </div>
    </li>
  );
}
