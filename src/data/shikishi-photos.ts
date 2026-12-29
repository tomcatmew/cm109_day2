import type { ShikishiFigure, ShikishiShown } from "@/lib/types";

/** Link to one X post. */
const post = (handle: string, id: string) => `https://x.com/${handle}/status/${id}`;

/**
 * The works the 色紙 characters come from: the title as it is written in Japan, and what kind of
 * work it is. Not every one is an anime, so the kind is always printed next to the title.
 */
const WORKS = {
  tanpuri: { from: "名探偵プリキュア！", medium: "TV anime, 2026" },
  hiropuri: { from: "ひろがるスカイ！プリキュア", medium: "TV anime, 2023" },
  steinsGate: { from: "STEINS;GATE (シュタインズ・ゲート)", medium: "TV anime, 2011 (from the 2009 game)" },
  pukey: { from: "PUKEY GODDESS SHOT TRICK", medium: "PC game, 2026 — not an anime" },
  kaguya: { from: "超かぐや姫！", medium: "Netflix anime film" },
  watanare: { from: "わたしが恋人になれるわけないじゃん、ムリムリ!（※ムリじゃなかった!?）", medium: "TV anime, 2025 — “わたなれ” for short" },
  botan: { from: "上伊那ぼたん、酔へる姿は百合の花", medium: "TV anime, 2026" },
  yama: { from: "ヤマノススメ", medium: "TV anime, 2013–2022" },
  kubo: { from: "久保さんは僕を許さない", medium: "TV anime, 2023" },
  seihantai: { from: "正反対な君と僕", medium: "TV anime, 2026" },
  madoka: { from: "魔法少女まどか☆マギカ", medium: "TV anime, 2011" },
} as const;

/**
 * One character on a 色紙. `spot` says which one it is when the photo shows several.
 * Names are written the way the work writes them; a プリキュア name is followed by the girl's own name.
 */
function fig(work: keyof typeof WORKS, name: string, spot?: string): ShikishiFigure {
  return { ...(spot ? { spot } : {}), name, ...WORKS[work] };
}

/**
 * The 色紙 each circle has shown on X, and who is drawn on them. The key is a circle id from
 * circles.ts or a suggestion id from recommendations.ts. Read on 29 Dec 2026, 15:00–16:30 JST.
 *
 * `namedBy` records whose word each name is. Most artists name the character in the post; where
 * they do not, the name comes from fans' replies or from comparing the picture with the official
 * character art, and the entry says which. Full names and プリキュア names are filled in from the
 * works' official sites.
 */
