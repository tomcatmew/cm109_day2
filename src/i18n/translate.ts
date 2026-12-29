/**
 * Turns the site's data (circles, suggestions, route, event facts) into another language
 * without touching the data files: each English text is looked up in a table, and a text that
 * is not in the table is shown as it was written. Nothing is ever replaced by a guess.
 *
 * This file imports nothing, so a plain script can load it to list what is still untranslated.
 */

/** For texts that carry a number or a name: what to match, and what to print instead. */
export type Rule = [pattern: RegExp, print: (m: RegExpMatchArray, text: (s: string) => string) => string];

/** Fields that hold ids, handles, names, codes and numbers. They are never prose. */
export const VERBATIM_KEYS: ReadonlySet<string> = new Set([
  "id",
  "artist",
  "handle",
  "circle",
  "status",
  "booth",
  "tags",
  "kind",
  "mode",
  "url",
  "at",
  "until",
  "followers",
  "bookmarks",
  "goal",
  "ratio",
  "namedBy",
  "online",
  "opens",
  "closes",
  "dateIso",
]);

export interface Translator {
  /** One text. */
  text: (s: string) => string;
  /** A copy of any data value with every text in it translated. */
  deep: <T>(value: T) => T;
}

export function makeTranslator(table: Readonly<Record<string, string>>, rules: readonly Rule[]): Translator {
  const exact = new Map(Object.entries(table));

  function text(s: string): string {
    const hit = exact.get(s);
    if (hit !== undefined) return hit;
    for (const [pattern, print] of rules) {
      const m = s.match(pattern);
      if (m) return print(m, text);
    }
    return s;
  }

  function deep<T>(value: T): T {
    if (typeof value === "string") return text(value) as T;
    if (Array.isArray(value)) return value.map((v) => deep(v)) as T;
    if (value !== null && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value)) out[k] = VERBATIM_KEYS.has(k) ? v : deep(v);
      return out as T;
    }
    return value;
  }

  return { text, deep };
}
