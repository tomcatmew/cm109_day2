"use client";

import { CIRCLES } from "@/data/circles";
import { ENTRY, EVENT, GO_EARLY, MAP_CREDIT, OFFICIAL_LINKS } from "@/data/event";
import { RECOMMENDATIONS } from "@/data/recommendations";
import {
  ROUTE_ASSUMES,
  ROUTE_BASIS,
  ROUTE_CASH,
  ROUTE_CHECKS,
  ROUTE_GIVES_UP,
  ROUTE_INTRO,
  ROUTE_LEGS,
  ROUTE_OTHER_TICKETS,
  ROUTE_UNKNOWN,
} from "@/data/route";
import { SHIKISHI_SHOWN } from "@/data/shikishi-photos";
import { useLang, type Lang } from "@/lib/lang";
import { makeTranslator } from "./translate";
import { ZH_DATA, ZH_RULES } from "./zh-data";

/** Everything in src/data that a reader sees, with `tr` applied to its texts. */
function build(tr: <T>(value: T) => T) {
  const circles = tr(CIRCLES);
  const recs = tr(RECOMMENDATIONS);
  return {
    circles,
    byId: new Map(circles.map((c) => [c.id, c])),
    recs,
    recById: new Map(recs.map((r) => [r.id, r])),
    recGroups: [...new Set(recs.map((r) => r.group))],
    /** The 色紙 each circle or suggestion has shown, by its id. */
    shikishiShown: tr(SHIKISHI_SHOWN),
    event: tr(EVENT),
    entry: tr(ENTRY),
    officialLinks: tr(OFFICIAL_LINKS),
    mapCredit: tr(MAP_CREDIT),
    goEarly: tr(GO_EARLY),
    route: {
      legs: tr(ROUTE_LEGS),
      checks: tr(ROUTE_CHECKS),
      intro: tr(ROUTE_INTRO),
      assumes: tr(ROUTE_ASSUMES),
      otherTickets: tr(ROUTE_OTHER_TICKETS),
      givesUp: tr(ROUTE_GIVES_UP),
      unknown: tr(ROUTE_UNKNOWN),
      cash: tr(ROUTE_CASH),
      basis: tr(ROUTE_BASIS),
    },
  };
}

export type SiteData = ReturnType<typeof build>;

const asWritten = <T,>(value: T) => value;
const built = new Map<Lang, SiteData>();

/** The data in one language. Built once per language, so the same objects come back every time. */
export function dataFor(lang: Lang): SiteData {
  let data = built.get(lang);
  if (!data) {
    data = build(lang === "zh" ? makeTranslator(ZH_DATA, ZH_RULES).deep : asWritten);
    built.set(lang, data);
  }
  return data;
}

/** The data in the language on screen. Ids, booths, tags and times are the same in every language. */
export function useData(): SiteData {
  return dataFor(useLang());
}
