"use client";

import { ArrowDown, Clock, MapPin } from "lucide-react";
import { useMemo } from "react";
import { clockMs } from "@/data/event";
import { STOP_NUMBER } from "@/data/route";
import { useT } from "@/i18n";
import { useData, type SiteData } from "@/i18n/data";
import { plan, type PlanState } from "@/lib/store";
import type { RouteCheck, RouteStop } from "@/lib/types";
import { useNow } from "@/lib/useMounted";
import { SHIKISHI_TONE } from "@/lib/util";
import { NewsNote } from "./News";
import { BoothBadge, DoneButton } from "./bits";
import { furi } from "@/lib/furigana";

interface Numbered {
  stop: RouteStop;
  no: number;
}

/** The legs with every stop's number attached, in the language of `d`. */
function numbered(d: SiteData) {
  const legs = d.route.legs.map((leg) => ({
    leg,
    stops: leg.stops.map((stop): Numbered => ({ stop, no: STOP_NUMBER.get(stop.visits[0].id) ?? 0 })),
  }));
  const stops = legs.flatMap((l) => l.stops);
  return { legs, stops, ticketStops: stops.filter((s) => s.stop.goal === "ticket") };
}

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

const CHECK_TONE: Record<Exclude<CheckState, "idle">, string> = {
  next: "text-brand-600 dark:text-brand-300",
  now: "text-emerald-600 dark:text-emerald-300",
  passed: "text-zinc-500 dark:text-zinc-400",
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
  const t = useT();
  const data = useData();
  const { route, byId } = data;
  const { legs, stops, ticketStops } = useMemo(() => numbered(data), [data]);
  const now = useNow();
  // The clock only matters on the day itself.
  const live = now !== null && now > clockMs("06:00") && now < clockMs("18:00");
  const nextAt = live ? route.checks.find((r) => clockMs(r.at) > (now ?? 0))?.at : undefined;

  const isDone = (stop: RouteStop) => stop.visits.every((v) => planState.done[v.id]);
  const doneCount = stops.filter((s) => isDone(s.stop)).length;
  const ticketsDone = ticketStops.filter((s) => isDone(s.stop)).length;
  const next = stops.find((s) => !isDone(s.stop));
  const nextCircles = next ? next.stop.visits.map((v) => byId.get(v.id)).filter((c) => c !== undefined) : [];

  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <h1 className="text-2xl font-extrabold tracking-tight">{t.route.heading}</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{furi(route.intro)}</p>
      <p className="mt-2 rounded-xl bg-amber-100 px-3 py-2 text-[13px] leading-snug text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">{furi(route.assumes)}</p>

      {/* progress */}
      <section className="card-surface mt-4 p-3" aria-label={t.route.progress}>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-zinc-600 dark:text-zinc-300">
          <span>
            <b className="text-xl font-extrabold text-zinc-900 tabular-nums dark:text-zinc-50">
              {doneCount} / {stops.length}
            </b>{" "}
            {t.route.stopsDone}
          </span>
          <span>
            <b className="text-xl font-extrabold text-zinc-900 tabular-nums dark:text-zinc-50">
              {ticketsDone} / {ticketStops.length}
            </b>{" "}
            {t.route.ticketStopsDone}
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
              <span className="block text-[11px] font-bold tracking-wide text-brand-700 uppercase dark:text-brand-300">{t.route.nextStop}</span>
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
          <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">{t.route.allDone}</p>
        )}
      </section>

      {/* results and deadlines */}
      <section className="mt-5">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold">
          <Clock className="size-4 text-brand-500" /> {t.route.results}
        </h2>
        <ul className="card-surface divide-y divide-zinc-100 overflow-hidden dark:divide-white/5">
          {route.checks.map((r) => {
            const c = byId.get(r.id);
            if (!c) return null;
            const state = live ? checkState(r, now ?? 0, nextAt) : "idle";
            const tag = state === "idle" ? null : { text: t.route.check[state], tone: CHECK_TONE[state] };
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
                    <span className="mt-0.5 block text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">{furi(r.todo)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* the walk */}
      {legs.map(({ leg, stops: legStops }, li) => (
        <section key={leg.id} className="mt-6" aria-label={t.route.legLabel(li + 1, leg.title)}>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2 className="text-lg font-bold">
              <span className="text-brand-600 dark:text-brand-400">{t.route.leg(li + 1)}</span> · {leg.title}
            </h2>
            <span className="text-sm font-semibold text-zinc-500 tabular-nums dark:text-zinc-400">{leg.window}</span>
          </div>
          <ul className="mt-1 mb-2.5 list-disc space-y-1 pl-5 text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">
            {leg.tips.map((tip) => (
              <li key={tip}>{furi(tip)}</li>
            ))}
          </ul>
          <ol className="space-y-2">
            {legStops.map(({ stop, no }) => (
              <StopRow key={no} stop={stop} no={no} planState={planState} isNext={next?.no === no} onOpen={onOpen} onMap={onMap} />
            ))}
          </ol>
        </section>
      ))}

      {/* what the order costs, and what it rests on */}
      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <Note title={t.route.otherTickets}>
          <dl className="space-y-2">
            {route.otherTickets.map((o) => (
              <div key={o.ticket}>
                <dt className="font-semibold text-zinc-800 dark:text-zinc-100">{furi(o.ticket)}</dt>
                <dd>{furi(o.plan)}</dd>
              </div>
            ))}
          </dl>
        </Note>
        <Note title={t.route.givesUp}>
          <Bullets items={route.givesUp} />
        </Note>
        <Note title={t.route.unknown}>
          <Bullets items={route.unknown} />
        </Note>
        <Note title={t.route.cash}>
          <p>{furi(route.cash)}</p>
        </Note>
      </section>
      <p className="mt-4 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{route.basis}</p>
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
  const t = useT();
  const { byId } = useData();
  const done = stop.visits.every((v) => planState.done[v.id]);
  const first = byId.get(stop.visits[0].id);
  return (
    <li id={`stop-${no}`} className={`card-surface p-3 transition ${done ? "opacity-55" : ""} ${isNext ? "border-brand-400 ring-2 ring-brand-500/20 dark:border-brand-500/60" : ""}`}>
      <div className="flex gap-2.5">
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${done ? "bg-emerald-500" : "bg-brand-500"}`}
          aria-label={t.route.stop(no, done)}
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
                      <span className={`chip !py-0.5 whitespace-nowrap ${SHIKISHI_TONE[c.shikishi?.mode ?? "tba"]}`}>{t.route.goal[stop.goal]}</span>
                    )}
                    {i === 0 && isNext && <span className="text-[10px] font-bold text-brand-600 uppercase dark:text-brand-300">{t.common.next}</span>}
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-zinc-700 dark:text-zinc-200">{furi(v.todo)}</p>
                  <NewsNote id={v.id} max={1} onMore={() => onOpen(c.id)} className="mt-1.5" />
                  <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                    {t.route.reach(v.followers, v.bookmarks)}
                  </p>
                </div>
                <DoneButton size="sm" on={vDone} onClick={() => plan.toggleDone(v.id)} />
              </div>
            );
          })}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              <Clock className="size-3.5" /> {t.route.wait(stop.wait)}
            </span>
            {first?.booth && (
              <button type="button" className="btn-ghost ml-auto !px-2.5 !py-1 !text-xs" onClick={() => onMap(first.id)}>
                <MapPin className="size-3.5" /> {t.common.map}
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
        <li key={t}>{furi(t)}</li>
      ))}
    </ul>
  );
}
