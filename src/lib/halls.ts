import type { Messages } from "@/i18n/en";
import type { Booth, HallId } from "./types";

/**
 * Day 2 table layout of the five halls this page needs.
 *
 * The arrangement (which blocks stand where, how many tables each has, how the numbers run and where
 * the aisles cut the islands) follows the official Comic Market 109 circle-space map published by the
 * Comic Market Committee, cross-checked against the unofficial "イベここマップ" re-drawing that the
 * artists used for their "my space is here" images. The drawing itself is this page's own schematic:
 * positions are regenerated from the block structure below, not traced.
 *
 * Units are arbitrary map units (one table is roughly 94 x 76 in the East halls).
 * Orientation matches the official sheets: the outer (shutter) wall is at the top, the Galleria /
 * Atrium side with the entrances is at the bottom (East) or lower left (West 2). 東7 has its own
 * sheet: the way in is at the bottom left, and the slanted wall is on the right.
 */

export interface Cell {
  block: string;
  num: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Degrees the table is turned about its centre, for the row along 東7's slanted wall. */
  rot?: number;
}

export interface MapLabel {
  text: string;
  x: number;
  y: number;
  kind: "block" | "wall" | "place" | "wc" | "nav" | "note";
}

export interface Hall {
  id: HallId;
  name: string;
  w: number;
  h: number;
  cells: Cell[];
  labels: MapLabel[];
  /** Blocks drawn but not used on Day 2. */
  unused: string[];
  /** Part of the drawing that lies beyond a wall, as an SVG path: the corner 東7's slanted wall cuts off. */
  outside?: string;
}

const key = (block: string, num: number) => `${block}-${num}`;

/* ---------------------------------------------------------------- East halls */

const E_W = 94; // table width (across the island)
const E_ROW = 76.4; // table pitch along the island

/** [top y, rows] for each of the four segments an island is cut into by the cross aisles. */
const EAST_SEGMENTS: Record<60 | 52 | 48, [number, number][]> = {
  60: [
    [920, 7],
    [1556, 8],
    [2433, 8],
    [3138, 7],
  ],
  52: [
    [920, 7],
    [1557, 6],
    [2588, 6],
    [3138, 7],
  ],
  48: [
    [1083, 5],
    [1557, 7],
    [2503, 7],
    [3138, 5],
  ],
};

/**
 * An island of tables, two columns back to back. `xr` is the x of the right-hand column, `segs` are
 * the [top y, rows] of the parts the cross aisles cut it into, from top to bottom.
 * Numbers run 1 → N/2 up the right column (bottom to top), then N/2+1 → N down the left column:
 * the same rule in every hall drawn here.
 */
function island(block: string, xr: number, segs: [number, number][], w: number, row: number): Cell[] {
  const size = segs.reduce((n, [, rows]) => n + rows, 0) * 2;
  const cells: Cell[] = [];
  let right = size / 2;
  let left = size / 2 + 1;
  for (const [top, rows] of segs) {
    for (let r = 0; r < rows; r++) {
      const y = top + r * row;
      cells.push({ block, num: right--, x: xr, y, w, h: row });
      cells.push({ block, num: left++, x: xr - w, y, w, h: row });
    }
  }
  return cells;
}

/** East-hall island of 60, 52 or 48 tables. */
function eastIsland(block: string, xr: number, size: 60 | 52 | 48): Cell[] {
  return island(block, xr, EAST_SEGMENTS[size], E_W, E_ROW);
}

/** A straight run of wall tables: numbers n0..n1 placed evenly from (x0,y0) to (x1,y1). */
type Run = [n0: number, n1: number, x0: number, y0: number, x1: number, y1: number, w: number, h: number];

function wallRuns(block: string, runs: Run[]): Cell[] {
  const cells: Cell[] = [];
  for (const [n0, n1, x0, y0, x1, y1, w, h] of runs) {
    const count = n1 - n0;
    for (let i = 0; i <= count; i++) {
      const t = count === 0 ? 0 : i / count;
      cells.push({ block, num: n0 + i, x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, w, h });
    }
  }
  return cells;
}

function eastLabels(islands: [string, number, number][], labelY = 2300): MapLabel[] {
  return islands.map(([b, xr, size]) => ({
    text: b,
    x: xr,
    y: size === 48 ? 2262 : labelY,
    kind: "block" as const,
  }));
}

const E1_ISLANDS: [string, number, 60 | 52 | 48][] = [
  ["イ", 2526, 52],
  ["ウ", 2299, 60],
  ["エ", 2076, 60],
  ["オ", 1838, 60],
  ["カ", 1615, 60],
  ["キ", 1391, 60],
  ["ク", 1162, 60],
  ["ケ", 822, 60],
  ["コ", 607, 60],
  ["サ", 383, 60],
  ["シ", 162, 60],
];

