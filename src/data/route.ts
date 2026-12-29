import type { RouteCheck, RouteLeg } from "@/lib/types";

/**
 * Suggested visiting order for Day 2, worked out on 29 Dec 2026.
 *
 * The aim is to hold every 色紙 lottery ticket before its cut-off. So the ticket tables and the small
 * first-come stocks come first, and the long lines wait until the tickets are safe.
 *
 * Prices and rules repeat what `circles.ts` records from the artists' posts. Everything else is an
 * estimate, not something an artist published: the order, the clock times and the waits. The waits were
 * guessed from each circle's X follower count and the bookmarks on its menu post (for おにのき, チバサ
 * and とり姉: their 色紙 or goods post), read at about 04:00 JST on 29 Dec.
 *
 * shimada and 藤枝雅 joined the list at about 14:00 JST on 29 Dec. Their numbers were read then, and
 * the clock windows after each of them moved back by five minutes.
 *
 * けんご joined at about 15:30 JST on 29 Dec, in the same way. とり姉's stop was rewritten then too, from
 * the menu posted at 14:12 that day.
 *
 * KUMAI joined at about 16:30 JST on 29 Dec, moved up from the suggestions. Its stop is in the last leg,
 * so no clock window moved; a tip in the first leg says how to buy it on the way instead.
 *
 * Stops are numbered in the order they are listed here, and the map uses the same numbers.
 * The texts name circles, not stop numbers, so re-ordering a leg does not leave a wrong number behind.
 */
