"use client";

import { Store } from "lucide-react";
import { memo, useMemo } from "react";
import { useT } from "@/i18n";
import { EAST_ROW, HALLS, findCell, isWall, type Cell, type Hall } from "@/lib/halls";
import type { Booth, HallId } from "@/lib/types";

export interface Marker {
  id: string;
  booth: Booth;
  name: string;
  boothLabel: string;
  /** "home" is my own table as a circle participant: it carries the My table icon, not a number. */
  kind: "mine" | "rec" | "uncertain" | "home";
  done: boolean;
  star: boolean;
  /** Number printed on the badge and in the list under the map: the Route stop for my circles. */
  index: number;
  /** The booth posted something that has not been read in this browser yet. */
  fresh: boolean;
  /** Its 色紙 is bookmarked on the 色紙 tab: the badge gets a ring and a ribbon. */
  bookmark: boolean;
}

/** Part of each hall worth drawing: [x0, y0, x1, y1] in hall units. */
const VIEW: Record<HallId, [number, number, number, number]> = {
  E1: [-20, 330, 3120, 4300],
  E2: [-20, 330, 3610, 4300],
  E3: [100, 330, 3560, 4300],
  E7: [50, 90, 5290, 5310],
  W2: [280, 60, 4780, 6660],
};

const GAP = 150;
/** Band above each hall that carries its name. */
const HEAD = 230;

const NEIGHBOUR: Record<HallId, { left?: string; right?: string }> = {
  E1: { left: "東2" },
  E2: { left: "東3", right: "東1" },
  E3: { right: "東2" },
  E7: {},
  W2: {},
};

export interface Placed {
  hall: HallId;
  ox: number;
  oy: number;
}

export function layoutHalls(halls: HallId[]): { placed: Placed[]; w: number; h: number } {
  let x = 0;
  let h = 0;
  const placed: Placed[] = [];
  for (const id of halls) {
    const [x0, y0, x1, y1] = VIEW[id];
    placed.push({ hall: id, ox: x - x0, oy: HEAD - y0 });
    x += x1 - x0 + GAP;
    h = Math.max(h, y1 - y0 + HEAD);
  }
  return { placed, w: x - GAP, h };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Outline of one table. A turned table is drawn from its four corners. */
function cellPath(c: Cell): string {
  if (!c.rot) return `M${r1(c.x)} ${r1(c.y)}h${r1(c.w)}v${r1(c.h)}h${-r1(c.w)}z`;
  const a = (c.rot * Math.PI) / 180;
  const cx = c.x + c.w / 2;
  const cy = c.y + c.h / 2;
  const ux = (Math.cos(a) * c.w) / 2;
  const uy = (Math.sin(a) * c.w) / 2;
  const vx = (-Math.sin(a) * c.h) / 2;
  const vy = (Math.cos(a) * c.h) / 2;
  return `M${r1(cx - ux - vx)} ${r1(cy - uy - vy)}L${r1(cx + ux - vx)} ${r1(cy + uy - vy)}L${r1(cx + ux + vx)} ${r1(cy + uy + vy)}L${r1(cx - ux + vx)} ${r1(cy - uy + vy)}z`;
}

function rectPath(cells: Cell[]): string {
  return cells.map(cellPath).join("");
}

const PATHS = new Map<HallId, { used: string; unused: string; leftCol: Set<string> }>();

function hallPaths(hall: Hall) {
  let p = PATHS.get(hall.id);
  if (!p) {
    const minX = new Map<string, number>();
    for (const c of hall.cells) minX.set(c.block, Math.min(minX.get(c.block) ?? Infinity, c.x));
    const leftCol = new Set<string>();
    for (const c of hall.cells) if (c.x <= (minX.get(c.block) ?? 0) + 1) leftCol.add(`${c.block}-${c.num}`);
    p = {
      used: rectPath(hall.cells.filter((c) => !hall.unused.includes(c.block))),
      unused: rectPath(hall.cells.filter((c) => hall.unused.includes(c.block))),
      leftCol,
    };
    PATHS.set(hall.id, p);
  }
  return p;
}

export interface BadgePos {
  marker: Marker;
  /** Badge centre in map (svg) units. */
  x: number;
  y: number;
  /** Cell rectangle in map units. */
  cx: number;
  cy: number;
  cw: number;
  ch: number;
  /** Degrees the table is turned about its centre, when it is. */
  rot?: number;
  moved: boolean;
}

/** Directions to try, in order, when a badge would cover another one. */
const NUDGES: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, -1],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1],
];