const E2_ISLANDS: [string, number, 60 | 52 | 48][] = [
  ["ス", 3438, 48],
  ["セ", 3116, 48],
  ["ソ", 2889, 60],
  ["タ", 2665, 60],
  ["チ", 2442, 60],
  ["ツ", 2216, 60],
  ["テ", 1992, 60],
  ["ト", 1770, 60],
  ["ナ", 1412, 60],
  ["ニ", 1187, 60],
  ["ヌ", 962, 60],
  ["ネ", 730, 60],
  ["ノ", 491, 48],
  ["ハ", 175, 48],
];

const E3_ISLANDS: [string, number, 60 | 52 | 48][] = [
  ["ヒ", 3191, 60],
  ["フ", 2974, 60],
  ["ヘ", 2756, 60],
  ["ホ", 2540, 60],
  ["マ", 2324, 60],
  ["ミ", 2107, 60],
  ["ム", 1883, 60],
  ["メ", 1446, 60],
  ["モ", 1221, 60],
  ["ヤ", 990, 60],
  ["ユ", 755, 52],
];

const E1: Hall = {
  id: "E1",
  name: "東1",
  w: 3100,
  h: 4730,
  unused: [],
  cells: [
    ...wallRuns("ア", [
      [1, 3, 2788, 3698, 2788, 3512, 59, 94],
      [4, 7, 2854, 3270, 2854, 2990, 60, 94],
      [8, 11, 2788, 2827, 2788, 2547, 59, 93],
      [12, 15, 2789, 2045, 2789, 1764, 59, 93],
      [16, 19, 2854, 1606, 2854, 1326, 60, 93],
      [20, 22, 2789, 1098, 2789, 912, 59, 93],
      [23, 24, 2501, 658, 2419, 658, 83, 59],
      [25, 25, 2289, 657, 2289, 657, 80, 60],
      [26, 27, 2154, 658, 2072, 658, 82, 60],
      [28, 29, 1949, 659, 1866, 659, 82, 59],
      [30, 32, 1649, 550, 1480, 550, 85, 59],
      [33, 34, 660, 660, 578, 660, 82, 59],
      [35, 37, 422, 660, 252, 660, 84, 59],
      [38, 39, 108, 660, 23, 660, 84, 59],
    ]),
    ...E1_ISLANDS.flatMap(([b, xr, size]) => eastIsland(b, xr, size)),
  ],
  labels: [
    ...eastLabels(E1_ISLANDS),
    { text: "ア", x: 3010, y: 2300, kind: "wall" },
    { text: "ア", x: 1560, y: 470, kind: "wall" },
    { text: "サークル窓口", x: 420, y: 3900, kind: "place" },
    { text: "救護室", x: 420, y: 4130, kind: "place" },
    { text: "販売", x: 2010, y: 3900, kind: "place" },
    { text: "WC", x: 2440, y: 4130, kind: "wc" },
    { text: "WC", x: 420, y: 470, kind: "wc" },
    { text: "← 東2", x: 60, y: 2300, kind: "nav" },
  ],
};

const E2: Hall = {
  id: "E2",
  name: "東2",
  w: 3590,
  h: 4730,
  unused: [],
  cells: [
    ...wallRuns("ア", [
      [40, 41, 2982, 650, 2899, 650, 82, 59],
      [42, 44, 2740, 650, 2575, 650, 82, 59],
      [45, 46, 2426, 650, 2344, 650, 83, 59],
      [47, 49, 2132, 551, 1965, 551, 84, 59],
      [50, 51, 1135, 646, 1052, 646, 82, 59],
      [52, 54, 898, 646, 732, 646, 83, 59],
      [55, 56, 579, 646, 498, 646, 81, 59],
    ]),
    ...E2_ISLANDS.flatMap(([b, xr, size]) => eastIsland(b, xr, size)),
  ],
  labels: [
    ...eastLabels(E2_ISLANDS),
    { text: "ア", x: 2050, y: 470, kind: "wall" },
    { text: "インフォメーション・販売", x: 830, y: 3900, kind: "place" },
    { text: "地区本部", x: 830, y: 4130, kind: "place" },
    { text: "画材販売", x: 2580, y: 3900, kind: "place" },
    { text: "WC", x: 2950, y: 4130, kind: "wc" },
    { text: "WC", x: 870, y: 470, kind: "wc" },
  ],
};

