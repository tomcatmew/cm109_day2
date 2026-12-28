"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { CIRCLES } from "@/data/circles";
import { RECOMMENDATIONS } from "@/data/recommendations";
import type { PlanState } from "@/lib/store";
import type { Circle, ShikishiMode } from "@/lib/types";
import { SHIKISHI_LABEL, SHIKISHI_TONE, boothKey, onDay2 } from "@/lib/util";
import { ShikishiBox } from "./CircleDetail";
import { BoothBadge, Ext } from "./bits";

const byBooth = (a: Circle, b: Circle) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja");

/** Handed out at the table on Day 2. */
const WITH = CIRCLES.filter((c) => onDay2(c) && c.shikishi && !c.shikishi.online).sort(byBooth);
/** Held online instead, so there is nothing to queue for at the venue. */
const ONLINE = CIRCLES.filter((c) => c.shikishi?.online).sort(byBooth);
const REC_WITH = RECOMMENDATIONS.filter((r) => r.shikishi);

const MODE_ORDER: ShikishiMode[] = ["first-come", "lottery-buy", "lottery-free", "tba"];

const MODE_HELP: Record<ShikishiMode, string> = {
  "first-come": "Sold in order of arrival. Nothing to wait for — the only risk is being late.",
  "lottery-buy": "You win the right to buy, then pay. A purchase is needed to enter.",
  "lottery-free": "Buy a book, get a ticket, and winners receive the 色紙 as a gift.",
  tba: "The artist has not said how these will be handed out.",
};

export function ShikishiView({
  planState,
  onOpen,
  onMap,
}: {
  planState: PlanState;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
}) {
  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <h1 className="text-2xl font-extrabold tracking-tight">色紙 — how each artist hands them out</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {WITH.length} of your Day 2 circles bring hand-drawn 色紙
        {ONLINE.length > 0 && `, and ${ONLINE.length} more ${ONLINE.length === 1 ? "artist sells" : "artists sell"} them through an online lottery instead`}. The rules
        below are taken from each artist&apos;s own post, which is linked under every entry. Artists change details on the day, so glance at their X before you
        queue.
      </p>

      {/* at a glance */}
      <ul className="card-surface mt-4 divide-y divide-zinc-100 dark:divide-white/5">
        {[...WITH, ...ONLINE].map((c) => {
          const s = c.shikishi!;
          const clock = s.times ? s.times.map((t) => t.at).join(" → ") : s.mode === "first-come" ? "from 10:30" : "time not stated";
          return (
            <li key={c.id} className={`flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2.5 text-sm ${planState.done[c.id] ? "opacity-45" : ""}`}>
              <Where c={c} />
              <button type="button" className="font-semibold hover:text-brand-600 hover:underline" onClick={() => onOpen(c.id)}>
                {c.artist}
              </button>
              <span className={`chip !py-0.5 whitespace-nowrap ${SHIKISHI_TONE[s.mode]}`}>{SHIKISHI_LABEL[s.mode]}</span>
              <span className="basis-full text-xs text-zinc-600 tabular-nums sm:ml-auto sm:basis-auto dark:text-zinc-300">
                {s.price ?? (s.mode === "lottery-free" ? "free gift" : "price not announced")} · {clock}
              </span>
            </li>
          );
        })}
      </ul>

      {MODE_ORDER.map((mode) => {
        const group = WITH.filter((c) => c.shikishi!.mode === mode);
        if (!group.length) return null;
        return (
          <section key={mode} className="mt-6">
            <h2 className="text-lg font-bold">{SHIKISHI_LABEL[mode]}</h2>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">{MODE_HELP[mode]}</p>
            <div className="space-y-3">
              {group.map((c) => (
                <Entry key={c.id} c={c} onOpen={onOpen} onMap={onMap} />
              ))}
            </div>
          </section>
        );
      })}

      {ONLINE.length > 0 && (
        <section className="mt-6">
          <h2 className="text-lg font-bold">Online — not at the venue</h2>
          <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">
            Nothing to queue for. You enter on X and the winners buy online, so on the day only the deadlines matter.
          </p>
          <div className="space-y-3">
            {ONLINE.map((c) => (
              <Entry key={c.id} c={c} onOpen={onOpen} onMap={onMap} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-bold">Also mentioning 色紙 — suggested circles</h2>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-300">
          These nearby 超かぐや姫！ circles said they would bring 色紙 but gave no rules. Ask at the table.
        </p>
        <div className="card-surface divide-y divide-zinc-100 dark:divide-white/5">
          {REC_WITH.map((r) => (
            <div key={r.id} className="flex flex-wrap items-center gap-2 px-3 py-2.5 text-sm">
              <BoothBadge hall={r.booth.hall} label={r.boothLabel} />
              <span className="font-semibold">{r.artist}</span>
              <span className="min-w-0 flex-1 basis-56 text-zinc-600 dark:text-zinc-300">{r.shikishi}</span>
              <Ext href={r.source.url} className="inline-flex items-center gap-0.5 text-xs font-semibold text-brand-600 hover:underline">
                Post <ExternalLink className="size-3" />
              </Ext>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/** The table to go to, or "Online" when the 色紙 never reaches the table. */
function Where({ c }: { c: Circle }) {
  return c.shikishi?.online ? <BoothBadge label="Online" muted /> : <BoothBadge hall={c.booth?.hall} label={c.boothLabel} />;
}

function Entry({ c, onOpen, onMap }: { c: Circle; onOpen: (id: string) => void; onMap: (id: string) => void }) {
  const s = c.shikishi!;
  return (
    <article className="card-surface p-3">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Where c={c} />
        <button type="button" className="text-base font-bold hover:text-brand-600" onClick={() => onOpen(c.id)}>
          {c.artist}
        </button>
        {c.circle && <span className="text-xs text-zinc-500">{c.circle}</span>}
        {!s.online && (
          <button type="button" className="btn-ghost ml-auto !px-2.5 !py-1 !text-xs" onClick={() => onMap(c.id)}>
            <MapPin className="size-3.5" /> Map
          </button>
        )}
      </div>
      <ShikishiBox s={s} />
    </article>
  );
}