/** Badge positions: each sits on its table unless that would cover another badge, in which case it steps aside. */
export function placeBadges(markers: Marker[], placed: Placed[], r: number): BadgePos[] {
  const offsets = new Map(placed.map((p) => [p.hall, p]));
  const out: BadgePos[] = [];
  const sorted = [...markers].sort((a, b) => a.index - b.index);
  const free = (x: number, y: number) => !out.some((o) => Math.hypot(o.x - x, o.y - y) < r * 2.1);
  for (const m of sorted) {
    const off = offsets.get(m.booth.hall);
    const cell = findCell(m.booth);
    if (!off || !cell) continue;
    const hall = HALLS[m.booth.hall];
    const [vx0, vy0, vx1, vy1] = VIEW[m.booth.hall];
    const left = hallPaths(hall).leftCol.has(`${m.booth.block}-${m.booth.num}`);
    const wall = isWall(m.booth);
    const cx = cell.x + off.ox;
    const cy = cell.y + off.oy;
    const x0 = cx + cell.w / 2;
    const y0 = cy + cell.h / 2;
    // Prefer stepping away from the island's spine (or, for wall tables, into the hall).
    const dir = wall ? (cell.x + cell.w / 2 > hall.w / 2 ? -1 : 1) : left ? -1 : 1;
    let x = x0;
    let y = y0;
    let moved = false;
    if (!free(x, y)) {
      search: for (let k = 1; k <= 3; k++) {
        for (const [dx, dy] of NUDGES) {
          const nx = x0 + dx * dir * k * r * 2.3;
          const ny = y0 + dy * k * r * 2.3;
          const inside = nx - r > vx0 + off.ox && nx + r < vx1 + off.ox && ny - r > vy0 + off.oy && ny + r < vy1 + off.oy;
          if (inside && free(nx, ny)) {
            x = nx;
            y = ny;
            moved = true;
            break search;
          }
        }
      }
    }
    out.push({ marker: m, x, y, cx, cy, cw: cell.w, ch: cell.h, rot: cell.rot, moved });
  }
  return out;
}

interface LabelPos {
  x: number;
  y: number;
  anchor: "start" | "end" | "middle";
}

type Rect = [number, number, number, number];

const overlaps = (a: Rect, b: Rect) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

/** Rough text width: kana and kanji are about one em wide, Latin letters a little over half. */
function textWidth(text: string, size: number): number {
  let w = 0;
  for (const ch of text) w += ((ch.codePointAt(0) ?? 0) > 0x2e7f ? 1 : 0.58) * size;
  return w;
}

/** Put each name beside its badge — right, left, above or below, whichever is free and stays inside the hall. */
function placeLabels(badges: BadgePos[], named: Set<string>, placed: Placed[], r: number, size: number): Map<string, LabelPos> {
  const bounds = new Map(
    placed.map((p): [HallId, Rect] => {
      const [x0, y0, x1, y1] = VIEW[p.hall];
      return [p.hall, [x0 + p.ox + 20, y0 + p.oy + 20, x1 + p.ox - 20, y1 + p.oy - 20]];
    }),
  );
  const taken: Rect[] = [];
  const out = new Map<string, LabelPos>();
  for (const b of badges) {
    if (!named.has(b.marker.id)) continue;
    const w = textWidth(b.marker.name, size);
    // A bookmarked badge is wider by its ring, and its ribbon stands above it.
    const ring = b.marker.bookmark ? r * (RING_OUTER - 1) : 0;
    const gap = r * 1.25 + ring;
    const edge = r + ring;
    const top = b.marker.bookmark ? r * RIBBON_TOP : edge;
    const half = size * 0.6;
    const cands: { pos: LabelPos; rect: Rect }[] = [
      { pos: { x: b.x + gap, y: b.y, anchor: "start" }, rect: [b.x + gap, b.y - half, b.x + gap + w, b.y + half] },
      { pos: { x: b.x - gap, y: b.y, anchor: "end" }, rect: [b.x - gap - w, b.y - half, b.x - gap, b.y + half] },
      { pos: { x: b.x, y: b.y - top - size * 0.75, anchor: "middle" }, rect: [b.x - w / 2, b.y - top - size * 1.35, b.x + w / 2, b.y - top - size * 0.15] },
      { pos: { x: b.x, y: b.y + edge + size * 0.75, anchor: "middle" }, rect: [b.x - w / 2, b.y + edge + size * 0.15, b.x + w / 2, b.y + edge + size * 1.35] },
    ];
    const bd = bounds.get(b.marker.booth.hall);
    const inside = (c: Rect) => !bd || (c[0] >= bd[0] && c[2] <= bd[2] && c[1] >= bd[1] && c[3] <= bd[3]);
    const clear = (c: Rect) => !badges.some((o) => o !== b && overlaps(c, [o.x - r, o.y - r, o.x + r, o.y + r])) && !taken.some((t) => overlaps(c, t));
    const pick = cands.find((c) => inside(c.rect) && clear(c.rect)) ?? cands.find((c) => inside(c.rect)) ?? cands[0];
    taken.push(pick.rect);
    out.set(b.marker.id, pick.pos);
  }
  return out;
}