const E3: Hall = {
  id: "E3",
  name: "東3",
  w: 3540,
  h: 4730,
  unused: [],
  cells: [
    ...wallRuns("ア", [
      [57, 58, 3244, 652, 3162, 652, 82, 59],
      [59, 61, 3002, 652, 2838, 652, 83, 59],
      [62, 63, 2689, 652, 2606, 652, 82, 59],
      [64, 66, 2370, 550, 2192, 550, 89, 59],
      [67, 68, 1303, 654, 1221, 654, 82, 59],
      [69, 70, 1087, 654, 1004, 654, 82, 59],
      [71, 71, 876, 654, 876, 654, 80, 59],
      [72, 73, 752, 654, 670, 654, 83, 59],
      [74, 76, 366, 937, 366, 1124, 59, 93],
      [77, 80, 303, 1327, 303, 1607, 59, 93],
      [81, 84, 366, 1764, 366, 2045, 59, 94],
      [85, 88, 366, 2544, 366, 2824, 59, 93],
      [93, 95, 366, 3509, 366, 3695, 59, 93],
    ]),
    ...E3_ISLANDS.flatMap(([b, xr, size]) => eastIsland(b, xr, size)),
  ],
  labels: [
    ...eastLabels(E3_ISLANDS),
    { text: "ア", x: 190, y: 2300, kind: "wall" },
    { text: "ア", x: 2280, y: 470, kind: "wall" },
    { text: "サークル窓口", x: 1010, y: 3900, kind: "place" },
    { text: "WC", x: 3140, y: 4130, kind: "wc" },
    { text: "WC", x: 1040, y: 470, kind: "wc" },
    { text: "東2 →", x: 3480, y: 2300, kind: "nav" },
  ],
};

/* ---------------------------------------------------------------- East 7 */

const S_W = 93;
const S_ROW = 78;

/** The upper half (B–M) and the lower half (N–W) of 東7, either side of the central aisle. */
const S_UPPER: [number, number][] = [
  [534, 12],
  [1691, 12],
];
const S_LOWER_48: [number, number][] = [
  [2868, 12],
  [3986, 12],
];
const S_LOWER_46: [number, number][] = [
  [2868, 12],
  [3986, 11],
];
const S_LOWER_24: [number, number][] = [[2868, 12]];
const S_LOWER_12: [number, number][] = [[2868, 6]];

const E7_UPPER: [string, number][] = [
  ["M", 566],
  ["L", 854],
  ["K", 1137],
  ["J", 1415],
  ["I", 1786],
  ["H", 2069],
  ["G", 2338],
  ["F", 2723],
  ["E", 2993],
  ["D", 3266],
  ["C", 3526],
  ["B", 3790],
];
const E7_LOWER: [string, number, [number, number][]][] = [
  ["W", 566, S_LOWER_48],
  ["V", 854, S_LOWER_48],
  ["U", 1137, S_LOWER_48],
  ["T", 1415, S_LOWER_48],
  ["S", 1786, S_LOWER_46],
  ["R", 2076, S_LOWER_46],
  ["Q", 2354, S_LOWER_46],
  ["P", 2717, S_LOWER_24],
  ["O", 2993, S_LOWER_24],
  ["N", 3265, S_LOWER_12],
];

/** Tables along 東7's slanted wall stand at this angle, and are this long and this deep. */
const SLANT_ROT = -57.6;
const SLANT_W = 104;
const SLANT_H = 68;

/** A run of turned wall tables: numbers n0..n1 with their centres placed evenly from (x0,y0) to (x1,y1). */
type Slant = [n0: number, n1: number, x0: number, y0: number, x1: number, y1: number];

function slantRuns(block: string, runs: Slant[]): Cell[] {
  const cells: Cell[] = [];
  for (const [n0, n1, x0, y0, x1, y1] of runs) {
    const count = n1 - n0;
    for (let i = 0; i <= count; i++) {
      const t = count === 0 ? 0 : i / count;
      cells.push({
        block,
        num: n0 + i,
        x: x0 + (x1 - x0) * t - SLANT_W / 2,
        y: y0 + (y1 - y0) * t - SLANT_H / 2,
        w: SLANT_W,
        h: SLANT_H,
        rot: SLANT_ROT,
      });
    }
  }
  return cells;
}

/** 東7's walls: the frame of its drawing, and the two ends of the slanted wall on the right. */
const E7_BOX = { x0: 50, y0: 90, x1: 5290, y1: 5310 };
const E7_SLANT = { top: 1068, bottom: 2653 };

