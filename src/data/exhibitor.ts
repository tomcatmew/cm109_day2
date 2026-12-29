import type { Lang } from "@/lib/lang";

/**
 * How to run my own table on Day 2: 東7 K-32a.
 *
 * "rule" items repeat the Comic Market Committee's documents for C109, read on 29 Dec 2026:
 * コミケットアピール109 (the circle manual), its 別紙会場案内図, the サークル受付 page, the 東7 layout
 * sheet, the carry-in sheet template and the committee's guide for first-time circles. The links are
 * in SOURCES at the end of this file.
 * "tip" items are my own suggestions and estimates. They are not rules.
 *
 * Japanese names of desks, forms and signs are left as printed, so they can be matched at the venue.
 */

/** One text in each language of the site. */
export type Bi = Record<Lang, string>;

/** Where a statement comes from. */
export type Basis = "rule" | "tip";

export interface Point {
  text: Bi;
  basis: Basis;
}

const b = (zh: string, en: string): Bi => ({ zh, en });
const rule = (zh: string, en: string): Point => ({ text: { zh, en }, basis: "rule" });
const tip = (zh: string, en: string): Point => ({ text: { zh, en }, basis: "tip" });

export const SPACE = {
  label: "東7 K-32a",
  island: "K",
  table: 32,
};

export const INTRO = b(
  "2026年12月30日（周三）· 东京Big Sight 東7ホール。你的摊位是半张桌子（宽 90 × 深 45 cm）加一把椅子。下面按时间顺序写了从今晚的准备到闭场撤收要做的每一件事。",
  "Wed 30 Dec 2026 · Tokyo Big Sight, 東7 hall. Your space is half a table (90 cm wide × 45 cm deep) and one chair. This page goes through everything in order, from tonight's packing to clearing the table after closing.",
);

/** The clock times printed across the top. */
export const KEY_TIMES: { at: string; what: Bi }[] = [
  { at: "7:30", what: b("社团入场开始", "Circle entry opens") },
  { at: "9:30", what: b("回到自己的展馆", "Back in your own hall") },
  { at: "10:00", what: b("サークル受付 截止", "サークル受付 closes") },
  { at: "10:30", what: b("开场 · 开始贩售", "Opening · selling starts") },
  { at: "16:00", what: b("闭场", "Closing") },
  { at: "16:30", what: b("摊位清空", "Table cleared") },
];

/** Without these there is nothing to sell from. */
export const MUSTS: { title: Bi; text: Bi }[] = [
  {
    title: b("带上通行证", "Bring the pass"),
    text: b(
      "「出展サークル専用通行証」在社团入口换成腕带式的参加证。换到后马上戴在手腕上——腕带丢了不补发。",
      "The 出展サークル専用通行証 is exchanged at the circle entrance for a wristband. Put it on at once: a lost wristband is not reissued.",
    ),
  },
  {
    title: b("10:00 前办完 サークル受付", "Finish サークル受付 by 10:00"),
    text: b(
      "把桌上的「見本誌提出用封筒」填好，投进 東7 サークル窓口 的信箱。没有样本也必须交信封；受付完成之前不能贩售任何东西。",
      "Fill in the 見本誌提出用封筒 left on your table and post it at the サークル窓口 in 東7. The envelope is required even with no sample, and nothing may be sold until this is done.",
    ),
  },
  {
    title: b("10:30 之前不能卖", "No selling before 10:30"),
    text: b(
      "开场前不能贩售。开场后只能在自己的摊位里卖，不能到通道上卖或叫卖。",
      "Nothing may be sold before opening. After that, sell only from your own space, never in the aisle.",
    ),
  },
];