/**
 * Everything in a hall that does not depend on what is selected: floor, tables, numbers and signs.
 * Memoised so zooming with the wheel only redraws the markers on top.
 */
const HallLayer = memo(function HallLayer({ id, ox, oy, showNumbers, multi }: { id: HallId; ox: number; oy: number; showNumbers: boolean; multi: boolean }) {
  const t = useT();
  const hall = HALLS[id];
  const [x0, y0, x1, y1] = VIEW[id];
  const paths = hallPaths(hall);
  const numSize = id === "W2" ? 44 : 36;
  /** 東1–3 share one sheet: shutters along the top, the ガレリア along the bottom. */
  const east = EAST_ROW.includes(id);
  const topNote = east ? t.map.outerWall : id === "E7" ? `▲ ${t.exhibit.far}` : null;
  const note = "pointer-events-none fill-zinc-400 dark:fill-zinc-500";
  /** 東7 is the widest drawing: its small print is set larger, to stay readable with the whole hall on screen. */
  const small = id === "E7" ? 1.4 : 1;
  return (
    <g transform={`translate(${ox} ${oy})`}>
      <rect
        x={x0}
        y={y0}
        width={x1 - x0}
        height={y1 - y0}
        rx={60}
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
        strokeWidth={10}
      />
      <text x={x0 + 30} y={y0 - 60} fontSize={170} fontWeight={800} className="pointer-events-none fill-zinc-800 dark:fill-zinc-100">
        {hall.name}
      </text>
      {topNote && (
        <text x={x1 - 30} y={y0 - 70} fontSize={(multi ? 84 : 64) * small} textAnchor="end" className={note}>
          {topNote}
        </text>
      )}
      {hall.outside && <path d={hall.outside} className="pointer-events-none fill-zinc-200 stroke-zinc-300 dark:fill-zinc-950 dark:stroke-zinc-700" strokeWidth={10} />}
      <path d={paths.used} className="pointer-events-none fill-zinc-50 stroke-zinc-400 dark:fill-zinc-800 dark:stroke-zinc-500" strokeWidth={5} />
      {paths.unused && (
        <path
          d={paths.unused}
          className="pointer-events-none fill-zinc-200 stroke-zinc-300 dark:fill-zinc-950 dark:stroke-zinc-700"
          strokeWidth={5}
          strokeDasharray="14 10"
        />
      )}
      {showNumbers &&
        hall.cells.map((c) => (
          <text
            key={`${c.block}-${c.num}`}
            x={c.x + c.w / 2}
            y={c.y + c.h / 2 + numSize * 0.36}
            fontSize={numSize}
            textAnchor="middle"
            className="pointer-events-none fill-zinc-500 dark:fill-zinc-400"
          >
            {c.num}
          </text>
        ))}
      {hall.labels.map((l, i) => {
        if (l.kind === "block" || l.kind === "wall") {
          return (
            <text
              key={i}
              x={l.x}
              y={l.y + 55}
              fontSize={id === "W2" ? 190 : 150}
              fontWeight={800}
              textAnchor="middle"
              className={`pointer-events-none ${l.kind === "wall" ? "fill-amber-600 dark:fill-amber-400" : "fill-zinc-700 dark:fill-zinc-200"}`}
            >
              {l.text}
            </text>
          );
        }
        if (l.kind === "nav") {
          if (id !== "W2") return null;
          return (
            <text
              key={i}
              x={l.x}
              y={l.y + 30}
              fontSize={90}
              fontWeight={700}
              textAnchor={l.x < 300 ? "start" : l.x > hall.w - 300 ? "end" : "middle"}
              className="pointer-events-none fill-brand-600 dark:fill-brand-300"
            >
              {l.text}
            </text>
          );
        }
        if (l.kind === "note") {
          return (
            <text key={i} x={l.x} y={l.y} fontSize={62} fontWeight={700} textAnchor="middle" className="pointer-events-none fill-rose-600 dark:fill-rose-300">
              {l.text}
            </text>
          );
        }
        return (
          <text
            key={i}
            x={l.x}
            y={l.y + 25}
            fontSize={(l.kind === "wc" ? 74 : 70) * small}
            fontWeight={600}
            textAnchor="middle"
            className="pointer-events-none fill-zinc-400 dark:fill-zinc-500"
          >
            {l.kind === "wc" ? "🚻" : l.text}
          </text>
        );
      })}
      {east && (
        <text x={(x0 + x1) / 2} y={y1 - 45} fontSize={multi ? 84 : 64} textAnchor="middle" className={note}>
          {t.map.galleria}
        </text>
      )}
      {id === "E7" && (
        <text x={x0 + 50} y={y1 - 45} fontSize={64 * small} className={note}>
          ▲ {t.exhibit.entrance}
        </text>
      )}
      {!multi && NEIGHBOUR[id].left && (
        <text x={x0 + 50} y={y1 - 45} fontSize={72} fontWeight={700} className="pointer-events-none fill-brand-600 dark:fill-brand-300">
          ◀ {NEIGHBOUR[id].left}
        </text>
      )}
      {!multi && NEIGHBOUR[id].right && (
        <text x={x1 - 50} y={y1 - 45} fontSize={72} fontWeight={700} textAnchor="end" className="pointer-events-none fill-brand-600 dark:fill-brand-300">
          {NEIGHBOUR[id].right} ▶
        </text>
      )}
    </g>
  );
});

