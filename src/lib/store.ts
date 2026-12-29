"use client";

import { useSyncExternalStore } from "react";

/** Per-browser checklist: what you starred, what you already bought, which suggestions you added, which 色紙 you bookmarked. */
export interface PlanState {
  star: Record<string, true>;
  done: Record<string, true>;
  /** Recommended circles added to the route. */
  added: Record<string, true>;
  /** 色紙 to go for, bookmarked on the 色紙 tab. The map flags their tables. */
  bookmark: Record<string, true>;
  memo: Record<string, string>;
}

const KEY = "cm109:plan:v1";
const EMPTY: PlanState = { star: {}, done: {}, added: {}, bookmark: {}, memo: {} };

let state: PlanState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<PlanState>) };
  } catch {
    /* ignore */
  }
  window.addEventListener("storage", (ev) => {
    if (ev.key !== KEY || !ev.newValue) return;
    try {
      state = { ...EMPTY, ...(JSON.parse(ev.newValue) as PlanState) };
      listeners.forEach((l) => l());
    } catch {
      /* ignore */
    }
  });
}

function commit(next: PlanState) {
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

function flip(map: Record<string, true>, id: string): Record<string, true> {
  const next = { ...map };
  if (next[id]) delete next[id];
  else next[id] = true;
  return next;
}

export const plan = {
  toggleStar: (id: string) => commit({ ...state, star: flip(state.star, id) }),
  toggleDone: (id: string) => commit({ ...state, done: flip(state.done, id) }),
  toggleAdded: (id: string) => commit({ ...state, added: flip(state.added, id) }),
  toggleBookmark: (id: string) => commit({ ...state, bookmark: flip(state.bookmark, id) }),
  setMemo(id: string, text: string) {
    const memo = { ...state.memo };
    if (text.trim()) memo[id] = text;
    else delete memo[id];
    commit({ ...state, memo });
  },
  reset: () => commit(EMPTY),
};

export function usePlan(): PlanState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