export const ROUTE_LEGS: RouteLeg[] = [
  {
    id: "e1-islands",
    title: "東1 · イ and ウ islands",
    window: "10:40–11:05",
    tips: [
      "おにのき and 上村なびあ are eight tables apart on the same side of ウ. ちぜ, shimada and 海月たく face the next aisle, between イ and ウ. Coming from ちぜ, shimada is three tables before 海月たく.",
      "TAiGA (ウ07b) sits on the corner between 上村なびあ and ちぜ. Its new-book post has 21K likes, far more than any other post I read for this list, so buy 『Sweet Moon』 now if the line is under 10 minutes.",
      "KUMAI (エ15a) faces the same aisle as おにのき and 上村なびあ, from the エ side: walking from おにのき towards 上村なびあ, it is the first table after the centre cross aisle, on the other side of the aisle. Its stop is in the last leg, but buy 『おかえり、彩葉』 (¥600) now if there is no line.",
      "藤枝雅's wall table (ア21ab) is just around the top end of the イ island from 海月たく. It waits for the outer-wall leg, unless their X says in the morning that 『超ROKAROKA！』 is short and you want it: then buy it now.",
    ],
    stops: [
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [{ id: "oninoki", todo: "Buy a 色紙 first: 10 exist, ¥1,000, 1 per person. The 新刊 is ¥500.", followers: "2.0K", bookmarks: 43 }],
      },
      {
        goal: "ticket",
        wait: "about 5 min",
        visits: [
          {
            id: "nabia",
            todo: "Buy any ¥500 book and take the 抽選券. The hand-out stops at 13:00 and low numbers win more easily.",
            followers: "115K",
            bookmarks: 90,
          },
        ],
      },
      {
        goal: "ask",
        wait: "0–3 min",
        visits: [{ id: "chize", todo: "Ask how the 大吉色紙 are sold: nothing has been posted. The 新刊 is ¥1,000.", followers: "5.7K", bookmarks: 21 }],
      },
      {
        wait: "0–5 min",
        visits: [{ id: "shimada", todo: "新刊 『Lucid Dream』 (¥500). The three 既刊 are ¥500 each. No 色紙 here.", followers: "493", bookmarks: 77 }],
      },
      {
        goal: "ticket",
        wait: "0–2 min",
        visits: [
          {
            id: "kurage",
            todo: "Buy a 新刊 and ask for the 抽選券. The books are a ¥2,500 two-book set and a ¥1,000 R-18 novel (photo ID).",
            followers: "169",
            bookmarks: 29,
          },
        ],
      },
    ],
  },
  {
    id: "e2-ta",
    title: "東2 · タ island",
    window: "11:05–12:00",
    tips: [
      "くまくま, ひよこねこ and チバサ face the same aisle, between タ and チ. けんご faces the next one, between タ and ソ.",
      "ひよこねこ's table is on the corner of a cross aisle. Walk through that cross aisle to the other side of the island and けんご is the fifth table down, as the map draws it. Come back the same way for ひよこねこ.",
      "If ひよこねこ's line looks longer than 25 minutes, get チバサ's 抽選券 first.",
    ],
    stops: [
      {
        goal: "first-come",
        wait: "about 10 min",
        visits: [
          {
            id: "kumakuma",
            todo: "色紙 (¥5,000, first-come) if any are left, then the venue-only 新刊セット (¥4,000).",
            followers: "34K",
            bookmarks: 263,
          },
        ],
      },
      {
        wait: "0–5 min",
        visits: [
          {
            id: "kengo",
            todo: "新刊 『KIRAMEKI TIME』 (¥500, 1 per person), and a free postcard if any are left. No 色紙 here.",
            followers: "3.9K",
            bookmarks: 77,
          },
        ],
      },
      {
        wait: "20–25 min",
        visits: [{ id: "hiyokoneko", todo: "32-piece 新刊セット (¥5,000), while stocks last.", followers: "86K", bookmarks: 900 }],
      },
      {
        goal: "ticket",
        wait: "about 10 min",
        visits: [{ id: "tibasa", todo: "Buy one book (¥1,000) and ask for both 抽選券: 大 and 小.", followers: "66K", bookmarks: 199 }],
      },
    ],
  },
  {
    id: "e3",
    title: "東3 · モ island, then the far wall",
    window: "12:05–12:40",
    tips: [
      "れぇ is on the left wall of 東3, the end furthest from 東1.",
      "The draw happens at the table and ends when the 色紙 run out. If it matters more to you than おにのき's and ちぜ's 色紙, start in 東3 and walk the first three legs in reverse. With an アーリー ticket every ticket deadline still holds.",
    ],
    stops: [
      {
        wait: "0–2 min",
        visits: [
          {
            id: "toriane",
            todo: "CHEERS!グラス (¥1,500, probably 1 per person) if any are left: few were made. The 新刊 is ¥800 and the 既刊 ¥600.",
            followers: "818",
            bookmarks: 252,
          },
        ],
      },
      {
        goal: "draw",
        wait: "15–25 min",
        visits: [
          {
            id: "ree",
            todo: "Buy both 新刊 (¥1,200 + ¥600), say you want a 色紙 and draw the lot. A win costs ¥1,000.",
            followers: "152K",
            bookmarks: 151,
          },
        ],
      },
      {
        wait: "0–2 min",
        visits: [
          {
            id: "ugetsu",
            todo: "上伊那ぼたん 聖地巡礼ガイド (¥3,000). Check X first: a late print run would move a book to Day 3.",
            followers: "1.2K",
            bookmarks: 27,
          },
        ],
      },
    ],
  },
  {
    id: "outer-wall",
    title: "東2 → 東1 · along the outer wall",
    window: "12:45–13:30",
    tips: [
      "松尾省吾 and メレ are at the outer-wall end of their islands. ケ08 is about 60 m down the same side of ケ as メレ.",
      "西澤皓人 is on the top wall, as the map draws it. 藤枝雅 and HIRO are on the right wall: 藤枝雅 near the top corner, HIRO five tables further down.",
      "Just after 13:00, look up 上村なびあ's numbers on X. If you won, collect at ウ53a before you leave 東1.",
    ],
    stops: [
      {
        wait: "about 10 min",
        visits: [
          {
            id: "matsuo",
            todo: "Artbook (¥500). The free postcards for the first 100 buyers are probably gone by now.",
            followers: "119K",
            bookmarks: 311,
          },
        ],
      },
      {
        wait: "about 5 min",
        visits: [{ id: "mele", todo: "新刊 『1×1= vol.3』 (¥1,200), or the set (¥2,000).", followers: "118K", bookmarks: 243 }],
      },
      {
        wait: "about 8 min",
        visits: [
          {
            id: "gyuhii",
            todo: "新刊 & アクスタセット (¥3,000) if any of the 100 are left, otherwise the 新刊 alone (¥2,000).",
            followers: "10.5K",
            bookmarks: 340,
          },
          { id: "itou", todo: "『EMU』 (¥3,000). Sticker pack while stocks last.", followers: "3.0K", bookmarks: 160 },
        ],
      },
      {
        wait: "about 10 min",
        visits: [
          {
            id: "nishizawa",
            todo: "『さよならララ』 layout collection (¥3,000): venue only, 1 per person.",
            followers: "5.0K",
            bookmarks: 493,
          },
        ],
      },
      {
        wait: "about 5 min",
        visits: [
          {
            id: "fujieda",
            todo: "『超ROKAROKA！』 (¥1,000) and 『ソノワノナカニ』 (¥500). “新刊下さい” means both, so name the title if you want only one. No 色紙 here.",
            followers: "22.6K",
            bookmarks: 154,
          },
        ],
      },
      {
        wait: "about 15 min",
        visits: [
          {
            id: "hiro",
            todo: "限定版 (¥4,000, 1 per person) if any are left, otherwise the 通常版 (¥1,100).",
            followers: "29K",
            bookmarks: 402,
          },
        ],
      },
    ],
  },
  {
    id: "w2",
    title: "西2 · West building",
    window: "13:30–14:20",
    tips: [
      "Allow about 15 minutes of walking each way, more in the midday crowd.",
      "I did not find the card set in 混沌の女神様's web sale on 29 Dec (newest 54 listings and the first page of the card category), so it needs this trip.",
      "チバサ's results go up at 14:00, at タ55b and on X. Winners have until 14:30 to pay, so be back in 東2 before then.",
    ],
    stops: [
      {
        wait: "about 10 min",
        visits: [{ id: "chaosgoddess", todo: "キュアアルカナ card set (¥1,000, up to 5 per checkout).", followers: "63K", bookmarks: 238 }],
      },
      {
        wait: "about 5 min",
        visits: [{ id: "x2525", todo: "『酒とぼたんの日々』 (¥1,000) and 『AURORA』 (¥500).", followers: "17K", bookmarks: 119 }],
      },
    ],
  },
  {
    id: "results",
    title: "Back in 東 · around the results",
    window: "from 14:20",
    tips: [
      "Go to タ55b in 東2 first, for チバサ's results (14:00) and the first-come sale of unclaimed 色紙 (14:30). Then walk to 東1 for these four. 海月たく's numbers go up on X at about 14:30, and a win is collected at イ30b.",
      "雪子 and めきめき face each other across the right-wall aisle. TAiGA is one island over. KUMAI is one aisle further, between ウ and エ: on the エ side, the first table below the centre cross aisle as the map draws it.",
    ],
    stops: [
      {
        wait: "5–10 min",
        visits: [
          {
            id: "yukiko",
            todo: "新刊セット (¥1,400) if any are left, otherwise the book alone (¥1,000). みかん氏 (166K followers) made the book too and shares the table.",
            followers: "117K",
            bookmarks: 253,
          },
        ],
      },
      {
        wait: "5–10 min",
        visits: [{ id: "mekimeki", todo: "Both 新刊 (¥900 and ¥1,100).", followers: "32K", bookmarks: 203 }],
      },
      {
        wait: "5–10 min",
        visits: [{ id: "taiga", todo: "『Sweet Moon』 (¥1,000), unless you bought it in the first leg.", followers: "151K", bookmarks: 395 }],
      },
      {
        wait: "0–5 min",
        visits: [
          {
            id: "kumai",
            todo: "『おかえり、彩葉』 (¥600) and the consigned 『青い、濃い、橙色の日』 (¥500), unless you bought them in the first leg. The menu lists no 色紙.",
            followers: "21.5K",
            bookmarks: 274,
          },
        ],
      },
    ],
  },
];