export const SHIKISHI_SHOWN: Record<string, ShikishiShown> = {
  tibasa: {
    photos: [
      {
        id: "HaiNkGrb0AAbaCX",
        ratio: 1,
        caption: "Lottery · large (大色紙)",
        who: [fig("tanpuri", "キュアアルカナ・シャドウ（森亜るるか）")],
        namedBy: "artist",
        url: post("tibasa9", "2137113679812571191"),
      },
      {
        id: "HabvUuBbIAAibXC",
        ratio: 0.9,
        caption: "Lottery · small (小色紙)",
        who: [fig("tanpuri", "キュアアルカナ・シャドウ（森亜るるか）")],
        namedBy: "artist",
        url: post("tibasa9", "2136658218260832705"),
      },
      {
        id: "HadC-wlbsAExSgW",
        ratio: 0.92,
        caption: "Lottery · small (小色紙)",
        who: [fig("tanpuri", "キュアアンサー（明智あんな）")],
        namedBy: "artist",
        url: post("tibasa9", "2136750199976710483"),
      },
      {
        id: "HaNt08CbIAAlyHF",
        ratio: 1.03,
        caption: "Lottery · small (小色紙)",
        who: [fig("tanpuri", "小林みくる（猫耳）")],
        namedBy: "artist",
        url: post("tibasa9", "2135671410454609989"),
      },
      {
        id: "Hag6-IdaQAAbA-4",
        ratio: 1.02,
        caption: "First-come",
        who: [fig("hiropuri", "ソラ・ハレワタール")],
        namedBy: "artist",
        url: post("tibasa9", "2137022869251170507"),
      },
      {
        id: "HannqNTbsAA6Ylc",
        ratio: 0.95,
        caption: "First-come",
        who: [fig("hiropuri", "ソラ・ハレワタール")],
        namedBy: "artist",
        note: "The second ソラ, with the yellow ribbon.",
        url: post("tibasa9", "2137494216968437937"),
      },
      {
        id: "HaYBQn_bwAA75Lu",
        ratio: 1.48,
        count: 2,
        caption: "First-come · two 色紙",
        who: [fig("tanpuri", "森亜るるか", "left"), fig("tanpuri", "明智あんな", "right")],
        namedBy: "artist",
        note: "The artist names both. Which one is left and which is right is my reading.",
        url: post("tibasa9", "2136396463970390478"),
      },
    ],
    note: "All eight: four in the lottery (1 large, 3 small) and four first-come.",
  },

  kumakuma: {
    photos: [
      {
        id: "Hao9mgZbgAIPH1O",
        ratio: 0.88,
        caption: "たんプリ · Day 2",
        who: [fig("tanpuri", "森亜るるか")],
        namedBy: "artist",
        url: post("kuuma25_kuma", "2137588713425437030"),
      },
      {
        id: "HarEqiebgAAuXxl",
        ratio: 0.88,
        caption: "たんプリ · Day 2",
        who: [fig("tanpuri", "森亜るるか")],
        namedBy: "artist",
        url: post("kuuma25_kuma", "2137737223596626055"),
      },
      {
        id: "HalHvDRbMAAmz2l",
        ratio: 0.89,
        caption: "One of the two on Day 2",
        who: [fig("steinsGate", "牧瀬紅莉栖")],
        namedBy: "artist",
        note: "Only one 紅莉栖 is sold on Day 2. The artist did not say which; the other waits for Day 3.",
        url: post("kuuma25_kuma", "2137318405812461848"),
      },
      {
        id: "HalHcWdbYAA3DZT",
        ratio: 0.88,
        caption: "One of the two on Day 2",
        who: [fig("steinsGate", "牧瀬紅莉栖")],
        namedBy: "artist",
        note: "Only one 紅莉栖 is sold on Day 2. The artist did not say which; the other waits for Day 3.",
        url: post("kuuma25_kuma", "2137318066530992540"),
      },
      {
        id: "HaoFqw0bAAAXQ0-",
        ratio: 0.91,
        caption: "Day not stated",
        who: [fig("pukey", "ファム・スール")],
        namedBy: "artist",
        note: "The artist has not said which day this one is sold.",
        url: post("kuuma25_kuma", "2137527219237089377"),
      },
      {
        id: "HalTtF_asAAL12w",
        ratio: 0.9,
        caption: "Day not stated",
        who: [fig("pukey", "ファム・スール")],
        namedBy: "artist",
        note: "The artist has not said which day this one is sold.",
        url: post("kuuma25_kuma", "2137331553206411694"),
      },
    ],
    note: "Not pictured, because they are sold on Day 3 only: the other STEINS;GATE 色紙 (鈴羽 ×3, ルカ子 and オカリン, with フェイリス planned). That the るるか ones are for Day 2 is my reading: Day 2 is the artist's たんプリ day.",
  },

  kurage: {
    photos: [
      {
        id: "HaoheG9bAAEj_WF",
        ratio: 0.75,
        caption: "Drawn by 稲脊ア龍",
        who: [fig("kaguya", "綾紬芦花")],
        namedBy: "artist",
        url: post("inasearyu", "2135648350229967070"),
      },
    ],
    note: "The only one shown so far. 稲脊ア龍 expects to add two more and 海月たく is drawing some too; no pictures of those yet.",
  },

  chize: {
    photos: [
      {
        id: "HanZO_dbwAAwqfH",
        ratio: 1.04,
        count: 5,
        caption: "大吉色紙 · five in one photo",
        who: [
          fig("kaguya", "かぐや", "top left"),
          fig("kaguya", "酒寄彩葉", "top middle"),
          fig("kaguya", "月見ヤチヨ", "top right"),
          fig("kaguya", "駒沢乃依", "bottom left"),
          fig("kaguya", "綾紬芦花", "bottom right"),
        ],
        namedBy: "look",
        note: "The artist names nobody. 駒沢乃依 is the one I am least sure of.",
        url: post("chizechize", "2137478593936765281"),
      },
    ],
    note: "The artist wrote that more may be added if there is time.",
  },

  oninoki: {
    photos: [
      {
        id: "HaoJ828acAE2qGV",
        ratio: 1.33,
        count: 5,
        caption: "わたなれ色紙 · five designs, two of each",
        who: [
          fig("watanare", "琴紗月", "top left"),
          fig("watanare", "小柳香穂", "top right"),
          fig("watanare", "王塚真唯", "bottom left"),
          fig("watanare", "甘織れな子", "bottom middle"),
          fig("watanare", "瀬名紫陽花", "bottom right"),
        ],
        namedBy: "look",
        note: "The artist names the work (“わたなれ色紙”), not the characters. The other four each hold a small れな子 doll.",
        url: post("oninokiiiiii", "2137531920464719933"),
      },
    ],
  },

  nabia: {
    photos: [
      {
        id: "HaoJ-Q_akAAaWld",
        ratio: 1.33,
        count: 6,
        caption: "The six finished by Dec 28",
        who: [],
        namedBy: "look",
        note: "They overlap in the photo, so not every one can be made out.",
        url: post("2015chaosgroup", "2137531957001281543"),
      },
      {
        id: "HaibRB_bEAEPexP",
        ratio: 1.33,
        caption: "“上伊那色紙”",
        who: [fig("botan", "上伊那ぼたん"), fig("botan", "砺波いぶき")],
        namedBy: "look",
        note: "The artist names the work. That these are its two leads is my reading.",
        url: post("2015chaosgroup", "2137128751871988030"),
      },
      {
        id: "HaEo58qbMAA0MbY",
        ratio: 1.24,
        caption: "“ちょっと真面目に色紙”",
        who: [fig("watanare", "甘織れな子"), fig("watanare", "瀬名紫陽花")],
        namedBy: "look",
        note: "Posted without names. れな子 is clear from the × hair clips; 紫陽花 is my reading.",
        url: post("2015chaosgroup", "2135032679515250937"),
      },
      {
        id: "HZ_MkI-a8AEuhcD",
        ratio: 0.75,
        caption: "“色紙リハビリ”",
        who: [fig("watanare", "甘織れな子")],
        namedBy: "artist",
        url: post("2015chaosgroup", "2134649674137248238"),
      },
      {
        id: "HaoYOfLbgAAMocI",
        ratio: 1.33,
        caption: "Display only",
        who: [fig("kaguya", "酒寄彩葉"), fig("kaguya", "かぐや")],
        namedBy: "artist",
        note: "“展示用のいろかぐ色紙”: on show at the table, not in the lottery.",
        away: true,
        url: post("2015chaosgroup", "2137547629102002365"),
      },
    ],
    note: "Which 色紙 a winner gets is random, and the artist was aiming for ten, so expect some that are not pictured.",
  },

  ree: {
    photos: [],
    note: "No 色紙 picture posted. On Dec 29 the menu still showed a blank 色紙 marked “※制作中…”, and the artist was drawing until the train left. The two new books are 超かぐや姫！ and ぼっち・ざ・ろっく！.",
  },

  natsuki: {
    photos: [
      {
        id: "HakLl3IaMAA0d8D",
        ratio: 0.84,
        caption: "No. 1 · maid outfit",
        who: [fig("yama", "雪村あおい")],
        namedBy: "replies",
        url: post("natsukiyou1", "2137252252234711151"),
      },
      {
        id: "HakLl3HaIAAH1Ty",
        ratio: 0.81,
        caption: "No. 2 · hair up",
        who: [fig("yama", "雪村あおい")],
        namedBy: "replies",
        note: "Named in one reply. The same hair clips as No. 1.",
        url: post("natsukiyou1", "2137252252234711151"),
      },
      {
        id: "HakLl3NbsAAEB9-",
        ratio: 0.85,
        caption: "No. 3",
        who: [fig("yama", "倉上ひなた")],
        namedBy: "replies",
        note: "Named in one reply.",
        url: post("natsukiyou1", "2137252252234711151"),
      },
      {
        id: "HakLl28aMAA0M7D",
        ratio: 0.81,
        caption: "No. 4",
        who: [fig("kubo", "久保渚咲")],
        namedBy: "replies",
        note: "“久保さん” in more than ten replies.",
        url: post("natsukiyou1", "2137252252234711151"),
      },
      {
        id: "HakLl3KbUAAWjTa",
        ratio: 0.83,
        caption: "No. 5",
        who: [fig("seihantai", "鈴木みゆ")],
        namedBy: "replies",
        note: "“鈴木” in three replies. She matches the official character art too.",
        url: post("natsukiyou1", "2137252252234711151"),
      },
      {
        id: "Hao--eGbQAAw4SC",
        ratio: 0.56,
        caption: "No. 6 · bunny outfit",
        who: [fig("yama", "雪村あおい")],
        namedBy: "replies",
        url: post("natsukiyou1", "2137590222397554795"),
      },
      {
        id: "Hao--eAagAAZnck",
        ratio: 0.56,
        caption: "No. 7",
        who: [fig("madoka", "佐倉杏子")],
        namedBy: "artist",
        note: "“友達が好きってことで描いた佐倉杏子”.",
        url: post("natsukiyou1", "2137528980580495742"),
      },
      {
        id: "HakLl29boAA72fZ",
        ratio: 1.03,
        caption: "No. 8 · rough sketch",
        who: [fig("yama", "青羽ここな")],
        namedBy: "replies",
        note: "Still a rough sketch on Dec 29, not yet on 色紙.",
        url: post("natsukiyou1", "2137252252234711151"),
      },
    ],
    note: "The lottery post names nobody. Except for No. 7, the names are what fans call each one in their replies to it.",
  },

  "rec-tennis": {
    photos: [
      {
        id: "Hark6zVbwAAYmiR",
        ratio: 0.96,
        caption: "First-come",
        who: [fig("kaguya", "綾紬芦花")],
        namedBy: "artist",
        url: post("te7nn2is8", "2137772676886548869"),
      },
      {
        id: "HapIYSMbIAA2E5p",
        ratio: 0.9,
        caption: "From the afternoon",
        who: [fig("kaguya", "酒寄彩葉")],
        namedBy: "artist",
        url: post("te7nn2is8", "2137685028348006686"),
      },
    ],
  },

  "rec-maamaa": {
    photos: [
      {
        id: "HapDuXXaYAABxJT",
        ratio: 0.85,
        caption: "“コミケ色紙”",
        who: [fig("kaguya", "月見ヤチヨ", "left"), fig("kaguya", "酒寄彩葉", "right")],
        namedBy: "look",
        note: "Posted without names.",
        url: post("EiNeEna_mikan", "2137595443156783435"),
      },
    ],
  },
};
