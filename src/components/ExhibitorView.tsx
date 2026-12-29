"use client";

import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { clockMs } from "@/data/event";
import {
  AUTHORITY,
  CLOSING,
  DESKS,
  ENTRY_NOTES,
  ENTRY_STEPS,
  FORBIDDEN,
  INTRO,
  KEY_TIMES,
  LOWER_ISLANDS,
  MAP_TEXT,
  MUSTS,
  NUMBERS,
  PACKING,
  PHRASES,
  REGISTRATION_NOTES,
  REGISTRATION_STEPS,
  SAMPLE_NEEDED,
  SAMPLE_NOT_NEEDED,
  SECTIONS,
  SELLING,
  SELLING_TEXT,
  SETUP,
  SHOPPING,
  SOURCES,
  SPACE,
  TIMELINE,
  TONIGHT,
  TROUBLE,
  UPPER_ISLANDS,
  WHERE,
  type Basis,
  type Bi,
  type Point,
  type SectionId,
} from "@/data/exhibitor";
import { useT } from "@/i18n";
import { useLang } from "@/lib/lang";
import { packed, usePacked } from "@/lib/packed";
import { useNow } from "@/lib/useMounted";
import { Ext } from "./bits";

const SECTION_NO = new Map<SectionId, number>(SECTIONS.map((s, i) => [s.id, i + 1]));
const SECTION_TITLE = new Map<SectionId, Bi>(SECTIONS.map((s) => [s.id, s.title]));
const PACK_ITEMS = PACKING.flatMap((g) => g.items);

const BODY = "text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-200";

/** The hash is the tab, so sections are reached by scrolling, not by a link. */
function jumpTo(id: SectionId) {
  document.getElementById(`ex-${id}`)?.scrollIntoView({ block: "start" });
}

