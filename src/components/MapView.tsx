"use client";

import { ExternalLink, Maximize, Minus, Plus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CIRCLES, byId } from "@/data/circles";
import { MAP_CREDIT } from "@/data/event";
import { RECOMMENDATIONS } from "@/data/recommendations";
import { EAST_ROW, describeSpot, findCell } from "@/lib/halls";
import { plan, type PlanState } from "@/lib/store";
import type { HallId } from "@/lib/types";
import { HALL_NAME, HALL_ORDER } from "@/lib/types";
import { SHIKISHI_LABEL, SHIKISHI_TONE, boothKey } from "@/lib/util";
import { HallMap, layoutHalls, type Marker } from "./HallMap";
import { BoothBadge, DoneButton, Ext, HALL_TONE, StarButton } from "./bits";

export type MapTab = "east" | HallId;
/** "fit" = whole hall visible; "focus" = close enough to read table numbers. */
export type MapZoom = number | "fit" | "focus";

const ZOOMS = [1, 1.5, 2, 3, 4, 6];
const recById = new Map(RECOMMENDATIONS.map((r) => [r.id, r]));

export function MapView({
  tab,
  setTab,
  zoom,
  setZoom,
  selected,
  onSelect,
  planState,
  onOpenCircle,
}: {
  tab: MapTab;
  setTab: (t: MapTab) => void;
  zoom: MapZoom;
  setZoom: (z: MapZoom) => void;
  selected: string | null;
  onSelect: (id: string | null) => void;
  planState: PlanState;
  onOpenCircle: (id: string) => void;
}) {
  const [allRecs, setAllRecs] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const scroller = useRef<HTMLDivElement>(null);

  const halls = useMemo<HallId[]>(() => (tab === "east" ? EAST_ROW : [tab]), [tab]);

  /** Every marker with a stable number; the map shows the ones in the open hall(s). */
  const allMarkers = useMemo<Marker[]>(() => {
    const list: Omit<Marker, "index">[] = [];
    for (const c of CIRCLES) {
      if (!c.booth || (c.status !== "day2" && c.status !== "online")) continue;
      list.push({
        id: c.id,
        booth: c.booth,
        name: c.artist,
        boothLabel: c.boothLabel,
        kind: c.status === "day2" ? "mine" : "uncertain",
        done: !!planState.done[c.id],
        star: !!planState.star[c.id],
      });
    }
    for (const r of RECOMMENDATIONS) {
      if (!allRecs && !planState.added[r.id] && r.id !== selected) continue;
      list.push({
        id: r.id,
        booth: r.booth,
        name: r.artist,
        boothLabel: r.boothLabel,
        kind: "rec",
        done: !!planState.done[r.id],
        star: !!planState.star[r.id],
      });
    }
    list.sort((a, b) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja"));
    return list.map((m, i) => ({ ...m, index: i + 1 }));
  }, [planState, allRecs, selected]);

  const markers = useMemo(() => allMarkers.filter((m) => halls.includes(m.booth.hall)), [allMarkers, halls]);
  const layout = useMemo(() => layoutHalls(halls), [halls]);

  // Zoom 1 shows the whole drawing inside the box; other steps multiply that.
  const fitW = box.w ? Math.min(box.w, box.h * (layout.w / layout.h)) : 0;
  const cellUnits = tab === "W2" ? 88.6 : 76.4;
  const fitZoom = tab === "east" && box.w > 0 && box.w < 640 ? 2 : 1;
  const focusZoom = ZOOMS.find((z) => (fitW / layout.w) * z * cellUnits >= 22) ?? ZOOMS[ZOOMS.length - 1];
  const z = typeof zoom === "number" ? zoom : zoom === "focus" ? focusZoom : fitZoom;
  const widthPx = fitW * z;
  const pxPerUnit = widthPx / layout.w;
  const zi = ZOOMS.indexOf(z);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    // Only re-measure when the width changes, so mobile toolbars sliding in and out do not resize the map.
    const ro = new ResizeObserver(() => setBox((p) => (p.w === el.clientWidth ? p : { w: el.clientWidth, h: Math.round(window.innerHeight * 0.72) })));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keep the middle of the view in place when the zoom changes; start a new hall from a sensible corner.
  const prev = useRef({ scale: 0, tab });
  useEffect(() => {
    const el = scroller.current;
    if (!el || !pxPerUnit) return;
    const p = prev.current;
    if (p.scale && p.tab === tab) {
      if (p.scale !== pxPerUnit) {
        const k = pxPerUnit / p.scale;
        el.scrollLeft = (el.scrollLeft + el.clientWidth / 2) * k - el.clientWidth / 2;
        el.scrollTop = (el.scrollTop + el.clientHeight / 2) * k - el.clientHeight / 2;
      }
    } else if (tab === "east") {
      // Most of the list is in 東1, which is the right-hand hall.
      el.scrollTo(el.scrollWidth, 0);
    } else {
      el.scrollTo(0, 0);
    }
    prev.current = { scale: pxPerUnit, tab };
  }, [pxPerUnit, tab]);

  // Bring a newly selected table to the middle of the view.
  const centred = useRef("");
  useEffect(() => {
    const el = scroller.current;
    if (!el || !pxPerUnit) return;
    const key = `${tab}:${selected ?? ""}`;
    if (centred.current === key) return;
    centred.current = key;
    const booth = selected ? (byId.get(selected)?.booth ?? recById.get(selected)?.booth) : undefined;
    const off = booth && layout.placed.find((p) => p.hall === booth.hall);
    const cell = booth && findCell(booth);
    if (!off || !cell) return;
    const pad = (el.clientWidth - Math.min(el.clientWidth, widthPx)) / 2;
    el.scrollTo({
      left: Math.max(0, pad + (cell.x + cell.w / 2 + off.ox) * pxPerUnit - el.clientWidth / 2),
      top: Math.max(0, (cell.y + cell.h / 2 + off.oy) * pxPerUnit - el.clientHeight / 2),
      behavior: "smooth",
    });
  }, [selected, tab, layout, pxPerUnit, widthPx]);

  // Drag to pan with a mouse (touch screens scroll natively).
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swallowClick.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    e.currentTarget.scrollLeft = d.left - dx;
    e.currentTarget.scrollTop = d.top - dy;
  };
  const onPointerUp = () => {
    if (drag.current?.moved) swallowClick.current = true;
    drag.current = null;
  };

  const selCircle = selected ? byId.get(selected) : undefined;
  const selRec = selected ? recById.get(selected) : undefined;
  const selMarker = allMarkers.find((m) => m.id === selected);
  const count = (h: HallId) => allMarkers.filter((m) => m.booth.hall === h).length;
  const single = tab !== "east";
  const switchTab = (t: MapTab) => {
    setTab(t);
    setZoom("fit");
    // A selection that is not in the hall being opened would leave a stray info card.
    const hall = selMarker?.booth.hall;
    if (hall && t !== "east" && t !== hall) onSelect(null);
  };
  const pannable = widthPx > box.w + 1 || (box.h > 0 && widthPx * (layout.h / layout.w) > box.h + 1);

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pt-4 sm:px-4">
      <div className="no-scrollbar -mx-3 mb-2 flex gap-1.5 overflow-x-auto px-3 sm:mx-0 sm:px-0">
        <button
          type="button"
          onClick={() => switchTab("east")}
          className={`chip shrink-0 ${tab === "east" ? "chip-on" : "chip-off"}`}
        >
          東1–3<span className="hidden sm:inline"> overview</span>
        </button>
        {HALL_ORDER.map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => switchTab(h)}
            className={`chip shrink-0 ${tab === h ? "chip-on" : "chip-off"}`}
          >
            <span className={`size-2 rounded-full ${tab === h ? "bg-white" : HALL_TONE[h]}`} />
            {HALL_NAME[h]}
            <span className="opacity-70">{count(h)}</span>
          </button>
        ))}
      </div>

      <div className="mb-2 flex items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          <input type="checkbox" className="size-4 accent-sky-500" checked={allRecs} onChange={(e) => setAllRecs(e.target.checked)} />
          Show all suggestions
        </label>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" className="btn-ghost !px-2.5 !py-1.5" onClick={() => setZoom("fit")} disabled={z === fitZoom} aria-label="Fit the whole map" title="Fit the whole map">
            <Maximize className="size-4" />
          </button>
          <button type="button" className="btn-ghost !px-2.5 !py-1.5" onClick={() => setZoom(ZOOMS[Math.max(0, zi - 1)])} disabled={zi <= 0} aria-label="Zoom out">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-xs font-semibold tabular-nums text-zinc-500">{z}×</span>
          <button
            type="button"
            className="btn-ghost !px-2.5 !py-1.5"
            onClick={() => setZoom(ZOOMS[Math.min(ZOOMS.length - 1, zi + 1)])}
            disabled={zi >= ZOOMS.length - 1}
            aria-label="Zoom in"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className={single ? "lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-4" : ""}>
        <div>
          <div className="card-surface overflow-hidden">
            <div
              ref={scroller}
              className={`max-h-[72dvh] overflow-auto ${pannable ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={box.h ? { maxHeight: box.h } : undefined}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onClickCapture={(e) => {
                if (swallowClick.current) {
                  swallowClick.current = false;
                  e.stopPropagation();
                }
              }}
              onClick={() => onSelect(null)}
            >
              <HallMap
                halls={halls}
                markers={markers}
                selected={selected}
                onSelect={onSelect}
                onHall={tab === "east" ? switchTab : undefined}
                pxPerUnit={pxPerUnit}
                widthPx={widthPx}
              />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-300">
            <Legend color="#f97316" label="My circles" />
            <Legend color="#0ea5e9" label="Suggested" />
            <Legend color="#10b981" label="Done" />
            <Legend color="#a1a1aa" label="Uncertain" dashed />
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
            {tab === "east"
              ? "東3 · 東2 · 東1 stand side by side in this order, with the outer shutter wall at the top and the Galleria (entrances) at the bottom. Tap a hall to open it, tap a number for details."
              : tab === "W2"
                ? "西2 wraps around the Atrium (lower left on this drawing). The 「き」 island is not used on Day 2. Press + to read table numbers; each box is one table (a and b share it)."
                : "Outer shutter wall at the top, Galleria side at the bottom. Press + to read table numbers; each box is one table (a and b share it)."}
          </p>
        </div>

        {/* "contents" keeps the info card sticky across the map; on wide screens it becomes the side column. */}
        <div className={single ? "contents lg:block" : "contents"}>
          {selMarker && (selCircle || selRec) && (
            <div className={`sticky bottom-20 z-20 mt-3 md:bottom-4 ${single ? "lg:static lg:mt-0 lg:mb-3" : ""}`}>
              <div className="card-surface border-brand-300 !bg-white p-3 shadow-lg dark:border-brand-500/40 dark:!bg-zinc-900">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <BoothBadge hall={selMarker.booth.hall} label={selMarker.boothLabel} muted={selMarker.kind === "uncertain"} />
                      <span className="text-sm font-bold">{selMarker.name}</span>
                      {(selCircle?.circle ?? selRec?.circle) && <span className="text-xs text-zinc-500">{selCircle?.circle ?? selRec?.circle}</span>}
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{describeSpot(selMarker.booth)}</p>
                    <p className="mt-1 text-sm leading-snug">{selCircle ? selCircle.summary : selRec?.what}</p>
                    {selCircle?.shikishi && (
                      <p className="mt-1.5">
                        <span className={`chip ${SHIKISHI_TONE[selCircle.shikishi.mode]}`}>色紙 · {SHIKISHI_LABEL[selCircle.shikishi.mode]}</span>
                      </p>
                    )}
                    {selRec && <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">Why: {selRec.why}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelect(null)}
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10"
                    aria-label="Close"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <StarButton size="sm" on={!!planState.star[selMarker.id]} onClick={() => plan.toggleStar(selMarker.id)} />
                  <DoneButton size="sm" on={!!planState.done[selMarker.id]} onClick={() => plan.toggleDone(selMarker.id)} />
                  {selCircle && (
                    <button type="button" className="btn-primary !py-1.5" onClick={() => onOpenCircle(selCircle.id)}>
                      Details
                    </button>
                  )}
                  {selRec && (
                    <>
                      <button type="button" className="btn-ghost !py-1.5" onClick={() => plan.toggleAdded(selRec.id)}>
                        {planState.added[selRec.id] ? "Remove from my map" : "Keep on my map"}
                      </button>
                      <Ext href={selRec.source.url} className="btn-ghost !py-1.5">
                        Post <ExternalLink className="size-3.5" />
                      </Ext>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className={`mt-4 grid gap-4 ${single ? "lg:mt-0" : "md:grid-cols-3"}`}>
            {halls
              .slice()
              .sort((a, b) => HALL_ORDER.indexOf(a) - HALL_ORDER.indexOf(b))
              .map((h) => {
                const list = markers.filter((m) => m.booth.hall === h);
                return (
                  <section key={h} className="card-surface p-3">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold">
                      <span className={`size-2.5 rounded-full ${HALL_TONE[h]}`} />
                      {HALL_NAME[h]}
                      <span className="font-normal text-zinc-500">{list.length} stops</span>
                    </h3>
                    {list.length === 0 && <p className="text-sm text-zinc-500">Nothing marked in this hall.</p>}
                    <ol className="space-y-1">
                      {list.map((m) => (
                        <li key={m.id}>
                          <button
                            type="button"
                            onClick={() => onSelect(m.id)}
                            className={`flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-sm transition hover:bg-zinc-100 dark:hover:bg-white/10 ${
                              selected === m.id ? "bg-brand-50 ring-1 ring-brand-300 dark:bg-brand-500/15 dark:ring-brand-500/40" : ""
                            }`}
                          >
                            <span
                              className="grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
                              style={{ background: m.done ? "#10b981" : m.kind === "mine" ? "#f97316" : m.kind === "rec" ? "#0ea5e9" : "#a1a1aa" }}
                            >
                              {m.done ? "✓" : m.index}
                            </span>
                            <span className="w-[5.5rem] shrink-0 font-semibold tabular-nums">{m.boothLabel.replace(/^東\d |^西\d /, "").replace(" (planned)", "")}</span>
                            <span className={`min-w-0 flex-1 truncate ${m.done ? "text-zinc-400 line-through" : ""}`}>{m.name}</span>
                            {m.star && <span className="text-amber-500">★</span>}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </section>
                );
              })}
          </div>
        </div>
      </div>
      <p className="mt-4 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{MAP_CREDIT}</p>
    </div>
  );
}

function Legend({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="size-3 rounded-sm" style={{ background: dashed ? "transparent" : color, border: `2px ${dashed ? "dashed" : "solid"} ${color}` }} />
      {label}
    </span>
  );
}
