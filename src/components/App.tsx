"use client";

import { LayoutGrid, Map as MapIcon, Palette, Route as RouteIcon, Sparkles } from "lucide-react";
import { useCallback, useState } from "react";
import { CIRCLES, byId } from "@/data/circles";
import { EVENT, OFFICIAL_LINKS } from "@/data/event";
import { RECOMMENDATIONS } from "@/data/recommendations";
import { plan, usePlan } from "@/lib/store";
import type { Circle } from "@/lib/types";
import { useHash } from "@/lib/useMounted";
import { CircleDetail } from "./CircleDetail";
import { CirclesView } from "./CirclesView";
import { Lightbox, type LightboxState } from "./Lightbox";
import { MapView, type MapTab, type MapZoom } from "./MapView";
import { RecsView } from "./RecsView";
import { RouteView } from "./RouteView";
import { ShikishiView } from "./ShikishiView";
import { Ext, ThemeToggle } from "./bits";

const VIEWS = [
  { id: "circles", label: "Circles", icon: LayoutGrid },
  { id: "route", label: "Route", icon: RouteIcon },
  { id: "shikishi", label: "色紙", icon: Palette },
  { id: "map", label: "Map", icon: MapIcon },
  { id: "similar", label: "Similar", icon: Sparkles },
] as const;

type View = (typeof VIEWS)[number]["id"];

const isView = (v: string): v is View => VIEWS.some((x) => x.id === v);

export function App() {
  const hash = useHash();
  const view: View = isView(hash) ? hash : "circles";
  const planState = usePlan();

  const [openId, setOpenId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [mapTab, setMapTab] = useState<MapTab>("east");
  const [mapZoom, setMapZoom] = useState<MapZoom>("fit");
  const [mapSel, setMapSel] = useState<string | null>(null);

  const go = useCallback((v: View) => {
    window.location.hash = v;
    window.scrollTo({ top: 0 });
  }, []);

  const showOnMap = useCallback(
    (id: string) => {
      const booth = byId.get(id)?.booth ?? RECOMMENDATIONS.find((r) => r.id === id)?.booth;
      if (!booth) return;
      setMapTab(booth.hall);
      setMapZoom("focus");
      setMapSel(id);
      setOpenId(null);
      go("map");
    },
    [go],
  );

  const openImages = useCallback((c: Circle, index: number) => {
    setLightbox({ title: `${c.artist} — ${c.boothLabel}`, images: c.images, index });
  }, []);

  const closeDetail = useCallback(() => setOpenId(null), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const setLightboxIndex = useCallback((i: number) => setLightbox((s) => (s ? { ...s, index: i } : s)), []);

  const open = openId ? byId.get(openId) : undefined;
  const day2 = CIRCLES.filter((c) => c.status === "day2").length;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[var(--bg)]/90 backdrop-blur dark:border-white/10">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center gap-3 px-3 sm:px-4">
          <button type="button" onClick={() => go("circles")} className="flex items-center gap-2 text-left">
            <span className="grid size-8 place-items-center rounded-xl bg-brand-500 text-sm font-black text-white shadow-sm shadow-brand-500/30">C</span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight">C109 Day 2</span>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                {EVENT.dateLabel} · {day2} circles
              </span>
            </span>
          </button>
          <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Sections">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => go(v.id)}
                aria-current={view === v.id ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold transition ${
                  view === v.id ? "bg-brand-500 text-white shadow-sm shadow-brand-500/30" : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10"
                }`}
              >
                <v.icon className="size-4" />
                {v.label}
              </button>
            ))}
          </nav>
          <div className="ml-auto md:ml-1">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24 md:pb-10">
        {view === "circles" && (
          <CirclesView planState={planState} onOpen={setOpenId} onMap={showOnMap} onImages={openImages} onShikishi={() => go("shikishi")} />
        )}
        {view === "route" && <RouteView planState={planState} onOpen={setOpenId} onMap={showOnMap} />}
        {view === "shikishi" && <ShikishiView planState={planState} onOpen={setOpenId} onMap={showOnMap} />}
        {view === "map" && (
          <MapView
            tab={mapTab}
            setTab={setMapTab}
            zoom={mapZoom}
            setZoom={setMapZoom}
            selected={mapSel}
            onSelect={setMapSel}
            planState={planState}
            onImages={openImages}
          />
        )}
        {view === "similar" && <RecsView planState={planState} onMap={showOnMap} />}

        <footer className="mx-auto mt-10 max-w-6xl px-3 text-xs leading-relaxed text-zinc-500 sm:px-4 dark:text-zinc-400">
          <div className="border-t border-zinc-200/80 pt-4 dark:border-white/10">
            <p>
              A personal planner, not an official Comic Market page. Booths, prices and 色紙 rules were read from each artist&apos;s own X posts on 28–29 Dec 2026
              and can change — the linked post is always the authority. お品書き images are loaded from X and belong to their artists.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {OFFICIAL_LINKS.map((l) => (
                <Ext key={l.url} href={l.url} className="font-semibold text-zinc-600 underline underline-offset-2 hover:text-brand-600 dark:text-zinc-300">
                  {l.label}
                </Ext>
              ))}
            </p>
            <p className="mt-2">
              Stars, check marks and memos are saved in this browser only.{" "}
              <button
                type="button"
                className="font-semibold underline underline-offset-2 hover:text-rose-600"
                onClick={() => {
                  if (window.confirm("Clear all stars, check marks, memos and added suggestions on this device?")) plan.reset();
                }}
              >
                Reset my checklist
              </button>
            </p>
          </div>
        </footer>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200/80 bg-[var(--bg)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-white/10" aria-label="Sections">
        <div className="grid grid-cols-5">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => go(v.id)}
              aria-current={view === v.id ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${view === v.id ? "text-brand-600 dark:text-brand-400" : "text-zinc-500 dark:text-zinc-400"}`}
            >
              <v.icon className="size-5" />
              {v.label}
            </button>
          ))}
        </div>
      </nav>

      {open && <CircleDetail key={open.id} c={open} planState={planState} onClose={closeDetail} onMap={showOnMap} onImages={openImages} />}
      {lightbox && <Lightbox state={lightbox} onClose={closeLightbox} onIndex={setLightboxIndex} />}
    </>
  );
}
