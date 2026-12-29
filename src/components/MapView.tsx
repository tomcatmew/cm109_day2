"use client";

import { Bookmark, Maximize, Minus, Plus, Store } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { byId } from "@/data/circles";
import { SPACE } from "@/data/exhibitor";
import { RECOMMENDATIONS } from "@/data/recommendations";
import { STOP_COUNT, STOP_NUMBER } from "@/data/route";
import { useT } from "@/i18n";
import { useData } from "@/i18n/data";
import { EAST_ROW, describeSpot, findCell } from "@/lib/halls";
import { useNews } from "@/lib/news";
import { useIsUnread } from "@/lib/seen";
import type { PlanState } from "@/lib/store";
import type { Booth, Circle, HallId } from "@/lib/types";
import { HALL_NAME, HALL_ORDER } from "@/lib/types";
import { boothKey, shikishiAtTable } from "@/lib/util";
import { BoothPanel } from "./BoothPanel";
import type { OpenPhotos } from "./ShikishiGallery";
import { DONE_FILL, HallMap, KIND_FILL, layoutHalls, type Marker } from "./HallMap";
import { BOOKMARK_TEXT, HALL_TONE } from "./bits";

export type MapTab = "east" | HallId;
/** "fit" = whole hall visible; "focus" = close enough to read table numbers. */
export type MapZoom = number | "fit" | "focus";

/** Steps for the + and − buttons. The mouse wheel moves freely between the first and the last. */
const ZOOMS = [1, 1.5, 2, 3, 4, 6];
const MIN_ZOOM = ZOOMS[0];
const MAX_ZOOM = ZOOMS[ZOOMS.length - 1];
const recBooths = new Map(RECOMMENDATIONS.map((r) => [r.id, r.booth]));
/** My own table as a circle participant. It is on the map as a landmark, not as a stop. */
const HOME_ID = "my-table";
const HOME_BOOTH: Booth = { hall: "E7", block: SPACE.island, num: SPACE.table, ab: "a" };
/** Where a circle or a suggestion sits. A table is the same in every language, so this reads the data as written. */
const boothOf = (id: string) => (id === HOME_ID ? HOME_BOOTH : (byId.get(id)?.booth ?? recBooths.get(id)));

/** A point of the drawing (map units) pinned to a spot inside the scroller (px), kept still while the zoom changes. */
interface Pin {
  ux: number;
  uy: number;
  ax: number;
  ay: number;
  /** When it was set; a pin is only good for the zoom change that follows it. */
  at: number;
}

