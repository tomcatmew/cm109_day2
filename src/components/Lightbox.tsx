"use client";

import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { useT } from "@/i18n";
import { xImg } from "@/lib/util";
import { furi } from "@/lib/furigana";

export interface LightboxState {
  title: string;
  images: { id: string; caption: string }[];
  index: number;
}

export function Lightbox({
  state,
  onClose,
  onIndex,
}: {
  state: LightboxState;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const t = useT();
  const { images, index, title } = state;
  const img = images[index];
  const many = images.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && many) onIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft" && many) onIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length, many, onClose, onIndex]);

  if (!img) return null;
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white" role="dialog" aria-modal="true" aria-label={`${title} — ${img.caption}`}>
      <div className="flex items-center gap-3 px-3 py-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{title}</p>
          <p className="line-clamp-3 text-xs leading-snug text-white/60">
            {furi(img.caption)}
            {many ? ` · ${index + 1} / ${images.length}` : ""}
          </p>
        </div>
        <a
          href={xImg(img.id, "large")}
          target="_blank"
          rel="noopener noreferrer"
          className="grid size-10 place-items-center rounded-xl hover:bg-white/10"
          aria-label={t.lightbox.openFullLabel}
          title={t.lightbox.openFull}
        >
          <ExternalLink className="size-5" />
        </a>
        <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-xl hover:bg-white/10" aria-label={t.common.close}>
          <X className="size-6" />
        </button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-auto" onClick={onClose}>
        <div className="flex min-h-full items-start justify-center p-2 sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={img.id}
            src={xImg(img.id, "large")}
            alt={`${title} — ${img.caption}`}
            referrerPolicy="no-referrer"
            className="h-auto max-w-full rounded-lg sm:max-h-[calc(100dvh-7rem)] sm:w-auto"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      </div>
      {many && (
        <div className="flex items-center justify-center gap-3 px-3 py-2">
          <button
            type="button"
            onClick={() => onIndex((index - 1 + images.length) % images.length)}
            className="grid size-11 place-items-center rounded-xl bg-white/10 hover:bg-white/20"
            aria-label={t.lightbox.prev}
          >
            <ChevronLeft className="size-6" />
          </button>
          <div className="flex gap-1.5">
            {images.map((im, i) => (
              <button
                key={im.id}
                type="button"
                onClick={() => onIndex(i)}
                aria-label={t.lightbox.image(i + 1, im.caption)}
                className={`size-2.5 rounded-full ${i === index ? "bg-white" : "bg-white/35"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onIndex((index + 1) % images.length)}
            className="grid size-11 place-items-center rounded-xl bg-white/10 hover:bg-white/20"
            aria-label={t.lightbox.next}
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </div>
  );
}
