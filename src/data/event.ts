/** Facts about the day itself, from the Comic Market Committee's public pages. */
export const EVENT = {
  name: "Comic Market 109",
  short: "C109",
  day: "Day 2",
  dateLabel: "Wed 30 Dec 2026",
  dateIso: "2026-12-30",
  venue: "Tokyo Big Sight (東京ビッグサイト)",
  hours: "10:30 – 16:00",
  /** Opening and closing in JST, as ISO strings with offset. */
  opens: "2026-12-30T10:30:00+09:00",
  closes: "2026-12-30T16:00:00+09:00",
};

/** A clock time on the event day, such as "14:30" or "13:00+", as a timestamp (JST). */
export function clockMs(at: string): number {
  return new Date(`${EVENT.dateIso}T${at.slice(0, 5)}:00+09:00`).getTime();
}

export const ENTRY = [
  { at: "10:30", what: "アーリー入場 (early ticket) goes in" },
  { at: "11:00", what: "午前入場 wristband goes in" },
  { at: "12:30", what: "午後入場 wristband goes in" },
  { at: "16:00", what: "Circle spaces close" },
];

export const OFFICIAL_LINKS = [
  { label: "C109 開催案内 (hours)", url: "https://www.comiket.co.jp/info-a/C109/C109Info.html" },
  { label: "入場について (tickets & entry times)", url: "https://www.comiket.co.jp/info-a/C109/C109EntryTicket2.html" },
  { label: "配置図 (official maps)", url: "https://www.comiket.co.jp/info-a/C109/C109CtlgMap.html" },
  { label: "ホール別ジャンル配置", url: "https://www.comiket.co.jp/info-c/C109/C109genre.html" },
  { label: "Web catalog", url: "https://webcatalog.circle.ms/" },
];

export const MAP_CREDIT =
  "Table layout follows the official Comic Market 109 circle-space map (Comic Market Committee), cross-checked with the unofficial イベここマップ by 0511 朝野レダ. This schematic is redrawn for personal navigation and is not official — follow the signs in the hall.";

/**
 * Things the artists themselves limited (per person, by count, or "while stocks last").
 * Listed in walking order, not ranked.
 */
export const GO_EARLY: { id: string; why: string }[] = [
  { id: "hiyokoneko", why: "32-piece 新刊セット and tapestry — while stocks last" },
  { id: "tibasa", why: "First-come 色紙 (4 designs) — 1 per person" },
  { id: "kumakuma", why: "7 色紙 at ¥5,000 — first-come; the キャンバスボード are few too" },
  { id: "kengo", why: "New book and free postcards — 1 per person each; the postcards are few" },
  { id: "toriane", why: "CHEERS!グラス — probably 1 per person, and few were made" },
  { id: "matsuo", why: "First 100 copies come with 3 postcards free" },
  { id: "hiro", why: "限定版 (acrylic cover) — 1 per person, Day-2 stock only" },
  { id: "nishizawa", why: "Layout collection — 1 per person, venue only" },
  { id: "yukiko", why: "新刊セット with OMAKE copy book — limited quantity" },
  { id: "oninoki", why: "色紙 — only 10, first-come, 1 per person" },
  { id: "nabia", why: "Lottery ticket hand-out stops at 13:00; low numbers win more easily" },
  { id: "gyuhii", why: "新刊 & アクスタセット — 100 sets, 1 per person at the start" },
  { id: "mele", why: "Message-postcard bonus — first-come" },
  { id: "yuzuco", why: "色紙 — only 5, and how they are sold is not posted" },
  { id: "ukki", why: "色紙 — only 3, first-come, 1 per person" },
  { id: "murakami", why: "色紙 — only 9, first-come, 1 per person" },
  { id: "mutsuki", why: "色紙 — only 2, on sale from 13:30 and not before" },
  { id: "manya", why: "雪ミク 色紙 — first-come, 1 per person until 11:59" },
  { id: "mof", why: "色紙 抽選券 from opening; the venue-only set, and only a few tapestries" },
  { id: "chouya", why: "色紙 抽選券 — limited, and only with the new book or the set" },
  { id: "masachi", why: "ミニ色紙 — one with each ¥1,000 set, about 16" },
  { id: "sorashina", why: "豆色紙 — only 2, one of them per person" },
  { id: "ankocha", why: "色紙 抽選券 — the hand-out stops at 13:00" },
  { id: "drmu", why: "色紙 — only 1, on sale from 13:00 and not before" },
  { id: "fubuki", why: "Mini 色紙 — only 5, first-come" },
  { id: "aigu", why: "色紙 — only 4, 1 per person" },
  { id: "sorairo", why: "色紙 — 13 in three sizes, only 1 large" },
  { id: "kame", why: "色紙 — only a few, from ¥3,000" },
  { id: "icetea", why: "色紙 — 25 small ones at ¥1,000 and ¥500" },
  { id: "megane", why: "色紙 抽選券 — only with the 新刊; results at 13:30" },
];
