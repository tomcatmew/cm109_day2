"use client";

import { ArrowDown, Clock, MapPin } from "lucide-react";
import { byId } from "@/data/circles";
import { clockMs } from "@/data/event";
import {
  ROUTE_ASSUMES,
  ROUTE_BASIS,
  ROUTE_CASH,
  ROUTE_CHECKS,
  ROUTE_GIVES_UP,
  ROUTE_INTRO,
  ROUTE_LEGS,
  ROUTE_OTHER_TICKETS,
  ROUTE_UNKNOWN,
  STOP_NUMBER,
} from "@/data/route";
import { plan, type PlanState } from "@/lib/store";
import type { RouteCheck, RouteGoal, RouteStop } from "@/lib/types";
import { useNow } from "@/lib/useMounted";
import { SHIKISHI_TONE } from "@/lib/util";
import { BoothBadge, DoneButton } from "./bits";

const GOAL_LABEL: Record<RouteGoal, string> = {
  ticket: "抽選券",
  draw: "Draw at the table",
  "first-come": "色紙 · first-come",
  ask: "色紙 · ask how",
};

interface Numbered {
  stop: RouteStop;
  no: number;
}

/** The legs with every stop's number attached. */
const LEGS = ROUTE_LEGS.map((leg) => ({
  leg,
  stops: leg.stops.map((stop): Numbered => ({ stop, no: STOP_NUMBER.get(stop.visits[0].id) ?? 0 })),
}));
const STOPS = LEGS.flatMap((l) => l.stops);
const TICKET_STOPS = STOPS.filter((s) => s.stop.goal === "ticket");

const HOUR = 60 * 60_000;

/**
 * "next": the coming one. "now": a result that is out and can still be acted on (until its pay-by or
 * collect-by time, or for an hour when it has none). "passed": too late.
 */
type CheckState = "next" | "now" | "passed" | "idle";

function checkState(r: RouteCheck, now: number, nextAt: string | undefined): CheckState {
  const t = clockMs(r.at);
  if (now < t) return r.at === nextAt ? "next" : "idle";
  if (r.kind === "deadline") return "passed";
  if (r.until) return now < clockMs(r.until) ? "now" : "passed";
  return now - t < HOUR ? "now" : "idle";
}

const CHECK_TAG: Record<Exclude<CheckState, "idle">, { text: string; tone: string }> = {
  next: { text: "next", tone: "text-brand-600 dark:text-brand-300" },
  now: { text: "now", tone: "text-emerald-600 dark:text-emerald-300" },
  passed: { text: "passed", tone: "text-zinc-500 dark:text-zinc-400" },
};