export const SECTIONS = [
  { id: "where", title: b("摊位在哪", "Where the table is") },
  { id: "tonight", title: b("今晚的准备", "Tonight") },
  { id: "day", title: b("当天时间表", "The day by the clock") },
  { id: "entry", title: b("入场", "Getting in") },
  { id: "setup", title: b("布置摊位", "Setting up") },
  { id: "reception", title: b("サークル受付", "サークル受付") },
  { id: "rules", title: b("不能卖、不能做的", "What is not allowed") },
  { id: "selling", title: b("开场之后", "Selling") },
  { id: "closing", title: b("闭场与寄送", "Closing and shipping") },
  { id: "help", title: b("窗口与突发情况", "Help desks and trouble") },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

// ── Where the table is ──────────────────────────────────────────────────────

/**
 * Islands of 東7 from the left wall to the right, as the committee's layout sheet draws them.
 * Each inner list is a run of islands with a wider aisle after it.
 */
export const UPPER_ISLANDS = [
  ["M", "L", "K", "J", "I", "H", "G"],
  ["F", "E", "D", "C", "B"],
];
export const LOWER_ISLANDS = [
  ["W", "V", "U", "T"],
  ["S", "R", "Q"],
  ["P", "O", "N"],
];

/** Words on the two drawings. */
export const MAP_TEXT = {
  overview: b("東7 全景", "東7 at a glance"),
  detail: b("K 岛上段（25–36 | 24–13）", "Island K, upper part (25–36 | 24–13)"),
  central: b("中央通道", "Central aisle"),
  aisle: b("通道", "Aisle"),
  cross: b("▼ 横向通道 · 往下是 K37–K48 和入口方向", "▼ Cross aisle · K37–K48 and the way in are below"),
  facing: b("面向这条通道", "You face this aisle"),
  sideGuess: b("a / b 的位置是按编号惯例推断的，以桌上的贴纸为准。", "Which half is a and which is b follows the usual numbering. Go by the sticker on the table."),
};

export const WHERE: Point[] = [
  rule(
    "K 在 東7ホール。第2天 東7 的类别是 同人ソフト、東方Project、デジタル(その他)。",
    "Block K is in 東7. On Day 2 that hall holds 同人ソフト, 東方Project and デジタル(その他).",
  ),
  rule(
    "按官方配置图的画法：K 是上半区从左墙数起的第 3 个岛（M、L、K…）。每个岛左列从上到下是 25→48，右列是 24→1；一条横向通道把岛分成上段（25–36 | 24–13）和下段（37–48 | 12–1）。",
    "As the official layout sheet draws it, K is the third island from the left wall in the upper half (M, L, K…). In each island the left column runs 25→48 from top to bottom and the right column 24→1, and a cross aisle splits the island into an upper part (25–36 | 24–13) and a lower part (37–48 | 12–1).",
  ),
  rule(
    "所以 K32 在 K 岛左列、从最上面数第 8 张桌子，面向 K 和 L 之间的通道。正对面是 L17，背后（背靠背）是 K17。",
    "So K32 is the eighth table from the top in the left column of K, facing the aisle between K and L. L17 is straight across, and K17 is behind you, back to back.",
  ),
  tip(
    "a 是哪一半：按编号的惯例，a 在号码小的一侧（靠 K31），也就是你面向通道坐下时的右手边、客人看过来的左边。这是我的推断，请以桌上贴的贴纸为准。",
    "Which half is a: by the usual numbering, a is on the lower-number side (next to K31). That is your right as you sit facing the aisle, and the visitor's left. This is my reading of the convention, so go by the sticker on the table.",
  ),
  rule(
    "東7 里的设施：サークル窓口 和 インフォメーション 在下方中央，準備会販売ブース 在左下，追加イス・POPスタンド 的出借处在两者之间（到 10:00），ゆうパック 的发货柜台在右上角（13:00 左右开始）。厕所在左墙（M 岛旁）和下方。",
    "Inside 東7: the サークル窓口 and インフォメーション are at the bottom centre, the 準備会販売ブース at the bottom left, the chair and POP-stand rental between them (until 10:00), and the ゆうパック shipping counter in the top-right corner (from about 13:00). Toilets are on the left wall beside island M and along the bottom.",
  ),
  tip(
    "怎么走：从入口（配置图左下方，来自 ガレリア）进来后，先走到上下两个半区之间的中央通道，找到 L 岛和 K 岛之间的通道往里走。先经过 K48→K37，过了横向通道后，右手边第 5 张桌子就是 K32。",
    "Finding it: from the way in (bottom left of the sheet, coming from the ガレリア), go to the central aisle between the lower and upper halves and turn into the aisle between islands L and K. You pass K48→K37 first; after the cross aisle, K32 is the fifth table on your right.",
  ),
];

// ── Tonight ─────────────────────────────────────────────────────────────────

export interface PackItem {
  id: string;
  text: Bi;
  note?: Bi;
  link?: { label: Bi; url: string };
  basis: Basis;
}

export const PACKING: { id: string; title: Bi; items: PackItem[] }[] = [
  {
    id: "must",
    title: b("没有就进不去、卖不了", "Without these you cannot get in or sell"),
    items: [
      {
        id: "pass",
        basis: "rule",
        text: b("出展サークル専用通行証", "出展サークル専用通行証 (the circle pass)"),
        note: b(
          "每个社团寄来 2 张，以社团身份入场的人各用 1 张。通行证不能买卖或有偿转让。",
          "Two are mailed to each circle, and each person entering with the circle uses one. Passes may not be sold or traded.",
        ),
      },
      {
        id: "id",
        basis: "rule",
        text: b("能确认本人的证件", "Something that proves who you are"),
        note: b(
          "当天才发现通行证丢了，要由申请负责人（申込責任者）带着能确认本人的证件到社团入口办理。",
          "If the pass turns out to be lost on the day, the 申込責任者 applies at the circle entrance with proof of identity.",
        ),
      },
      {
        id: "sheet",
        basis: "rule",
        text: b("橙色的「搬入物貼付用紙」（B6），贴在每一件带进场的行李侧面", "The orange 搬入物貼付用紙 (B6) on the side of every box or bag you carry in"),
        note: b(
          "第2天的指定颜色是橙色。官方模板本身就是橙色印刷的，一页两张：今晚彩色打印（便利店也可以）、裁开，一件行李贴一张。填写：地区「東」· ホール「7」· ブロック「K」· スペースナンバー「32」「a」· サークル名。",
          "Orange is the Day 2 colour. The official template is itself printed in orange, two to a page: print it in colour tonight (a convenience store will do), cut it, and put one on each package. Fill in 地区 東 · ホール 7 · ブロック K · スペースナンバー 32 a · サークル名.",
        ),
        link: {
          label: b("官方模板 · 第2天（橙）PDF", "Official template · Day 2 (orange) PDF"),
          url: "https://www.comiket.co.jp/info-c/C109/C109HandbookOfCarrying-c/pdf/C109HandbookOfCarrying-c-20.pdf",
        },
      },
      {
        id: "samples",
        basis: "rule",
        text: b("每一种要交样本的东西各 1 份", "One copy of everything that needs a sample"),
        note: b("哪些要交见下面的「サークル受付」。样本不退还。", "See サークル受付 below for what counts. Samples are not returned."),
      },
      {
        id: "slips",
        basis: "rule",
        text: b("見本誌票，和一支笔", "見本誌票 slips, and a pen"),
        note: b(
          "見本誌票 是和通行证一起寄来的，也可以用以前剩下的；不够的话当天到 サークル窓口 领。手册要求事先准备好、尽早受付：今晚就填好贴好。",
          "The slips were mailed with the pass, and left-over ones from earlier Comikets also work; if you run short, the サークル窓口 has more. The manual asks you to prepare them in advance and register early, so fill them in and stick them on tonight.",
        ),
      },
      {
        id: "goods",
        basis: "rule",
        text: b("要卖的东西——只带准备贩售的", "Your goods, and only what you plan to sell"),
        note: b(
          "一个摊位的搬入量上限是宽 90 × 深 70 × 高 150 cm。可以用小推车或行李箱（不能坐在上面滑行）。场内不借推车，也不提供绳子、胶带等打包材料。",
          "One space may bring in at most 90 cm wide × 70 cm deep × 150 cm high. A trolley or suitcase is fine (no riding on it). No trolleys are lent and no packing material is provided.",
        ),
      },
    ],
  },
  {
    id: "table",
    title: b("摊位用品", "For the table"),
    items: [
      {
        id: "cloth",
        basis: "tip",
        text: b("桌布", "Tablecloth"),
        note: b(
          "桌面是宽 90 × 深 45 cm，高约 70 cm；布垂到前面能遮住桌下的箱子。手册希望桌布和招牌尽量用防炎、耐火的材料。",
          "The top is 90 × 45 cm and about 70 cm high; a cloth that hangs down the front hides the boxes underneath. The manual asks for flame-retardant cloth and signs where possible.",
        ),
      },
      {
        id: "menu",
        basis: "tip",
        text: b("品书（お品書き）和价格牌", "A price list (お品書き) and price tags"),
        note: b("价格写大一点，客人不用开口问就能看到。", "Write prices large, so nobody has to ask."),
      },
      {
        id: "stands",
        basis: "tip",
        text: b("展示架、书立、给人翻看的见本", "Display stands, book rests, a browsing copy"),
        note: b(
          "手册的规定：招牌和展示物宽约 90 cm 以内，高度以伸手够得到为限，不能伸出到通道；纸做的旗子和のぼり不能用。",
          "The manual's limits: signs and displays up to about 90 cm wide and within arm's reach in height, with nothing sticking into the aisle; paper flags and のぼり banners may not be used.",
        ),
      },
      {
        id: "tape",
        basis: "tip",
        text: b("胶带、剪刀、马克笔、便签纸", "Tape, scissors, a marker, sticky notes"),
        note: b(
          "胶带只能用在自己的桌子和展示物上：東7 的墙壁和柱子上不能贴任何胶带，也不能直接贴海报。",
          "Tape is for your own table and display only: in 東7 nothing may be taped to walls or pillars, and no poster goes straight onto them.",
        ),
      },
      {
        id: "signs",
        basis: "tip",
        text: b("「完売」和「离席中」的牌子", "A sold-out sign (完売) and an “away” sign"),
        note: b("离席牌可以写：ただいま席を外しています。すぐ戻ります。", "The away sign can read: ただいま席を外しています。すぐ戻ります。"),
      },
      {
        id: "bags",
        basis: "tip",
        text: b("给客人的袋子、垃圾袋", "Bags for buyers, and a rubbish bag"),
        note: b("手册要求装东西的塑料袋用透明、看得见里面的。", "The manual asks for plastic bags that are transparent, with the contents visible."),
      },
    ],
  },
  {
    id: "money",
    title: b("钱", "Money"),
    items: [
      {
        id: "float",
        basis: "tip",
        text: b("零钱：¥100、¥500 硬币和 ¥1,000 纸币", "Change: ¥100 and ¥500 coins and ¥1,000 notes"),
        note: b(
          "总会有人拿 ¥10,000 的纸币来。按你的定价准备：比如定价都是 ¥500 的倍数，可以准备 20 枚 ¥500 和 20 张 ¥1,000。",
          "Someone always pays with a ¥10,000 note. Size it to your prices: if everything is a multiple of ¥500, 20 × ¥500 coins and 20 × ¥1,000 notes is a reasonable start.",
        ),
      },
      {
        id: "pouch",
        basis: "tip",
        text: b("随身的钱包或腰包（不要用放在桌上的钱箱）", "A pouch you wear, not a cash box on the table"),
        note: b("手册提醒有盗窃、顺手牵羊和扒窃，贵重物品要随身带。", "The manual warns of theft and pickpockets, and says to keep valuables on you."),
      },
      {
        id: "tally",
        basis: "tip",
        text: b("记销量的纸（画「正」字）", "A tally sheet for sales"),
      },
      {
        id: "cashless",
        basis: "rule",
        text: b("信用卡或电子钱包——闭场后寄东西要用", "A credit card or e-money, for shipping leftovers"),
        note: b(
          "会场的 佐川急便 和 ゆうパック 柜台都不收现金，柜台也不能给电子钱包充值。",
          "The 佐川急便 and ゆうパック counters at the venue take no cash, and e-money cannot be topped up there.",
        ),
      },
    ],
  },
  {
    id: "self",
    title: b("自己用的", "For yourself"),
    items: [
      {
        id: "ic",
        basis: "rule",
        text: b("提前充好值的 IC 卡（Suica / PASMO）", "An IC card (Suica / PASMO), topped up in advance"),
      },
      {
        id: "food",
        basis: "tip",
        text: b("带盖的饮料和午饭", "A drink with a cap, and lunch"),
        note: b(
          "一个人看摊基本走不开。喝了一半的宝特瓶不要留在场内：手册说它容易被误认成可疑物品，发现后会被处理掉。",
          "Alone at the table you will hardly get away. Do not leave a half-drunk bottle behind: the manual says it can be taken for a suspicious object and is disposed of when found.",
        ),
      },
      {
        id: "warm",
        basis: "tip",
        text: b("方便增减的衣服、暖宝宝", "Layers you can add or take off, and heat packs"),
        note: b("手册提醒场内温差很大；准备会的新手指南也说冬天的会场很冷。", "The manual warns of big temperature swings inside, and the committee's guide for newcomers says the venue is cold in winter."),
      },
      {
        id: "battery",
        basis: "tip",
        text: b("手机和 1 个充电宝", "Phone and one power bank"),
        note: b("大量的外接充电电池属于禁止带入的物品；场内的电源也不能用。", "Large numbers of external batteries are on the list of things that may not be brought in, and the hall's power outlets are off limits."),
      },
      {
        id: "chair",
        basis: "rule",
        text: b("（可选）自带 1 把折叠椅", "(Optional) one folding chair of your own"),
        note: b(
          "摊位附 1 把椅子，最多可以再加 1 把：自带，或在场内租（¥500，到 10:00 为止，先到先得）。",
          "The space comes with one chair and may have one more: bring it, or rent one at the hall (¥500, until 10:00, first come first served).",
        ),
      },
    ],
  },
];

export const TONIGHT: Point[] = [
  rule(
    "桌面的布置只能在当天早上做。今晚把样本、見本誌票、橙色贴纸和零钱准备好就行。",
    "The table itself is set up on the morning only. Tonight is for samples, slips, the orange sheets and change.",
  ),
  tip(
    "在家用 90 × 45 cm 的范围试摆一次，拍张照片，早上照着摆。",
    "Lay everything out once at home inside 90 × 45 cm and take a photo to copy in the morning.",
  ),
  tip(
    "在 X 上再发一次摊位号（東7 K-32a）和品书，并置顶。",
    "Post your space (東7 K-32a) and price list on X once more, and pin it.",
  ),
  rule(
    "入场方式可能临时变更：出门前看一眼官方网站和官方 X（@comiketofficial）。",
    "Entry arrangements can change at the last minute: look at the official site and the official X account (@comiketofficial) before you leave.",
  ),
];

// ── The day, by the clock ───────────────────────────────────────────────────

export interface TimeRow {
  /** Start, as HH:MM (JST). */
  at: string;
  /** Printed instead of `at` when the row covers a span. */
  label?: string;
  title: Bi;
  detail?: Bi;
  /** A remark of mine on an official row. */
  tip?: Bi;
  basis: Basis;
  /** A deadline or a moment that cannot be missed. */
  key?: boolean;
}

export const TIMELINE: TimeRow[] = [
  {
    at: "07:30",
    basis: "rule",
    key: true,
    title: b("社团入场开始（到 9:30）", "Circle entry opens (until 9:30)"),
    detail: b(
      "入场正好从 7:30 开始，不会提前放人——手册要求不要在 7:30 之前到。サークル受付、準備会販売、追加イス 和 POPスタンド 的出借也从这时开始。",
      "Entry starts at 7:30 exactly, with no early admission, and the manual asks you not to arrive before then. サークル受付, the committee's sales booth and the chair and POP-stand rental open at the same time.",
    ),
  },
  {
    at: "07:45",
    label: "7:45–8:15",
    basis: "tip",
    title: b("建议这个时间到站", "A good time to reach the station"),
    detail: b(
      "从 国際展示場駅 到 東7 的桌子，带着行李我估计要 25–30 分钟。这样 8:45 前能坐到桌子后面，离 10:00 的受付截止还有一个多小时。",
      "From 国際展示場駅 to your table in 東7 I estimate 25–30 minutes with luggage. That puts you behind the table before 8:45, more than an hour ahead of the 10:00 deadline.",
    ),
  },
  {
    at: "08:15",
    label: "8:15–9:15",
    basis: "tip",
    title: b("布置摊位，办完 サークル受付", "Set up, then do サークル受付"),
    detail: b(
      "先和邻座打招呼，铺桌布、摆东西，然后带着信封（和不用交样本的周边）去 サークル窓口。越接近 10:00 窗口越挤。",
      "Greet your neighbours, lay the cloth and the goods, then take the envelope (and any goods that need no sample) to the サークル窓口. The window gets busier as 10:00 approaches.",
    ),
  },
  {
    at: "09:30",
    basis: "rule",
    key: true,
    title: b("各地区的出入口关闭", "Entrances between districts close"),
    detail: b(
      "9:30 前要回到自己的展馆。9:30 到开场之间不能在东地区和西南地区之间走动；9:30 以后才到的东地区社团改走「サークル入口EW」。给邻近社团桌上放传单也只能到 9:30。",
      "Be back in your own hall by 9:30. Between 9:30 and opening nobody moves between the East and West/South districts, and East-district circles arriving after 9:30 enter by サークル入口EW. Flyers may be put on neighbouring tables only until 9:30.",
    ),
  },
  {
    at: "10:00",
    basis: "rule",
    key: true,
    title: b("サークル受付 截止", "サークル受付 closes"),
    detail: b("追加イス 和 POPスタンド 的出借也到 10:00 为止。", "Chair and POP-stand rental also end at 10:00."),
  },
  {
    at: "10:15",
    basis: "rule",
    title: b("一斉点検 ①", "一斉点検 ① (hall-wide check)"),
    tip: b(
      "手册没有写具体做法。我的理解：看一下自己的桌下和周围有没有不属于你的东西；发现可疑物品先问邻座，找不到主人就告诉工作人员（这一点是手册写的）。",
      "The manual does not spell out what to do. My reading: look under and around your table for anything that is not yours. If you find something, ask the circles next to you, and tell staff if nobody owns it (that part is in the manual).",
    ),
  },
  {
    at: "10:30",
    basis: "rule",
    key: true,
    title: b("开场——开始贩售", "Opening: selling starts"),
    tip: b("按惯例，开场的广播响起时全场会一起鼓掌。", "By custom the whole hall applauds when the opening is announced."),
  },
  {
    at: "12:30",
    basis: "rule",
    title: b("一斉点検 ②", "一斉点検 ②"),
  },
  {
    at: "13:00",
    label: "13:00頃",
    basis: "rule",
    title: b("宅配便 开始受理发货", "Courier counters start taking parcels"),
    detail: b(
      "开始时间以场内广播为准，受理到 17:00 左右。東7 里有 ゆうパック 的柜台（右上角）。",
      "The start is announced on the PA, and parcels are taken until about 17:00. 東7 has a ゆうパック counter in its top-right corner.",
    ),
  },
  {
    at: "15:45",
    basis: "rule",
    title: b("一斉点検 ③", "一斉点検 ③"),
  },
  {
    at: "16:00",
    basis: "rule",
    key: true,
    title: b("闭场", "Closing"),
    detail: b("停止贩售，开始收拾。準備会販売ブース 也在这时结束。", "Stop selling and start packing. The committee's sales booth closes at the same time."),
    tip: b("闭场时也会鼓掌。", "The hall applauds at closing too."),
  },
  {
    at: "16:30",
    basis: "rule",
    key: true,
    title: b("摊位里的东西全部收走", "Everything out of your space"),
    detail: b(
      "椅子放到桌面上，不要靠在桌边。失物的统一领取 16:30–17:30 在 西アトリウム 的 インフォメーション。",
      "Put the chair on top of the table; do not lean it against the table. Lost property is handed back from 16:30 to 17:30 at the インフォメーション in the 西アトリウム.",
    ),
  },
  {
    at: "17:00",
    basis: "rule",
    key: true,
    title: b("全员离开展馆", "Everyone out of the hall"),
    detail: b("宅配便 的发货受理也在 17:00 左右结束。", "The courier counters also stop at about 17:00."),
  },
];

// ── Getting in ──────────────────────────────────────────────────────────────

export const ENTRY_STEPS: Point[] = [
  rule(
    "坐电车到 りんかい線 国際展示場駅 或 ゆりかもめ 東京ビッグサイト駅。准备会不建议坐出租车。车站和社团入口附近不能等人会合。",
    "Take the train to 国際展示場駅 (りんかい線) or 東京ビッグサイト駅 (ゆりかもめ). The committee discourages taxis. No meeting up near the stations or the circle entrances.",
  ),
  rule(
    "出站后按工作人员的引导前往社团入口。9:30 前请尽量走「サークル入口CE」（2 楼，エントランスホール 一侧）；从 国際展示場駅 过去的推荐路线是 イーストプロムナード → やぐら橋 → エントランスプラザ。",
    "From the station follow the staff to the circle entrance. Before 9:30 use サークル入口CE where you can (second floor, at the エントランスホール side); the recommended way from 国際展示場駅 is イーストプロムナード → やぐら橋 → エントランスプラザ.",
  ),
  tip(
    "一般参加者排的是另一条队。别跟着人群走：向工作人员出示通行证，问「サークル入口はどこですか」。",
    "General attendees queue somewhere else. Do not follow the crowd: show staff your pass and ask サークル入口はどこですか.",
  ),
  rule(
    "在入口把通行证交给工作人员，换成腕带式的「サークル用参加証」，马上戴在手腕上。弄丢不补发。",
    "Hand the pass to staff at the entrance and receive the wristband (サークル用参加証). Put it on your wrist straight away. It is not reissued if lost.",
  ),
  rule(
    "场内路线：エントランスホール → 北コンコース → ブリッジ → ガレリア → 经过 東1–3 → リンクスペース → 東7（最里面）。",
    "Inside: エントランスホール → 北コンコース → ブリッジ → ガレリア → past 東1–3 → リンクスペース → 東7, at the far end.",
  ),
  rule(
    "找到 K 岛和 K32 的桌子，用桌上的贴纸确认位置。",
    "Find island K and table K32, and confirm the spot by the sticker on the table.",
  ),
  rule(
    "开场前一旦走出会场，基本上不能再入场。",
    "Once you leave the venue before opening you are, as a rule, not let back in.",
  ),
];

export const ENTRY_NOTES: Point[] = [
  rule(
    "工作人员或保安可能会打开搬入的行李确认。这次加强了安保，对一般参加者也会按需检查随身物品。",
    "Staff or security may open carried-in packages. Security is tighter this time, with bag checks of general attendees as needed.",
  ),
  rule(
    "想 cosplay 要先在更衣室登记（¥500）：社团参加者在 7:30–9:30 使用，9:30–10:30 更衣室暂时关闭。",
    "Cosplay needs registration at the changing room (¥500). Circle participants use it between 7:30 and 9:30; it is closed from 9:30 to 10:30.",
  ),
];

// ── At the table ────────────────────────────────────────────────────────────

export const SETUP: Point[] = [
  rule(
    "摊位 = 半张桌子（宽 90 × 深 45 × 高约 70 cm）+ 1 把椅子。带进来的东西要控制在宽 90 × 深 70 × 高 150 cm 以内，不能伸出到通道。",
    "A space is half a table (90 cm wide × 45 cm deep × about 70 cm high) and one chair. What you bring in stays within 90 cm wide × 70 cm deep × 150 cm high, and nothing sticks out into the aisle.",
  ),
  rule(
    "桌椅缺少或损坏，请在开场前告诉 サークル窓口。弄坏设备要赔偿。",
    "If the table or chair is missing or broken, tell the サークル窓口 before opening. Damage has to be paid for.",
  ),
  rule(
    "到了先和周围的社团打声招呼，再准备 サークル受付。",
    "Say hello to the circles around you when you arrive, then get ready for サークル受付.",
  ),
  rule(
    "東7 的规定：墙面和柱子上不能贴任何胶带，也不能直接贴海报。要挂海报请用 POPスタンド（可租：¥1,000，到 10:00，先到先得；安装宽度最大 40 cm，不要拉得很高）。",
    "A rule specific to 東7: no adhesive tape of any kind on walls or pillars, and no posters straight onto them. Use a POP stand for a poster (rental ¥1,000, until 10:00, first come first served; it holds up to 40 cm width and should not be extended high).",
  ),
  rule(
    "会场有时会灌进强风：贩售物和展示物要固定好，并且要是倒了也不会伤到人的东西。手持的牌子以 A2 左右为限。",
    "Strong wind sometimes blows into the hall: fix goods and displays firmly, and use nothing that could hurt someone if it fell. A hand-held sign is about A2 at most.",
  ),
  rule(
    "到摊位后先确认紧急出口和避难通道。紧急出口、灭火器、消火栓、火灾报警器旁标出的框内，哪怕暂时也不能放东西或坐下。",
    "When you reach the table, check the emergency exits and escape routes. Nothing may be put down, and nobody may sit, inside the marked areas by emergency exits, extinguishers, hydrants and fire alarms, even for a moment.",
  ),
  rule(
    "海报等展示物会被很多人看到：请避免极端刺激的表现，准备会可能要求撤下。",
    "Posters and displays are seen by everyone passing: avoid extremely explicit images, which the committee may ask you to take down.",
  ),
  tip(
    "背后就是 K17 的人：箱子放在自己桌下，不要推到对方那一半。",
    "K17 sits right behind you: keep your boxes under your own table, not pushed into their half.",
  ),
  tip(
    "空纸箱压扁后收在桌下，闭场时带走。",
    "Flatten empty boxes, keep them under the table and take them with you at closing.",
  ),
];

// ── サークル受付 ────────────────────────────────────────────────────────────

export const REGISTRATION_STEPS: Point[] = [
  rule(
    "确认桌上「見本誌提出用封筒」印好的受付番号、配置場所、サークル名，然后填写 見本誌数（没有就写 0）和 成年向け頒布物の有無。",
    "Check the 受付番号, 配置場所 and サークル名 printed on the 見本誌提出用封筒 on your table, then fill in 見本誌数 (0 if there are none) and 成年向け頒布物の有無.",
  ),
  rule(
    "每份样本填一张 見本誌票（以 109 开头的受付番号、配置場所、サークル名、誌名、発行日、頒布価格，免费就写 0）。书贴在表3（封底内侧）；CD 等电子媒体先拆掉塑封，贴在不影响播放的位置。然后放进信封，不要封口。",
    "Fill in one 見本誌票 per sample (the 受付番号 starting with 109, 配置場所, サークル名, 誌名, 発行日, and 頒布価格, 0 if free). On a book it goes on 表3, the inside back cover. On a disc or other medium, take off the film wrap and stick it where it does not stop playback. Put the samples in the envelope and leave it unsealed.",
  ),
  rule(
    "把信封投进 東7 サークル窓口 的信箱（サークル受付ポスト）。不用交样本的周边，带到 サークル窓口 出示，当场确认。到这一步受付才算完成。",
    "Post the envelope in the box at the 東7 サークル窓口 (the サークル受付ポスト). Take goods that need no sample to the same window and show them; they are checked on the spot. Only then is the reception complete.",
  ),
];

export const SAMPLE_NEEDED: Bi[] = [
  b("书和本子：以前的 Comiket 没交过的全部，不分新旧、收费或免费", "Books: every one not submitted at an earlier Comiket, new or old, paid or free"),
  b("CD、DVD、USB 等电子媒体（只在网上的内容要存进媒体里提交）", "CDs, DVDs, USB sticks and other media (content that exists only online has to be saved to a medium)"),
  b("日历、卡牌游戏——视同插画集", "Calendars and card games, which count as illustration collections"),
  b("明信片「套组」、不插电的游戏、量产的手办", "Postcard sets, analogue games, mass-produced figures"),
];

export const SAMPLE_NOT_NEEDED: Bi[] = [
  b("单张的明信片、海报", "Single postcards, posters"),
  b("文件夹（クリアファイル）、袋子、卡套", "Clear files, bags, card sleeves"),
  b("其他一般的周边（グッズ）", "Other goods (グッズ) in general"),
];

export const REGISTRATION_NOTES: Point[] = [
  rule(
    "确认周边时可能会拆开包装；也可以用和实物同尺寸的打印样张代替。",
    "Packaging may be opened for the check. A printed proof of the same size can stand in for the goods.",
  ),
  rule(
    "被判定为禁止贩售的东西会收到「販売停止カード」，请按工作人员的指示处理。工作人员也可能到摊位上确认周边和既刊。",
    "An item judged to be prohibited gets a 販売停止カード; follow the staff's instructions. Staff may also check goods and old books at your table.",
  ),
  rule(
    "委托贩售的东西：委托方这次也参加的话原则上由委托方提交；没参加的话由一家受托社团提交，見本誌票 写提交社团的信息。",
    "Consigned items: the circle that made them submits the sample if it is also attending; otherwise one host circle does, writing its own details on the slip.",
  ),
  rule(
    "信封装不下，或 見本誌票 不够，到 サークル窓口 领。",
    "If the envelope is too small or you run out of slips, the サークル窓口 has more.",
  ),
  rule(
    "准备会强烈建议利用「事前サークル受付」（第1、2天的 14:00–19:00，面向之后几天参加的社团；信封在各展馆的 サークル窓口 领）。但闭场后只为这件事入场，需要事先申请过「サークル前日搬入」（12月7日截止）；没申请的话就在当天早上办。",
    "The committee strongly recommends 事前サークル受付 (14:00–19:00 on Days 1 and 2, for circles exhibiting on a later day; envelopes are at each hall's サークル窓口). Entering after closing just for that needs a サークル前日搬入 application, which closed on 7 Dec, so without one, do it on the morning.",
  ),
  tip(
    "亚克力立牌、徽章、贴纸这类没有被点名的东西，我理解属于不用交样本的「グッズ」，但最后由窗口的工作人员判断。拿不准就带到窗口问。",
    "Things the lists do not name, such as acrylic stands, badges and stickers, are グッズ that need no sample as I read it, but the staff at the window decide. If in doubt, take it to the window and ask.",
  ),
];

// ── What may not be sold or done ────────────────────────────────────────────

export const FORBIDDEN: Point[] = [
  rule(
    "不能卖：违法的东西；严重侵犯著作权、商标权等的东西；企业发行或制作的出版物和商品、企业主办活动的门票；二手物品（古物）；装了燃料、马上能点火的器具。",
    "Not for sale: anything illegal; anything that seriously infringes copyright, trademarks and the like; publications and products made or issued by companies, and tickets to events run by companies; second-hand goods (古物); igniters filled with fuel and ready to light.",
  ),
  rule(
    "二次创作的周边里，容易和官方商品混淆的、或者数量和贩售方式超出粉丝活动范围的，会被视为「海賊版」；未经许可使用注册商标和 logo 也不行。",
    "Among fan-made goods, those that could be mistaken for official products, or that go beyond fan activity in quantity or in how they are sold, are treated as pirate goods (海賊版). Registered trademarks and logos may not be used without permission.",
  ),
  rule(
    "食品只有同时满足「可常温长期保存、有包装、由有营业许可的业者制造」才可以。",
    "Food only if it keeps for a long time at room temperature, is packaged and was made by a licensed business.",
  ),
  rule(
    "成年向的东西：按商业杂志的标准做修正，标明「成年向け」；贩售时需要的话用证件确认年龄，不能卖给、也不能让未满 18 岁的人翻阅。",
    "Adult material: censored to the standard of commercial magazines and marked 成年向け; check age with ID where needed, and never sell or show it to anyone under 18.",
  ),
  rule(
    "贩售物必须印上奥付（サークル名、联系方式、发行日、印刷公司名）；周边也尽量附上同样的信息。",
    "What you sell must carry an 奥付 (circle name, contact, issue date, printer); goods carry the same information where possible.",
  ),
  rule(
    "委托来的东西和自己做的一样，由你负责。",
    "You answer for consigned items exactly as for your own.",
  ),
  rule(
    "禁止的行为：给周围添麻烦的限时贩售或签名会、饮酒、偷用电源、在指定吸烟区以外吸烟、不听工作人员和保安的指示、转让或买卖摊位和通行证。要放声音的演示请准备耳机。",
    "Not allowed: timed sales or signing sessions that trouble the people around you, drinking alcohol, using the hall's power, smoking outside the smoking areas, ignoring staff or security, and giving away or selling your space or passes. Bring headphones for any demo with sound.",
  ),
  rule(
    "摊位上至少要有一个能用日语沟通的人（准备会对海外参加者的要求）。",
    "The people at the table must include someone who can communicate in Japanese (the committee's condition for participants from overseas).",
  ),
];

// ── Selling ─────────────────────────────────────────────────────────────────

export const SELLING: Point[] = [
  rule(
    "只能在自己的摊位里贩售，不能在通道上卖或叫卖。排队的整理原则上由社团自己负责；サークル窓口 也受理「混雑整理」。",
    "Sell only from your own space; no selling or calling out in the aisle. Keeping a queue in order is the circle's own job as a rule, and the サークル窓口 also deals with crowding.",
  ),
  rule(
    "贵重物品随身带。搬入的东西有被偷的情况，手册要求自己做好防备。",
    "Keep valuables on you. Carried-in goods have been stolen, and the manual asks you to guard against it yourself.",
  ),
  rule(
    "当天的传单只能在自己的摊位发，不能在队伍里、通道上或场外发。",
    "Flyers on the day are handed out only at your own space, not along queues, in aisles or outside the hall.",
  ),
  rule(
    "有人想拍照或采访时，你可以接受也可以拒绝；拍到能认出本人的画面必须先得到本人同意。",
    "When someone wants a photo or an interview, you are free to accept or refuse; a shot in which a person can be recognised needs that person's permission first.",
  ),
  tip(
    "一个人看摊要离开时：请邻座帮忙看一下，用布盖住桌面，立上「离席中」的牌子，现金带走。",
    "Leaving the table when you are alone: ask a neighbour to keep an eye on it, cover the goods with a cloth, put up the away sign and take the cash with you.",
  ),
  tip(
    "先报价再收钱，把收到的纸币放在桌上、找完零再收起来，可以避免「给的是五千还是一万」的争执。",
    "Say the price, take the money, and leave the note on the table until the change is counted out. That avoids any dispute about which note was handed over.",
  ),
  tip(
    "每卖一件就在纸上画一笔，闭场后对一下现金。",
    "Mark every sale on the tally sheet and check it against the cash after closing.",
  ),
  tip(
    "卖完了就立上「完売」，并在 X 上说一声。提前收摊时也把椅子放到桌上。",
    "When you sell out, put up the 完売 sign and say so on X. If you pack up early, put the chair on the table as at closing.",
  ),
  tip(
    "想参加明年夏天的 C110（2027年8月14–15日，预定 2月下旬开始申请）：東7 左下的 準備会販売ブース 有卖邮寄申请用的「サークル参加申込書セット」（¥500），卖到 16:00。",
    "For a table at C110 next summer (14–15 Aug 2027, applications planned from late February): the 準備会販売ブース at the bottom left of 東7 sells the サークル参加申込書セット for postal applications (¥500) until 16:00.",
  ),
];

/** For someone who is also working through the Route tab on the same day. */
export const SHOPPING: Point[] = [
  rule(
    "开场前任何社团都不能贩售，所以 10:30 之前买不到东西；9:30 前还要回到自己的展馆（東7）。",
    "No circle may sell before opening, so nothing can be bought before 10:30, and you have to be back in your own hall (東7) by 9:30.",
  ),
  tip(
    "通行证有 2 张。两个人来的话：一个人守摊，另一个人 10:30 一到就按「路线」页出发，之后再换班。",
    "There are two passes. With two people, one stays at the table and the other sets off along the Route tab at 10:30; swap later.",
  ),
  tip(
    "一个人的话，离开的时间里摊位就卖不了东西。「路线」页上的抽选券和先到先得的色纸都集中在开场后不久，所以要去就在开场时去：立上「离席中」的牌子、盖好桌面、带走现金和贵重物品。先顾哪一边，由你决定。",
    "Alone, the table sells nothing while you are away. The lottery tickets and first-come 色紙 on the Route tab are all decided soon after opening, so if you go, go at opening: put up the away sign, cover the table and take the cash and valuables with you. Which side comes first is your call.",
  ),
  tip(
    "「路线」页的时间从 10:30 在 K-32a 出发算起。先去 東7 的 M 岛，再穿过 リンクスペース 和 ガレリア：不停留的话走到 東1 我估计要 10 分钟左右，算上 れぇ 的抽签和顺路的摊位，路线在 12:00 左右到 東1。",
    "The times on the Route tab start at K-32a at 10:30. The M island of 東7 comes first, then the walk through the リンクスペース and the ガレリア: without stops it takes about 10 minutes to 東1 by my estimate, and with れぇ's draw and the tables on the way the route gets there at about 12:00.",
  ),
];

/** Things to say at the table. `read` is how to say it aloud. */
export const PHRASES: { ja: string; read: string; means: Bi }[] = [
  { ja: "今日はよろしくお願いします。", read: "kyō wa yoroshiku onegai shimasu", means: b("（早上对邻座）今天请多关照。", "(To your neighbours in the morning) Nice to be next to you today.") },
  { ja: "見本誌の提出に来ました。グッズの確認もお願いします。", read: "mihonshi no teishutsu ni kimashita. guzzu no kakunin mo onegai shimasu", means: b("（在 サークル窓口）我来交样本，周边也请帮忙确认。", "(At the サークル窓口) I am here to hand in my samples. Please check my goods as well.") },
  { ja: "見本誌票をもう少しいただけますか。", read: "mihonshi-hyō o mō sukoshi itadakemasu ka", means: b("（在 サークル窓口）能再给我几张 見本誌票 吗？", "(At the サークル窓口) Could I have a few more 見本誌票?") },
  { ja: "よかったら見ていってください。", read: "yokattara mite itte kudasai", means: b("有兴趣的话请随便看看。", "Please have a look if you like.") },
  { ja: "こちらは見本です。ご自由にどうぞ。", read: "kochira wa mihon desu. gojiyū ni dōzo", means: b("这是样本，请随意翻阅。", "This is the sample copy. Feel free to look through it.") },
  { ja: "こちらは〇〇円です。", read: "kochira wa … en desu", means: b("这个〇〇日元。", "This one is ¥….") },
  { ja: "全部で〇〇円です。", read: "zenbu de … en desu", means: b("一共〇〇日元。", "That is ¥… in total.") },
  { ja: "〇〇円お預かりします。", read: "… en oazukari shimasu", means: b("收您〇〇日元。", "I have ¥… from you.") },
  { ja: "〇〇円のお返しです。", read: "… en no okaeshi desu", means: b("找您〇〇日元。", "Here is ¥… change.") },
  { ja: "ありがとうございます！", read: "arigatō gozaimasu", means: b("谢谢！", "Thank you!") },
  { ja: "お一人様一点までです。", read: "ohitori-sama itten made desu", means: b("每人限购一件。", "One per person.") },
  { ja: "完売しました。", read: "kanbai shimashita", means: b("已经卖完了。", "It is sold out.") },
  { ja: "最後尾はこちらです。", read: "saikōbi wa kochira desu", means: b("队尾在这边。", "The end of the line is here.") },
  { ja: "撮影はご遠慮ください。", read: "satsuei wa goenryo kudasai", means: b("请不要拍照。", "No photos, please.") },
  { ja: "少し席を外します。荷物を見ていてもらえますか。", read: "sukoshi seki o hazushimasu. nimotsu o mite ite moraemasu ka", means: b("（对邻座）我离开一下，能帮我看一下东西吗？", "(To a neighbour) I am stepping away for a moment. Could you watch my things?") },
  { ja: "日本語があまり話せません。ゆっくりお願いします。", read: "nihongo ga amari hanasemasen. yukkuri onegai shimasu", means: b("我日语不太好，请说慢一点。", "I do not speak much Japanese. Slowly, please.") },
  { ja: "サークル窓口はどこですか。", read: "sākuru madoguchi wa doko desu ka", means: b("サークル窓口 在哪里？", "Where is the サークル窓口?") },
  { ja: "お疲れさまでした。", read: "otsukaresama deshita", means: b("（闭场时对邻座）辛苦了。", "(To your neighbours at closing) Thank you for today.") },
];

/** The price numbers that are not read the way the digits suggest. */
export const NUMBERS = "300 さんびゃく sanbyaku · 600 ろっぴゃく roppyaku · 800 はっぴゃく happyaku · 1,000 せん sen · 3,000 さんぜん sanzen · 8,000 はっせん hassen";

/** Headings inside the selling section. */
export const SELLING_TEXT = {
  phrases: b("摊位上用得到的日语", "Japanese for the table"),
  numbers: b("读法特殊的价格", "Prices that are read irregularly"),
  shopping: b("也要去逛的话", "If you are also shopping"),
};

// ── Closing ─────────────────────────────────────────────────────────────────

export const CLOSING: Point[] = [
  rule(
    "16:00 闭场。16:30 前把摊位里的东西全部收走，17:00 前所有人离开展馆。",
    "Closing is at 16:00. Clear everything out of your space by 16:30, and everyone leaves the hall by 17:00.",
  ),
  rule(
    "椅子放到桌面上，不要靠在桌边。租的椅子和 POPスタンド 还到 東7 的 サークル窓口（東7 自成一个地区，必须还到借的地区）。",
    "Put the chair on top of the table, not leaning against it. A rented chair or POP stand goes back to the サークル窓口 in 東7 (東7 is a district of its own, and rentals return to the district they came from).",
  ),
  rule(
    "撕桌上的贴纸、叠桌椅是最后一天（第3天）才做的，第2天不用。",
    "Peeling the space stickers and stacking tables and chairs is for the last day only, not Day 2.",
  ),
  rule(
    "寄走剩下的东西（13:00 左右到 17:00 左右）：东地区有 佐川急便 和 ゆうパック，没有 クロネコヤマト。两家都要先打包好再排队，都不收现金。",
    "Shipping what is left (about 13:00 to about 17:00): the East district has 佐川急便 and ゆうパック, and no クロネコヤマト. Both want the parcel packed before you queue, and neither takes cash.",
  ),
  rule(
    "ゆうパック（東7 右上角）：先装箱、填好并贴上运单再排队；运单在柜台发，纸箱等在柜台卖。用信用卡或电子钱包付款，柜台不能充值。可以选寄付或到付，准备会希望尽量用到付（着払い）。",
    "ゆうパック (top-right corner of 東7): box the goods, then fill in and attach the slip before you queue; slips are handed out and boxes sold at the counter. Pay by credit card or e-money, with no topping up at the counter. You may pay on sending or on delivery, and the committee asks for payment on delivery (着払い) where possible.",
  ),
  rule(
    "佐川急便（东地区的柜台在 東1 一侧的 1 楼）：去柜台之前先在网上申请（www.sagawa-mov.co.jp/evp/input，当天办也可以），打包好再排队，出示申请完成画面的二维码；运单由柜台打印并贴上。用信用卡或电子钱包付款，柜台不能充值；纸箱在柜台卖，只收电子钱包。按活动专用运费计算，不能用到付运单。",
    "佐川急便 (the East-district counter is on the first floor at the 東1 end): apply on the web before going (www.sagawa-mov.co.jp/evp/input, same day is fine), pack, then queue and show the QR code of the completed application; the counter prints and attaches the slip. Pay by credit card or e-money, with no topping up at the counter; boxes are sold there for e-money only. The event tariff applies, and cash-on-delivery slips cannot be used.",
  ),
  rule(
    "会场里还设有转送到其他活动的服务和委托书店的回收柜台（ウエストウイング、HakoBook、とらのあな、メロンブックス），办法见各公司的网站。",
    "The venue also has counters for forwarding to other events and for collection by consignment bookshops (ウエストウイング, HakoBook, とらのあな, メロンブックス); each company's site says how.",
  ),
  tip(
    "剩得不多的话，用来时的行李箱直接带走最省事。",
    "If there is not much left, taking it home in the suitcase you came with is the least trouble.",
  ),
  tip(
    "离开前和邻座说一声「お疲れさまでした」，再检查一遍桌下。",
    "Say お疲れさまでした to your neighbours before you go, and look under the table once more.",
  ),
];

// ── Help ────────────────────────────────────────────────────────────────────

export const DESKS: { name: string; where: Bi; what: Bi }[] = [
  {
    name: "サークル窓口",
    where: b("東7 下方中央", "東7, bottom centre"),
    what: b("社团的各种事务：サークル受付、桌椅缺损、混雑整理、販売停止、误搬入、解决不了的纠纷、被盗", "Anything about your circle: サークル受付, a missing table or chair, crowding, 販売停止, misdelivered goods, trouble you cannot settle, theft"),
  },
  {
    name: "インフォメーション",
    where: b("東7 下方中央", "東7, bottom centre"),
    what: b("场内指引、失物招领", "Directions, lost and found"),
  },
  {
    name: "追加イス・POPスタンド貸出",
    where: b("東7 下方（到 10:00）", "東7, along the bottom (until 10:00)"),
    what: b("椅子 ¥500、POPスタンド ¥1,000，先到先得", "Chair ¥500, POP stand ¥1,000, first come first served"),
  },
  {
    name: "準備会販売ブース",
    where: b("東7 左下（到 16:00）", "東7, bottom left (until 16:00)"),
    what: b("目录、纸袋、C110 的申请书套装等", "Catalog, paper bags, the C110 application set and so on"),
  },
  {
    name: "サークル通行証再発行",
    where: b("各サークル入口", "At each circle entrance"),
    what: b("当天发现通行证丢失", "A pass found to be lost on the day"),
  },
  {
    name: "地区本部",
    where: b("東2ホール 主催者事務室", "東2 hall, 主催者事務室"),
    what: b("纠纷（走失、扒窃等）", "Trouble (a lost child, pickpockets and so on)"),
  },
  {
    name: "救護室",
    where: b("東1ホール 主催者事務室（7:30–18:00）", "東1 hall, 主催者事務室 (7:30–18:00)"),
    what: b("伤病的应急处理（不能在里面休息）", "First aid only (it is not a place to rest)"),
  },
  {
    name: "国際部",
    where: b("ガレリア2階 赤玉付近 · アトリウム（西1ホール側）", "ガレリア 2F near the 赤玉 · アトリウム (西1 side)"),
    what: b("对海外参加者的支援", "Support for participants from overseas"),
  },
];

export const TROUBLE: { q: Bi; a: Bi; basis: Basis }[] = [
  {
    basis: "rule",
    q: b("当天早上发现通行证不见了", "The pass is missing on the morning"),
    a: b("在社团入口办理：由申请负责人带着能确认本人的证件申请。", "It is handled at the circle entrance: the 申込責任者 applies there with proof of identity."),
  },
  {
    basis: "rule",
    q: b("腕带掉了", "The wristband came off"),
    a: b("不补发。换到后立刻戴好，全天不要摘。", "It is not reissued. Put it on as soon as you get it and keep it on all day."),
  },
  {
    basis: "rule",
    q: b("9:30 以后才到", "Arriving after 9:30"),
    a: b("东地区的社团从「サークル入口EW」进。サークル受付 到 10:00 为止，受付完成前不能贩售。", "East-district circles go in by サークル入口EW. サークル受付 runs until 10:00, and nothing is sold before it is done."),
  },
  {
    basis: "tip",
    q: b("10:00 还没办完 サークル受付", "サークル受付 is not done by 10:00"),
    a: b("直接去 サークル窓口 说明情况，把能交的先交上，听工作人员安排。在那之前不要开卖。", "Go straight to the サークル窓口, explain, hand in what you can and follow what staff say. Do not start selling before that."),
  },
  {
    basis: "rule",
    q: b("桌子或椅子缺少、损坏", "The table or chair is missing or broken"),
    a: b("开场前告诉 サークル窓口。", "Tell the サークル窓口 before opening."),
  },
  {
    basis: "rule",
    q: b("和邻座或客人发生纠纷", "A dispute with a neighbour or a visitor"),
    a: b("原则上先自己解决；当天解决不了的，找离自己最近的 サークル窓口。", "Settle it between yourselves first, as a rule. What cannot be settled on the day goes to the サークル窓口 nearest your table."),
  },
  {
    basis: "rule",
    q: b("收到了「販売停止カード」", "You were given a 販売停止カード"),
    a: b("按工作人员的指示处理。", "Follow the staff's instructions."),
  },
  {
    basis: "rule",
    q: b("发现可疑的物品", "A suspicious object"),
    a: b("先问周围的社团是不是他们的；找不到主人就告诉工作人员。", "Ask the circles around you whether it is theirs, and tell staff if no owner can be found."),
  },
  {
    basis: "rule",
    q: b("身体不舒服或受伤", "Feeling ill or hurt"),
    a: b("东地区的 救護室 在 東1ホール 主催者事務室（7:30–18:00），只做应急处理。", "The first-aid room for the East district is in the 東1 hall 主催者事務室 (7:30–18:00), for first aid only."),
  },
  {
    basis: "rule",
    q: b("东西被偷了，或丢了东西", "Something was stolen or lost"),
    a: b("被盗、扒窃：向最近的 サークル窓口 报告。丢东西、捡到东西：交给 インフォメーション；失物 16:30–17:30 在 西アトリウム 统一领取。", "Theft and pickpockets: report it at the nearest サークル窓口. Lost or found things go to an インフォメーション; lost property is handed back from 16:30 to 17:30 in the 西アトリウム."),
  },
];

// ── Sources ─────────────────────────────────────────────────────────────────

export const SOURCES: { label: Bi; url: string }[] = [
  { label: b("コミケットアピール109（社团手册、别纸案内图、搬入物贴纸模板）", "コミケットアピール109 (the circle manual, venue sheets, carry-in sheet templates)"), url: "https://www.comiket.co.jp/info-c/C109/C109appeal.html" },
  { label: b("サークル受付・見本誌提出", "サークル受付 and sample submission"), url: "https://www.comiket.co.jp/info-c/C109/C109CircleRegistration.html" },
  { label: b("東7ホール 配置图（PDF）", "東7 hall layout (PDF)"), url: "https://www.comiket.co.jp/info-a/C109/C109Map_e7_B4.pdf" },
  { label: b("C109 開催案内", "C109 開催案内 (event information)"), url: "https://www.comiket.co.jp/info-a/C109/C109Info.html" },
  { label: b("安保强化的通知", "Notice on tighter security"), url: "https://www.comiket.co.jp/info-a/C109/C109Notice1.html" },
  { label: b("准备会的新手指南 · 社团参加篇", "The committee's guide for first-time circles"), url: "https://harenohi.comiket.co.jp/index.php/beginnersguide/circle/" },
  { label: b("面向海外参加者的页面", "For participants from overseas"), url: "https://www.comiket.co.jp/info-a/TAFO/" },
  { label: b("佐川急便 活动发货申请", "佐川急便 event shipping form"), url: "https://www.sagawa-mov.co.jp/evp/input" },
];

export const AUTHORITY = b(
  "这一页是我根据准备会到 2026年12月29日为止公开的资料整理的，不是官方页面。随通行证寄来的资料、コミケットアピール109，以及当天工作人员的指示，优先于这里写的任何内容。",
  "I put this page together from what the committee had published by 29 Dec 2026. It is not an official page. The papers mailed with your pass, コミケットアピール109 and what staff say on the day all come before anything written here.",
);