const E7: Hall = {
  id: "E7",
  name: "東7",
  w: 5340,
  h: 5400,
  // Printed on the official sheet: 「N・O」ブロック3日目はありません. Day 2 uses every block.
  unused: [],
  outside: `M${E7_BOX.x1} ${E7_SLANT.top}V${E7_BOX.y1 - 60}a60 60 0 0 1 -60 60H${E7_SLANT.bottom}z`,
  cells: [
    ...slantRuns("A", [
      [1, 4, 2696, 4931, 2864, 4666],
      [5, 8, 2951, 4535, 3119, 4271],
      [9, 11, 3337, 3928, 3449, 3751],
      [12, 15, 3577, 3558, 3746, 3291],
      [16, 18, 3851, 3122, 3963, 2945],
    ]),
    ...wallRuns("A", [
      [19, 22, 2795, 232, 2435, 232, 120, 74],
      [23, 26, 1631, 230, 1267, 230, 121, 74],
      [27, 30, 1056, 230, 703, 230, 118, 74],
      [31, 34, 506, 230, 155, 230, 117, 74],
      [35, 38, 122, 3215, 122, 3534, 79, 106],
      [39, 42, 121, 3683, 121, 4003, 79, 106],
      [43, 44, 122, 4154, 122, 4260, 79, 107],
      [45, 48, 120, 4565, 120, 4884, 79, 106],
    ]),
    ...E7_UPPER.flatMap(([b, xr]) => island(b, xr, S_UPPER, S_W, S_ROW)),
    ...E7_LOWER.flatMap(([b, xr, segs]) => island(b, xr, segs, S_W, S_ROW)),
  ],
  labels: [
    ...E7_UPPER.map(([b, xr]) => ({ text: b, x: xr, y: 1579, kind: "block" as const })),
    ...E7_LOWER.map(([b, xr, segs]) => ({ text: b, x: xr, y: segs === S_LOWER_12 ? 3445 : 3894, kind: "block" as const })),
    { text: "A", x: 2093, y: 266, kind: "wall" },
    { text: "A", x: 300, y: 4464, kind: "wall" },
    { text: "A", x: 2800, y: 4496, kind: "wall" },
    { text: "WC", x: 265, y: 1000, kind: "wc" },
    { text: "地区本部・販売", x: 430, y: 5095, kind: "place" },
    { text: "サークル窓口・インフォメーション", x: 1900, y: 5095, kind: "place" },
    { text: "ゆうパック", x: 4700, y: 400, kind: "place" },
  ],
};

/* ---------------------------------------------------------------- West 2 */

const W_W = 123;
const W_ROW = 88.6;

/** West-hall island: `segs` are [top y, rows] from top to bottom. */
function westIsland(block: string, xr: number, segs: [number, number][]): Cell[] {
  return island(block, xr, segs, W_W, W_ROW);
}

const W_LOWER: [number, number][] = [
  [3473, 7],
  [4202, 6],
  [4828, 7],
  [5604, 6],
];
const W_UPPER_52: [number, number][] = [
  [733, 8],
  [1617, 7],
  [2328, 11],
];
const W_UPPER_26: [number, number][] = [
  [733, 8],
  [1617, 5],
];
const W_UPPER_28: [number, number][] = [
  [733, 8],
  [1617, 6],
];

const W2_LOWER: [string, number][] = [
  ["い", 3985],
  ["う", 3645],
  ["え", 3315],
  ["お", 2992],
  ["か", 2667],
];
const W2_UPPER: [string, number, [number, number][]][] = [
  ["き", 3985, W_UPPER_52],
  ["く", 3648, W_UPPER_52],
  ["け", 3316, W_UPPER_52],
  ["こ", 2991, W_UPPER_52],
  ["さ", 2666, W_UPPER_52],
  ["し", 2342, W_UPPER_26],
  ["す", 2027, W_UPPER_26],
  ["せ", 1705, W_UPPER_28],
  ["そ", 1383, W_UPPER_28],
  ["た", 935, W_UPPER_28],
  ["ち", 602, W_UPPER_28],
];