export function MapView({
  tab,
  setTab,
  zoom,
  setZoom,
  selected,
  onSelect,
  planState,
  onImages,
  onPhotos,
}: {
  tab: MapTab;
  setTab: (t: MapTab) => void;
  zoom: MapZoom;
  setZoom: (z: MapZoom) => void;
  selected: string | null;
  onSelect: (id: string | null) => void;
  planState: PlanState;
  onImages: (c: Circle, index: number) => void;
  onPhotos: OpenPhotos;
}) {
  const t = useT();
  const data = useData();
  const news = useNews();
  const isUnread = useIsUnread();
  const [allRecs, setAllRecs] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const scroller = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const halls = useMemo<HallId[]>(() => (tab === "east" ? EAST_ROW : [tab]), [tab]);

  /**
   * Every marker with its number; the map shows the ones in the open hall(s).
   * My circles carry their stop number from the Route tab. Everything else follows on, in booth order.
   */
  const allMarkers = useMemo<Marker[]>(() => {
    const list: Omit<Marker, "index">[] = [];
    const fresh = (id: string) => (news.byId.get(id) ?? []).some((n) => isUnread(n.key));
    for (const c of data.circles) {
      if (!c.booth || (c.status !== "day2" && c.status !== "online")) continue;
      list.push({
        id: c.id,
        booth: c.booth,
        name: c.artist,
        boothLabel: c.boothLabel,
        kind: c.status === "day2" ? "mine" : "uncertain",
        done: !!planState.done[c.id],
        star: !!planState.star[c.id],
        fresh: fresh(c.id),
        // Only a 色紙 handed out at this table: a bookmark left on one that has since moved online says nothing here.
        bookmark: shikishiAtTable(c) && !!planState.bookmark[c.id],
      });
    }
    for (const r of data.recs) {
      // A suggestion whose 色紙 is bookmarked is on the map too, or there would be nothing to flag.
      const bookmark = !!r.shikishi && !!planState.bookmark[r.id];
      if (!allRecs && !planState.added[r.id] && !bookmark && r.id !== selected) continue;
      list.push({
        id: r.id,
        booth: r.booth,
        name: r.artist,
        boothLabel: r.boothLabel,
        kind: "rec",
        done: !!planState.done[r.id],
        star: !!planState.star[r.id],
        fresh: fresh(r.id),
        bookmark,
      });
    }
    list.sort((a, b) => boothKey(a.booth).localeCompare(boothKey(b.booth), "ja"));
    let extra = STOP_COUNT;
    const numbered = list.map((m) => ({ ...m, index: STOP_NUMBER.get(m.id) ?? ++extra })).sort((a, b) => a.index - b.index);
    const home: Marker = { id: HOME_ID, booth: HOME_BOOTH, name: t.map.myTable, boothLabel: SPACE.label, kind: "home", done: false, star: false, fresh: false, bookmark: false, index: 0 };
    return [home, ...numbered];
  }, [data, planState, allRecs, selected, news, isUnread, t]);

  const markers = useMemo(() => allMarkers.filter((m) => halls.includes(m.booth.hall)), [allMarkers, halls]);
  const layout = useMemo(() => layoutHalls(halls), [halls]);

  // Zoom 1 shows the whole drawing inside the box; other values multiply that.
  const fitW = box.w ? Math.min(box.w, box.h * (layout.w / layout.h)) : 0;
  const cellUnits = tab === "W2" ? 88.6 : tab === "E7" ? 78 : 76.4;
  const fitZoom = tab === "east" && box.w > 0 && box.w < 640 ? 2 : 1;
  const focusZoom = ZOOMS.find((z) => (fitW / layout.w) * z * cellUnits >= 22) ?? MAX_ZOOM;
  const z = typeof zoom === "number" ? zoom : zoom === "focus" ? focusZoom : fitZoom;
  const widthPx = fitW * z;
  const pxPerUnit = widthPx / layout.w;

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    // Only re-measure when the width changes, so mobile toolbars sliding in and out do not resize the map.
    const ro = new ResizeObserver(() => setBox((p) => (p.w === el.clientWidth ? p : { w: el.clientWidth, h: Math.round(window.innerHeight * 0.72) })));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /** What is drawn right now, so pointer handlers can turn screen positions into map positions. */
  const shown = useRef({ scale: 0, width: 0, tab, z });
  const pinned = useRef<Pin | null>(null);
  /** Zoom the wheel is heading for; it can be a step ahead of what is drawn while the wheel keeps turning. */
  const target = useRef(z);
  /** Who the wheel movement in progress belongs to: the map (zoom) or the page (scroll). */
  const wheel = useRef<{ who: "map" | "page"; at: number }>({ who: "page", at: -1e9 });

  /** Remember which map point sits at (ax, ay) inside the scroller — the middle of the view by default. */
  const pin = useCallback((ax?: number, ay?: number) => {
    const el = scroller.current;
    const s = shown.current;
    if (!el || !s.scale) return;
    const x = ax ?? el.clientWidth / 2;
    const y = ay ?? el.clientHeight / 2;
    const pad = Math.max(0, (el.clientWidth - s.width) / 2);
    pinned.current = { ux: (el.scrollLeft + x - pad) / s.scale, uy: (el.scrollTop + y) / s.scale, ax: x, ay: y, at: performance.now() };
  }, []);

  // After a zoom change, put the pinned point back where it was; start a new hall from a sensible corner.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el || !pxPerUnit) return;
    const was = shown.current;
    if (was.scale && was.tab === tab) {
      if (was.scale !== pxPerUnit) {
        const p = pinned.current && performance.now() - pinned.current.at < 400 ? pinned.current : null;
        if (p) {
          const pad = Math.max(0, (el.clientWidth - widthPx) / 2);
          el.scrollLeft = p.ux * pxPerUnit + pad - p.ax;
          el.scrollTop = p.uy * pxPerUnit - p.ay;
        } else {
          // Nothing pinned (the window was resized, say): keep the middle of the view in place.
          const k = pxPerUnit / was.scale;
          el.scrollLeft = (el.scrollLeft + el.clientWidth / 2) * k - el.clientWidth / 2;
          el.scrollTop = (el.scrollTop + el.clientHeight / 2) * k - el.clientHeight / 2;
        }
      }
    } else if (tab === "east") {
      // Most of the list is in 東1, which is the right-hand hall.
      el.scrollTo(el.scrollWidth, 0);
    } else {
      el.scrollTo(0, 0);
    }
    shown.current = { scale: pxPerUnit, width: widthPx, tab, z };
  }, [pxPerUnit, widthPx, tab, z]);

  // Mouse wheel (or a trackpad pinch) zooms around the pointer.
  // One turn of the wheel (events less than 300 ms apart) belongs to whatever it started on: begun over the map it zooms,
  // begun elsewhere it keeps scrolling the page even when the map slides under the pointer. With the map fully zoomed out,
  // rolling down scrolls the page as usual. Listening on the window, non-passively, is what lets one turn be kept whole.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const inside = e.target instanceof Node && el.contains(e.target);
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
      const fresh = e.timeStamp - wheel.current.at > 300;
      let who = wheel.current.who;
      if (fresh || e.ctrlKey) {
        const wanted = e.ctrlKey || dy < 0 || (fresh ? shown.current.z : target.current) > MIN_ZOOM;
        who = inside && dy !== 0 && shown.current.scale > 0 && wanted ? "map" : "page";
      }
      wheel.current = { who, at: e.timeStamp };
      if (who === "page") return;
      e.preventDefault();
      if (!dy) return;

      // A new turn starts from what is on screen (the buttons may have changed it since the last one).
      if (fresh) target.current = shown.current.z;
      let step = -dy * (e.ctrlKey ? 0.012 : 0.0022);
      // One slow click of a wheel can report only a few pixels; make the first movement of every turn count.
      if (fresh && !e.ctrlKey) step = Math.sign(step) * Math.max(Math.abs(step), 0.1);
      step = Math.max(-0.45, Math.min(0.45, step));
      const from = target.current;
      let to = Math.round(from * Math.exp(step) * 1000) / 1000;
      // Land exactly on the ends instead of stopping a hair short of them.
      if (to < MIN_ZOOM * 1.015) to = MIN_ZOOM;
      if (to > MAX_ZOOM / 1.015) to = MAX_ZOOM;
      if (to === from) return;

      const r = el.getBoundingClientRect();
      pin(
        Math.min(el.clientWidth, Math.max(0, e.clientX - r.left - el.clientLeft)),
        Math.min(el.clientHeight, Math.max(0, e.clientY - r.top - el.clientTop)),
      );
      target.current = to;
      setZoom(to);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [pin, setZoom]);

  // Bring a newly selected table to the middle of the view.
  const centred = useRef("");
  useEffect(() => {
    const el = scroller.current;
    if (!el || !pxPerUnit) return;
    const key = `${tab}:${selected ?? ""}`;
    if (centred.current === key) return;
    centred.current = key;
    const booth = selected ? boothOf(selected) : undefined;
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

  // Picking a table opens its details under the map. Move the page just enough to show them, without pushing the table itself under the header.
  const revealed = useRef(selected);
  useEffect(() => {
    if (revealed.current === selected) return;
    revealed.current = selected;
    const el = panel.current;
    const sc = scroller.current;
    if (!selected || !el || !sc) return;
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top;
    const want = vh * 0.58;
    let by = top > want || top < 64 ? top - want : 0;

    // Where the table will be on screen once the map has finished centring on it.
    const booth = boothOf(selected);
    const off = booth && layout.placed.find((p) => p.hall === booth.hall);
    const cell = booth && findCell(booth);
    if (off && cell && pxPerUnit) {
      const cy = (cell.y + cell.h / 2 + off.oy) * pxPerUnit;
      const settled = Math.min(Math.max(0, cy - sc.clientHeight / 2), Math.max(0, sc.scrollHeight - sc.clientHeight));
      const tableY = sc.getBoundingClientRect().top + cy - settled;
      if (tableY - by < 72) by = tableY - 72;
    }
    // Whatever happens, leave a useful slice of the details in view.
    if (top - by > vh * 0.8) by = top - vh * 0.8;
    if (Math.abs(by) < 4) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: by, behavior: calm ? "auto" : "smooth" });
  }, [selected, layout, pxPerUnit]);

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

  const selCircle = selected ? data.byId.get(selected) : undefined;
  const selRec = selected ? data.recById.get(selected) : undefined;
  const selMarker = allMarkers.find((m) => m.id === selected);
  /** Circles marked in a hall. My own table is a landmark there, not one of them. */
  const count = (h: HallId) => allMarkers.filter((m) => m.booth.hall === h && m.kind !== "home").length;
  const single = tab !== "east";
  const close = useCallback(() => onSelect(null), [onSelect]);
  const switchTab = (next: MapTab) => {
    setTab(next);
    setZoom("fit");
    // A selection that is not in the hall being opened would leave its details under the wrong map.
    const hall = selMarker?.booth.hall;
    if (hall && next !== "east" && next !== hall) onSelect(null);
  };
  /** Zoom from a button: the middle of the view stays put. */
  const zoomTo = (next: MapZoom | undefined) => {
    if (next === undefined) return;
    pin();
    setZoom(next);
  };
  const stepIn = ZOOMS.find((v) => v > z + 0.01);
  const stepOut = [...ZOOMS].reverse().find((v) => v < z - 0.01);
  const pannable = widthPx > box.w + 1 || (box.h > 0 && widthPx * (layout.h / layout.w) > box.h + 1);

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pt-4 sm:px-4">
      <div className="no-scrollbar -mx-3 mb-2 flex gap-1.5 overflow-x-auto px-3 sm:mx-0 sm:px-0">
        <button type="button" onClick={() => switchTab("east")} className={`chip shrink-0 ${tab === "east" ? "chip-on" : "chip-off"}`}>
          東1–3<span className="hidden sm:inline">{t.map.overview}</span>
        </button>
        {HALL_ORDER.map((h) => (
          <button key={h} type="button" onClick={() => switchTab(h)} className={`chip shrink-0 ${tab === h ? "chip-on" : "chip-off"}`}>
            <span className={`size-2 rounded-full ${tab === h ? "bg-white" : HALL_TONE[h]}`} />
            {HALL_NAME[h]}
            <span className="opacity-70">{count(h)}</span>
          </button>
        ))}
      </div>

      <div className="mb-2 flex items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          <input type="checkbox" className="size-4 accent-sky-500" checked={allRecs} onChange={(e) => setAllRecs(e.target.checked)} />
          {t.map.allRecs}
        </label>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            className="btn-ghost !px-2.5 !py-1.5"
            onClick={() => zoomTo("fit")}
            disabled={Math.abs(z - fitZoom) < 0.005}
            aria-label={t.map.fit}
            title={t.map.fit}
          >
            <Maximize className="size-4" />
          </button>
          <button type="button" className="btn-ghost !px-2.5 !py-1.5" onClick={() => zoomTo(stepOut)} disabled={stepOut === undefined} aria-label={t.map.zoomOut}>
            <Minus className="size-4" />
          </button>
          <span className="w-9 text-center text-xs font-semibold tabular-nums text-zinc-500">{Math.round(z * 10) / 10}×</span>
          <button type="button" className="btn-ghost !px-2.5 !py-1.5" onClick={() => zoomTo(stepIn)} disabled={stepIn === undefined} aria-label={t.map.zoomIn}>
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className={single ? "lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-4" : ""}>
        <div className="min-w-0">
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
              onClick={close}
            >
              <HallMap halls={halls} markers={markers} selected={selected} onSelect={onSelect} pxPerUnit={pxPerUnit} widthPx={widthPx} />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-zinc-200/80 px-3 py-2 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-300">
              <Legend color="#f97316" label={t.map.mine} />
              <Legend color="#0ea5e9" label={t.map.suggested} />
              <Legend color="#10b981" label={t.map.done} />
              <Legend color="#a1a1aa" label={t.map.uncertain} dashed />
              {markers.some((m) => m.kind === "home") && <Legend color={KIND_FILL.home} label={t.map.myTable} />}
              <span className="inline-flex items-center gap-1">
                <Bookmark className={`size-3.5 ${BOOKMARK_TEXT}`} fill="currentColor" aria-hidden />
                {t.map.bookmark}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-rose-600" />
                {t.news.legend}
              </span>
            </div>
          </div>

          {/* Details of the picked table, right under the map. */}
          <div ref={panel}>
            {selMarker && (selCircle || selRec) && (
              <div className="mt-3">
                <BoothPanel key={selMarker.id} circle={selCircle} rec={selRec} planState={planState} onClose={close} onImages={onImages} onPhotos={onPhotos} />
              </div>
            )}
            {selMarker?.kind === "home" && (
              <section className="card-surface animate-fade-up mt-3 flex items-center gap-3 border-indigo-300 p-3 shadow-md dark:border-indigo-400/40">
                <Store className="size-5 shrink-0 text-indigo-600 dark:text-indigo-300" aria-hidden />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-semibold">
                    {t.map.myTable} · {SPACE.label}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{describeSpot(HOME_BOOTH, t)}</p>
                </div>
                <a href="#exhibit" className="btn-primary !py-1.5">
                  {t.map.myTableOpen}
                </a>
              </section>
            )}
          </div>

          <p className="mt-2 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
            {tab === "east" ? t.map.helpEast : tab === "W2" ? t.map.helpWest : tab === "E7" ? t.map.helpE7 : t.map.helpHall}
            {t.map.help}
            {tab === "east" ? t.map.helpOpenHall : ""}
          </p>
        </div>

        <div className={`mt-4 grid gap-4 ${single ? "lg:sticky lg:top-[68px] lg:mt-0 lg:max-h-[calc(100dvh-84px)] lg:overflow-y-auto" : "md:grid-cols-3"}`}>
          {halls
            .slice()
            .sort((a, b) => HALL_ORDER.indexOf(a) - HALL_ORDER.indexOf(b))
            .map((h) => {
              const list = markers.filter((m) => m.booth.hall === h);
              const circles = list.filter((m) => m.kind !== "home").length;
              return (
                <section key={h} className="card-surface p-3">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-bold">
                    <span className={`size-2.5 rounded-full ${HALL_TONE[h]}`} />
                    {HALL_NAME[h]}
                    <span className="font-normal text-zinc-500">{t.map.count(circles)}</span>
                  </h3>
                  {circles === 0 && <p className="text-sm text-zinc-500">{t.map.empty}</p>}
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
                            style={{ background: m.done ? DONE_FILL : KIND_FILL[m.kind] }}
                          >
                            {m.kind === "home" ? <Store className="size-3.5" aria-hidden /> : m.done ? "✓" : m.index}
                          </span>
                          <span className="w-[5.5rem] shrink-0 font-semibold tabular-nums">{m.boothLabel.replace(/^東\d |^西\d /, "").replace(/\s*[(（][^)）]*[)）]$/, "")}</span>
                          <span className={`min-w-0 flex-1 truncate ${m.done ? "text-zinc-400 line-through" : ""}`}>{m.name}</span>
                          {m.fresh && <span className="size-2 shrink-0 rounded-full bg-rose-600" aria-label={t.news.legend} />}
                          {m.bookmark && <Bookmark className={`size-4 shrink-0 ${BOOKMARK_TEXT}`} fill="currentColor" role="img" aria-label={t.map.bookmark} />}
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
      <p className="mt-4 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{data.mapCredit}</p>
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