export const KIND_FILL: Record<Marker["kind"], string> = {
  mine: "#f97316",
  rec: "#0ea5e9",
  uncertain: "#a1a1aa",
  home: "#4f46e5",
};
export const DONE_FILL = "#10b981";

/** A bookmarked 色紙: a ring round the badge, from the edge of its white outline to this many radii out. */
const RING_INNER = 1.08;
const RING_OUTER = 1.32;
/** The ribbon on the upper left of a bookmarked badge: its size, its centre and its top edge, in badge radii. */
const RIBBON_W = 0.78;
const RIBBON_H = 1.02;
const RIBBON_X = -0.84;
const RIBBON_Y = -0.9;
const RIBBON_TOP = -RIBBON_Y + RIBBON_H / 2;

/** A bookmark ribbon, w wide and h tall, centred on (x, y), with the notch cut into its foot. */
function ribbonPath(x: number, y: number, w: number, h: number): string {
  return `M${r1(x - w / 2)} ${r1(y - h / 2)}h${r1(w)}v${r1(h)}l${r1(-w / 2)} ${r1(-h * 0.32)}l${r1(-w / 2)} ${r1(h * 0.32)}z`;
}

export function HallMap({
  halls,
  markers,
  selected,
  onSelect,
  pxPerUnit,
  widthPx,
}: {
  halls: HallId[];
  markers: Marker[];
  selected: string | null;
  onSelect: (id: string) => void;
  /** Screen pixels per map unit at the current zoom (0 until measured). */
  pxPerUnit: number;
  /** Rendered width in px; 0 until the container has been measured. */
  widthPx: number;
}) {
  const t = useT();
  const { placed, w, h } = useMemo(() => layoutHalls(halls), [halls]);
  const scale = pxPerUnit || 0.1;
  // Keep badges a steady size on screen whatever the zoom.
  const r = Math.min(170, Math.max(34, 9.5 / scale));
  const badges = useMemo(() => placeBadges(markers, placed, r), [markers, placed, r]);
  const cellPx = 76 * scale;
  const showNumbers = cellPx >= 17;
  const multi = halls.length > 1;
  // One hall has few enough markers to name them all; the three-hall overview needs room first.
  const showNames = !multi || cellPx >= 11;
  const nameSize = Math.max(r * 0.95, 13 / scale);
  const labels = useMemo(() => {
    const named = new Set(badges.filter((b) => showNames || b.marker.id === selected).map((b) => b.marker.id));
    return placeLabels(badges, named, placed, r, nameSize);
  }, [badges, placed, r, nameSize, showNames, selected]);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: widthPx ? `${widthPx}px` : "100%", height: "auto", display: "block", margin: "0 auto" }}
      className="select-none"
      role="img"
      aria-label={t.map.label(halls.map((id) => HALLS[id].name).join(", "))}
    >
      {placed.map(({ hall: id, ox, oy }) => (
        <HallLayer key={id} id={id} ox={ox} oy={oy} showNumbers={showNumbers} multi={multi} />
      ))}

      {/* highlighted tables: clicking one opens its circle (two circles sharing a table take turns) */}
      {badges.map((b) => {
        const fill = b.marker.done ? DONE_FILL : KIND_FILL[b.marker.kind];
        return (
          <rect
            key={`cell-${b.marker.id}`}
            x={b.cx}
            y={b.cy}
            width={b.cw}
            height={b.ch}
            fill={fill}
            fillOpacity={b.marker.kind === "uncertain" ? 0.45 : 0.9}
            stroke={fill}
            strokeWidth={8}
            strokeDasharray={b.marker.kind === "uncertain" ? "16 10" : undefined}
            transform={b.rot ? `rotate(${b.rot} ${r1(b.cx + b.cw / 2)} ${r1(b.cy + b.ch / 2)})` : undefined}
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              const here = badges.filter((o) => o.cx === b.cx && o.cy === b.cy).map((o) => o.marker.id);
              onSelect(here[(here.indexOf(selected ?? "") + 1) % here.length]);
            }}
          />
        );
      })}

      {/* a roomier target around each badge, drawn under all of them so a badge always wins over its neighbour's halo */}
      {badges.map((b) => (
        <circle
          key={`hit-${b.marker.id}`}
          cx={b.x}
          cy={b.y}
          r={r * 1.5}
          fill="transparent"
          aria-hidden="true"
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(b.marker.id);
          }}
        />
      ))}

      {/* badges */}
      {[...badges]
        .sort((a, b) => Number(a.marker.id === selected) - Number(b.marker.id === selected))
        .map((b) => {
          const m = b.marker;
          const sel = m.id === selected;
          const fill = m.done ? DONE_FILL : KIND_FILL[m.kind];
          const label = labels.get(m.id);
          return (
            <g
              key={m.id}
              role="button"
              tabIndex={0}
              aria-label={`${m.kind === "home" ? "" : `${m.index}. `}${m.boothLabel} ${m.name}${m.bookmark ? ` · ${t.map.bookmark}` : ""}`}
              className="cursor-pointer outline-none"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(m.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(m.id);
                }
              }}
            >
              {b.moved && <line x1={b.cx + b.cw / 2} y1={b.cy + b.ch / 2} x2={b.x} y2={b.y} stroke={fill} strokeWidth={r * 0.18} />}
              {sel && <circle cx={b.x} cy={b.y} r={r * 1.9} fill={fill} fillOpacity={0.25} className="animate-pulse" />}
              {m.bookmark && (
                <circle
                  cx={b.x}
                  cy={b.y}
                  r={(r * (RING_INNER + RING_OUTER)) / 2}
                  fill="none"
                  strokeWidth={r * (RING_OUTER - RING_INNER)}
                  className="stroke-fuchsia-600 dark:stroke-fuchsia-400"
                />
              )}
              <circle cx={b.x} cy={b.y} r={r} fill={fill} stroke="#fff" strokeWidth={sel ? r * 0.3 : r * 0.16} />
              {m.kind === "home" ? (
                <Store x={b.x - r * 0.62} y={b.y - r * 0.62} width={r * 1.24} height={r * 1.24} color="#fff" strokeWidth={2.4} className="pointer-events-none" aria-hidden />
              ) : (
                <text x={b.x} y={b.y + r * 0.38} fontSize={r * 1.05} fontWeight={800} textAnchor="middle" fill="#fff" className="pointer-events-none">
                  {m.done ? "✓" : m.index}
                </text>
              )}
              {m.fresh && <circle cx={b.x + r * 0.74} cy={b.y - r * 0.74} r={r * 0.38} fill="#e11d48" stroke="#fff" strokeWidth={r * 0.12} className="pointer-events-none" />}
              {m.bookmark && (
                <path
                  d={ribbonPath(b.x + r * RIBBON_X, b.y + r * RIBBON_Y, r * RIBBON_W, r * RIBBON_H)}
                  stroke="#fff"
                  strokeWidth={r * 0.12}
                  strokeLinejoin="round"
                  className="pointer-events-none fill-fuchsia-600 dark:fill-fuchsia-500"
                />
              )}
              {label && (
                <text
                  x={label.x}
                  y={label.y + nameSize * 0.36}
                  fontSize={nameSize}
                  fontWeight={700}
                  textAnchor={label.anchor}
                  strokeWidth={nameSize * 0.32}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                  className="pointer-events-none fill-zinc-900 stroke-white dark:fill-white dark:stroke-zinc-900"
                >
                  {m.name}
                </text>
              )}
            </g>
          );
        })}
    </svg>
  );
}