const W2: Hall = {
  id: "W2",
  name: "西2",
  w: 4840,
  h: 6690,
  // Printed on the official sheet: 「き」ブロック2日目はありません
  unused: ["き"],
  cells: [
    ...wallRuns("あ", [
      [1, 15, 2462, 6328, 4101, 6328, 117, 78],
      [22, 24, 4350, 4875, 4350, 4642, 78, 116],
      [25, 27, 4350, 3935, 4350, 3697, 78, 119],
      [28, 30, 4350, 2900, 4350, 2664, 78, 117],
      [31, 33, 4344, 1982, 4344, 1746, 85, 117],
      [34, 34, 4394, 1485, 4394, 1485, 88, 128],
      [35, 35, 4395, 1331, 4395, 1331, 87, 128],
      [36, 36, 4394, 1174, 4394, 1174, 88, 128],
      [37, 39, 4342, 930, 4342, 689, 86, 120],
      [40, 42, 3933, 409, 3698, 409, 118, 78],
      [43, 43, 3410, 339, 3410, 339, 119, 78],
      [44, 44, 3257, 339, 3257, 339, 119, 78],
      [45, 45, 3099, 339, 3099, 339, 119, 78],
      [46, 48, 2812, 409, 2577, 409, 118, 78],
      [49, 51, 1759, 409, 1524, 409, 118, 78],
      [52, 52, 1234, 339, 1234, 339, 119, 78],
      [53, 53, 1080, 339, 1080, 339, 120, 78],
      [54, 54, 923, 339, 923, 339, 119, 78],
      [55, 57, 622, 409, 387, 409, 118, 78],
      [58, 61, 1455, 2394, 1807, 2394, 117, 78],
      [66, 69, 2167, 4621, 2167, 4974, 87, 118],
      [70, 73, 2170, 5621, 2170, 5975, 90, 118],
    ]),
    ...W2_LOWER.flatMap(([b, xr]) => westIsland(b, xr, W_LOWER)),
    ...W2_UPPER.flatMap(([b, xr, segs]) => westIsland(b, xr, segs)),
  ],
  labels: [
    ...W2_LOWER.map(([b, xr]) => ({ text: b, x: xr, y: 5525, kind: "block" as const })),
    ...W2_UPPER.map(([b, xr]) => ({ text: b, x: xr, y: 1532, kind: "block" as const })),
    { text: "あ", x: 4560, y: 3300, kind: "wall" },
    { text: "あ", x: 2400, y: 250, kind: "wall" },
    { text: "あ", x: 3280, y: 6520, kind: "wall" },
    { text: "あ", x: 1630, y: 2580, kind: "wall" },
    { text: "あ", x: 2020, y: 5300, kind: "wall" },
    { text: "アトリウム側 / Atrium", x: 1150, y: 3900, kind: "nav" },
    { text: "← 西1", x: 1150, y: 4200, kind: "nav" },
    { text: "サークル窓口", x: 1900, y: 3560, kind: "place" },
    { text: "WC", x: 2200, y: 150, kind: "wc" },
    { text: "WC", x: 4660, y: 4330, kind: "wc" },
    { text: "「き」は2日目なし", x: 3985, y: 3420, kind: "note" },
  ],
};

export const HALLS: Record<HallId, Hall> = { E1, E2, E3, E7, W2 };

const index = (hall: Hall) => new Map(hall.cells.map((c) => [key(c.block, c.num), c]));

const INDEX: Record<HallId, Map<string, Cell>> = {
  E1: index(E1),
  E2: index(E2),
  E3: index(E3),
  E7: index(E7),
  W2: index(W2),
};

export function findCell(booth: Booth): Cell | undefined {
  return INDEX[booth.hall].get(key(booth.block, booth.num));
}

/** Left-to-right order of the East halls as they stand in the building (and on the official sheet). */
export const EAST_ROW: HallId[] = ["E3", "E2", "E1"];

/** The block that lines the walls: ア in 東1–3, あ in 西2, A in 東7. */
export const isWall = (booth: Booth) => booth.block === "ア" || booth.block === "あ" || booth.block === "A";

/** Where a booth sits, in words: wall or island, which side, how far along. */
export function describeSpot(booth: Booth, t: Messages): string {
  const hall = HALLS[booth.hall];
  const cell = findCell(booth);
  if (!cell) return "";
  const vertical = cell.h > cell.w;
  if (isWall(booth)) {
    // Only the tables along 東7's slanted wall are turned, and that wall is the right-hand one.
    if (cell.rot) return t.spot.wallRight;
    if (!vertical) return cell.y < hall.h / 2 ? t.spot.wallTop : t.spot.wallBottom;
    return cell.x < hall.w / 2 ? t.spot.wallLeft : t.spot.wallRight;
  }
  const same = hall.cells.filter((c) => c.block === booth.block);
  const minX = Math.min(...same.map((c) => c.x));
  const side = cell.x > minX + 1 ? "right" : "left";
  const ys = same.map((c) => c.y);
  const along = (cell.y - Math.min(...ys)) / (Math.max(...ys) - Math.min(...ys) || 1);
  const where = along < 0.2 ? "top" : along > 0.8 ? "bottom" : along < 0.5 ? "upper" : "lower";
  return t.spot.island(booth.block, side, where);
}