export function RouteView({
  planState,
  onOpen,
  onMap,
}: {
  planState: PlanState;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
}) {
  const now = useNow();
  // The clock only matters on the day itself.
  const live = now !== null && now > clockMs("06:00") && now < clockMs("18:00");
  const nextAt = live ? ROUTE_CHECKS.find((r) => clockMs(r.at) > (now ?? 0))?.at : undefined;

  const isDone = (stop: RouteStop) => stop.visits.every((v) => planState.done[v.id]);
  const doneCount = STOPS.filter((s) => isDone(s.stop)).length;
  const ticketsDone = TICKET_STOPS.filter((s) => isDone(s.stop)).length;
  const next = STOPS.find((s) => !isDone(s.stop));
  const nextCircles = next ? next.stop.visits.map((v) => byId.get(v.id)).filter((c) => c !== undefined) : [];

  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <h1 className="text-2xl font-extrabold tracking-tight">Route — 色紙 tickets first</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{ROUTE_INTRO}</p>
      <p className="mt-2 rounded-xl bg-amber-100 px-3 py-2 text-[13px] leading-snug text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">{ROUTE_ASSUMES}</p>

      {/* progress */}
      <section className="card-surface mt-4 p-3" aria-label="Progress">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-zinc-600 dark:text-zinc-300">
          <span>
            <b className="text-xl font-extrabold text-zinc-900 tabular-nums dark:text-zinc-50">
              {doneCount} / {STOPS.length}
            </b>{" "}
            stops done
          </span>
          <span>
            <b className="text-xl font-extrabold text-zinc-900 tabular-nums dark:text-zinc-50">
              {ticketsDone} / {TICKET_STOPS.length}
            </b>{" "}
            抽選券 stops done
          </span>
        </div>
        {next ? (
          <button
            type="button"
            onClick={() => document.getElementById(`stop-${next.no}`)?.scrollIntoView({ block: "center" })}
            className="mt-2.5 flex w-full items-center gap-2.5 rounded-xl border border-brand-300 bg-brand-50 px-3 py-2 text-left transition hover:bg-brand-100 dark:border-brand-500/40 dark:bg-brand-500/10 dark:hover:bg-brand-500/20"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-extrabold text-white">{next.no}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-bold tracking-wide text-brand-700 uppercase dark:text-brand-300">Next stop</span>
              <span className="block truncate text-sm font-bold">
                {nextCircles.map((c) => c.artist).join(" + ")}
                {nextCircles[0] && (
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">
                    {" · "}
                    {/* Two circles at one table: name the table, not one half of it. */}
                    {nextCircles.length > 1 ? nextCircles[0].boothLabel.replace(/[ab]+$/, "") : nextCircles[0].boothLabel}
                  </span>
                )}
              </span>
            </span>
            <ArrowDown className="size-4 shrink-0 text-brand-600 dark:text-brand-300" />
          </button>
        ) : (
          <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">Every stop is checked off.</p>
        )}
      </section>

      {/* results and deadlines */}
      <section className="mt-5">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold">
          <Clock className="size-4 text-brand-500" /> Result times
        </h2>
        <ul className="card-surface divide-y divide-zinc-100 overflow-hidden dark:divide-white/5">
          {ROUTE_CHECKS.map((r) => {
            const c = byId.get(r.id);
            if (!c) return null;
            const state = live ? checkState(r, now ?? 0, nextAt) : "idle";
            const tag = state === "idle" ? null : CHECK_TAG[state];
            return (
              <li key={`${r.at}-${r.id}`}>
                <button
                  type="button"
                  onClick={() => onOpen(c.id)}
                  className={`flex w-full items-start gap-3 px-3 py-2.5 text-left transition hover:bg-zinc-50 dark:hover:bg-white/5 ${
                    state === "next" ? "bg-brand-50 dark:bg-brand-500/10" : state === "now" ? "bg-emerald-50 dark:bg-emerald-500/10" : ""
                  } ${state === "passed" ? "opacity-50" : ""}`}
                >
                  <span className="w-16 shrink-0 text-base leading-tight font-extrabold tabular-nums">{r.label ?? r.at}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-bold">{c.artist}</span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">{r.where}</span>
                      {tag && <span className={`text-[10px] font-bold uppercase ${tag.tone}`}>{tag.text}</span>}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">{r.todo}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* the walk */}
      {LEGS.map(({ leg, stops }, li) => (
        <section key={leg.id} className="mt-6" aria-label={`Leg ${li + 1}: ${leg.title}`}>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2 className="text-lg font-bold">
              <span className="text-brand-600 dark:text-brand-400">Leg {li + 1}</span> · {leg.title}
            </h2>
            <span className="text-sm font-semibold text-zinc-500 tabular-nums dark:text-zinc-400">{leg.window}</span>
          </div>
          <ul className="mt-1 mb-2.5 list-disc space-y-1 pl-5 text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">
            {leg.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <ol className="space-y-2">
            {stops.map(({ stop, no }) => (
              <StopRow key={no} stop={stop} no={no} planState={planState} isNext={next?.no === no} onOpen={onOpen} onMap={onMap} />
            ))}
          </ol>
        </section>
      ))}

      {/* what the order costs, and what it rests on */}
      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <Note title="With another ticket">
          <dl className="space-y-2">
            {ROUTE_OTHER_TICKETS.map((o) => (
              <div key={o.ticket}>
                <dt className="font-semibold text-zinc-800 dark:text-zinc-100">{o.ticket}</dt>
                <dd>{o.plan}</dd>
              </div>
            ))}
          </dl>
        </Note>
        <Note title="What this order gives up">
          <Bullets items={ROUTE_GIVES_UP} />
        </Note>
        <Note title="Not known">
          <Bullets items={ROUTE_UNKNOWN} />
        </Note>
        <Note title="Cash for wins">
          <p>{ROUTE_CASH}</p>
        </Note>
      </section>
      <p className="mt-4 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{ROUTE_BASIS}</p>
    </div>
  );
}

function StopRow({
  stop,
  no,
  planState,
  isNext,
  onOpen,
  onMap,
}: {
  stop: RouteStop;
  no: number;
  planState: PlanState;
  isNext: boolean;
  onOpen: (id: string) => void;
  onMap: (id: string) => void;
}) {
  const done = stop.visits.every((v) => planState.done[v.id]);
  const first = byId.get(stop.visits[0].id);
  return (
    <li id={`stop-${no}`} className={`card-surface p-3 transition ${done ? "opacity-55" : ""} ${isNext ? "border-brand-400 ring-2 ring-brand-500/20 dark:border-brand-500/60" : ""}`}>
      <div className="flex gap-2.5">
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${done ? "bg-emerald-500" : "bg-brand-500"}`}
          aria-label={done ? `Stop ${no}, done` : `Stop ${no}`}
        >
          {done ? "✓" : no}
        </span>
        <div className="min-w-0 flex-1 space-y-2.5">
          {stop.visits.map((v, i) => {
            const c = byId.get(v.id);
            if (!c) return null;
            const vDone = !!planState.done[v.id];
            return (
              <div key={v.id} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <BoothBadge hall={c.booth?.hall} label={c.boothLabel} />
                    <button type="button" className={`text-left text-base leading-tight font-bold hover:text-brand-600 ${vDone ? "line-through" : ""}`} onClick={() => onOpen(c.id)}>
                      {c.artist}
                    </button>
                    {i === 0 && stop.goal && (
                      <span className={`chip !py-0.5 whitespace-nowrap ${SHIKISHI_TONE[c.shikishi?.mode ?? "tba"]}`}>{GOAL_LABEL[stop.goal]}</span>
                    )}
                    {i === 0 && isNext && <span className="text-[10px] font-bold text-brand-600 uppercase dark:text-brand-300">next</span>}
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-zinc-700 dark:text-zinc-200">{v.todo}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                    {v.followers} followers · {v.bookmarks} bookmarks
                  </p>
                </div>
                <DoneButton size="sm" on={vDone} onClick={() => plan.toggleDone(v.id)} />
              </div>
            );
          })}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              <Clock className="size-3.5" /> Wait {stop.wait}
            </span>
            {first?.booth && (
              <button type="button" className="btn-ghost ml-auto !px-2.5 !py-1 !text-xs" onClick={() => onMap(first.id)}>
                <MapPin className="size-3.5" /> Map
              </button>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-surface p-3">
      <h2 className="mb-1.5 text-sm font-bold">{title}</h2>
      <div className="text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
