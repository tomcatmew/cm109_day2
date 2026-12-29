"use client";

import { LayoutGrid, Map as MapIcon, Palette, Route as RouteIcon, Sparkles, Store } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useT } from "@/i18n";
import { useData } from "@/i18n/data";
import { HTML_LANG, storedLang, useLang } from "@/lib/lang";
import { plan, usePlan } from "@/lib/store";
import type { Circle } from "@/lib/types";
import { useHash } from "@/lib/useMounted";
import { CircleDetail } from "./CircleDetail";
import { CirclesView } from "./CirclesView";
import { ExhibitorView } from "./ExhibitorView";
import { Lightbox, type LightboxState } from "./Lightbox";
import { MapView, type MapTab, type MapZoom } from "./MapView";
import { NewsBar } from "./News";
import { RecsView } from "./RecsView";
import { RouteView } from "./RouteView";
import { ShikishiView } from "./ShikishiView";
import { Ext, LangToggle, ThemeToggle } from "./bits";

/** The tabs. Their names are in the message catalogs, under `nav`. */
const VIEWS = [
  { id: "circles", icon: LayoutGrid },
  { id: "route", icon: RouteIcon },
  { id: "shikishi", icon: Palette },
  { id: "map", icon: MapIcon },
  { id: "similar", icon: Sparkles },
  { id: "exhibit", icon: Store },
] as const;

type View = (typeof VIEWS)[number]["id"];

const isView = (v: string): v is View => VIEWS.some((x) => x.id === v);

export function App() {
  const hash = useHash();
  const view: View = isView(hash) ? hash : "circles";
  const planState = usePlan();
  const lang = useLang();
  const t = useT();
  const data = useData();

  // The server always sends Chinese. Once the text on screen is in the visitor's language, say so
  // on <html> and in the tab title, and show the page if the boot script was holding it back.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = HTML_LANG[lang];
    if (lang === storedLang()) root.classList.remove("lang-wait");
    // Next.js puts back the <title> it rendered on the server (the Chinese one) when its metadata
    // settles after hydration, so the title is written again whenever something else changes it.
    const title = t.meta.title;
    const keep = () => {
      if (document.title !== title) document.title = title;
    };
    keep();
    const watcher = new MutationObserver(keep);
    watcher.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watcher.disconnect();
  }, [lang, t]);

  const [openId, setOpenId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [mapTab, setMapTab] = useState<MapTab>("east");
  const [mapZoom, setMapZoom] = useState<MapZoom>("fit");
  const [mapSel, setMapSel] = useState<string | null>(null);

  const go = useCallback((v: View) => {
    window.location.hash = v;
    window.scrollTo({ top: 0 });
  }, []);

  /** Go to the list of updates, which is near the top of the Circles tab. */
  const showNews = useCallback(() => {
    window.location.hash = "circles";
    // The tab changes on the hash event, so the list is not on screen yet.
    window.setTimeout(() => document.getElementById("news")?.scrollIntoView({ block: "start" }), 80);
  }, []);

  const showOnMap = useCallback(
    (id: string) => {
      const booth = data.byId.get(id)?.booth ?? data.recById.get(id)?.booth;
      if (!booth) return;
      setMapTab(booth.hall);
      setMapZoom("focus");
      setMapSel(id);
      setOpenId(null);
      go("map");
    },
    [go, data],
  );

  const openImages = useCallback((c: Circle, index: number) => {
    setLightbox({ title: `${c.artist} — ${c.boothLabel}`, images: c.images, index });
  }, []);

  /** Photos that do not belong to a circle's own picture strip: the 色紙 photos, on their tab and under the map. */
  const openPhotos = useCallback((title: string, images: LightboxState["images"], index: number) => {
    setLightbox({ title, images, index });
  }, []);

  const closeDetail = useCallback(() => setOpenId(null), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const setLightboxIndex = useCallback((i: number) => setLightbox((s) => (s ? { ...s, index: i } : s)), []);

  const open = openId ? data.byId.get(openId) : undefined;
  const day2 = data.circles.filter((c) => c.status === "day2").length;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-[var(--bg)]/90 backdrop-blur dark:border-white/10">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center gap-3 px-3 sm:px-4">
          <button type="button" onClick={() => go("circles")} className="flex items-center gap-2 text-left">
            <span className="grid size-8 place-items-center rounded-xl bg-brand-500 text-sm font-black text-white shadow-sm shadow-brand-500/30">C</span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight">{t.header.brand}</span>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">{t.header.sub(data.event.dateLabel, day2)}</span>
            </span>
          </button>
          <nav className="ml-auto hidden items-center gap-0.5 md:flex lg:gap-1" aria-label={t.nav.label}>
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => go(v.id)}
                aria-current={view === v.id ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap transition lg:px-3 ${
                  view === v.id ? "bg-brand-500 text-white shadow-sm shadow-brand-500/30" : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10"
                }`}
              >
                <v.icon className="size-4" />
                {t.nav[v.id]}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center md:ml-1">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24 md:pb-10">
        {view !== "circles" && view !== "exhibit" && <NewsBar onShow={showNews} />}
        {view === "circles" && (
          <CirclesView planState={planState} onOpen={setOpenId} onMap={showOnMap} onImages={openImages} onShikishi={() => go("shikishi")} />
        )}
        {view === "route" && <RouteView planState={planState} onOpen={setOpenId} onMap={showOnMap} />}
        {view === "shikishi" && <ShikishiView planState={planState} onOpen={setOpenId} onMap={showOnMap} onImages={openPhotos} />}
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
            onPhotos={openPhotos}
          />
        )}
        {view === "similar" && <RecsView planState={planState} onMap={showOnMap} />}
        {view === "exhibit" && <ExhibitorView />}

        <footer className="mx-auto mt-10 max-w-6xl px-3 text-xs leading-relaxed text-zinc-500 sm:px-4 dark:text-zinc-400">
          <div className="border-t border-zinc-200/80 pt-4 dark:border-white/10">
            <p>{t.footer.disclaimer}</p>
            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {data.officialLinks.map((l) => (
                <Ext key={l.url} href={l.url} className="font-semibold text-zinc-600 underline underline-offset-2 hover:text-brand-600 dark:text-zinc-300">
                  {l.label}
                </Ext>
              ))}
            </p>
            <p className="mt-2">
              {t.footer.saved}{" "}
              <button
                type="button"
                className="font-semibold underline underline-offset-2 hover:text-rose-600"
                onClick={() => {
                  if (window.confirm(t.footer.resetConfirm)) plan.reset();
                }}
              >
                {t.footer.reset}
              </button>
            </p>
          </div>
        </footer>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200/80 bg-[var(--bg)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-white/10" aria-label={t.nav.label}>
        <div className="grid grid-cols-6">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => go(v.id)}
              aria-current={view === v.id ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${view === v.id ? "text-brand-600 dark:text-brand-400" : "text-zinc-500 dark:text-zinc-400"}`}
            >
              <v.icon className="size-5" />
              {t.nav[v.id]}
            </button>
          ))}
        </div>
      </nav>

      {open && <CircleDetail key={open.id} c={open} planState={planState} onClose={closeDetail} onMap={showOnMap} onImages={openImages} />}
      {lightbox && <Lightbox state={lightbox} onClose={closeLightbox} onIndex={setLightboxIndex} />}
    </>
  );
}
