"use client";

import { useSyncExternalStore } from "react";
import { UPDATES } from "@/data/updates";
import { SCAN } from "./news";

/**
 * What is live right now, for a page that has been open for a while.
 *
 * The data is built into the page, so an open tab never sees a later push by itself. The scan also
 * publishes a small file, /scan.json, with the time it last read the accounts and how many updates
 * exist. The page fetches that file now and then: the "last read" line stays true, and when more
 * updates exist than this copy of the page holds, the page offers to reload.
 */
export interface Live {
  /** When the accounts were last read. */
  ms: number;
  accounts: number;
  /** Accounts that could not be read in that run. */
  unread: number;
  /** Updates published since this copy of the page was built. */
  newer: number;
}

/** What this copy of the page was built with. */
const BUILT: Live = { ms: SCAN.ms, accounts: SCAN.accounts, unread: SCAN.unread, newer: 0 };

/** How often an open, visible page asks. */
const EVERY_MS = 4 * 60_000;

let live = BUILT;
let watching = false;
const listeners = new Set<() => void>();

async function refresh() {
  try {
    const res = await fetch(`/scan.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const file = (await res.json()) as { checkedAt?: unknown; accounts?: unknown; unread?: unknown; updates?: unknown };
    const ms = Date.parse(String(file.checkedAt));
    // An answer older than what the page already knows is a stale copy: ignore it.
    if (!Number.isFinite(ms) || ms < live.ms) return;
    const next: Live = {
      ms,
      accounts: Number(file.accounts) || live.accounts,
      unread: Number(file.unread) || 0,
      // Only a later scan can have published more. A file from the same scan as this page that
      // counts differently (updates.ts was edited by hand) is no reason to reload.
      newer: ms > BUILT.ms ? Math.max(0, (Number(file.updates) || 0) - UPDATES.length) : 0,
    };
    if (next.ms === live.ms && next.newer === live.newer) return;
    live = next;
    listeners.forEach((tell) => tell());
  } catch {
    // Offline, or the file is missing: keep what the page was built with.
  }
}

function subscribe(tell: () => void) {
  listeners.add(tell);
  if (!watching) {
    watching = true;
    const whenVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    void refresh();
    window.setInterval(whenVisible, EVERY_MS);
    // Taking the phone out again is the moment that matters most.
    document.addEventListener("visibilitychange", whenVisible);
    window.addEventListener("online", whenVisible);
  }
  return () => {
    listeners.delete(tell);
  };
}

/** The scan's latest heartbeat, and how many updates this copy of the page does not have yet. */
export function useLive(): Live {
  return useSyncExternalStore(
    subscribe,
    () => live,
    () => BUILT,
  );
}