/** How to run my own table: the page behind the 出摊 tab. */
export function ExhibitorView() {
  const t = useT();
  const lang = useLang();
  const now = useNow();
  const ticks = usePacked();

  // The row the clock has reached, on the day itself only.
  const live = now !== null && now >= clockMs("05:00") && now < clockMs("19:00");
  const current = live ? TIMELINE.reduce((last, r, i) => (clockMs(r.at) <= (now ?? 0) ? i : last), -1) : -1;

  const packedCount = PACK_ITEMS.filter((i) => ticks[i.id]).length;

  return (
    <div className="mx-auto w-full max-w-4xl px-3 pt-4 sm:px-4">
      <p className="text-xs font-bold tracking-wide text-brand-600 uppercase dark:text-brand-400">{t.exhibit.kicker}</p>
      <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight">{t.exhibit.heading(SPACE.label)}</h1>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{INTRO[lang]}</p>

      <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {KEY_TIMES.map((k) => (
          <li key={k.at} className="card-surface px-2 py-2 text-center">
            <span className="block text-lg leading-tight font-extrabold text-brand-600 tabular-nums dark:text-brand-400">{k.at}</span>
            <span className="mt-0.5 block text-[11px] leading-tight text-zinc-600 dark:text-zinc-300">{k.what[lang]}</span>
          </li>
        ))}
      </ul>

      <ol className="mt-2 grid gap-2 sm:grid-cols-3">
        {MUSTS.map((m, i) => (
          <li key={m.title.en} className="card-surface border-brand-300 p-3 dark:border-brand-500/40">
            <p className="flex items-center gap-2 text-sm font-bold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-500 text-xs font-extrabold text-white">{i + 1}</span>
              {m.title[lang]}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">{m.text[lang]}</p>
          </li>
        ))}
      </ol>

      <p className="mt-3 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
        <Mark basis="rule" />
        <Mark basis="tip" />
        {t.exhibit.legend}
      </p>

      <nav aria-label={t.exhibit.jump} className="no-print mt-3">
        <ul className="no-scrollbar -mx-3 flex gap-1.5 overflow-x-auto px-3 sm:mx-0 sm:flex-wrap sm:px-0">
          {SECTIONS.map((s, i) => (
            <li key={s.id} className="shrink-0">
              <button type="button" className="chip chip-off whitespace-nowrap" onClick={() => jumpTo(s.id)}>
                <span className="font-bold text-brand-600 tabular-nums dark:text-brand-400">{i + 1}</span>
                {s.title[lang]}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="where">
        <figure className="card-surface p-3">
          <figcaption className="mb-2 text-sm font-bold">{MAP_TEXT.overview[lang]}</figcaption>
          <div className="overflow-x-auto">
            <HallSketch />
          </div>
          <p className="mt-2 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{t.exhibit.mapNote}</p>
        </figure>
        <div className="mt-3 grid gap-3 sm:grid-cols-[300px_1fr]">
          <figure className="card-surface p-3">
            <figcaption className="mb-2 text-sm font-bold">{MAP_TEXT.detail[lang]}</figcaption>
            <IslandSketch />
            <p className="mt-2 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
              <span className="font-bold text-brand-600 dark:text-brand-400">← </span>
              {MAP_TEXT.facing[lang]} · {MAP_TEXT.sideGuess[lang]}
            </p>
          </figure>
          <div className="card-surface p-3 sm:p-4">
            <Points items={WHERE} />
          </div>
        </div>
      </Section>

      <Section id="tonight">
        <div className="card-surface p-3 sm:p-4">
          <Points items={TONIGHT} />
        </div>
        <div className="card-surface mt-3 p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <p className="text-sm font-bold tabular-nums">{t.exhibit.ticked(packedCount, PACK_ITEMS.length)}</p>
            <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(packedCount / PACK_ITEMS.length) * 100}%` }} />
            </div>
            {packedCount > 0 && (
              <button
                type="button"
                className="no-print shrink-0 text-xs font-semibold text-zinc-500 underline underline-offset-2 hover:text-rose-600 dark:text-zinc-400"
                onClick={() => {
                  if (window.confirm(t.exhibit.clearConfirm)) packed.clear();
                }}
              >
                {t.exhibit.clearTicks}
              </button>
            )}
          </div>
          {PACKING.map((group) => (
            <div key={group.id} className="mt-4">
              <h3 className="text-[13px] font-bold text-zinc-500 dark:text-zinc-400">{group.title[lang]}</h3>
              <ul className="mt-1">
                {group.items.map((item) => {
                  const on = !!ticks[item.id];
                  return (
                    <li key={item.id}>
                      <label className="-mx-1.5 flex cursor-pointer items-start gap-2.5 rounded-xl px-1.5 py-2 hover:bg-zinc-50 dark:hover:bg-white/5">
                        <input type="checkbox" className="peer sr-only" checked={on} onChange={() => packed.toggle(item.id)} />
                        <span
                          aria-hidden
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/30 ${
                            on ? "border-emerald-500 bg-emerald-500 text-white" : "border-zinc-300 bg-white text-transparent dark:border-white/20 dark:bg-white/5"
                          }`}
                        >
                          <Check className="size-3.5" strokeWidth={3.5} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block text-sm leading-snug font-semibold ${on ? "text-zinc-400 line-through dark:text-zinc-500" : ""}`}>{item.text[lang]}</span>
                          {(item.note || item.link) && (
                            <span className={`mt-0.5 block text-[13px] leading-relaxed ${on ? "text-zinc-400 dark:text-zinc-500" : "text-zinc-600 dark:text-zinc-300"}`}>
                              <Mark basis={item.basis} />
                              {item.note?.[lang]}
                              {item.link && (
                                <>
                                  {" "}
                                  <Ext href={item.link.url} className="font-semibold whitespace-nowrap text-brand-700 underline underline-offset-2 dark:text-brand-300">
                                    {item.link.label[lang]}
                                    <ArrowUpRight className="inline size-3.5 align-[-2px]" />
                                  </Ext>
                                </>
                              )}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="day">
        <ol className="card-surface divide-y divide-zinc-200/70 overflow-hidden dark:divide-white/10">
          {TIMELINE.map((r, i) => {
            const isNow = i === current;
            return (
              <li key={r.at} aria-current={isNow ? "time" : undefined} className={`flex gap-3 p-3 ${isNow ? "bg-brand-50 dark:bg-brand-500/10" : ""}`}>
                <div className="w-[4.75rem] shrink-0 text-right">
                  <span className={`block text-sm leading-snug font-extrabold tabular-nums ${r.key ? "text-brand-600 dark:text-brand-400" : ""}`}>
                    {r.label ?? r.at.replace(/^0/, "")}
                  </span>
                  {isNow && (
                    <span className="mt-1 inline-block rounded-full bg-brand-500 px-1.5 py-px text-[10px] leading-tight font-bold text-white uppercase">{t.exhibit.now}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug font-bold">
                    <Mark basis={r.basis} />
                    {r.title[lang]}
                  </p>
                  {r.detail && <p className={`mt-1 ${BODY}`}>{r.detail[lang]}</p>}
                  {r.tip && (
                    <p className={`mt-1 ${BODY}`}>
                      <Mark basis="tip" />
                      {r.tip[lang]}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="entry">
        <div className="card-surface p-3 sm:p-4">
          <Points items={ENTRY_STEPS} ordered />
        </div>
        <div className="card-surface mt-3 p-3 sm:p-4">
          <Points items={ENTRY_NOTES} />
        </div>
      </Section>

      <Section id="setup">
        <div className="card-surface p-3 sm:p-4">
          <Points items={SETUP} />
        </div>
      </Section>

      <Section id="reception">
        <div className="card-surface p-3 sm:p-4">
          <Points items={REGISTRATION_STEPS} ordered />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <SampleList title={t.exhibit.needsSample} items={SAMPLE_NEEDED} tone="need" />
          <SampleList title={t.exhibit.noSample} items={SAMPLE_NOT_NEEDED} tone="free" />
        </div>
        <div className="card-surface mt-3 p-3 sm:p-4">
          <Points items={REGISTRATION_NOTES} />
        </div>
      </Section>

      <Section id="rules">
        <div className="card-surface p-3 sm:p-4">
          <Points items={FORBIDDEN} />
        </div>
      </Section>

      <Section id="selling">
        <div className="card-surface p-3 sm:p-4">
          <Points items={SELLING} />
        </div>
        <div className="card-surface mt-3 p-3 sm:p-4">
          <h3 className="mb-2 text-sm font-bold">{SELLING_TEXT.shopping[lang]}</h3>
          <Points items={SHOPPING} />
        </div>
        <div className="card-surface mt-3 p-3 sm:p-4">
          <h3 className="text-sm font-bold">{SELLING_TEXT.phrases[lang]}</h3>
          <div className="mt-2 hidden grid-cols-2 gap-x-4 text-[11px] font-bold text-zinc-500 sm:grid dark:text-zinc-400">
            <span>{t.exhibit.say}</span>
            <span>{t.exhibit.means}</span>
          </div>
          <ul className="divide-y divide-zinc-200/70 dark:divide-white/10">
            {PHRASES.map((p) => (
              <li key={p.ja} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-2">
                <div>
                  <p lang="ja" className="text-[15px] leading-snug font-bold">
                    {p.ja}
                  </p>
                  <p lang="ja-Latn" className="text-[11px] leading-snug text-zinc-500 italic dark:text-zinc-400">
                    {p.read}
                  </p>
                </div>
                <p className="text-[13px] leading-snug text-zinc-600 sm:self-center dark:text-zinc-300">{p.means[lang]}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12px] leading-relaxed text-zinc-600 dark:text-zinc-300">
            <span className="font-bold">{SELLING_TEXT.numbers[lang]}</span> · <span lang="ja">{NUMBERS}</span>
          </p>
        </div>
      </Section>

      <Section id="closing">
        <div className="card-surface p-3 sm:p-4">
          <Points items={CLOSING} />
        </div>
      </Section>

      <Section id="help">
        <ul className="grid gap-2 sm:grid-cols-2">
          {DESKS.map((d) => (
            <li key={d.name} className="card-surface p-3">
              <p lang="ja" className="text-sm font-bold">
                {d.name}
              </p>
              <p className="mt-0.5 flex items-start gap-1 text-[12px] leading-snug font-semibold text-brand-700 dark:text-brand-300">
                <MapPin className="mt-px size-3.5 shrink-0" />
                {d.where[lang]}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-zinc-600 dark:text-zinc-300">{d.what[lang]}</p>
            </li>
          ))}
        </ul>
        <dl className="card-surface mt-3 divide-y divide-zinc-200/70 dark:divide-white/10">
          {TROUBLE.map((x) => (
            <div key={x.q.en} className="p-3">
              <dt className="text-sm font-bold">{x.q[lang]}</dt>
              <dd className={`mt-1 ${BODY}`}>
                <Mark basis={x.basis} />
                {x.a[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="mt-8">
        <h2 className="text-sm font-bold">{t.exhibit.readOn}</h2>
        <ul className="mt-2 space-y-1 text-[13px]">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <Ext href={s.url} className="font-semibold text-zinc-700 underline underline-offset-2 hover:text-brand-600 dark:text-zinc-200">
                {s.label[lang]}
                <ArrowUpRight className="inline size-3.5 align-[-2px]" />
              </Ext>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{AUTHORITY[lang]}</p>
      </section>
    </div>
  );
}

function Section({ id, children }: { id: SectionId; children: React.ReactNode }) {
  const lang = useLang();
  return (
    <section id={`ex-${id}`} className="mt-8 scroll-mt-16">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-extrabold text-white">{SECTION_NO.get(id)}</span>
        {SECTION_TITLE.get(id)?.[lang]}
      </h2>
      {children}
    </section>
  );
}

/** Says whether a line repeats the committee's documents or is my own advice. */
function Mark({ basis }: { basis: Basis }) {
  const t = useT();
  return (
    <span
      className={`mr-1.5 inline-block rounded px-1 py-px align-[1px] text-[10px] leading-tight font-bold whitespace-nowrap ${
        basis === "rule" ? "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200" : "bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-200"
      }`}
    >
      {basis === "rule" ? t.exhibit.rule : t.exhibit.tip}
    </span>
  );
}

function Points({ items, ordered }: { items: Point[]; ordered?: boolean }) {
  const lang = useLang();
  const List = ordered ? "ol" : "ul";
  return (
    <List className="space-y-2.5">
      {items.map((p, i) => (
        <li key={p.text.en} className={`flex gap-2.5 ${BODY}`}>
          {ordered ? (
            <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-zinc-200 text-[11px] font-bold text-zinc-700 tabular-nums dark:bg-white/15 dark:text-zinc-100">{i + 1}</span>
          ) : (
            <span aria-hidden className={`mt-[7px] size-1.5 shrink-0 rounded-full ${p.basis === "rule" ? "bg-sky-500" : "bg-amber-500"}`} />
          )}
          <span className="min-w-0 flex-1">
            <Mark basis={p.basis} />
            {p.text[lang]}
          </span>
        </li>
      ))}
    </List>
  );
}

function SampleList({ title, items, tone }: { title: string; items: Bi[]; tone: "need" | "free" }) {
  const lang = useLang();
  return (
    <div className={`card-surface p-3 ${tone === "need" ? "border-rose-300 dark:border-rose-500/40" : "border-emerald-300 dark:border-emerald-500/40"}`}>
      <h3 className={`text-sm font-bold ${tone === "need" ? "text-rose-700 dark:text-rose-300" : "text-emerald-700 dark:text-emerald-300"}`}>{title}</h3>
      <ul className={`mt-1.5 list-disc space-y-1 pl-5 ${BODY}`}>
        {items.map((x) => (
          <li key={x.en}>{x[lang]}</li>
        ))}
      </ul>
    </div>
  );
}

// ── Drawings ────────────────────────────────────────────────────────────────

const ISLAND = "fill-zinc-300 dark:fill-zinc-600";
const LABEL = "fill-zinc-500 dark:fill-zinc-400";
const DESK = "fill-sky-100 stroke-sky-300 dark:fill-sky-500/20 dark:stroke-sky-500/50";
const DESK_TEXT = "fill-sky-800 text-[10px] font-bold dark:fill-sky-200";

/** x of every island in a row: `step` apart, with `gap` more between runs. */
function place(runs: string[][], x0: number, step: number, gap: number): { name: string; x: number }[] {
  const out: { name: string; x: number }[] = [];
  let x = x0;
  for (const run of runs) {
    for (const name of run) {
      out.push({ name, x });
      x += step;
    }
    x += gap;
  }
  return out;
}

/** My table's row in the upper part of its island: tables 25–36 run down the left column. */
const MY_ROW = SPACE.table - 25;

/** 東7 from above, simplified: which island, and where the desks are. */
function HallSketch() {
  const t = useT();
  const lang = useLang();
  const upper = place(UPPER_ISLANDS, 58, 44, 18);
  const lower = place(LOWER_ISLANDS, 58, 44, 30);
  const mine = upper.find((i) => i.name === SPACE.island);
  const pinY = 56 + ((MY_ROW + 0.5) / 12) * 68;
  return (
    <svg viewBox="0 0 632 408" role="img" aria-label={t.exhibit.mapLabel} className="mx-auto block h-auto w-full max-w-[720px] min-w-[560px]">
      <defs>
        <marker id="ex-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" className="fill-brand-500" />
        </marker>
      </defs>
      <rect x="12" y="10" width="608" height="366" rx="10" strokeWidth="1.5" className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-600" />
      <text x="300" y="29" textAnchor="middle" className={`text-[10px] ${LABEL}`}>
        ▲ {t.exhibit.far}
      </text>

      <rect x="540" y="15" width="72" height="20" rx="4" className={DESK} />
      <text x="576" y="29" textAnchor="middle" className={DESK_TEXT}>
        ゆうパック
      </text>
      <text x="22" y="112" className={`text-[9px] font-bold ${LABEL}`}>
        WC
      </text>

      {upper.map((i) => {
        const me = i.name === SPACE.island;
        return (
          <g key={i.name}>
            <text x={i.x + 10} y="50" textAnchor="middle" className={`text-[11px] font-bold ${me ? "fill-brand-600 dark:fill-brand-400" : LABEL}`}>
              {i.name}
            </text>
            <rect x={i.x} y="56" width="20" height="68" rx="2" className={me ? "fill-brand-300 dark:fill-brand-500/60" : ISLAND} />
            <rect x={i.x} y="132" width="20" height="68" rx="2" className={me ? "fill-brand-200 dark:fill-brand-500/35" : ISLAND} />
          </g>
        );
      })}

      <text x="430" y="222" textAnchor="middle" className={`text-[10px] ${LABEL}`}>
        {MAP_TEXT.central[lang]}
      </text>

      {lower.map((i) => (
        <g key={i.name}>
          <rect x={i.x} y="236" width="20" height="82" rx="2" className={ISLAND} />
          <text x={i.x + 10} y="332" textAnchor="middle" className={`text-[11px] font-bold ${LABEL}`}>
            {i.name}
          </text>
        </g>
      ))}

      <rect x="24" y="342" width="84" height="22" rx="4" className={DESK} />
      <text x="66" y="357" textAnchor="middle" className={DESK_TEXT}>
        準備会販売
      </text>
      <rect x="116" y="342" width="100" height="22" rx="4" className={DESK} />
      <text x="166" y="357" textAnchor="middle" className={DESK_TEXT}>
        イス・POP貸出
      </text>
      <rect x="236" y="342" width="206" height="22" rx="4" className={DESK} />
      <text x="339" y="357" textAnchor="middle" className={DESK_TEXT}>
        サークル窓口 · インフォメーション
      </text>

      {mine && (
        <>
          <path d={`M${mine.x - 12} 214 V${pinY} H${mine.x - 3}`} fill="none" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#ex-arrow)" className="stroke-brand-500" />
          <circle cx={mine.x + 5} cy={pinY} r="5.5" strokeWidth="2" className="fill-brand-600 stroke-white dark:stroke-zinc-900" />
          <text x={mine.x - 12} y="229" textAnchor="middle" className="fill-brand-600 text-[12px] font-extrabold dark:fill-brand-400">
            {SPACE.island}-{SPACE.table}a
          </text>
        </>
      )}

      <text x="14" y="396" className="fill-zinc-600 text-[11px] font-semibold dark:fill-zinc-300">
        ▲ {t.exhibit.entrance}
      </text>
    </svg>
  );
}

/** The upper part of my island, table by table, with the island across the aisle. */
function IslandSketch() {
  const t = useT();
  const lang = useLang();
  const top = 40;
  const rh = 28;
  const cell = "stroke-zinc-300 dark:stroke-zinc-600";
  const num = "text-[11px] tabular-nums";
  return (
    <svg viewBox="0 0 264 398" role="img" aria-label={MAP_TEXT.detail[lang]} className="mx-auto block h-auto w-full max-w-[264px]">
      <defs>
        <marker id="ex-face" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" className="fill-brand-500" />
        </marker>
      </defs>
      <text x="132" y="13" textAnchor="middle" className={`text-[10px] ${LABEL}`}>
        ▲ {t.exhibit.far}
      </text>
      <text x="33" y="33" textAnchor="middle" className={`text-[12px] font-bold ${LABEL}`}>
        L
      </text>
      <text x="184" y="33" textAnchor="middle" className="fill-brand-600 text-[12px] font-extrabold dark:fill-brand-400">
        {SPACE.island}
      </text>
      <text x="92" y="58" textAnchor="middle" className={`text-[10px] ${LABEL}`}>
        {MAP_TEXT.aisle[lang]}
      </text>

      {Array.from({ length: 12 }, (_, i) => {
        const y = top + i * rh;
        const left = 25 + i;
        const right = 24 - i;
        const me = i === MY_ROW;
        return (
          <g key={i}>
            <rect x="8" y={y} width="50" height={rh - 3} rx="3" strokeWidth={me ? 2 : 1} className={me ? "fill-white stroke-brand-400 dark:fill-zinc-900" : `fill-zinc-100 dark:fill-zinc-800 ${cell}`} />
            <text x="33" y={y + 17} textAnchor="middle" className={`${num} ${me ? "fill-brand-700 font-bold dark:fill-brand-300" : LABEL}`}>
              L{right}
            </text>

            {me ? (
              <>
                <rect x="126" y={y} width="56" height="12" rx="3" className="fill-brand-500" />
                <text x="154" y={y + 9.5} textAnchor="middle" className="fill-white text-[10px] font-extrabold tabular-nums">
                  {left}a
                </text>
                <rect x="126" y={y + 13} width="56" height="12" rx="3" className="fill-brand-100 dark:fill-brand-500/25" />
                <text x="154" y={y + 22.5} textAnchor="middle" className="fill-brand-700 text-[10px] font-bold tabular-nums dark:fill-brand-200">
                  {left}b
                </text>
                <path d={`M122 ${y + 6} H66`} fill="none" strokeWidth="2" markerEnd="url(#ex-face)" className="stroke-brand-500" />
              </>
            ) : (
              <>
                <rect x="126" y={y} width="56" height={rh - 3} rx="3" className={`fill-brand-50 dark:fill-brand-500/10 ${cell}`} />
                <text x="154" y={y + 17} textAnchor="middle" className={`${num} fill-zinc-700 dark:fill-zinc-200`}>
                  {left}
                </text>
              </>
            )}

            <rect
              x="186"
              y={y}
              width="56"
              height={rh - 3}
              rx="3"
              strokeDasharray={me ? "4 3" : undefined}
              strokeWidth={me ? 1.5 : 1}
              className={me ? "fill-white stroke-zinc-500 dark:fill-zinc-900 dark:stroke-zinc-300" : `fill-brand-50 dark:fill-brand-500/10 ${cell}`}
            />
            <text x="214" y={y + 17} textAnchor="middle" className={`${num} ${me ? "fill-zinc-800 font-bold dark:fill-zinc-100" : "fill-zinc-700 dark:fill-zinc-200"}`}>
              {right}
            </text>
          </g>
        );
      })}

      <text x="132" y={top + 12 * rh + 14} textAnchor="middle" className={`text-[10px] ${LABEL}`}>
        {MAP_TEXT.cross[lang]}
      </text>
    </svg>
  );
}