/** Lottery results and deadlines, in clock order. */
export const ROUTE_CHECKS: RouteCheck[] = [
  {
    at: "13:00",
    label: "13:00+",
    kind: "result",
    id: "nabia",
    where: "X · @2015chaosgroup",
    todo: "Winning numbers go up just after 13:00. If you won, collect at ウ53a before you leave 東1.",
  },
  {
    at: "14:00",
    kind: "result",
    until: "14:30",
    id: "tibasa",
    where: "タ55b and X · @tibasa9",
    todo: "Results. Winners pay by 14:30: 大 ¥4,000, 小 ¥2,000.",
  },
  {
    at: "14:30",
    kind: "result",
    id: "tibasa",
    where: "タ55b",
    todo: "Unclaimed 色紙 go on first-come sale, so be at the table even if you lost.",
  },
  {
    at: "14:30",
    label: "~14:30",
    kind: "result",
    until: "15:15",
    id: "kurage",
    where: "X · @4tryi",
    todo: "Winning numbers. Collect at イ30b by 15:15.",
  },
  {
    at: "15:00",
    kind: "deadline",
    id: "natsuki",
    where: "Online · reply on X",
    todo: "Entries close. There is no table to visit, so send your reply before this.",
  },
  { at: "15:15", kind: "deadline", id: "kurage", where: "イ30b", todo: "Collection ends. Anything left is drawn again, so check X once more." },
];

