"use client";

import scan from "@/data/scan.json";
import { UPDATES } from "@/data/updates";
import { useLang, type Lang } from "./lang";
import type { UpdateKind } from "./types";

/** One update from src/data/updates.ts, in the language on screen. */
export interface News {
  /** Stable name of this entry, for remembering that it was read. */
  key: string;
  /** Circle or suggestion id. */
  id: string;
  /** When the artist posted it. */
  ms: number;
  kind: UpdateKind;
  text: string;
  url: string;
}

/** Most pressing first. The first three change what can be bought. */
export const KIND_ORDER: UpdateKind[] = ["soldout", "low", "change", "result", "info"];

/** The kind to show when a booth has several updates: the most pressing one. */
export function topKind(list: readonly News[]): UpdateKind {
  return KIND_ORDER.find((k) => list.some((n) => n.kind === k)) ?? "info";
}

function build(lang: Lang) {
  const list: News[] = UPDATES.map((u) => ({
    key: `${u.id}|${u.url}|${u.kind}`,
    id: u.id,
    ms: Date.parse(u.at),
    kind: u.kind,
    text: u.text[lang],
    url: u.url,
  })).sort((a, b) => b.ms - a.ms);
  const byId = new Map<string, News[]>();
  for (const n of list) {
    const mine = byId.get(n.id);
    if (mine) mine.push(n);
    else byId.set(n.id, [n]);
  }
  return { list, byId };
}

export type NewsData = ReturnType<typeof build>;

const built = new Map<Lang, NewsData>();

/** Every update, newest first, and the same grouped by booth. Built once per language. */
export function useNews(): NewsData {
  const lang = useLang();
  let data = built.get(lang);
  if (!data) {
    data = build(lang);
    built.set(lang, data);
  }
  return data;
}

const NONE: readonly News[] = [];

/** The updates of one circle or suggestion, newest first. */
export function useNewsOf(id: string): readonly News[] {
  return useNews().byId.get(id) ?? NONE;
}

/** When the scheduled scan last read the circles' accounts. Written by scripts/x-scan.mjs. */
export const SCAN = {
  ms: Date.parse(scan.checkedAt),
  accounts: scan.accounts,
  /** Accounts that could not be read in that run. */
  unread: (scan.unread as string[]).length,
};

/** The scan runs every 30 minutes; after this long without one it has probably stopped. */
export const SCAN_STALE_MS = 80 * 60_000;

const pad = (n: number) => String(n).padStart(2, "0");

/** "12/30 11:42" in Japan time, whatever the time zone of the device. */
export function jstShort(ms: number): string {
  const d = new Date(ms + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

/** Whole minutes from `ms` until `now`, never negative. */
export function minutesAgo(ms: number, now: number): number {
  return Math.max(0, Math.round((now - ms) / 60_000));
}
