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
  bocchi: { from: "ぼっち・ざ・ろっく！", medium: "TV anime, 2022" },
  kamitsubaki: { from: "KAMITSUBAKI STUDIO", medium: "Virtual singer — not an anime" },
  hololive: { from: "ホロライブ", medium: "VTuber — not an anime" },
  eupho: { from: "響け！ユーフォニアム", medium: "TV anime, 2015–2024" },
  nadesico: { from: "機動戦艦ナデシコ", medium: "TV anime, 1996–1997" },
  miku: { from: "初音ミク", medium: "Virtual singer — not an anime" },
  rkmusic: { from: "RK Music", medium: "Virtual singer — not an anime" },
  hathaway: { from: "機動戦士ガンダム 閃光のハサウェイ", medium: "Anime films, from 2021" },
  votoms: { from: "装甲騎兵ボトムズ", medium: "TV anime, 1983–1984" },
  haiiro: { from: "装甲騎兵ボトムズ 灰色の魔女", medium: "Anime film, 2026" },
  garupan: { from: "ガールズ&パンツァー", medium: "TV anime, 2012–2013" },
  gochiusa: { from: "ご注文はうさぎですか？", medium: "TV anime, 2014–2020" },
  adachi: { from: "足立レイ", medium: "Virtual singer — not an anime" },
  lycoris: { from: "リコリス・リコイル", medium: "TV anime, 2022" },
  saitaniOwn: { from: "才谷屋龍一's own characters", medium: "Original characters — not an anime" },
} as const;

/**
 * One character on a 色紙. `spot` says which one it is when the photo shows several.
 * Names are written the way the work writes them; a プリキュア name is followed by the girl's own name.
 */
function fig(work: keyof typeof WORKS, name: string, spot?: string): ShikishiFigure {
  return { ...(spot ? { spot } : {}), name, ...WORKS[work] };
}

