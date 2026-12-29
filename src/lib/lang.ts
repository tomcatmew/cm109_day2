"use client";

import { useSyncExternalStore } from "react";

/** The languages the page is written in. */
export type Lang = "zh" | "en";

/** What a visitor gets until they pick the other one. The server always renders this language. */
export const DEFAULT_LANG: Lang = "zh";

/** Value of <html lang> for each language. */
export const HTML_LANG: Record<Lang, string> = { zh: "zh-CN", en: "en" };

/** The boot script in app/layout.tsx reads the same key, with the same rule as `storedLang`. */
const KEY = "cm109:lang";

const listeners = new Set<() => void>();
let current: Lang | null = null;

/** The language saved in this browser. */
export function storedLang(): Lang {
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function getSnapshot(): Lang {
  current ??= storedLang();
  return current;
}

const getServerSnapshot = () => DEFAULT_LANG;

/** Another tab changed the language: follow it. */
function onStorage(ev: StorageEvent) {
  if (ev.key !== KEY) return;
  current = storedLang();
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function setLang(next: Lang) {
  current = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* storage disabled: the choice lasts until the page is reloaded */
  }
  listeners.forEach((l) => l());
}

/** The language on screen. During server rendering and hydration it is the default, like the HTML the server sent. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
