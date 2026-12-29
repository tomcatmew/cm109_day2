"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useMounted } from "./useMounted";

/** Per-browser record of which updates were already read, by their key (see lib/news.ts). */
export type Seen = Record<string, true>;

const KEY = "cm109:news:v1";
const EMPTY: Seen = {};

let state: Seen = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Keeps only the ticks, whatever else the stored text holds. */
function parse(raw: string | null): Seen {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return EMPTY;
    const out: Seen = {};
    for (const [key, on] of Object.entries(value)) if (on === true) out[key] = true;
    return out;
  } catch {
    return EMPTY;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = parse(localStorage.getItem(KEY));
  } catch {
    /* storage disabled: what was read is remembered until the page is reloaded */
  }
  // Another tab read something: follow it.
  window.addEventListener("storage", (ev) => {
    if (ev.key !== KEY) return;
    state = parse(ev.newValue);
    listeners.forEach((l) => l());
  });
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  load();
  return state;
}

const getServerSnapshot = () => EMPTY;

export const seen = {
  /** Remember these updates as read. */
  mark(keys: readonly string[]) {
    load();
    const fresh = keys.filter((k) => !state[k]);
    if (fresh.length === 0) return;
    const next = { ...state };
    for (const k of fresh) next[k] = true;
    state = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage full or disabled: keep it in memory */
    }
    listeners.forEach((l) => l());
  },
};

/** What was read in this browser. Empty during server rendering and hydration, so everything counts as unread there. */
export function useSeen(): Seen {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Tells whether an update is still unread in this browser. Until the browser's record has been
 * loaded it answers "read" for everything, so marks do not flash on and off while the page starts.
 */
export function useIsUnread(): (key: string) => boolean {
  const read = useSeen();
  const mounted = useMounted();
  return useCallback((key: string) => mounted && !read[key], [read, mounted]);
}
