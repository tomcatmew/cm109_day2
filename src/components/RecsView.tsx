"use client";

import { ExternalLink, MapPin, Plus } from "lucide-react";
import { RECOMMENDATIONS, REC_GROUPS } from "@/data/recommendations";
import { plan, type PlanState } from "@/lib/store";
import { boothKey } from "@/lib/util";
import { BoothBadge, DoneButton, Ext } from "./bits";

export function RecsView({ planState, onMap }: { planState: PlanState; onMap: (id: string) => void }) {
  const addedCount = RECOMMENDATIONS.filter((r) => planState.added[r.id]).length;
  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Similar circles on Day 2</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {RECOMMENDATIONS.length} circles that draw the same series as your list — most sit in the islands you are already walking through. Each one links to its
        own announcement. Tap <span className="font-semibold">Add</span> to pin one on your map
        {addedCount > 0 ? ` (${addedCount} added so far).` : "."}
      </p>

      {REC_GROUPS.map((g) => {
        const list = RECOMMENDATIONS.filter((r) => r.group === g).sort((a, b) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja"));
        return (
          <section key={g} className="mt-6">
            <h2 className="mb-2 text-lg font-bold">{g}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((r) => {
                const added = !!planState.added[r.id];
                const done = !!planState.done[r.id];
                return (
                  <article key={r.id} className={`card-surface flex flex-col p-3 ${added ? "ring-2 ring-sky-400/60" : ""} ${done ? "opacity-60" : ""}`}>
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <BoothBadge hall={r.booth.hall} label={r.boothLabel} />
                        <h3 className="mt-1.5 text-base leading-tight font-bold">{r.artist}</h3>
                        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {r.circle ? `${r.circle} · ` : ""}
                          <Ext href={`https://x.com/${r.handle}`} className="hover:text-brand-600 hover:underline">
                            @{r.handle}
                          </Ext>
                        </p>
                      </div>
                      {added && <DoneButton size="sm" on={done} onClick={() => plan.toggleDone(r.id)} />}
                    </div>
                    <p className="mt-2 text-[13px] leading-snug">{r.what}</p>
                    <p className="mt-1.5 text-xs leading-snug text-zinc-600 dark:text-zinc-300">
                      <span className="font-semibold text-brand-600 dark:text-brand-300">Why: </span>
                      {r.why}
                    </p>
                    {r.shikishi && (
                      <p className="mt-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs leading-snug dark:border-white/10 dark:bg-white/5">
                        <span className="font-semibold">色紙: </span>
                        {r.shikishi}
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                      <button type="button" className={added ? "btn-ghost !py-1.5" : "btn-primary !py-1.5"} onClick={() => plan.toggleAdded(r.id)}>
                        {added ? (
                          "Added ✓"
                        ) : (
                          <>
                            <Plus className="size-4" /> Add
                          </>
                        )}
                      </button>
                      <button type="button" className="btn-ghost !py-1.5" onClick={() => onMap(r.id)}>
                        <MapPin className="size-4" /> Map
                      </button>
                      <Ext href={r.source.url} className="btn-ghost !py-1.5">
                        {r.source.label} <ExternalLink className="size-3.5" />
                      </Ext>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="mt-6 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
        How these were picked: I searched public posts for C109 Day 2 announcements about the series on your list (超かぐや姫！, 名探偵プリキュア！ / キュアアルカナ,
        上伊那ぼたん, さよならララ and animator books) and kept circles whose post states a Day 2 space. I read the post text, not every menu image.
      </p>
    </div>
  );
}
