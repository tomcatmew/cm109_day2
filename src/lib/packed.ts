"use client";

import { useSyncExternalStore } from "react";

/** Per-browser ticks on the packing list of the exhibitor guide, by item id. */
export type Packed = Record<string, true>;

const KEY = "cm109:exhibit:v1";
const EMPTY: Packed = {};

let state: Packed = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Keeps only the ticks, whatever else the stored text holds. */
function parse(raw: string | null): Packed {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return EMPTY;
    const out: Packed = {};
    for (const [id, on] of Object.entries(value)) if (on === true) out[id] = true;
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
    /* storage disabled: the ticks last until the page is reloaded */
  }
  // Another tab ticked something: follow it.
  window.addEventListener("storage", (ev) => {
    if (ev.key !== KEY) return;
    state = parse(ev.newValue);
    listeners.forEach((l) => l());
  });
}

function commit(next: Packed) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or disabled: keep it in memory */
  }
  listeners.forEach((l) => l());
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

export const packed = {
  toggle(id: string) {
    const next = { ...state };
    if (next[id]) delete next[id];
    else next[id] = true;
    commit(next);
  },
  clear: () => commit(EMPTY),
};

export function usePacked(): Packed {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
