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
 * よしまさ, yuzuco, 夢月あき, うっきー, ムラカミ and ちゃむ joined at about 23:30 JST on 29 Dec, each where the
 * walk already passes its table. No clock window moved: by the middle of the wait estimates the legs
 * still fit, with less slack. What the order cannot do for them is said in ROUTE_GIVES_UP: most of their
 * 色紙 are small first-come stocks, and 夢月あき's sale at 13:30 falls where this route leaves for 西2.
 *
 * まにゃ, mof, 蝶夜, 佐倉まさち, けい。, いとぅー, Anna and Dr.MU joined at about 00:30 JST on 30 Dec. The three
 * 東7 tables became a leg of their own at the start, outside the clock windows; the others sit where the
 * walk passes them. Again no window moved, and by now the walk runs later than the windows say.
 * ROUTE_ASSUMES tells the reader so.
 *
 * Stops are numbered in the order they are listed here, and the map uses the same numbers.
 * The texts name circles, not stop numbers, so re-ordering a leg does not leave a wrong number behind.
 */
export const ROUTE_LEGS: RouteLeg[] = [
  {
    id: "e7",
    title: "東7 · M island, before the walk to 東1",
    window: "from 10:30",
    tips: [
      "All four are on the M island of 東7: the island beside the left wall on the official sheet, two islands from K. This site's map does not draw 東7, so these stops have no pin.",
      "By the numbering rule on the My table tab, まにゃ (M07b) is on the side of M that faces L, the sixth table below the cross aisle, with かめえぇ〜！ (M09b) two tables above it, and mof (M-19ab) is on the same side, the seventh table above the cross aisle. 蝶夜 (M-25ab) is around the top end of the island, the first table on the wall side: its own map says to look for the toilets.",
      "The clock windows below start inside 東1 at about 10:40 and were not moved for this leg. Every minute spent here moves everything after it back by one, so decide before opening which of the four you want.",
      "まにゃ's and かめえぇ〜！'s 色紙 are first-come and 蝶夜's 抽選券 are limited, so those three cannot wait. No cut-off is posted for mof's 抽選券, only the result at 14:00.",
    ],
    stops: [
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [
          {
            id: "manya",
            todo: "Choose a 雪ミク 色紙 (from ¥5,000): one per person until 11:59. The 新刊 is ¥800.",
            followers: "5.2K",
            bookmarks: 28,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "kame",
            todo: "A 色紙 if one is left: from ¥3,000. The 新刊4セット is ¥2,000 and the book alone ¥500.",
            followers: "1.8K",
            bookmarks: 9,
          },
        ],
      },
      {
        goal: "ticket",
        wait: "5–10 min",
        visits: [
          {
            id: "mof",
            todo: "Ask for a 色紙 抽選券 and the postcard that comes with it. Just after opening only the 新刊セット (¥4,000), the book (¥1,000) and the tapestry are sold.",
            followers: "12.1K",
            bookmarks: 167,
          },
        ],
      },
      {
        goal: "ticket",
        wait: "5–10 min",
        visits: [
          {
            id: "chouya",
            todo: "Buy 『KEY』 (¥1,000) or the set (¥4,000) and ask for a 抽選券. To bid for the 幕張ちゃん 色紙, write your price in the memo pad before 14:00.",
            followers: "13.5K",
            bookmarks: 225,
          },
        ],
      },
    ],
  },
  {
    id: "e1-islands",
    title: "東1 · イ and ウ islands, then カ and シ on the way out",
    window: "10:40–11:05",
    tips: [
      "おにのき and 上村なびあ are eight tables apart on the same side of ウ. ちぜ, shimada and 海月たく face the next aisle, between イ and ウ. Coming from ちぜ, shimada is three tables before 海月たく.",
      "TAiGA (ウ07b) sits on the corner between 上村なびあ and ちぜ. Its new-book post has 21K likes, far more than any other post I read for this list, so buy 『Sweet Moon』 now if the line is under 10 minutes.",
      "KUMAI (エ15a) faces the same aisle as おにのき and 上村なびあ, from the エ side: walking from おにのき towards 上村なびあ, it is the first table after the centre cross aisle, on the other side of the aisle. Its stop is in the last leg, but buy 『おかえり、彩葉』 (¥600) now if there is no line.",
      "佐倉まさち (ア09b) is on the right wall, one table below めきめき and straight across the wall aisle from 雪子. From ちぜ, go around the lower end of the イ island and up the wall aisle to it. Afterwards the centre cross aisle takes you back to shimada and 海月たく.",
      "藤枝雅's wall table (ア21ab) is just around the top end of the イ island from 海月たく. It waits for the outer-wall leg, unless their X says in the morning that 『超ROKAROKA！』 is short and you want it: then buy it now.",
      "才谷屋龍一 (カ08b) is on the way from the ウ island to シ: カ is the third island after ウ, past エ and オ. The table is on the side of カ that faces オ, the first one above the lower cross aisle. Neither the price of the 色紙 nor the time they go on sale is posted, so ask.",
      "よしまさ (シ23a) is on the way to 東2: シ is the last island before 東2. The table faces サ and is the first one below the first cross aisle, as the map draws it. Nothing is posted about how the two 色紙 are handed out, so ask before you buy the book.",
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
        goal: "ask",
        wait: "0–5 min",
        visits: [
          {
            id: "maamaa",
            todo: "Ask about the 色紙 lottery: only “by lottery” is posted. 『Pigment Memory...』 (¥1,500) collects the artist's past 色紙.",
            followers: "1.7K",
            bookmarks: 48,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "5–10 min",
        visits: [
          {
            id: "masachi",
            todo: "Ask for the C109新刊セット (¥1,000): the new book and one ミニ色紙, picked face down. The photo shows 16 ミニ色紙, so about that many sets.",
            followers: "61.5K",
            bookmarks: 128,
          },
        ],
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
      {
        goal: "ask",
        wait: "0–5 min",
        visits: [
          {
            id: "saitani",
            todo: "Ask what the twelve 色紙 cost and when they go on sale: neither is posted. The 新刊 is the fifth リコリス・リコイル book.",
            followers: "8.4K",
            bookmarks: 2,
          },
        ],
      },
      {
        goal: "ask",
        wait: "about 5 min",
        visits: [
          {
            id: "yoshimasa",
            todo: "Ask how the two 色紙 are handed out and what they cost: neither is posted. 『Nadesico's Recollections』 is ¥2,000, cash only.",
            followers: "18.6K",
            bookmarks: 35,
          },
        ],
      },
    ],
  },
  {
    id: "e2-ta",
    title: "東2 · セ to チ islands, then テ on the way to 東3",
    window: "11:05–12:00",
    tips: [
      "くまくま, ひよこねこ, yuzuco and チバサ face the same aisle, between タ and チ, and 夢月あき faces it from the チ side. けんご faces the next one, between タ and ソ.",
      "yuzuco is seven tables past ひよこねこ's corner, the last table before the centre cross aisle. Walk around that end of the island and けんご is the fourth table up the other side, as the map draws it. Keep going up to the next cross aisle and come back through it: ひよこねこ is on its corner.",
      "If ひよこねこ's line looks longer than 25 minutes, get チバサ's 抽選券 first.",
      "夢月あき (チ03a) is across the aisle from チバサ and three tables further down: the third table from that end of the チ island. The 色紙 are only sold from 13:30, so this pass is for the price and the book.",
      "けい。 (チ31b) is the corner table at the outer-wall end of the チ island, on the side that faces ツ. From くまくま, walk to that end of the aisle and around the corner, then come back for yuzuco.",
      "フブキ (セ38a) is two aisles back towards 東1, between セ and ソ: the second table below the centre cross aisle, on the セ side. From yuzuco, follow the centre cross aisle past the ソ island, then come back along it for けんご. The five mini 色紙 are first-come from opening, so if one matters to you, stop there first on the way in from 東1.",
      "空色しゅら (ソ33b) faces the same aisle as けんご, from the ソ side. Keep going up from けんご and through the cross aisle: it is the fifth table above it, the third from the outer-wall end. Then come back down to the cross aisle for ひよこねこ.",
      "ふたばめい and ふたばみい (タ50a) are on the way down from ひよこねこ to チバサ, on the same side: the fifth table below the centre cross aisle. チバサ is five tables further down.",
      "いとぅー (テ09b) is two islands on towards 東3, in the aisle between ツ and テ: the ninth table from the lower end, on the テ side. Take the 抽選券 on the way out of 東2. The hand-out stops at 13:00.",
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
          {
            id: "koinu",
            todo: "The other half of the same table. Buy 『CLASH』 (¥1,000) and draw a ミニ色紙くじ: 7 wins in about 50.",
            followers: "8.6K",
            bookmarks: 30,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "sorashina",
            todo: "A 豆色紙 if either of the two is left: ¥500, one per person. The 新刊 『愛をこめておかわり!!』 is ¥800.",
            followers: "7.7K",
            bookmarks: 25,
          },
        ],
      },
      {
        goal: "ask",
        wait: "about 5 min",
        visits: [
          {
            id: "yuzuco",
            todo: "Ask about the 色紙 first: five exist at ¥3,500 each, and how they are sold is not posted. The 新刊 is ¥500 and the アクリルスタンド ¥1,500 each.",
            followers: "126K",
            bookmarks: 146,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [
          {
            id: "fubuki",
            todo: "A mini 色紙 if any of the five are left: ¥1,000 each, first-come. The 新刊 『アストラギウスで逢いましょう』 is ¥1,500 and the 既刊 ¥700.",
            followers: "12.5K",
            bookmarks: 37,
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
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "sorairo",
            todo: "Pick from the thirteen 色紙: ¥2,000 for the one large, ¥1,000 for a medium, ¥500 for a small. 『ガルパンよせ鍋』 is ¥700 and the copy book ¥500.",
            followers: "555",
            bookmarks: 10,
          },
        ],
      },
      {
        wait: "20–25 min",
        visits: [{ id: "hiyokoneko", todo: "32-piece 新刊セット (¥5,000), while stocks last.", followers: "86K", bookmarks: 900 }],
      },
      {
        goal: "ask",
        wait: "0–2 min",
        visits: [
          {
            id: "futahane",
            todo: "Ask what the five 色紙 cost and how they are sold: neither is posted. 『るるくれスタイル♡』 is ¥600.",
            followers: "227",
            bookmarks: 10,
          },
        ],
      },
      {
        goal: "ticket",
        wait: "about 10 min",
        visits: [{ id: "tibasa", todo: "Buy one book (¥1,000) and ask for both 抽選券: 大 and 小.", followers: "66K", bookmarks: 199 }],
      },
      {
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "mutsuki",
            todo: "Look at the two 色紙 and their price: they are sold from 13:30, not now. The 新刊 is ¥500. Everything here is R-18 (photo ID).",
            followers: "1.6K",
            bookmarks: 19,
          },
        ],
      },
      {
        goal: "ticket",
        wait: "about 5 min",
        visits: [
          {
            id: "ankocha",
            todo: "Buy something and say 「色紙希望」 for a 抽選券: the hand-out stops at 13:00. The 新刊 is ¥800, or ¥1,300 in the set.",
            followers: "15.3K",
            bookmarks: 373,
          },
        ],
      },
    ],
  },
  {
    id: "e3",
    title: "東3 · ホ, モ and ユ islands, then the far wall",
    window: "12:05–12:40",
    tips: [
      "うっきー and ムラカミ are on the ホ island, the fourth from the 東2 side. Both face ヘ at the lower end, as the map draws it: ホ02b is the second table from that end and ホ06a the sixth.",
      "あいすてぃー (ホ01b) is the end table of that row, next to うっきー. われためがね (ヘ54b) is on the other side of the same aisle, one table above ムラカミ: the first table below the lower cross aisle on the ヘ side.",
      "Both sell their 響け！ 色紙 first-come from opening, three and nine of them, so expect none by noon. If one matters to you, start the day in 東3, as the last tip here says.",
      "佐倉あいぐ。 (ユ43b) is on the last island before the left wall, on the side that faces the wall: the fourth table below the centre cross aisle. It is on the way up from とり姉 to れぇ.",
      "れぇ is on the left wall of 東3, the end furthest from 東1.",
      "sim (ユ28b) is on the same wall-facing side of ユ as 佐倉あいぐ。, near the top end as the map draws it: the second table from the top. From れぇ, keep going up the wall aisle.",
      "The draw happens at the table and ends when the 色紙 run out. If it matters more to you than おにのき's and ちぜ's 色紙, start in 東3 and walk the first three legs in reverse. With an アーリー ticket every ticket deadline still holds.",
    ],
    stops: [
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [
          {
            id: "icetea",
            todo: "Pick from the 25 small 色紙 if any are left: ミニ ¥1,000, ミニミニ ¥500. 『響け！つめあわせ』 is ¥1,000 and the set ¥3,500.",
            followers: "2.4K",
            bookmarks: 75,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "ukki",
            todo: "A 色紙 if any of the three are left: ¥500, or ¥300 for 久石奏, 1 per person. 『響け！の絵本』 is ¥500, with a clear file while they last.",
            followers: "2.8K",
            bookmarks: 38,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [
          {
            id: "murakami",
            todo: "A 色紙 if any of the nine are left: ¥1,000, 1 per person. 『Sound! Weave』 is ¥1,000.",
            followers: "2.1K",
            bookmarks: 8,
          },
        ],
      },
      {
        goal: "ticket",
        wait: "0–5 min",
        visits: [
          {
            id: "megane",
            todo: "Buy the 新刊 (¥700) and say you want a 色紙: choose one design and take its ticket. A win costs ¥300.",
            followers: "11.2K",
            bookmarks: 65,
          },
        ],
      },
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
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "aigu",
            todo: "A 色紙 if any of the four are left: ¥1,000, one per person, チノ or フユ. 『Kitty & Rabbit Diary』 is ¥500 and the アクキー ¥300 each.",
            followers: "1.3K",
            bookmarks: 8,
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
        goal: "ask",
        wait: "0–5 min",
        visits: [
          {
            id: "sim",
            todo: "Ask what the three 喜多 色紙 cost and how they are sold: neither is posted. The 新刊 is ¥500 and adults-only; the key rings are ¥500 each.",
            followers: "13.4K",
            bookmarks: 54,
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
      "夢月あき's two 色紙 go on sale at 13:30 at チ03a in 東2, just when this leg ends at the far side of 東1. If you want one, be back in 東2 a few minutes before 13:30, and go to 西2 only after チバサ's 14:30: there is no time for both in between.",
      "いとぅー's numbers go up at 13:30, on X and at テ09b: the same island as 松尾省吾, at the other end and on the other side. Winners choose in the order they come back. If you have no 抽選券 yet, テ09b before 13:00 is the last chance.",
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
      "われためがね's results go up on X at 13:30, about when you reach 西2. A win has to be collected at 東3 ヘ54b by 14:30, so look before you start on this leg.",
      "ちゃむ (こ45ab) is on the same island as 2525, on its other side and further down, as the map draws it.",
      "Dr.MU (そ23b) is on the island after けいき's せ, on its far side: the first table below the cross aisle, as the map draws it. The one 色紙 went on sale at 13:00, so by now expect only the books.",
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
      {
        wait: "0–5 min",
        visits: [
          {
            id: "chum",
            todo: "ホロライブカレンダー 2027 (¥1,000) and the フワモコ badge set (¥1,500). No 色紙 here: the four アルカナ 色紙 are at the Day 3 table.",
            followers: "3.1K",
            bookmarks: 25,
          },
        ],
      },
      {
        goal: "first-come",
        wait: "0–5 min",
        visits: [{ id: "keiki", todo: "Watercolour 色紙, 中 ¥1,000 or 小 ¥500, one per person. The 新刊 is ¥500.", followers: "5.9K", bookmarks: 38 }],
      },
      {
        goal: "first-come",
        wait: "0–2 min",
        visits: [
          {
            id: "drmu",
            todo: "『Honey Glaze』 (¥1,000). The one 色紙 went on sale at 13:00, so it is probably gone by the time this route gets here.",
            followers: "2.3K",
            bookmarks: 21,
          },
        ],
      },
      {
        wait: "about 10 min",
        visits: [
          {
            id: "nol",
            todo: "『Interlude』 (¥1,000) or the set (¥3,000). The ミニ色紙 (¥3,000) are for FANBOX supporters: apply with your fan card by 14:30.",
            followers: "39K",
            bookmarks: 89,
          },
        ],
      },
    ],
  },
  {
    id: "results",
    title: "Back in 東 · around the results",
    window: "from 14:20",
    tips: [
      "Go to タ55b in 東2 first, for チバサ's results (14:00) and the first-come sale of unclaimed 色紙 (14:30). Then walk to 東1 for these five. 海月たく's numbers go up on X at about 14:30, and a win is collected at イ30b.",
      "雪子 and めきめき face each other across the right-wall aisle. TAiGA is one island over. KUMAI is one aisle further, between ウ and エ: on the エ side, the first table below the centre cross aisle as the map draws it.",
      "Anna's books are at エ50a, 生地's table, on the same island as KUMAI: on its other side, the fifth table below the centre cross aisle as the map draws it. Anna's 色紙 are not there.",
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
      {
        wait: "0–2 min",
        visits: [
          {
            id: "anna",
            todo: "Anna's two consigned books: the new one (¥800) and the reprint (¥700), both R-18 (photo ID). Anna's 色紙 are not here, and the 色紙 on the menu are 生地's.",
            followers: "819",
            bookmarks: 10,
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
    at: "13:00",
    kind: "deadline",
    id: "ankocha",
    where: "テ09b",
    todo: "抽選券 hand-out ends. You need to have bought something and said 「色紙希望」.",
  },
  {
    at: "13:00",
    kind: "result",
    id: "drmu",
    where: "西2 そ23b",
    todo: "The one 色紙 goes on sale: first-come, and じゃんけん if several people want it. This route is still in 東1 then, so it only works if you go to 西2 before the outer-wall leg.",
  },
  {
    at: "13:30",
    kind: "result",
    id: "mutsuki",
    where: "チ03a",
    todo: "The two 色紙 go on sale: first-come, and じゃんけん if several people are waiting. Check @ymnk_deepsilky first, in case the crowd changed the plan.",
  },
  {
    at: "13:30",
    kind: "result",
    until: "14:30",
    id: "megane",
    where: "X · @meganeee31",
    todo: "Winning tickets go up on X. Collect at 東3 ヘ54b by 14:30: ¥300. This route is in 西2 then, so a win means going back to 東3 first.",
  },
  {
    at: "13:30",
    kind: "result",
    id: "ankocha",
    where: "テ09b · X @ankocha_mgmg",
    todo: "Winning numbers. Winners choose their 色紙 (¥2,000) in the order they come back, so go at once if you won.",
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
    at: "14:00",
    kind: "result",
    until: "14:30",
    id: "mof",
    where: "東7 M-19ab · X @mofmama",
    todo: "Winners announced; where is not posted, so check both. Collect by 14:30, or send a DM by then to have it sent through BOOTH: after that it is drawn again.",
  },
  {
    at: "14:00",
    kind: "deadline",
    id: "chouya",
    where: "東7 M-25ab",
    todo: "Written bids for the 幕張ちゃん 色紙 close. The lottery winners are announced on X, at a time that is not posted.",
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
  "Start in 東1's イ and ウ islands, go on to the タ island in 東2, then 東3. That puts the 抽選券 of 上村なびあ, 海月たく and チバサ in your hand about 80 minutes after you walk into 東1, well before any cut-off, with いとぅー's on the way out of 東2. The four 東7 tables come before all of it, if you want them. The one draw it cannot guarantee is れぇ's: it happens at the table and ends when the 色紙 run out.";

export const ROUTE_ASSUMES =
  "Clock times assume an アーリー ticket and being inside 東1 by about 10:40. Waits are estimates, not published figures. The circles that joined on the night of 29 Dec were put where the walk passes them and the windows were not moved, so expect to run later than they say. Go by the cut-off times, not by the windows.";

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
  "yuzuco's five 色紙, if they are sold from opening: this route gets to タ45b at about 11:15.",
  "けんご's free postcards: only a few exist, and this route gets to タ19b at about 11:20.",
  "とり姉's CHEERS!グラス: few were made, and this route gets to モ01a just after noon. Mail order afterwards is being considered.",
  "HIRO's 限定版 and 雪子's limited set: may be gone by the time you reach them.",
  "TAiGA's and KUMAI's new books, if they sell out before the last leg. The tips in the first leg are the way around that.",
  "れぇ's draw: it may be over by noon.",
  "うっきー's three 色紙 and ムラカミ's nine: first-come from opening, and this route gets to the ホ island just after noon.",
  "夢月あき's two 色紙, unless you leave the outer-wall leg for チ03a before 13:30 and put 西2 off until after チバサ's 14:30.",
  "佐倉まさち's ミニ色紙 sets, if they go in the first minutes: about 16 exist, and this route gets to ア09b at about 10:55.",
  "けい。's two 豆色紙: this route gets to チ31b at about 11:20.",
  "Dr.MU's one 色紙: it goes on sale at 13:00 in 西2, when this route is still in 東1.",
  "フブキ's five mini 色紙 and 佐倉あいぐ。's four: first-come, and this route gets to セ38a at about 11:20 and to ユ43b after noon.",
  "あいすてぃー's 25 small 色紙, if they go early: first-come as I read it, and this route gets to ホ01b just after noon.",
  "An unhurried pick-up if you win at われためがね: the result comes at 13:30, when this route has just reached 西2, and collection at ヘ54b in 東3 ends at 14:30, the same minute as チバサ's payment in 東2. If you win, leave 西2 early.",
  "Standing at more than one 14:00 result. チバサ's is at タ55b in 東2, and mof's and 蝶夜's are in 東7. mof sends a win through BOOTH if you DM by 14:30 and 蝶夜 announces on X, so チバサ's table is the one to be at.",
];

export const ROUTE_UNKNOWN: string[] = [
  "How many 色紙 ちぜ brings, and whether the ten or so in れぇ's photo are all of them. ちぜ has not posted how the 大吉色紙 are sold.",
  "How yuzuco's five 色紙 (¥3,500 each) and よしまさ's two are handed out, and what よしまさ's cost. Neither artist has posted it.",
  "The price of 夢月あき's two 色紙: it is shown only at the table.",
  "The price of mof's three lottery 色紙 and of Dr.MU's one, where mof announces the winners, and when 蝶夜 draws.",
  "How 生地's own 色紙 are sold at エ50a. Anna's are not at Comic Market at all.",
  "What the five 色紙 at ふたばめい and ふたばみい's table cost and how they are sold, and whether 空色しゅら's and 佐倉あいぐ。's are first-come as I read them.",
  "What 才谷屋龍一's twelve 色紙 and sim's three cost, how either is sold, and when 才谷屋龍一 puts them out. Which of かめえぇ〜！'s cost more than ¥3,000, and whether あいすてぃー's are first-come as I read them.",
  "Which door lets you in. This route assumes the 東1 end. From the 東3 end, walk the first three legs in reverse.",
  "Anything posted after about 04:00 on 29 Dec, when I last read the seven 色紙 artists' rules. Look at their X in the morning.",
];

export const ROUTE_CASH =
  "Keep ¥7,000 aside for wins: チバサ ¥6,000 for both sizes, れぇ ¥1,000. 上村なびあ's and 海月たく's 色紙 are free. Add ¥2,000 for いとぅー's and ¥5,000 or ¥10,000 for 蝶夜's if you take their tickets. A われためがね win is ¥300. mof's price is not posted.";

export const ROUTE_BASIS =
  "Follower counts and bookmarks were read on X at about 04:00 on 29 Dec. For the circles that joined the list later they were read later that day: at about 14:00 for shimada and 藤枝雅, at about 15:30 for けんご, whose menu had then been up for under two hours, at about 16:30 for KUMAI, and at about 23:30 for よしまさ, yuzuco, 夢月あき, うっきー, ムラカミ and ちゃむ. For まにゃ, mof, 蝶夜, 佐倉まさち, けい。, いとぅー, Anna, Dr.MU, フブキ, 空色しゅら, ふたばめい and 佐倉あいぐ。 they were read at about 00:30 on 30 Dec; Anna's stop uses the bookmarks on 生地's menu post, and ふたばめい's those on ふたばみい's. For かめえぇ〜！, 才谷屋龍一, あいすてぃー, われためがね and sim they were read at about 01:00 on 30 Dec; 才谷屋龍一 has posted no menu, so that stop uses the bookmarks on the 色紙 post you linked. Bookmarks are on each circle's menu post (for 藤枝雅 the first menu, from 28 Dec); for おにのき, チバサ and とり姉 they are on the 色紙 or goods post. The waits are guesses made from those numbers, because nobody publishes queue lengths.";

/** Stop number of each circle, counted from 1 in walking order. Two circles at one table share a number. */
export const STOP_NUMBER = new Map(
  ROUTE_LEGS.flatMap((leg) => leg.stops).flatMap((stop, i) => stop.visits.map((v): [string, number] => [v.id, i + 1])),
);

export const STOP_COUNT = ROUTE_LEGS.reduce((n, leg) => n + leg.stops.length, 0);