export const ROUTE_INTRO =
  "Start in 東1's イ and ウ islands, go on to the タ island in 東2, then 東3. That puts the 抽選券 of all three lottery circles in your hand about 80 minutes after you walk in, well before any cut-off. The one draw it cannot guarantee is れぇ's: it happens at the table and ends when the 色紙 run out.";

export const ROUTE_ASSUMES =
  "Clock times assume an アーリー ticket and being inside 東1 by about 10:40. Waits are estimates, not published figures.";

export const ROUTE_OTHER_TICKETS: { ticket: string; plan: string }[] = [
  {
    ticket: "午前 (inside around 11:15)",
    plan: "Same order, about 35 minutes later. The first three legs end near 13:15, so go to 西2 straight after 東3 and walk the outer-wall leg (松尾省吾 to HIRO) after 14:30.",
  },
  {
    ticket: "午後 (12:30)",
    plan: "Go straight to 上村なびあ before 13:00, then 海月たく, then チバサ before 14:00. Everything else comes after those three.",
  },
];

export const ROUTE_GIVES_UP: string[] = [
  "チバサ's four first-come 色紙: they go to the first people at タ55b at 10:30.",
  "ぎゅーひー's 100 アクスタ sets and 松尾省吾's postcards for the first 100 buyers: probably gone before you get there.",
  "けんご's free postcards: only a few exist, and this route gets to タ19b at about 11:15.",
  "とり姉's CHEERS!グラス: few were made, and this route gets to モ01a just after noon. Mail order afterwards is being considered.",
  "HIRO's 限定版 and 雪子's limited set: may be gone by the time you reach them.",
  "TAiGA's and KUMAI's new books, if they sell out before the last leg. The tips in the first leg are the way around that.",
  "れぇ's draw: it may be over by noon.",
];

export const ROUTE_UNKNOWN: string[] = [
  "How many 色紙 ちぜ brings, and whether the ten or so in れぇ's photo are all of them. ちぜ has not posted how the 大吉色紙 are sold.",
  "Which door lets you in. This route assumes the 東1 end. From the 東3 end, walk the first three legs in reverse.",
  "Anything posted after about 04:00 on 29 Dec, when I last read the seven 色紙 artists' rules. Look at their X in the morning.",
];

export const ROUTE_CASH =
  "Keep ¥7,000 aside for wins: チバサ ¥6,000 for both sizes, れぇ ¥1,000. 上村なびあ's and 海月たく's 色紙 are free.";

export const ROUTE_BASIS =
  "Follower counts and bookmarks were read on X at about 04:00 on 29 Dec. For the circles that joined the list later they were read that afternoon: at about 14:00 for shimada and 藤枝雅, at about 15:30 for けんご, whose menu had then been up for under two hours, and at about 16:30 for KUMAI. Bookmarks are on each circle's menu post (for 藤枝雅 the first menu, from 28 Dec); for おにのき, チバサ and とり姉 they are on the 色紙 or goods post. The waits are guesses made from those numbers, because nobody publishes queue lengths.";

/** Stop number of each circle, counted from 1 in walking order. Two circles at one table share a number. */
export const STOP_NUMBER = new Map(
  ROUTE_LEGS.flatMap((leg) => leg.stops).flatMap((stop, i) => stop.visits.map((v): [string, number] => [v.id, i + 1])),
);

export const STOP_COUNT = ROUTE_LEGS.reduce((n, leg) => n + leg.stops.length, 0);