/** まにゃ's 雪ミク 色紙, in the order the post shows them. All 19 photos are in one post. */
const MANYA_YUKI = [
  "HatrD12bQAAewc6",
  "HatrD12a4AAle7H",
  "HatrD1wbsAEs1eO",
  "HatrD11bIAAJAG-",
  "HatrD10bwAAGrSh",
  "HatrD1zbUAAyw2x",
  "HatrD17bYAASBG_",
  "HatrD17aQAAoTvU",
  "HatrD1-asAALFHG",
  "HatrD2LbAAA9Nys",
  "HatrD15a8AACzI6",
  "HatrD11bUAA6dal",
  "HatrD2ca8AA7ccr",
  "HatrD2EaUAAX2Fi",
  "HatrD19agAA_cvu",
  "HatrD1-aoAAk19c",
  "HatrD2IbIAATOrA",
  "HatrD2BaEAEQe9f",
  "HatrD2IaUAAlCj9",
];
/** The two of them that were photographed sideways. */
const MANYA_WIDE = new Set(["HatrD17bYAASBG_", "HatrD2BaEAEQe9f"]);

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
    photos: [
      {
        id: "HatDeCFawAAet9T",
        ratio: 1.81,
        count: 10,
        caption: "About ten · shown on the evening of Dec 29",
        who: [
          fig("bocchi", "後藤ひとり", "bottom left"),
          fig("bocchi", "喜多郁代", "bottom middle"),
          fig("bocchi", "山田リョウ", "top"),
          fig("bocchi", "伊地知虹夏", "top"),
          fig("kaguya", "月見ヤチヨ", "far right"),
        ],
        namedBy: "look",
        note: "“HITORI”, “KITA” and “bokita” (ひとり with 喜多) are written on three of them; the other names are my reading. The artist says one is のぞみぞ. I could not place the fox-eared girl at the bottom right.",
        url: post("ree_kkr", "2137876638582882429"),
      },
    ],
    note: "Only lottery winners can buy one, and which you get was not explained. The two new books are 超かぐや姫！ and ぼっち・ざ・ろっく！.",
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

  maamaa: {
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

  koinu: {
    photos: [
      {
        id: "HaeOlgLbEAApQFa",
        ratio: 1,
        caption: "The first one · Dec 26",
        who: [fig("tanpuri", "キュアアルカナ・シャドウ（森亜るるか）")],
        namedBy: "look",
        note: "Posted without a name. She matches the cover of the artist's new book.",
        url: post("pona_pupil", "2136833331149128172"),
      },
      {
        id: "HaoqsYQboAA5Lfz",
        ratio: 1.33,
        count: 2,
        caption: "Added Dec 28 · two 色紙",
        who: [fig("tanpuri", "キュアアンサー（明智あんな）", "left"), fig("tanpuri", "キュアミスティック（小林みくる）", "right")],
        namedBy: "look",
        note: "Posted without names. Matched by the hair, the cat ears and the heart brooch.",
        url: post("pona_pupil", "2137567925863354781"),
      },
      {
        id: "HasX8fwb0AAvrZh",
        ratio: 1.33,
        count: 4,
        caption: "Added Dec 29 · four 色紙",
        who: [fig("tanpuri", "森亜るるか", "top right")],
        namedBy: "look",
        note: "Posted without names. The one at the top right wears 森亜るるか's black ribbon. I could not match the other three with any confidence: the artist's book covers プリキュア from 2023 to 2026.",
        url: post("pona_pupil", "2137828786070749472"),
      },
    ],
    note: "All seven: 1 + 2 + 4. A winner chooses which one to take.",
  },

  keiki: {
    photos: [
      {
        id: "HaqyXuVbQAIYkDz",
        ratio: 1,
        count: 7,
        caption: "Watercolour originals · seven in one photo",
        who: [fig("kamitsubaki", "ヰ世界情緒"), fig("kamitsubaki", "花譜")],
        namedBy: "look",
        note: "The artist names nobody. The grey-haired girl under the umbrella looks like ヰ世界情緒 and the two pink-haired ones like 花譜; that is my reading. The artist says some are from 原神 (“原神が混ざってるのは、私が描きたくなっちゃって”): probably the blond ones and the green-haired one.",
        url: post("youmkz", "2137717144301482193"),
      },
    ],
    note: "The artist hoped to paint more on Dec 29; no later photo.",
  },

  nol: {
    photos: [
      {
        id: "Hapv1U5aUAASjSC",
        ratio: 1.33,
        count: 2,
        caption: "Mini 色紙 · No. 1 (left), No. 2 (right)",
        who: [fig("hololive", "星街すいせい")],
        namedBy: "artist",
        note: "The X post only says “キラギラにしてみた”; the artist's FANBOX notice calls them “すいちゃんの直筆ミニ色紙”. The notice numbers them “1番（左）” and “2番（右）” in its own photo, which I have not seen: I take it to be this one.",
        url: post("nolc_00", "2137643940677640385"),
      },
    ],
    note: "The artist may also bring large 色紙 if there is time.",
  },

  yoshimasa: {
    photos: [
      {
        id: "HatVhZraAAAvg1g",
        ratio: 0.9,
        caption: "One of the two",
        who: [fig("nadesico", "ホシノ・ルリ")],
        namedBy: "look",
        url: post("YoshimasaYM", "2137896495081009619"),
      },
      {
        id: "HatVhZragAAm_2X",
        ratio: 0.75,
        caption: "The other one · signed 2026.12.29",
        who: [fig("nadesico", "ミスマル・ユリカ")],
        namedBy: "look",
        url: post("YoshimasaYM", "2137896495081009619"),
      },
    ],
    note: "Posted without names. ホシノ・ルリ and ミスマル・ユリカ are the two heroines of the series, and matching them by the hair is my reading. The mosaic squares are only on the photos: the real 色紙 have none.",
  },

  yuzuco: {
    photos: [
      {
        id: "HatStQPbcAAr0d1",
        ratio: 1.33,
        count: 5,
        caption: "All five · ¥3,500 each",
        who: [fig("tanpuri", "森亜るるか")],
        namedBy: "artist",
        note: "“全部森亜です！”: all five are 森亜るるか, each in a different pose.",
        url: post("yu_zu_co_kuro", "2137893391308587270"),
      },
    ],
    note: "Each is dated 2026.12.30. How they are sold is not posted.",
  },

  mutsuki: {
    photos: [
      {
        id: "Hasq0pNbgAAnIFY",
        ratio: 1.35,
        count: 2,
        caption: "Both 色紙 · sold from 13:30",
        who: [fig("tanpuri", "キュアアルカナ・シャドウ（森亜るるか）")],
        namedBy: "artist",
        note: "The artist shows only part of each. See the real colours and the price at the table (“実物の色味＋値段は会場で確認してください”).",
        url: post("ymnk_deepsilky", "2137851472255861161"),
      },
    ],
    note: "Two in all, at an adults-only table.",
  },

  ukki: {
    photos: [
      {
        id: "HatNwA5bUAA4rP6",
        ratio: 1.86,
        count: 3,
        caption: "All three · first-come",
        who: [fig("eupho", "黒江真由", "left"), fig("eupho", "黄前久美子", "middle"), fig("eupho", "久石奏", "right")],
        namedBy: "look",
        note: "The artist names only 奏, the one with “ごめん…” written beside the repainted scarf. The other two are my reading: the long straight hair and blue eyes of 真由, the wavy bob of 久美子.",
        url: post("seraphit19", "2137887943083937907"),
      },
    ],
    note: "¥500 each, and ¥300 for 奏. The artist wanted to draw 麗奈 too (“麗奈も描きたかったぁ”).",
  },

  murakami: {
    photos: [
      {
        id: "HaoAcKOaUAATh6O",
        ratio: 1.11,
        count: 9,
        caption: "All nine · ¥1,000 each, first-come",
        who: [
          fig("eupho", "鎧塚みぞれ", "top row, 1st"),
          fig("eupho", "傘木希美", "top row, 2nd"),
          fig("eupho", "中川夏紀", "top row, 3rd"),
          fig("eupho", "吉川優子", "top row, 4th"),
          fig("eupho", "高坂麗奈", "middle row, 1st"),
          fig("eupho", "黄前久美子", "middle row, 2nd"),
          fig("eupho", "佐々木梓", "middle row, 3rd"),
          fig("eupho", "久石奏", "bottom row, 1st"),
          fig("eupho", "黒江真由", "bottom row, 2nd"),
        ],
        namedBy: "artist",
        note: "The artist lists the nine names. Which 色紙 is whose is my reading, counted from the left in each row.",
        url: post("insotsusenpai", "2137521467508314364"),
      },
    ],
    note: "Nine in all, one per person.",
  },

  chum: {
    photos: [
      {
        id: "HatXY2ybEAEEl8J",
        ratio: 1,
        count: 4,
        caption: "Day 3 only · the four 色紙 on the rack",
        who: [fig("tanpuri", "キュアアルカナ（森亜るるか）")],
        namedBy: "artist",
        note: "The artist writes “アルカナ” for all four. Each is dated 2026.12.31, the Day 3 date. The two cut-out panels in front are the ones given away.",
        url: post("mikuzin24", "2137898547542683856"),
      },
    ],
    note: "None of these is at the Day 2 table.",
  },

  manya: {
    photos: MANYA_YUKI.map((id) => ({
      id,
      ratio: MANYA_WIDE.has(id) ? 1.78 : 0.56,
      caption: "One of the 雪ミク 色紙",
      who: [],
      namedBy: "artist" as const,
      url: post("manya_sora", "2137920284061733234"),
    })),
    note: "All 19 photos are 雪ミク, in the artist's words: 初音ミク in her winter outfits, a virtual singer and not an anime. Until 11:59 one person can buy one of them. The other 色紙 on the table, and a friend's small ones, are not in these photos.",
  },

  mof: {
    photos: [
      {
        id: "Hatd8RQbIAIVtm6",
        ratio: 0.75,
        caption: "Lottery · 大色紙, framed",
        who: [fig("miku", "雪ミク 2017")],
        namedBy: "artist",
        note: "“SNOW MIKU 2017” is written on it.",
        url: post("mofmama", "2137908346586071211"),
      },
      {
        id: "Hatd-WPbwAA4aK1",
        ratio: 0.75,
        caption: "Lottery · 大色紙, framed",
        who: [fig("miku", "桜ミク")],
        namedBy: "artist",
        url: post("mofmama", "2137908346586071211"),
      },
      {
        id: "HateByjbgAAQv0r",
        ratio: 0.75,
        caption: "Lottery · 中色紙, in a decorated frame",
        who: [fig("miku", "「めたもる」")],
        namedBy: "artist",
        note: "“めたもる” is the artist's own name for this ミク. The heart ornaments and the rabbit match the 雪ミク 2027 key ring on the menu, so I take it to be that design.",
        url: post("mofmama", "2137908346586071211"),
      },
    ],
    note: "All three are handed over framed. Winners are announced at 14:00.",
  },

  chouya: {
    photos: [
      {
        id: "HahuNjdbsAANZS5",
        ratio: 1,
        caption: "Lottery ① · 中 size · ¥5,000",
        who: [fig("miku", "初音ミク")],
        namedBy: "artist",
        url: post("Chouyax_x", "2137079216177140218"),
      },
      {
        id: "Haotp2_aMAAUBlJ",
        ratio: 1.01,
        caption: "Lottery ② · 大 size · ¥10,000",
        who: [fig("miku", "初音ミク")],
        namedBy: "artist",
        note: "The artist calls this one ウインクミク.",
        url: post("Chouyax_x", "2137571367486943597"),
      },
    ],
    note: "The third 色紙, 幕張ちゃん on a 大 board, goes by written bids until 14:00. I found no photo of it on X.",
  },

  masachi: {
    photos: [
      {
        id: "HatUoVqacAA7ZMJ",
        ratio: 0.82,
        count: 16,
        caption: "The 16 ミニ色紙 for the 新刊セット",
        who: [fig("kaguya", "酒寄彩葉", "top row, 2nd")],
        namedBy: "look",
        note: "Posted without names, and I named only the one I am sure of. You pick face down, so this shows what you might get, not what you will.",
        url: post("masamasan", "2137895512942821821"),
      },
    ],
    note: "One comes with each ¥1,000 新刊セット. The artist said a few more might be drawn.",
  },

  ankocha: {
    photos: [
      {
        id: "HasoFjTa8AAKz6I",
        ratio: 1,
        count: 4,
        caption: "Four of the lottery 色紙 · ¥2,000 each",
        who: [fig("madoka", "暁美ほむら", "bottom right")],
        namedBy: "look",
        note: "Posted without names. The black hairband and the long hair gave me this one; I could not match the other three with any confidence. Each is dated 2026.12.30.",
        url: post("ankocha_mgmg", "2137846535690072361"),
      },
    ],
    note: "More may have been added on the night of 29 Dec. Winners choose in the order they come back.",
  },

  sorashina: {
    photos: [
      {
        id: "HatBxjKakAATmqi",
        ratio: 1,
        caption: "豆色紙 · ¥500",
        who: [fig("tanpuri", "森亜るるか")],
        namedBy: "artist",
        note: "The artist writes “るるかちゃん&マシュ”: マシュ is the purple fairy beside her, partly under the gold border.",
        url: post("sorashinakei_k", "2137874774013735392"),
      },
      {
        id: "HatBxjUaYAALtCh",
        ratio: 1,
        caption: "豆色紙 · ¥500 · posted without a name",
        who: [],
        namedBy: "look",
        url: post("sorashinakei_k", "2137874774013735392"),
      },
    ],
    note: "One person can buy only one of the two.",
  },

  anna: {
    photos: [
      {
        id: "HasSuj4b0AAHJ-g",
        ratio: 0.89,
        caption: "Not sold or shown at C109",
        who: [fig("kaguya", "月見ヤチヨ")],
        namedBy: "artist",
        away: true,
        note: "“Yachiyo” is written on it.",
        url: post("x20285129463", "2137823048258756691"),
      },
    ],
    note: "Anna has posted several 色紙 this month. None of them is at エ50a: only the two books are consigned there.",
  },

  drmu: {
    photos: [
      {
        id: "HasjC08bgAAPtDJ",
        ratio: 0.91,
        caption: "The one 色紙 · on sale from 13:00",
        who: [fig("rkmusic", "HACHI")],
        namedBy: "look",
        note: "Posted without a name. The bee-striped hair clip and the plaster on the nose are HACHI's, and the circle's books show the same character.",
        url: post("misu__0300", "2137851124837216499"),
      },
    ],
  },

  fubuki: {
    photos: [
      {
        id: "Hai1ffuaYAAT6fq",
        ratio: 1,
        caption: "Mini 色紙 · ¥1,000",
        who: [fig("hathaway", "ハサウェイ・ノア")],
        namedBy: "artist",
        url: post("fubuki_pix", "2137157584037740579"),
      },
      {
        id: "Hai1ffuaAAALNcr",
        ratio: 1,
        caption: "Mini 色紙 · ¥1,000",
        who: [fig("hathaway", "イラム・マサム")],
        namedBy: "artist",
        url: post("fubuki_pix", "2137157584037740579"),
      },
      {
        id: "Hai1ffuaYAEhDR9",
        ratio: 1,
        caption: "Mini 色紙 · ¥1,000",
        who: [fig("votoms", "キリコ・キュービィー")],
        namedBy: "artist",
        url: post("fubuki_pix", "2137157584037740579"),
      },
      {
        id: "HatKDRVbYAAFRpV",
        ratio: 1,
        caption: "Mini 色紙 · ¥1,000 · added Dec 29",
        who: [fig("haiiro", "アッシュ・ヴァンプス")],
        namedBy: "artist",
        url: post("fubuki_pix", "2137883875892515072"),
      },
      {
        id: "HatKDRZbQAEtZvI",
        ratio: 1,
        caption: "Mini 色紙 · ¥1,000 · added Dec 29",
        who: [fig("haiiro", "マキ・シュタウフェンベルク")],
        namedBy: "artist",
        url: post("fubuki_pix", "2137883875892515072"),
      },
    ],
    note: "The artist gives the names in each post, in the order of the photos. Five in all, first-come.",
  },

  sorairo: {
    photos: [
      {
        id: "HatYwTFbkAEwQ5T",
        ratio: 0.75,
        caption: "Large · ¥2,000 · the only one",
        who: [fig("garupan", "西住みほ", "left"), fig("garupan", "島田愛里寿", "right")],
        namedBy: "artist",
        note: "“MIHO & ALICE” is written on it.",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTRbEAASUfg",
        ratio: 0.75,
        caption: "Medium · ¥1,000",
        who: [fig("garupan", "ユリ"), fig("garupan", "ヨウコ")],
        namedBy: "artist",
        note: "The artist names the pair as ユリ&ヨウコ; I cannot say which is which.",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTOagAAFRXK",
        ratio: 0.75,
        caption: "Medium · ¥1,000",
        who: [fig("garupan", "澤梓")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTLa0AA8DfX",
        ratio: 0.75,
        caption: "Medium · ¥1,000",
        who: [fig("garupan", "押田ルカ", "left"), fig("garupan", "安藤レナ", "right")],
        namedBy: "artist",
        note: "“ANDO × OSHIDA” is written on it.",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTJakAAe95y",
        ratio: 0.75,
        caption: "Medium · ¥1,000",
        who: [fig("garupan", "アンチョビ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTTakAEsoxW",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "ローズヒップ")],
        namedBy: "artist",
        note: "The artist's list says “ロズ山” here.",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTJbUAARgLM",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "逸見エリカ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTNa4AAQi-b",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "西住みほ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTLbEAAxq8h",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "フリント")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwWobcAAM-83",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "ケイ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTOaEAAuQke",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "お銀")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTOagAEFHEt",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "ねこにゃ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
      {
        id: "HatYwTPaQAAsv6F",
        ratio: 0.75,
        caption: "Small · ¥500",
        who: [fig("garupan", "カチューシャ")],
        namedBy: "artist",
        url: post("Shurasora_y_m", "2137900063246692650"),
      },
    ],
    note: "The artist lists the names by size in the post. Which photo is which follows the order of that list and what each 色紙 shows.",
  },

  futahane: {
    photos: [
      {
        id: "HatPkqtbcAAQWbh",
        ratio: 0.87,
        caption: "By ふたばめい",
        who: [fig("tanpuri", "森亜るるか")],
        namedBy: "look",
        note: "Posted without names. The sisters' book is about るるか and くれあ, and ふたばめい marks るるか with a white heart and くれあ with a blue one. She writes your name in the empty space.",
        url: post("meeei8818", "2137889948384825691"),
      },
      {
        id: "HatPkrAbgAA-QbK",
        ratio: 0.88,
        caption: "By ふたばめい",
        who: [fig("tanpuri", "帆羽くれあ")],
        namedBy: "look",
        url: post("meeei8818", "2137889948384825691"),
      },
      {
        id: "HakxDQdaUAAcPrp",
        ratio: 1.14,
        caption: "By ふたばみい",
        who: [fig("tanpuri", "森亜るるか"), fig("tanpuri", "帆羽くれあ")],
        namedBy: "artist",
        note: "Posted as “るるくれ色紙”. The two wear other colours here than on the other 色紙. I take these for their プリキュア forms, but the post does not say.",
        url: post("mii8818", "2137293435824734487"),
      },
      {
        id: "HatO9OAa4AAKX7c",
        ratio: 1.15,
        caption: "By ふたばみい · added Dec 29",
        who: [fig("tanpuri", "帆羽くれあ", "left"), fig("tanpuri", "森亜るるか", "right")],
        namedBy: "artist",
        url: post("mii8818", "2137889266646815113"),
      },
      {
        id: "HatO9NzbIAAzTDF",
        ratio: 1.12,
        caption: "By ふたばみい · small size",
        who: [fig("tanpuri", "帆羽くれあ", "left"), fig("tanpuri", "森亜るるか", "right")],
        namedBy: "artist",
        url: post("mii8818", "2137889266646815113"),
      },
    ],
    note: "Five shown by the two sisters. No price or method is posted.",
  },

  aigu: {
    photos: [
      {
        id: "HatENKmacAERQwq",
        ratio: 1.63,
        count: 2,
        caption: "The two チノ 色紙",
        who: [fig("gochiusa", "チノ（香風智乃）")],
        namedBy: "artist",
        url: post("saqur4_qpN", "2137877446712328474"),
      },
      {
        id: "HatENKgbUAAYsQh",
        ratio: 1.59,
        count: 2,
        caption: "The two フユ 色紙",
        who: [fig("gochiusa", "フユ（風衣葉冬優）")],
        namedBy: "artist",
        url: post("saqur4_qpN", "2137877446712328474"),
      },
    ],
    note: "The menu says two of チノ and two of フユ. Which photo shows which pair is my reading of the hair clips. ¥1,000 each, one per person.",
  },

  kame: {
    photos: [
      {
        id: "HakaI9rbwAAEIyr",
        ratio: 0.9,
        caption: "色紙 No. 1",
        who: [fig("miku", "初音ミク")],
        namedBy: "artist",
        note: "“着物ミクさん”: in a kimono, for the New Year.",
        url: post("kameee__39", "2137268252598481117"),
      },
      {
        id: "Hak1LCuacAAGz0R",
        ratio: 0.89,
        caption: "色紙 No. 2",
        who: [fig("adachi", "足立レイ")],
        namedBy: "artist",
        url: post("kameee__39", "2137297969049383030"),
      },
      {
        id: "HaliMcfaMAE5KpW",
        ratio: 0.86,
        caption: "色紙 No. 3",
        who: [fig("miku", "初音ミク")],
        namedBy: "artist",
        note: "“全バニー初音ミク”: in a bunny suit.",
        url: post("kameee__39", "2137347470401384903"),
      },
      {
        id: "HamvSo2bwAARNhE",
        ratio: 0.9,
        caption: "色紙 No. 4",
        who: [fig("adachi", "足立レイ")],
        namedBy: "artist",
        note: "She shows off the word からあげ that she has just written.",
        url: post("kameee__39", "2137432240519090667"),
      },
      {
        id: "Hatp2eTaYAAxWzI",
        ratio: 0.86,
        caption: "色紙 No. 5",
        who: [fig("miku", "初音ミク")],
        namedBy: "artist",
        note: "“テストの点が悪かったミクちゃん”: a ミク who did badly on a test.",
        url: post("kameee__39", "2137918837995851933"),
      },
      {
        id: "HatpIAsasAAi6Gf",
        ratio: 1.33,
        count: 5,
        caption: "The five together · evening of Dec 29",
        who: [fig("miku", "初音ミク"), fig("adachi", "足立レイ")],
        namedBy: "artist",
        url: post("kameee__39", "2137918040604115215"),
      },
    ],
    note: "Priced from ¥3,000. More were being drawn in the small hours of Dec 30. These five are by かめえぇ〜！; the helper ときたりん's are not pictured here.",
  },

  saitani: {
    photos: [
      {
        id: "HattsypbIAAoWtp",
        ratio: 0.75,
        count: 4,
        caption: "Mini · the four リコリコ",
        who: [fig("lycoris", "錦木千束", "top left"), fig("lycoris", "井ノ上たきな", "top right"), fig("lycoris", "クルミ", "bottom left"), fig("lycoris", "中原ミズキ", "bottom right")],
        namedBy: "artist",
        note: "Each 色紙 has the name written in its corner.",
        url: post("xxsaitaniyaxx", "2137923080257478942"),
      },
      {
        id: "HatdrEtaAAAahHm",
        ratio: 0.75,
        count: 3,
        caption: "Mini · three more",
        who: [fig("saitaniOwn", "リベット", "top left"), fig("saitaniOwn", "スパラ", "top right"), fig("saitaniOwn", "エレン", "bottom")],
        namedBy: "artist",
        note: "The artist drew リベット because someone at COMITIA asked for a “パワパス” 色紙. I take all three for the artist's own characters; the posts do not say which work スパラ and エレン are from.",
        url: post("xxsaitaniyaxx", "2137905453158027566"),
      },
      {
        id: "Hat7uJhbsAAc9Qr",
        ratio: 1.33,
        count: 2,
        caption: "Middle size · two",
        who: [fig("lycoris", "中原ミズキ", "left"), fig("lycoris", "クルミ", "right")],
        namedBy: "artist",
        note: "ミズキ is in a Santa outfit.",
        url: post("xxsaitaniyaxx", "2137938490080059739"),
      },
      {
        id: "HatDz0qacAADib4",
        ratio: 1.33,
        count: 2,
        caption: "Full size · two, before colouring",
        who: [fig("saitaniOwn", "梨紗", "left"), fig("saitaniOwn", "聡子", "right")],
        namedBy: "artist",
        note: "“クリスマス梨紗と聡子”. I take them for the artist's own characters: 聡子 and 梨紗 were on the 色紙 at COMITIA, which takes original work only. The posts name no work.",
        url: post("xxsaitaniyaxx", "2137877014808023445"),
      },
      {
        id: "HatM_Q6bUAA53c2",
        ratio: 0.75,
        caption: "Full size · before colouring",
        who: [fig("saitaniOwn", "心寧")],
        namedBy: "artist",
        url: post("xxsaitaniyaxx", "2137887107515568322"),
      },
    ],
    note: "Twelve in all: seven mini, two middle size and three full size. No price is posted.",
  },

  icetea: {
    photos: [
      {
        id: "HarREBZaAAACCp8",
        ratio: 0.86,
        count: 9,
        caption: "ミニ色紙 · ¥1,000 · nine",
        who: [
          fig("eupho", "吉川優子", "middle row, 1st"),
          fig("eupho", "中川夏紀", "middle row, 1st"),
          fig("eupho", "田中あすか", "top row, 3rd"),
        ],
        namedBy: "look",
        note: "Posted without names. Two characters on each. The ribbon and the ponytail make the middle-left pair 優子 and 夏紀, and the glasses make one of the top-right pair あすか: my reading. I would be guessing at the others.",
        url: post("yumetokiseki", "2137751343481987164"),
      },
      {
        id: "HarREBOaIAAbD77",
        ratio: 1.02,
        count: 16,
        caption: "ミニミニ色紙 · ¥500 · sixteen",
        who: [fig("eupho", "田中あすか", "bottom row, 1st")],
        namedBy: "look",
        note: "Posted without names. One character on each. あすか in the witch's hat is my reading; I would be guessing at the others.",
        url: post("yumetokiseki", "2137751343481987164"),
      },
    ],
    note: "All 25 are in watercolour, dated 2026.12.30 and signed icetea.",
  },

  megane: {
    photos: [
      {
        id: "HaoarSKaQAAqUPk",
        ratio: 1.67,
        count: 2,
        caption: "Two of the 色紙 · ¥300 each, by lottery",
        who: [
          fig("eupho", "傘木希美", "left 色紙"),
          fig("eupho", "鎧塚みぞれ", "left 色紙"),
          fig("eupho", "吉川優子", "right 色紙"),
          fig("eupho", "中川夏紀", "right 色紙"),
        ],
        namedBy: "look",
        note: "Posted without names. The book is about the 南中カルテット and these are its four: 希美 and みぞれ on the left 色紙, 優子 and 夏紀 on the right one.",
        url: post("meganeee31", "2137550310340186577"),
      },
    ],
    note: "Four to six were planned, so there may be designs that are not pictured. You choose one design when you take a ticket.",
  },

  sim: {
    photos: [
      {
        id: "HasRgeja0AAYVf6",
        ratio: 1.26,
        count: 3,
        caption: "All three · finished Dec 29",
        who: [fig("bocchi", "喜多郁代"), fig("bocchi", "後藤ひとり", "bottom left")],
        namedBy: "look",
        note: "Posted without names. All three are 喜多; the small figure in the corner of the large one is ぼっち.",
        url: post("sim_evo", "2137821705603334161"),
      },
    ],
    note: "One large and two small. No price or method is posted.",
  },

  hidume: {
    photos: [
      {
        id: "HatZflnbgAAHBpf",
        ratio: 0.75,
        caption: "Drawn in one go · the one you linked",
        who: [],
        namedBy: "look",
        note: "An original girl, like every 色紙 by this artist: there is no character name to give.",
        away: true,
        url: post("hidumendayon", "2137900875003887993"),
      },
      {
        id: "HatMjKfboAAneAI",
        ratio: 1,
        caption: "Large · ¥40,000",
        who: [],
        namedBy: "look",
        away: true,
        url: post("pinapo_25", "2137886648017068356"),
      },
      {
        id: "HatMjKwbAAAr0-q",
        ratio: 1,
        caption: "Large · ¥40,000",
        who: [],
        namedBy: "look",
        away: true,
        url: post("pinapo_25", "2137886648017068356"),
      },
      {
        id: "HatMjKoaAAAJZC4",
        ratio: 1,
        caption: "Large · ¥40,000",
        who: [],
        namedBy: "look",
        away: true,
        url: post("pinapo_25", "2137886648017068356"),
      },
      {
        id: "Hat0s-kbAAEv7x2",
        ratio: 1,
        caption: "Large · finished after midnight",
        who: [],
        namedBy: "look",
        away: true,
        url: post("hidumendayon", "2137930786368295058"),
      },
      {
        id: "HatH-n1bwAAc6Cg",
        ratio: 1.33,
        count: 6,
        caption: "Small · six in one photo",
        who: [],
        namedBy: "look",
        away: true,
        url: post("pinapo_25", "2137881623656038427"),
      },
    ],
    note: "All of them are for Day 3 and dated 2026.12.31. More were being drawn, including the ones given as みくじ prizes.",
  },
};
