import type { Rule } from "./translate";

/**
 * Simplified Chinese for the texts in src/data (circles, suggestions, route, event facts).
 * The key is the English text exactly as the data file has it. When a data text is reworded,
 * its key here no longer matches and the page shows the English until this table catches up.
 *
 * Kept in Japanese on purpose: work titles, book and product names, hall and table codes, and
 * quotes from the artists. That is what is printed on the menus and signs at the venue.
 */

/** How tags are printed. The tags themselves stay as the artists write them: they are filter keys. */
export const ZH_TAGS: Readonly<Record<string, string>> = {
  イラスト本: "插画本",
  グッズ: "周边",
  色紙: "色纸",
  壁: "壁社",
  漫画: "漫画",
  小説: "小说",
  合同誌: "合同志",
  原画集: "原画集",
  アニメーター: "动画师",
  聖地巡礼: "圣地巡礼",
  カード用品: "卡牌用品",
};

/** Texts with a number or a name in them. */
export const ZH_RULES: readonly Rule[] = [
  [/^(.+) \(your link\)$/, (m, text) => `${text(m[1])}（你给的链接）`],
  [/^about (\d+) min$/, (m) => `约 ${m[1]} 分钟`],
  [/^(\d+)–(\d+) min$/, (m) => `${m[1]}–${m[2]} 分钟`],
  [/^from (\d{1,2}:\d{2})$/, (m) => `${m[1]} 起`],
  [/^(¥[\d,]+) \(event menu\)$/, (m) => `${m[1]}（会场价目）`],
  [/^(¥[\d,]+) each$/, (m) => `每张 ${m[1]}`],
  [/^色紙 No\. (\d+)$/, (m) => `色纸 No. ${m[1]}`],
  [/^Sample (\d+)$/, (m) => `样张 ${m[1]}`],
  [/^お品書き (\d+)$/, (m) => `品书 ${m[1]}`],
  [/^TV anime, (\d{4})$/, (m) => `电视动画，${m[1]}年`],
  [/^TV anime, (\d{4})–(\d{4})$/, (m) => `电视动画，${m[1]}–${m[2]}年`],
];

export const ZH_DATA: Readonly<Record<string, string>> = {
  // ── Event ────────────────────────────────────────────────────────────────
  "Day 2": "第2天",
  "Wed 30 Dec 2026": "2026年12月30日（周三）",
  "Tokyo Big Sight (東京ビッグサイト)": "东京Big Sight（東京ビッグサイト）",
  "アーリー入場 (early ticket) goes in": "アーリー入場（提前入场券）开始入场",
  "午前入場 wristband goes in": "午前入場 腕带开始入场",
  "午後入場 wristband goes in": "午後入場 腕带开始入场",
  "Circle spaces close": "社团摊位结束",
  "C109 開催案内 (hours)": "C109 開催案内（开放时间）",
  "入場について (tickets & entry times)": "入場について（门票和入场时间）",
  "配置図 (official maps)": "配置図（官方地图）",
  "Web catalog": "Web 目录",
  "Table layout follows the official Comic Market 109 circle-space map (Comic Market Committee), cross-checked with the unofficial イベここマップ by 0511 朝野レダ. This schematic is redrawn for personal navigation and is not official — follow the signs in the hall.":
    "摊位布局依据 Comic Market 109 官方的社团配置图（Comic Market 准备会），并与 0511 朝野レダ 制作的非官方 イベここマップ 交叉核对。这张示意图是为个人导航重新绘制的，并非官方资料——请以场内的指示牌为准。",

  // ── Limited by the artist ────────────────────────────────────────────────
  "32-piece 新刊セット and tapestry — while stocks last": "32 件的 新刊セット 和挂画——售完即止",
  "First-come 色紙 (4 designs) — 1 per person": "先到先得的色纸（4 款）——每人限 1 张",
  "7 色紙 at ¥5,000 — first-come; the キャンバスボード are few too": "色纸 7 张，各 ¥5,000——先到先得；キャンバスボード 也不多",
  "New book and free postcards — 1 per person each; the postcards are few": "新刊和免费明信片——各每人限 1 份；明信片数量很少",
  "CHEERS!グラス — probably 1 per person, and few were made": "CHEERS!グラス——大概每人限 1 个，而且做得很少",
  "First 100 copies come with 3 postcards free": "前 100 本免费附送 3 张明信片",
  "限定版 (acrylic cover) — 1 per person, Day-2 stock only": "限定版（亚克力封面）——每人限 1 本，库存只在第2天",
  "Layout collection — 1 per person, venue only": "Layout 集——每人限 1 本，会场限定",
  "新刊セット with OMAKE copy book — limited quantity": "附 OMAKE 复印本的 新刊セット——数量有限",
  "色紙 — only 10, first-come, 1 per person": "色纸——只有 10 张，先到先得，每人限 1 张",
  "Lottery ticket hand-out stops at 13:00; low numbers win more easily": "抽选券发到 13:00 为止；号码小的更容易中",
  "新刊 & アクスタセット — 100 sets, 1 per person at the start": "新刊 & アクスタセット——100 套，开始时每人限 1 套",
  "Message-postcard bonus — first-come": "留言明信片特典——先到先得",

  // ── Used by several circles ──────────────────────────────────────────────
  "お品書き": "品书",
  "色紙": "色纸",
  "While stocks last": "售完即止",
  "Venue only": "会场限定",
  "First-come": "先到先得",
  "First 100": "前 100 名",
  "1 per person": "每人限 1 份",
  "1 per person.": "每人限 1 张。",
  "Limited quantity": "数量有限",
  "Free": "免费",
  "No 色紙 announced.": "没有公布色纸。",
  "First-come from opening.": "开场起先到先得。",
  "色紙 rules": "色纸规则",
  "色紙 post": "色纸帖",
  "新刊 post": "新刊帖",

  // ── ひよこねこ ───────────────────────────────────────────────────────────
  "The tarot deck is, for now, only sold inside the 新刊セット (the artist's reply on Dec 28).":
    "塔罗牌目前只随 新刊セット 贩售（作者 12 月 28 日的回复）。",
  "Tarot only in the set": "塔罗牌只在套组里",
  "名探偵プリキュア！ (キュアアルカナ / アルカナ・シャドウ) illustrations. The headline item is a 32-piece set built around a full 22-card major-arcana tarot deck.":
    "名探偵プリキュア！（キュアアルカナ / アルカナ・シャドウ）的插画。主打是一套 32 件的套组，核心是完整的 22 张大阿尔卡那塔罗牌。",
  "Set and tapestry are sold only while stocks last. FANBOX supporters could reserve the set in advance, so the open stock may go quickly.":
    "套组和挂画售完即止。FANBOX 的支援者可以提前预订套组，所以现场公开贩售的库存可能很快卖完。",

  // ── チバサ ───────────────────────────────────────────────────────────────
  "プリキュア fan-art books (たんプリ中心) plus hand-drawn 色紙 — some by lottery sale, some first-come.":
    "プリキュア 同人插画本（以 たんプリ 为主），外加手绘色纸——一部分抽选贩售，一部分先到先得。",
  "Lottery sale + a separate first-come batch — see the 色紙 section.": "抽选贩售 + 另一批先到先得——详见色纸部分。",
  "Two tracks: a lottery for the right to buy (1 large + 3 small designs), and a separate batch sold first-come.":
    "分两种：抽选购买资格（大色纸 1 款 + 小色纸 3 款），以及另一批先到先得。",
  "大色紙 ¥4,000 / 小色紙 ¥2,000": "大色纸 ¥4,000 / 小色纸 ¥2,000",
  "Buy a new or old book and ask for a lottery ticket (抽選券).": "买一本新刊或既刊，并索取抽选券（抽選券）。",
  "You can enter for 1 large and 1 small 色紙 (2 at most; large only or small only is fine). The small one is random among 3 designs.":
    "可以各报名 1 张大色纸和 1 张小色纸（最多 2 张；只报大的或只报小的也可以）。小色纸在 3 款里随机。",
  "14:00 — winners are announced at the space and on X (@tibasa9).": "14:00 — 在摊位和 X（@tibasa9）上公布中选者。",
  "Winners must come and pay by 14:30. After that the right lapses and the 色紙 goes on first-come sale.":
    "中选者须在 14:30 前到摊位付款。过时资格作废，色纸转为先到先得贩售。",
  "Separately, 4 色紙 are sold first-come from opening, 1 per person: ソラ ×2, るるか and あんな. The post does not give a separate price for these.":
    "另外有 4 张色纸从开场起先到先得，每人限 1 张：ソラ ×2、るるか 和 あんな。帖子里没有单独写这几张的价格。",
  "Lottery results (at the space + on X)": "抽选结果（摊位 + X）",
  "Deadline for winners to buy": "中选者购买截止",
  "Extra first-come 色紙": "追加的先到先得色纸",
  "お品書き with prices": "带价格的品书",
  "No sketch requests.": "不接受签绘请求。",
  "Avoid large bills right after opening.": "刚开场时请尽量不要用大面额纸币。",
  "Lottery 色紙 (大1 + 小3)": "抽选色纸（大1 + 小3）",
  "First-come 色紙": "先到先得色纸",
  "Added first-come 色紙": "追加的先到先得色纸",

  // ── くまくま ─────────────────────────────────────────────────────────────
  "Day 3: 西2 お02a (same goods except 色紙)": "第3天：西2 お02a（除色纸外内容相同）",
  "アルカナ・シャドウ books and goods, with a venue-only new-book set and hand-drawn 色紙 sold first-come.":
    "アルカナ・シャドウ 的本子和周边，有会场限定的新刊套组，手绘色纸先到先得。",
  "シュタゲ新刊 単品 (Day 2 also has ハルヒ)": "シュタゲ新刊 単品（第2天还有 ハルヒ）",
  "Sold first-come (先着順) at the table — no lottery.": "在摊位先到先得（先着順）——不抽选。",
  "Day 2 has 7 hand-drawn イラスト色紙: キュアアルカナシャドウ, るるか ×2, ファム・スール ×2, キュアアンサー and the 紅莉栖 that faces right.":
    "第2天有 7 张手绘的 イラスト色紙：キュアアルカナシャドウ、るるか 2 种、ファム・スール 2 种、キュアアンサー，以及朝右的那张 紅莉栖。",
  "色紙 are the one thing that differs between the two days. Day 3 (Thu) has the other 7: 鈴羽 ×3, オカリン, 紅莉栖 ×2 and ルカ子.":
    "两天之间只有色纸不同。第3天（周四）是另外 7 张：鈴羽 3 种、オカリン、紅莉栖 2 种和 ルカ子。",
  "First-come, 7 on Day 2": "先到先得，第2天 7 张",
  "色紙 list for each day": "每天的色纸清单",
  "キャンバスボード reply": "关于 キャンバスボード 的回复",
  "Which 色紙 on which day": "哪天卖哪些色纸",
  "Reply about Day-2 色紙": "关于第2天色纸的回复",
  "PayPay accepted.": "可用 PayPay。",
  "Per-genre quantity limits apply.": "按作品类别有限购数量。",
  "Books get reprinted for mail order if they sell out; goods do not.": "本子卖完会加印通贩；周边不会。",
  "Some small labels on the menu image were hard to read — check the image for exact item names.":
    "品书图片上有些小字看不清——确切的品名请看图片。",
  "Payment / 色紙 notes": "支付 / 色纸说明",

  // ── けんご ───────────────────────────────────────────────────────────────
  "The artist's first Comiket. One new book, 『KIRAMEKI TIME』: a ¥500 collection of the seasonal プリキュア illustrations they post every month (たんプリ中心). A few free postcards too.":
    "作者第一次参加 Comiket。新刊只有一本『KIRAMEKI TIME』：¥500，收录作者每月发布的 プリキュア 季节插画（たんプリ中心）。另有少量免费明信片。",
  "Comes with the new book. The printed cover has colouring mistakes, so the artist adds a postcard of the corrected picture.":
    "随新刊附送。印出来的封面有上色错误，所以作者附上一张修正版的明信片。",
  "Three designs are shown on the menu. Only a few (“若干数”).": "品书上展示了 3 款。数量很少（“若干数”）。",
  "1 per person for both the new book and the free postcards. The postcards are few (“若干数”), so they may be gone early.":
    "新刊和免费明信片都是每人限 1 份。明信片数量很少（“若干数”），可能很早就发完。",
  "The artist is hard of hearing and asks people to speak a little louder.": "作者有听力障碍，希望大家说话时声音大一点。",
  "No 色紙 announced: the menu lists none, and a search of the account's posts for 色紙 found only a reply about another artist's (Dec 29, about 15:30).":
    "没有公布色纸：品书上没有列，在该账号的帖子里搜索“色紙”只找到一条谈论别的作者色纸的回复（12月29日 15:30 左右）。",
  "Printed book with the corrected postcard": "印好的新刊和修正版明信片",
  "Corrected postcard": "修正版明信片",
  "Printed book (video)": "印好的新刊（视频）",
  "Please speak up": "请说话大声一点",
  "Mail order is undecided; the artist would like to consider it positively (reply on Dec 29).": "通贩还没有决定；作者说想积极考虑（12月29日的回复）。",

  // ── 松尾省吾 ─────────────────────────────────────────────────────────────
  "Mail order will probably follow later (“おそらく後日通販も行う予定です”); nothing was set up yet on Dec 29.":
    "之后大概也会开通贩（“おそらく後日通販も行う予定です”）；12 月 29 日时还没有准备好。",
  "Mail order reply": "关于通贩的回复",
  "Lead character designer of NieR Re[in]carnation, at Comiket for the first time in 7 years with a Chainsaw Man artbook.":
    "NieR Re[in]carnation 的主角色设计师，时隔 7 年再次参加 Comiket，带来 Chainsaw Man 画集。",
  "The first 100 copies of the new book come with the 3 postcards free.": "新刊的前 100 本免费附送那 3 张明信片。",
  "The first 100 buyers of the new book get the 3-postcard set free — an early stop pays off.":
    "新刊的前 100 位购买者免费获得 3 张明信片套组——早点去更划算。",

  // ── HIRO ─────────────────────────────────────────────────────────────────
  "Day 3: 東7 S35ab": "第3天：東7 S35ab",
  "Wall circle. The new book 『NAKAYOSHI NO YATSU!』 comes as a limited acrylic-cover edition and a regular edition.":
    "壁社。新刊『NAKAYOSHI NO YATSU!』分为亚克力封面的限定版和通常版。",
  "Other 既刊": "其他既刊",
  "See the second menu image.": "见第二张品书图片。",
  "Limited edition is 1 per person. All of its stock is brought on Day 2; only leftovers move to Day 3, and no mail order is promised if it sells out.":
    "限定版每人限 1 本。全部库存都在第2天带来；只有卖剩的才会留到第3天，而且卖完后不保证有通贩。",
  "Wall circle — expect a line.": "壁社——要做好排队的准备。",
  "HIRO said leftovers after Comiket may be consigned to Melonbooks.": "HIRO 说 Comiket 之后如有剩余，可能委托 Melonbooks 贩售。",
  "A “big announcement” was promised for Dec 29 — check their X.": "预告了 12月29日会有“重大发表”——请看他们的 X。",
  "新刊 cover": "新刊封面",
  "Announcement + お品書き": "告知 + 品书",
  "Limited-edition stock note": "限定版库存说明",

  // ── めきめき ─────────────────────────────────────────────────────────────
  "All-ages yuri manga for 超かぐや姫！ (かぐいろヤチ). Two new books and three back issues.":
    "超かぐや姫！（かぐいろヤチ）的全年龄百合漫画。两本新刊和三本既刊。",
  "B5 / 36P。Grown-up 彩葉, かぐや and ヤチヨ (now with a real-world body) sharing a life.":
    "B5 / 36P。长大成人的 彩葉、かぐや 和（如今有了现实身体的）ヤチヨ 一起生活的故事。",
  "Early on, please pay the exact amount — change is limited. Payments that mix ¥50 or ¥10 coins are declined.":
    "开场初期请尽量付正好的金额——零钱有限。夹带 ¥50 或 ¥10 硬币的付款会被谢绝。",
  "The artist is not at the table, so no signatures.": "作者本人不在摊位，所以不能签名。",
  "No digital edition (超かぐや姫 fan-work guideline).": "没有电子版（超かぐや姫 的二次创作指引）。",
  "Notes on paying": "付款注意事项",

  // ── 西澤皓人 ─────────────────────────────────────────────────────────────
  "Animator. A layout collection of his own work on 『さよならララ』 — venue only.":
    "动画师。他本人在『さよならララ』中所画 Layout 的合集——会场限定。",
  "原図・ラフ原・作監修正・原画。A4 / 104P / フルカラー。Guest illustration by character designer 谷紫織.":
    "原図・ラフ原・作監修正・原画。A4 / 104P / フルカラー。附角色设计 谷紫織 的客串插画。",
  "1 per person, and venue only — no mail order or shop consignment.": "每人限 1 本，且为会场限定——没有通贩，也不委托书店。",
  "He also contributes to the TamashA (タマシャ) animator anthology at 東1 ケ01b.":
    "他还参与了 東1 ケ01b 的 TamashA（タマシャ）动画师合同志。",

  // ── 藤枝雅 ───────────────────────────────────────────────────────────────
  "Wall circle of manga artist 藤枝雅. Two new 超かぐや姫！ books about 綾紬芦花: 『超ROKAROKA！』, now in full colour, and the half-price picture-and-text book 『ソノワノナカニ』.":
    "漫画家 藤枝雅 的壁社。两本以 綾紬芦花 为主角的 超かぐや姫！ 新刊：全彩化的『超ROKAROKA！』，以及半价的图文本『ソノワノナカニ』。",
  "A4 / 28P。『ROKAROKA』 with every page now in colour, plus a few illustrations the artist drew as a guest elsewhere.":
    "A4 / 28P。把『ROKAROKA』的全部页面上了色，另收录几张作者在别处客串时画的插画。",
  "A4 / 28P。Pictures and text: 芦花 growing closer to 彩葉, かぐや and ヤチヨ. Half price because it is not finished: some pages have no picture.":
    "A4 / 28P。图文本：芦花 与 彩葉、かぐや、ヤチヨ 逐渐亲近的故事。因为尚未完成（有些页面没有图），所以半价。",
  "Released in October. Pictures and text; 『ソノワノナカニ』 follows the same format.": "10月发行。图文本；『ソノワノナカニ』沿用同样的形式。",
  "Released in September.": "9月发行。",
  "Released at 夏コミ.": "夏コミ 发行。",
  "The delayed print run arrived in full on Dec 29: a third by midday, and at 15:54 the artist wrote that the remaining two-thirds had come (“残り３分の２も届きました”).":
    "延误的那批印刷品已于 12 月 29 日全部到齐：中午前到了三分之一，15:54 作者说剩下的三分之二也到了（“残り３分の２も届きました”）。",
  "Asking for “新刊下さい” gets you both new books (¥1,500 together). Name the title if you want only one.":
    "说“新刊下さい”会拿到两本新刊（合计 ¥1,500）。只想要其中一本的话请说书名。",
  "No 色紙 at Comiket. On Nov 28, after the ヤオヨロー3 event, the artist wrote that the 芦花 色紙 shown there went home with them and will get another chance at an only-event, adding “コミケはないです”. Neither December menu lists a 色紙.":
    "Comiket 上没有色纸。11月28日 ヤオヨロー3 活动之后，作者写道在那里展示的 芦花 色纸带回去了，之后会在 only 展上再给机会，并补充“コミケはないです”。12月的两版品书都没有列色纸。",
  "Not venue-only: 『超ROKAROKA！』 will also go to shops and mail order, and the artist says mail order of the 超かぐや姫！ new books is now certain. The circle's own mail-order shop is closed for now and due to reopen on Dec 30.":
    "不是会场限定：『超ROKAROKA！』之后也会在书店和通贩上架，作者说 超かぐや姫！ 新刊的通贩已经确定。社团自家的通贩店目前暂停，预定 12月30日重新开放。",
  "The pages newly coloured for 『超ROKAROKA！』 were all posted on X on Dec 26, for readers who already own 『ROKAROKA』.":
    "为『超ROKAROKA！』新上色的页面已于 12月26日全部发在 X 上，方便已经有『ROKAROKA』的读者。",
  "The first menu (Dec 28) warns that some items may not be on the table.": "第一版品书（12月28日）提醒有些东西可能不会摆上桌。",
  "Sellers in 芦花 and 彩葉 cosplay will be at the table.": "摊位上会有 cos 成 芦花 和 彩葉 的售货员。",
  "お品書き (revised Dec 29)": "品书（12月29日修订）",
  "『超ROKAROKA！』 cover": "『超ROKAROKA！』封面",
  "『ソノワノナカニ』 cover": "『ソノワノナカニ』封面",
  "『ソノワノナカニ』 sample 1": "『ソノワノナカニ』样张 1",
  "『ソノワノナカニ』 sample 2": "『ソノワノナカニ』样张 2",
  "お品書き (revised)": "品书（修订版）",
  "『ソノワノナカニ』 at ¥500": "『ソノワノナカニ』定价 ¥500",
  "Delivery delay": "到货延误",
  "The rest arrived": "剩下的也到了",
  "色紙: “コミケはないです”": "色纸：“コミケはないです”",
  "Mail order": "通贩",

  // ── 雪子 ─────────────────────────────────────────────────────────────────
  "At most 5 copies (or 5 sets) per person.": "每人限购 5 本（或 5 套）。",
  "Autographs: only on the authors' commercially published 単行本, one per person, and not while there is a line. They call you on X when it is ready, so follow the account.":
    "签名：仅限作者的商业单行本，每人 1 本，有人排队时不受理。签好后会在 X 上通知来取，所以请先关注账号。",
  "No 色紙 or sketchbook requests, and please no food gifts: the table is small.":
    "不接受色纸和速写本委托，也请不要送食品：摊位空间有限。",
  "Rules for Dec 30": "30 日的注意事项",
  "いろかぐ (彩葉×かぐや) anthology made together with みかん氏 (@mikanuji), who shares the table.":
    "与 みかん氏（@mikanuji）合作的 いろかぐ（彩葉×かぐや）合同志，两人共用一个摊位。",
  "The set with the OMAKE copy book is limited in number.": "附 OMAKE 复印本的套组数量有限。",
  "みかん氏's post": "みかん氏 的帖子",

  // ── 海月たく ─────────────────────────────────────────────────────────────
  "超かぐや姫！ novels about 綾紬芦花, illustrated by 稲脊ア龍. Buyers can enter a free 色紙 lottery.":
    "以 綾紬芦花 为主角的 超かぐや姫！ 小说，插画 稲脊ア龍。购买者可以参加免费的色纸抽选。",
  "Free by lottery — see the 色紙 section.": "抽选免费赠送——详见色纸部分。",
  "Free 色紙 by lottery for people who buy the new book. It is a gift, not a right to buy.":
    "购买新刊的人可参加抽选，免费获赠色纸。这是赠品，不是购买资格。",
  "Buy the new book and ask for a lottery ticket (抽選券) if you want one.": "买新刊，想参加的话就索取抽选券（抽選券）。",
  "Around 14:30 the winning numbers are posted on X (@4tryi).": "14:30 左右在 X（@4tryi）上公布中选号码。",
  "Winners bring the ticket to イ30b and receive the 色紙.": "中选者拿着抽选券到 イ30b 领取色纸。",
  "Anything not collected by 15:15 is re-drawn (繰り上げ当選).": "15:15 前没人领取的会重新抽选（繰り上げ当選）。",
  "Several 色紙: drawn by 稲脊ア龍 (@inasearyu), plus some by 海月たく.":
    "色纸有好几张：稲脊ア龍（@inasearyu）画的，还有几张是 海月たく 画的。",
  "Winning numbers on X (approx.)": "X 上公布中选号码（大约）",
  "Collection deadline, then re-draw": "领取截止，之后重新抽选",
  "色紙 lottery rules": "色纸抽选规则",
  "『名もない関係』 is R-18 — have photo ID ready.": "『名もない関係』是 R-18——请准备好带照片的身份证件。",
  "色紙 (稲脊ア龍)": "色纸（稲脊ア龍）",
  "色紙 lottery": "色纸抽选",
  "Bring exact change if you can (“極力ピッタリのご用意”).": "请尽量备好正好的金额（“極力ピッタリのご用意”）。",
  "Exact change": "请备好正好的金额",

  // ── shimada ──────────────────────────────────────────────────────────────
  "超かぐや姫！ fan books, all ages and ¥500 each: the new 20-page manga 『Lucid Dream』 and three back issues.":
    "超かぐや姫！ 同人本，全年龄，每本 ¥500：20 页的新刊漫画『Lucid Dream』和三本既刊。",
  "全年齢 / B5 / 20P。Manga. The sample pages follow 彩葉, who is looking for someone's song in her dreams.":
    "全年齢 / B5 / 20P。漫画。样张里讲的是 彩葉 在梦中寻找某个人的歌声。",
  "No large bills right after opening.": "刚开场时请不要用大面额纸币。",
  "The number of copies per checkout may be limited, depending on how the day goes.": "视当天情况，每次结账的购买数量可能会有限制。",
  "No returns or exchanges once you have left the table.": "离开摊位后不退不换。",
  "No 色紙 announced: the menu lists none, and a search of the account's posts for 色紙 found nothing (Dec 29, about 14:00).":
    "没有公布色纸：品书上没有列，在该账号的帖子里搜索“色紙”也没有结果（12月29日 14:00 左右）。",
  "『HALLOWEEN CLOSET』 is also sold by Melonbooks mail order.": "『HALLOWEEN CLOSET』在 Melonbooks 通贩也有售。",
  "『Lucid Dream』 cover": "『Lucid Dream』封面",
  "新刊 sample": "新刊样张",
  "Melonbooks mail order": "Melonbooks 通贩",

  // ── ちぜ ─────────────────────────────────────────────────────────────────
  "Full-colour 超かぐや姫！ illustration books, plus a handful of New-Year “大吉” 色紙.":
    "全彩的 超かぐや姫！ 插画本，另有少量新年“大吉”色纸。",
  "About 50 copies of 01 and 100 of 02 left. Prices are not on the menu.": "01 还剩约 50 本，02 约 100 本。品书上没有写价格。",
  "Price and method not announced — see the 色紙 section.": "价格和方式都未公布——详见色纸部分。",
  "Not announced. A few hand-drawn “大吉” 色紙 will be at the table — ask as early as you can.":
    "未公布。摊位上会有几张手绘的“大吉”色纸——尽早去问。",
  "5 色紙 were shown on Dec 28, and more may be added.": "12月28日展示了 5 张色纸，之后可能还会追加。",
  "No price, lottery or first-come rule has been posted.": "没有公布价格，也没有说是抽选还是先到先得。",
  "My guess, not the artist's words: at their previous event (Nov 28) visitors took 色紙 home together with books, so a direct sale at the table is likely.":
    "这是我的推测，不是作者的原话：在上一次活动（11月28日）上，来客是连同本子一起把色纸带回去的，所以很可能是在摊位直接贩售。",
  "大吉色紙 photo": "大吉色紙 照片",
  "First announcement": "最初的告知",
  "Solo table — the artist posts on X when stepping away.": "一人摊位——作者离开时会在 X 上发帖。",
  "Their own map": "作者自己画的地图",
  "Map post": "地图帖",

  // ── TAiGA ────────────────────────────────────────────────────────────────
  "超かぐや姫！ illustration book with a double cover, plus two back issues.": "双封面的 超かぐや姫！ 插画本，外加两本既刊。",
  "No sketchbook requests.": "不接受签绘本（スケブ）请求。",
  "Bring small change.": "请自备零钱。",
  "Whatever is left over will be sold by mail order afterwards (the artist's reply on Dec 29).": "卖剩下的会在会后开通贩（作者 12月29日的回复）。",
  "Back cover": "封底",

  // ── おにのき ─────────────────────────────────────────────────────────────
  "彩葉×ヤチヨ manga at ¥500, and わたなれ 色紙 sold first-come.": "¥500 的 彩葉×ヤチヨ 漫画，以及先到先得的 わたなれ 色纸。",
  "1 per person, first-come": "每人限 1 张，先到先得",
  "Sold first-come at the table: 5 designs, 2 of each, 1 per person.": "在摊位先到先得：5 款，每款 2 张，每人限 1 张。",
  "5 わたなれ 色紙 designs with 2 copies of each — 10 in total.": "わたなれ 色纸共 5 款，每款 2 张——总共 10 张。",
  "色紙 line-up": "色纸阵容",
  "Price and limit": "价格和限购",
  "Only 10 色紙 exist — make this an early stop if you want one.": "色纸一共只有 10 张——想要的话请早点来这一站。",

  // ── 上村なびあ ───────────────────────────────────────────────────────────
  "Two ¥500 new books (超かぐや姫！ and まどほむ) and a free 色紙 lottery for buyers.":
    "两本 ¥500 的新刊（超かぐや姫！ 和 まどほむ），购买者可参加免费的色纸抽选。",
  "Free 色紙 lottery for book buyers — collect your ticket before 13:00.": "购书者可参加免费色纸抽选——请在 13:00 前领取抽选券。",
  "Buy a new or old book and you get a lottery ticket (抽選券). Tickets are handed out until 13:00.":
    "买一本新刊或既刊就能拿到抽选券（抽選券）。抽选券发到 13:00 为止。",
  "Lower ticket numbers are weighted to win more easily, so going early helps.": "号码越小的抽选券中选权重越高，所以早去有利。",
  "Just after 13:00 the winning numbers and which 色紙 each one gets are posted on X (@2015chaosgroup). Which 色紙 you get is random.":
    "13:00 刚过，中选号码以及各自对应哪张色纸会发在 X（@2015chaosgroup）上。拿到哪一张是随机的。",
  "One “secret” winner gets a 色紙 drawn to request on the spot (about 15 minutes at 夏コミ).":
    "有一位“秘密”中选者可以当场指定内容，由作者现画一张色纸（夏コミ 时大约花了 15 分钟）。",
  "The line-up is the artist's favourite pairings; the 超かぐや姫 色紙 are for display only. 6 were finished on Dec 28, with 10 as the goal.":
    "阵容是作者喜欢的 CP；超かぐや姫 的色纸只作展示。12月28日已完成 6 张，目标是 10 张。",
  "Ticket hand-out ends": "抽选券发放截止",
  "Winning numbers posted on X": "X 上公布中选号码",
  "色紙抽選会 rules": "色紙抽選会 规则",
  "Progress (6 of 10)": "进度（10 张中的 6 张）",
  "Be there before 13:00 to get a lottery ticket.": "要拿抽选券，请在 13:00 前到。",

  // ── KUMAI ────────────────────────────────────────────────────────────────
  "超かぐや姫！ yuri manga 『おかえり、彩葉』 at ¥600, plus a consigned 上伊那ぼたん manga at ¥500.": "¥600 的 超かぐや姫！ 百合漫画『おかえり、彩葉』，外加一本 ¥500 的委托贩售 上伊那ぼたん 漫画。",
  "『青い、濃い、橙色の日』 is @parama0303's book, sold at this table on consignment (委託頒布).": "『青い、濃い、橙色の日』是 @parama0303 的本子，在这个摊位委托贩售（委託頒布）。",

  // ── ぎゅーひー ───────────────────────────────────────────────────────────
  "Animator. New illustration note with a 100-set acrylic-stand bundle, plus his key-animation collection.":
    "动画师。新的插画笔记本，有限量 100 套的亚克力立牌套组，另有他的原画集。",
  "100 sets, 1 per person at the start": "100 套，开始时每人限 1 套",
  "2 per person at the start": "开始时每人限 2 本",
  "A few copies.": "少量。",
  "Only 100 sets, starting at 1 per person — go here early if you want the acrylic stand.":
    "只有 100 套，开始时每人限 1 套——想要亚克力立牌就早点来。",
  "Shares table ケ08 with いとう (KEDAMA), so one stop covers both.": "和 いとう（KEDAMA）共用 ケ08 桌，所以一站就能逛完两家。",
  "Poster": "海报",
  "Poster post": "海报帖",

  // ── いとう ───────────────────────────────────────────────────────────────
  "An unofficial illustration book for Eve's “YOKU” MV with a big guest list, on special paper with full foil stamping.":
    "Eve“YOKU”MV 的非官方插画本，嘉宾阵容庞大，特种纸加全面烫箔。",
  "『EMU』 — “YOKU” (Eve MV) unofficial illustration book": "『EMU』 — “YOKU”（Eve MV）非官方插画本",
  "A4 / 48P / フルカラー / 特殊紙 + 全面箔押し。Guests: mebae, 山口智, へちま, 小林宏平, たなかまさあき, shinzo, 晴川シンタ, AIó, ブミィ, 佐藤時人, empty house。米山舞 interview.":
    "A4 / 48P / フルカラー / 特殊紙 + 全面箔押し。嘉宾：mebae、山口智、へちま、小林宏平、たなかまさあき、shinzo、晴川シンタ、AIó、ブミィ、佐藤時人、empty house。附 米山舞 访谈。",
  "Few left": "所剩不多",
  "4 random out of 7 designs, one pack per checkout.": "7 款中随机 4 张，每次结账限 1 包。",
  "Novelty stickers are one pack per checkout and stop when they run out.": "赠品贴纸每次结账限 1 包，送完即止。",
  "Shares table ケ08 with ぎゅーひー.": "和 ぎゅーひー 共用 ケ08 桌。",
  "Novelty stickers": "赠品贴纸",
  "The new book was printed in quantity; the artist does not expect it to run out (Dec 29).": "新刊印了很多；作者认为不会卖完（12月29日）。",
  "Stock note and posters": "库存说明和海报",

  // ── メレ ─────────────────────────────────────────────────────────────────
  "Printing fault found on Dec 29: in 『1×1= vol.3』 one two-page spread of illustrations is in the wrong order.":
    "12 月 29 日发现印刷问题：『1×1= vol.3』里有一个跨页的插图页序被调换了。",
  "Printing fault": "印刷问题",
  "Third volume of the “pairs only” fan-art book series, covering 超かぐや姫！, さよならララ and more.":
    "“只画二人组”同人插画本系列的第 3 弹，收录 超かぐや姫！、さよならララ 等。",
  "『2人組縛り』FA本 第3弾。B5 / フルカラー / 32P。超かぐや姫！・さよならララ・きみが死ぬまで恋をしたい・GROTESQQQUE・GQuuuuuuX・エウレカセブン ほか。Guests: ZABI, 彩莉わらび":
    "『2人組縛り』FA本 第3弾。B5 / フルカラー / 32P。超かぐや姫！・さよならララ・きみが死ぬまで恋をしたい・GROTESQQQUE・GQuuuuuuX・エウレカセブン ほか。嘉宾：ZABI、彩莉わらび",
  "The thank-you message postcard is first-come.": "购买感谢特典的留言明信片先到先得。",

  // ── れぇ ─────────────────────────────────────────────────────────────────
  "The artist may hold back a little of the venue stock of the 超かぐや姫！ book for mail order (“会場分少し分けて通販に回すかも”).":
    "作者可能会把 超かぐや姫！本的会场份留出一点转去通贩（“会場分少し分けて通販に回すかも”）。",
  "Venue stock note": "关于会场数量",
  "Wall circle with a 超かぐや姫！ illustration collection and a ぼっち・ざ・ろっく！ manga. 色紙 can be bought only by lottery winners.":
    "壁社，带来 超かぐや姫！ 插画集和 ぼっち・ざ・ろっく！ 漫画。色纸只有抽中的人才能购买。",
  "A5 / モノクロ。Other back issues in small numbers.": "A5 / モノクロ。其他既刊少量。",
  "Lottery winners only": "仅限抽中者",
  "Buy both new books, then draw a lot at the table — only winners may buy a 色紙.":
    "两本新刊都买，然后在摊位抽签——只有抽中的人才能买色纸。",
  "Buy both new books (新刊2種: ¥1,200 + ¥600).": "两本新刊都买（新刊2種：¥1,200 + ¥600）。",
  "Say you would like a 色紙 and draw a lot (くじ) on the spot.": "说想要色纸，当场抽签（くじ）。",
  "If you win, you can buy one for ¥1,000.": "抽中的话可以花 ¥1,000 买一张。",
  "About ten were shown on the evening of Dec 29: mostly ぼっち・ざ・ろっく！ (ひとり, 喜多, ぼ喜多, リョウ, 虹夏), plus one that looks like ヤチヨ and a のぞみぞ one.":
    "12月29日晚上晒出了大约 10 张：以 ぼっち・ざ・ろっく！ 为主（ひとり、喜多、ぼ喜多、リョウ、虹夏），还有一张看起来是 ヤチヨ，以及一张 のぞみぞ。",
  "There will be plenty of lots (“くじ自体はたくさん用意します”), but the wins can still come early in the line.":
    "签会准备很多（“くじ自体はたくさん用意します”），不过排在前面的人也可能很快就把中奖的签抽完。",
  "色紙 photo (Dec 29)": "色纸照片（12月29日）",
  "お品書き with 頒布方法": "带頒布方法的品书",
  "Still drawing on Dec 29": "12月29日还在画",
  "Wall circle on the far left wall of 東3 — expect a line.": "壁社，在 東3 最左侧的墙边——要做好排队的准备。",
  "The books are also consigned to Melonbooks mail order.": "本子也委托了 Melonbooks 通贩。",
  "お品書き 1 (色紙 rule)": "品书 1（色纸规则）",
  "お品書き 2 (既刊)": "品书 2（既刊）",

  // ── 雨月 ─────────────────────────────────────────────────────────────────
  "Day 3: 南2 b16ab (百合コンテンツ研究所)": "第3天：南2 b16ab（百合コンテンツ研究所）",
  "Photo-heavy pilgrimage (聖地巡礼) guides. Day 2 is the トラペジウム circle; the 上伊那ぼたん guide is sold here on consignment.":
    "照片丰富的圣地巡礼（聖地巡礼）指南。第2天是 トラペジウム 社团；上伊那ぼたん 的指南在这里委托贩售。",
  "118 pages": "118 页",
  "100+ spots from all 12 episodes with photos; 32 pages more than the August edition.":
    "收录全 12 集的 100 多处取景地并附照片；比 8月版多 32 页。",
  "¥1,000 off if you show the earlier edition or your post about buying it": "出示旧版或购买旧版的推文可减 ¥1,000",
  "Discount: how to get it": "优惠的领取方法",
  "The artist mentioned trouble at the printer: a book that is not delivered in time will be sold on Day 3 only. Check X before you go.":
    "作者提到印刷厂出了状况：赶不上交货的本子只会在第3天贩售。出发前请看一下 X。",
  "The 上伊那ぼたん guide is also on BOOTH: yurilab.booth.pm/items/9540038": "上伊那ぼたん 指南在 BOOTH 上也有：yurilab.booth.pm/items/9540038",
  "上伊那ぼたん guide cover": "上伊那ぼたん 指南封面",
  "上伊那ぼたん guide": "上伊那ぼたん 指南",
  "Day-2 お品書き": "第2天品书",

  // ── とり姉 ───────────────────────────────────────────────────────────────
  "上伊那ぼたん fan circle with two thin books and a fan-made beer glass: the new 『アネモネの見る夢』 (¥800), the back issue 『ぼたんといぶきとホタルイカ』 (¥600) and the CHEERS!グラス (¥1,500).":
    "上伊那ぼたん 同人社团，带来两本薄本和自制的啤酒杯：新刊『アネモネの見る夢』（¥800）、既刊『ぼたんといぶきとホタルイカ』（¥600）和 CHEERS!グラス（¥1,500）。",
  "A5 / 38P。Short manga pieces. The whole C108 new book is reprinted inside (“C108新刊を丸っと収録”): the menu shows its cover, 『花のひとひら』.":
    "A5 / 38P。短篇漫画集。完整收录了 C108 的新刊（“C108新刊を丸っと収録”）：品书上印着它的封面『花のひとひら』。",
  "口径72mm × 高さ138mm / 容量430ml。Printed “CHEERS! KAMIINA BOTAN!”. A whole 350 ml can of beer fits.":
    "口径72mm × 高さ138mm / 容量430ml。杯身印有“CHEERS! KAMIINA BOTAN!”。一整罐 350 ml 的啤酒可以全部倒进去。",
  "Probably 1 per person": "大概每人限 1 个",
  "Few glasses were made, and the limit is “probably” 1 per person (“グラスは多分1限です”).":
    "啤酒杯做得很少，而且“大概”每人限 1 个（“グラスは多分1限です”）。",
  "Why so few: on Dec 27 the artist wrote that the number was cut because glasses are bulky, breakable and hard to send to the hall, and that the announcement then spread far more widely than expected.":
    "为什么少：作者 12月27日写道，因为杯子占地方、容易碎、又难以寄送到会场，所以减少了数量，没想到告知帖后来被大量转发。",
  "Mail order after the event is being considered, for the glass only (“グラスのみ事後通販検討中”).":
    "正在考虑会后通贩，仅限啤酒杯（“グラスのみ事後通販検討中”）。",
  "Beer glass": "啤酒杯",
  "Beer glass, filled": "啤酒杯（倒了啤酒）",
  "Glass post": "啤酒杯帖",
  "Why the glasses are few": "啤酒杯为什么少",

  // ── 混沌の女神様 ─────────────────────────────────────────────────────────
  "Buy the キュアアルカナ cards": "买 キュアアルカナ 的卡片",
  "Card-game supplies (sleeves, playmats, deck cases) with illustrated designs. Your target is the キュアアルカナ card set.":
    "带插画的卡牌用品（卡套、卡垫、卡盒）。你的目标是 キュアアルカナ 卡片套组。",
  "3 cards, one of each design, with gold foil stamping (金箔押し).": "3 张卡，每款各 1 张，带烫金（金箔押し）。",
  "5 per checkout": "每次结账限 5 份",
  "Includes “アルカナ” and “アルカナシャドウ” designs, plus many hololive / にじさんじ ones.":
    "包括“アルカナ”和“アルカナシャドウ”两款，还有很多 hololive / にじさんじ 的。",
  "Up to 5 of each item per checkout (1会計各種5限).": "每次结账每种最多 5 份（1会計各種5限）。",
  "Cash and credit cards accepted.": "可用现金和信用卡。",
  "西2 is in the West building, a long walk from the East halls.": "西2 在西展示栋，离东馆要走很久。",
  "A web sale also runs Dec 23 21:00 – Jan 11 23:59 at mschaosgoddess.booth.pm. On Dec 29 I did not find the card set there: not in the newest 54 listings, nor on the first page of the dice, marker and card category. I did not go through all 18 pages.":
    "另有 WEB 贩售会：12月23日 21:00 – 1月11日 23:59，在 mschaosgoddess.booth.pm。12月29日我在那里没有找到这套卡：最新的 54 件商品里没有，骰子・标记・卡片分类的第一页里也没有。我没有把 18 页全部看完。",
  "キュアアルカナ card set": "キュアアルカナ 卡片套组",
  "お品書き (new)": "品书（新品）",
  "お品書き (existing)": "品书（既有商品）",
  "Card set announcement": "卡片套组告知",

  // ── x ────────────────────────────────────────────────────────────────────
  "A 上伊那ぼたん illustration collection, and a book plus acrylic stand for ReGLOSS 儒烏風亭らでん.":
    "上伊那ぼたん 插画集，以及 ReGLOSS 儒烏風亭らでん 的本子和亚克力立牌。",
  "西2 is in the West building — pair this stop with 混沌の女神様 (あ02ab).": "西2 在西展示栋——这一站和 混沌の女神様（あ02ab）一起逛。",

  // ── 夏木洋 ───────────────────────────────────────────────────────────────
  "Sold out quickly on BOOTH and restocked twice, about 10 each time. The batch added on Dec 29 ships from Jan 7.":
    "在 BOOTH 上很快售罄，之后两次各补约 10 个。12 月 29 日补的这批 1 月 7 日以后发货。",
  "キャンバスボード restock": "キャンバスボード 补货",
  "Probably no table on the day. On Dec 18 the artist wrote that the committee had taken the circle for a company (the circle name is also a corporation's name) and that on-site sales might not be possible. On Dec 28 the items “planned for C109” went on sale on BOOTH instead, and the artist said they will most likely not come on the day: BOOTH sales only.":
    "当天很可能没有摊位。12月18日作者写道，准备会把这个社团当成了企业（社团名同时也是一家法人的名字），可能无法在现场贩售。12月28日“原定在 C109 贩售”的东西改在 BOOTH 上开售，作者说当天很可能也不会去：只在 BOOTH 贩售。",
  "東1 ケ02ab (planned)": "東1 ケ02ab（原定）",
  "Animator illustration anthology for ヤマノススメ fans with 20+ contributors — now on BOOTH. Eight hand-drawn 色紙 are sold through an online lottery.":
    "面向 ヤマノススメ 粉丝的动画师插画合同志，有 20 多位参与者——现已改在 BOOTH 贩售。8 张手绘色纸通过线上抽选贩售。",
  "B5 イラスト集 / 80P。20+ animator contributors.": "B5 イラスト集 / 80P。20 多位动画师参与。",
  "100 sets": "100 套",
  "To be added to BOOTH later.": "之后会在 BOOTH 上架。",
  "色紙 No. 1–8 (hand-drawn)": "色纸 No. 1–8（手绘）",
  "Only for winners of the online lottery — see the 色紙 section.": "仅限线上抽选的中选者——详见色纸部分。",
  "Not at the venue: reply to the artist's X post with the number you want (1–8) by Dec 30 15:00. Winners buy theirs on BOOTH.":
    "不在会场：请在 12月30日 15:00 前回复作者的 X 帖子，写上想要的编号（1–8）。中选者在 BOOTH 上购买。",
  "Reply to the lottery post with the number of the 色紙 you want, 1 to 8. One per person. It has to be a reply: the artist's lottery tool does not pick up DMs or quote reposts.":
    "回复抽选帖，写上想要的色纸编号（1 到 8）。每人限报 1 张。必须是回复：作者用的抽选工具读不到私信和引用转发。",
  "Entries close on Wed Dec 30 at 15:00.": "报名于 12月30日（周三）15:00 截止。",
  "Before the draw, open your X DMs and have a BOOTH account ready.": "开奖前请开放你的 X 私信，并准备好 BOOTH 账号。",
  "Winners get a DM from 17:00 on Dec 30. The sale itself is on BOOTH, behind a password (合言葉), for ¥12,000.":
    "中选者会在 12月30日 17:00 起收到私信。实际购买在 BOOTH 上进行，需要输入暗号（合言葉），价格 ¥12,000。",
  "Answer the DM by Dec 31 23:59. After that the 色紙 is drawn again.": "请在 12月31日 23:59 前回复私信。过时这张色纸会重新抽选。",
  "Your name (宛名) is written on the 色紙 to discourage resale. The artist requires this.":
    "色纸上会写上你的名字（宛名），以防转卖。这是作者的硬性要求。",
  "No. 6 and 7 were finished on Dec 29. No. 8 was still a rough sketch then, not yet on 色紙.":
    "No. 6 和 7 已于 12月29日完成。No. 8 当时还只是草稿，尚未画到色纸上。",
  "Entries close (reply on X)": "报名截止（在 X 上回复）",
  "Winners get a DM": "中选者收到私信",
  "Lottery rules and the 8 色紙": "抽选规则和 8 张色纸",
  "宛名, results, redraw": "宛名、结果、重新抽选",
  "No. 6 and 7 finished": "No. 6 和 7 已完成",
  "Buy on BOOTH: natsukiyou.booth.pm. Prices there are a little higher than the event menu, and stock other than the new book is small.":
    "请在 BOOTH 购买：natsukiyou.booth.pm。那里的价格比会场品书略高，而且除新刊以外库存很少。",
  "ケ02 is in the same island as ぎゅーひー / いとう / メレ, so you will pass it anyway — but do not count on a table being there.":
    "ケ02 和 ぎゅーひー / いとう / メレ 在同一个岛，所以反正会路过——但不要指望那里有摊位。",
  "X showed about 500 replies to the lottery post by the early hours of Dec 29, for eight 色紙.":
    "到 12月29日凌晨，X 上显示抽选帖已有约 500 条回复，而色纸只有 8 张。",
  "Planned お品書き": "原定的品书",
  "色紙 No. 6 (finished)": "色纸 No. 6（已完成）",
  "色紙 No. 7 (finished)": "色纸 No. 7（已完成）",
  "色紙 No. 8 (rough sketch)": "色纸 No. 8（草稿）",
  "BOOTH sale": "BOOTH 贩售",

  // ── karory ───────────────────────────────────────────────────────────────
  "Not on Day 2. The お品書き post says “2日目” by mistake and karory corrected it: C109 is Day 3, Thu Dec 31, 東2 ア-47ab.":
    "不在第2天。品书帖里误写成了“2日目”，karory 已经更正：C109 是第3天，12月31日（周四），東2 ア-47ab。",
  "Day 3 · 東2 ア47ab": "第3天 · 東2 ア47ab",
  "Day 3 only. Listed here so you know what you would be missing, and what can be bought later.":
    "仅第3天。列在这里是为了让你知道会错过什么，以及哪些之后还能买到。",
  "Comiket only — no mail order or consignment": "Comiket 限定——没有通贩和委托",
  "『KARORFUL WINTER MIX C109』(A4/20P)・B2Wスエードタペストリー・卓上カレンダー・紙袋。The book alone is consigned to shops (Melonbooks etc.).":
    "『KARORFUL WINTER MIX C109』(A4/20P)・B2Wスエードタペストリー・卓上カレンダー・紙袋。只有本子会委托书店（Melonbooks 等）。",
  "You only attend Day 2. The プリキュア set is Comiket-only, so it needs someone to buy it for you on Day 3. The illustration book reaches shops later.":
    "你只参加第2天。プリキュア 套组是 Comiket 限定，所以需要有人在第3天帮你买。插画本之后会在书店上架。",
  "Day correction": "日期更正",

  // ── Yurika-R ─────────────────────────────────────────────────────────────
  "The post you linked is from C107 (Dec 2025: Wednesday, 西 な27a). I found no C109 announcement on their profile or in a search of their recent posts, so they are probably not exhibiting this time.":
    "你给的帖子是 C107 的（2025年12月：周三，西 な27a）。我在他们的主页和近期帖子的搜索里都没有找到 C109 的告知，所以这次很可能没有参展。",
  "No C109 booth found": "未找到 C109 摊位",
  "No sign of a C109 table. Their C107 menu is kept below for reference only.": "没有 C109 摊位的迹象。下面保留他们 C107 的品书，仅供参考。",
  "Nothing to do on Day 2 unless they announce a table. Their X is the place to check.":
    "除非他们公布摊位，否则第2天没有什么可做的。请留意他们的 X。",
  "C107 お品書き (old)": "C107 品书（旧）",
  "C107 post": "C107 的帖子",

  // ── 色紙 photos: who is on them (shikishi-photos.ts) ──────────────────────
  // Character names and work titles stay in Japanese. Only the kind of work is translated.
  "TV anime, 2011 (from the 2009 game)": "电视动画，2011年（原作是 2009 年的游戏）",
  "PC game, 2026 — not an anime": "PC 游戏，2026年——不是动画",
  "Netflix anime film": "Netflix 动画电影",
  "TV anime, 2025 — “わたなれ” for short": "电视动画，2025年——简称“わたなれ”",
  left: "左",
  right: "右",
  "top left": "左上",
  "top middle": "上中",
  "top right": "右上",
  "bottom left": "左下",
  "bottom middle": "下中",
  "bottom right": "右下",

  "Lottery · large (大色紙)": "抽选 · 大张（大色紙）",
  "Lottery · small (小色紙)": "抽选 · 小张（小色紙）",
  "First-come · two 色紙": "先到先得 · 两张色纸",
  "The second ソラ, with the yellow ribbon.": "第二张 ソラ，系黄色蝴蝶结的那张。",
  "The artist names both. Which one is left and which is right is my reading.": "两个名字都是作者写的。哪张在左、哪张在右是我自己的判断。",
  "All eight: four in the lottery (1 large, 3 small) and four first-come.": "一共 8 张：抽选 4 张（大 1、小 3），先到先得 4 张。",

  "たんプリ · Day 2": "たんプリ · 第2天",
  "One of the two on Day 2": "这两张里第2天只卖一张",
  "Day not stated": "哪天卖未说明",
  "Only one 紅莉栖 is sold on Day 2. The artist did not say which; the other waits for Day 3.":
    "第2天只卖 1 张 紅莉栖。作者没说是哪一张；另一张留到第3天。",
  "The artist has not said which day this one is sold.": "作者没说这张在哪一天卖。",
  "Not pictured, because they are sold on Day 3 only: the other STEINS;GATE 色紙 (鈴羽 ×3, ルカ子 and オカリン, with フェイリス planned). That the るるか ones are for Day 2 is my reading: Day 2 is the artist's たんプリ day.":
    "没有放图的，是只在第3天卖的：其余的 STEINS;GATE 色纸（鈴羽 ×3、ルカ子 和 オカリン，フェイリス 也在计划中）。るるか 的两张算在第2天是我自己的判断：第2天是作者的 たんプリ 场。",

  "Drawn by 稲脊ア龍": "稲脊ア龍 绘",
  "The only one shown so far. 稲脊ア龍 expects to add two more and 海月たく is drawing some too; no pictures of those yet.":
    "目前只晒出这一张。稲脊ア龍 预计还能再添 2 张，海月たく 也在画；这些都还没有图。",

  "大吉色紙 · five in one photo": "大吉色紙 · 一张照片里 5 张",
  "The artist names nobody. 駒沢乃依 is the one I am least sure of.": "作者没有写任何名字。其中 駒沢乃依 是我最没把握的一个。",
  "The artist wrote that more may be added if there is time.": "作者写道，来得及的话还会再添。",

  "わたなれ色紙 · five designs, two of each": "わたなれ色紙 · 5 款，每款 2 张",
  "The artist names the work (“わたなれ色紙”), not the characters. The other four each hold a small れな子 doll.":
    "作者只写了作品名（“わたなれ色紙”），没有写角色。另外四位手里各拿着一个小小的 れな子 玩偶。",

  "The six finished by Dec 28": "12月28日前画完的 6 张",
  "They overlap in the photo, so not every one can be made out.": "照片里互相叠着，所以不是每一张都看得清。",
  "The artist names the work. That these are its two leads is my reading.": "作者只写了作品名。画的是两位主角，是我自己的判断。",
  "Posted without names. れな子 is clear from the × hair clips; 紫陽花 is my reading.":
    "发帖时没有写名字。从 × 形发夹能确定是 れな子；紫陽花 是我自己的判断。",
  "Display only": "仅展示",
  "“展示用のいろかぐ色紙”: on show at the table, not in the lottery.": "“展示用のいろかぐ色紙”：只在摊位展示，不参加抽选。",
  "Which 色紙 a winner gets is random, and the artist was aiming for ten, so expect some that are not pictured.":
    "中选者拿到哪一张是随机的，而且作者的目标是 10 张，所以会有这里没放图的。",

  "No 色紙 picture posted. On Dec 29 the menu still showed a blank 色紙 marked “※制作中…”, and the artist was drawing until the train left. The two new books are 超かぐや姫！ and ぼっち・ざ・ろっく！.":
    "没有晒出色纸的图。12月29日的品书上还是一张写着“※制作中…”的空白色纸，作者一直画到上车前。两本新刊分别是 超かぐや姫！ 和 ぼっち・ざ・ろっく！。",

  "No. 1 · maid outfit": "No. 1 · 女仆装",
  "No. 2 · hair up": "No. 2 · 盘发",
  "No. 6 · bunny outfit": "No. 6 · 兔女郎装",
  "No. 8 · rough sketch": "No. 8 · 草稿",
  "Named in one reply. The same hair clips as No. 1.": "只有一条回复写了名字。发夹和 No. 1 一样。",
  "Named in one reply.": "只有一条回复写了名字。",
  "“久保さん” in more than ten replies.": "有十多条回复称她“久保さん”。",
  "“鈴木” in three replies. She matches the official character art too.": "有三条回复称她“鈴木”。和官方人设图也对得上。",
  "Still a rough sketch on Dec 29, not yet on 色紙.": "12月29日时还只是草稿，尚未画到色纸上。",
  "The lottery post names nobody. Except for No. 7, the names are what fans call each one in their replies to it.":
    "抽选帖里没有写任何名字。除 No. 7 外，名字都来自粉丝在该帖下回复时的叫法。",

  "From the afternoon": "下午开始发",
  "Posted without names.": "发帖时没有写名字。",

  // ── Suggested circles ────────────────────────────────────────────────────
  "超かぐや姫！ — illustration": "超かぐや姫！ — 插画",
  "超かぐや姫！ — manga & novels": "超かぐや姫！ — 漫画和小说",
  "さよならララ & animation": "さよならララ 与动画",
  "上伊那ぼたん & anime zines": "上伊那ぼたん 与动画评论志",

  "New 超かぐや姫！ illustration book, plus 『Pigment Memory...』 (A5/48P, ¥1,500) collecting their past 色紙 and analogue drawings.":
    "超かぐや姫！ 的新刊插画本，另有收录以往色纸和手绘作品的『Pigment Memory...』（A5/48P，¥1,500）。",
  "The table right next to TAiGA (ウ07b), and the artist works in hand-drawn 色紙.": "就在 TAiGA（ウ07b）隔壁，而且作者擅长手绘色纸。",
  "One 色紙 shown on Dec 29, and one or two more to come (“今回は色紙2,3枚になりそう”). Price and method not stated.":
    "12月29日晒出了 1 张色纸，还会再添一两张（“今回は色紙2,3枚になりそう”）。价格和方式未说明。",
  "First illustration book 『MELANGE』 — 芦花 plus ヤチヨ・彩葉・かぐや.": "第一本插画本『MELANGE』——芦花，以及 ヤチヨ・彩葉・かぐや。",
  "Same island as TAiGA, and 芦花-centred like 海月たく's novel.": "和 TAiGA 在同一个岛，而且和 海月たく 的小说一样以 芦花 为中心。",
  "Two 色紙 shown on Dec 29: 芦花 is first-come (“先着頒布予定”) and 彩葉 is handed out from the afternoon (“午後から頒布予定”). Price not stated.":
    "12月29日晒出了 2 张色纸：芦花 先到先得（“先着頒布予定”），彩葉 下午开始发（“午後から頒布予定”）。价格未说明。",
  "超かぐや姫！ new and old books and hand-drawn 色紙. May take 2–3 sketchbook requests.":
    "超かぐや姫！ 的新刊、既刊和手绘色纸。可能会接 2–3 个签绘本（スケブ）请求。",
  "Between おにのき (ウ45b) and 上村なびあ (ウ53a) on the same side of the island.":
    "在 おにのき（ウ45b）和 上村なびあ（ウ53a）之间，岛的同一侧。",
  "Hand-drawn 色紙 at ¥2,000. The menu shows a “?” where the picture would be, and the method is not stated.":
    "手绘色纸 ¥2,000。品书上本该放图的位置是个“?”，方式未说明。",
  "月見ヤチヨ illustration book, all newly drawn. The set adds a doodle book and 3 postcards.":
    "月見ヤチヨ 插画本，全部新绘。套组另加一本涂鸦本和 3 张明信片。",
  "Illustration-book format like TAiGA and ちぜ.": "和 TAiGA、ちぜ 一样是插画本。",
  "Two new 超かぐや姫！ books; the bundle set is limited in number.": "两本 超かぐや姫！ 新刊；合购套组数量有限。",
  "Next table to 上村なびあ (ウ53a).": "就在 上村なびあ（ウ53a）的邻桌。",
  "Illustration and short-manga book, ¥500.": "插画加短篇漫画的本子，¥500。",
  "Same column of the イ island as 雪子 (イ11a), just across the centre aisle.": "和 雪子（イ11a）在 イ 岛的同一列，隔着中央通道。",
  "『だいたい彩葉がわるい。』 — all-ages いろかぐやち manga, B5/22P.": "『だいたい彩葉がわるい。』——全年龄的 いろかぐやち 漫画，B5/22P。",
  "Same pairing and tone as めきめき's books.": "和 めきめき 的本子是同样的 CP 和风格。",
  "Manga set half a year before 彩葉 meets かぐや, plus a consigned illustration book of adult 彩葉 by Thu (@ThundraDrawings).":
    "故事设定在 彩葉 遇见 かぐや 半年前的漫画，另有委托贩售的、Thu（@ThundraDrawings）所画的成年 彩葉 插画本。",
  "Two 超かぐや姫！ books at one stop in the イ island you are already visiting.":
    "在你本来就要去的 イ 岛，一站就有两本 超かぐや姫！ 的本子。",
  "ろかいろ (芦花×彩葉) prose books told from 芦花's point of view; the new one is a copy book.":
    "以 芦花 视角写的 ろかいろ（芦花×彩葉）小说本；新刊是复印本。",
  "If you like 海月たく's 芦花 novel, this is the other 芦花 prose circle.":
    "如果你喜欢 海月たく 的 芦花 小说，这是另一家写 芦花 小说的社团。",
  "超かぐや姫！ one-page manga 『八千酔』 (B5/16P copy book, 50 sets) sold as a ¥500 set with a 上伊那ぼたん book.":
    "超かぐや姫！ 单页漫画『八千酔』（B5/16P 复印本，50 套），和一本 上伊那ぼたん 的本子合成 ¥500 的套组贩售。",
  "Both series in one ¥500 set — but only 50.": "两部作品合在一个 ¥500 的套组里——但只有 50 套。",
  "A 超かぐや姫！ short novel (いろかぐ go kite-flying after the film), ¥300 at the venue.":
    "超かぐや姫！ 短篇小说（电影之后 いろかぐ 去放风筝），会场价 ¥300。",
  "Same island as とり姉 (モ01a), so it is on your way in 東3.": "和 とり姉（モ01a）在同一个岛，在 東3 正好顺路。",
  "キュアアルカナ・シャドウ本 (20P, ¥500) and an original book (24P, ¥600).": "キュアアルカナ・シャドウ本（20P，¥500）和一本原创本（24P，¥600）。",
  "One island over from ひよこねこ / チバサ / くまくま (タ).": "和 ひよこねこ / チバサ / くまくま（タ）只隔一个岛。",
  "Day 2 brings a たんプリ (名探偵プリキュア！) new book. Their 上伊那ぼたん set is Day 1, so ask whether any is left.":
    "第2天带来 たんプリ（名探偵プリキュア！）的新刊。他们的 上伊那ぼたん 套组是第1天贩售的，可以问问还有没有剩。",
  "Draws both プリキュア and 上伊那ぼたん.": "プリキュア 和 上伊那ぼたん 都画。",
  "さよならララ fan-art book 『No need for words.』 — B5 / 12P / フルカラー / all ages.":
    "さよならララ 同人插画本『No need for words.』——B5 / 12P / フルカラー / 全年龄。",
  "Pairs with 西澤皓人's さよならララ layout collection.": "可以和 西澤皓人 的 さよならララ Layout 集搭配着看。",
  "A pilgrimage guide like 雨月's books, for さよならララ, in the ケ island you are visiting.":
    "和 雨月 的本子一样是圣地巡礼指南，题材是 さよならララ，就在你要去的 ケ 岛。",
  "さよならララ 滋賀県 聖地巡礼本 — 62 pages, written by a Shiga local.": "さよならララ 滋賀県 聖地巡礼本——62 页，由滋贺本地人撰写。",
  "Shares table ケ38 with くれなーと: two さよならララ pilgrimage books in one stop.":
    "和 くれなーと 共用 ケ38 桌：一站就有两本 さよならララ 的圣地巡礼本。",
  "『Doodles Bebop session#001』 — doodle book covering 負けイン, さよならララ, アイマス and 90s anime.":
    "『Doodles Bebop session#001』——涂鸦本，内容有 負けイン、さよならララ、アイマス 和 90 年代动画。",
  "Directly beside メレ (ケ30b).": "就在 メレ（ケ30b）旁边。",
  "Animator anthology that 西澤皓人 contributes to. I did not read their menu — check the account.":
    "西澤皓人 参与的动画师合同志。我没有读他们的品书——请看账号。",
  "Named by 西澤皓人, and it sits at the foot of the ケ island.": "西澤皓人 点名提到过，而且就在 ケ 岛的下端。",
  "『Fani通2026上半期』 — viewer-survey review of 198 anime of the half-year, including 上伊那ぼたん.":
    "『Fani通2026上半期』——以观众问卷评述这半年 198 部动画的评论志，包括 上伊那ぼたん。",
  "A thick reference zine covering the shows you follow.": "一本厚实的资料性评论志，涵盖你在追的作品。",
  "『アニメキャラ年収等考察本 Vol.6』 — estimates characters' incomes; covers 超かぐや姫！ and 上伊那ぼたん.":
    "『アニメキャラ年収等考察本 Vol.6』——推算角色的收入；涉及 超かぐや姫！ 和 上伊那ぼたん。",
  "Light analysis zine touching two of your series.": "轻松的考察本，涉及你关注的两部作品。",

  // ── Route: the text around the legs ──────────────────────────────────────
  "Start in 東1's イ and ウ islands, go on to the タ island in 東2, then 東3. That puts the 抽選券 of all three lottery circles in your hand about 80 minutes after you walk in, well before any cut-off. The one draw it cannot guarantee is れぇ's: it happens at the table and ends when the 色紙 run out.":
    "从 東1 的 イ、ウ 岛开始，接着去 東2 的 タ 岛，然后是 東3。这样在入场后大约 80 分钟内，三家抽选社团的抽选券（抽選券）就都到手了，远早于任何截止时间。唯一无法保证的是 れぇ 的抽签：它在摊位当场进行，色纸发完就结束。",
  "Clock times assume an アーリー ticket and being inside 東1 by about 10:40. Waits are estimates, not published figures.":
    "时间按持 アーリー 入场券、10:40 左右进到 東1 来估算。等待时间是估计值，不是官方公布的数字。",
  "午前 (inside around 11:15)": "午前（11:15 左右入场）",
  "Same order, about 35 minutes later. The first three legs end near 13:15, so go to 西2 straight after 東3 and walk the outer-wall leg (松尾省吾 to HIRO) after 14:30.":
    "顺序相同，整体晚约 35 分钟。前三段在 13:15 左右结束，所以逛完 東3 直接去 西2，外墙那一段（松尾省吾 到 HIRO）放到 14:30 之后再走。",
  "Go straight to 上村なびあ before 13:00, then 海月たく, then チバサ before 14:00. Everything else comes after those three.":
    "13:00 前直接去 上村なびあ，然后 海月たく，再在 14:00 前到 チバサ。其他的都排在这三家之后。",
  "チバサ's four first-come 色紙: they go to the first people at タ55b at 10:30.":
    "チバサ 那 4 张先到先得的色纸：10:30 时最先到 タ55b 的人就会买走。",
  "ぎゅーひー's 100 アクスタ sets and 松尾省吾's postcards for the first 100 buyers: probably gone before you get there.":
    "ぎゅーひー 的 100 套 アクスタ 套组，以及 松尾省吾 给前 100 位购买者的明信片：你到的时候多半已经没了。",
  "けんご's free postcards: only a few exist, and this route gets to タ19b at about 11:15.":
    "けんご 的免费明信片：数量很少，而这条路线大约 11:15 才到 タ19b。",
  "とり姉's CHEERS!グラス: few were made, and this route gets to モ01a just after noon. Mail order afterwards is being considered.":
    "とり姉 的 CHEERS!グラス：数量很少，而这条路线中午刚过才到 モ01a。作者正在考虑会后通贩。",
  "HIRO's 限定版 and 雪子's limited set: may be gone by the time you reach them.":
    "HIRO 的 限定版 和 雪子 的限量套组：等你走到时可能已经卖完。",
  "TAiGA's and KUMAI's new books, if they sell out before the last leg. The tips in the first leg are the way around that.":
    "TAiGA 和 KUMAI 的新刊——如果在最后一段之前就卖完的话。第一段里的提示就是为了避开这种情况。",
  "れぇ's draw: it may be over by noon.": "れぇ 的抽签：可能中午前就结束了。",
  "How many 色紙 ちぜ brings, and whether the ten or so in れぇ's photo are all of them. ちぜ has not posted how the 大吉色紙 are sold.":
    "ちぜ 带多少张色纸，以及 れぇ 照片里的十来张是不是全部。ちぜ 还没有公布 大吉色紙 怎么卖。",
  "Which door lets you in. This route assumes the 東1 end. From the 東3 end, walk the first three legs in reverse.":
    "从哪个门放人入场。这条路线假设从 東1 一端进。如果从 東3 一端进，就把前三段倒过来走。",
  "Anything posted after about 04:00 on 29 Dec, when I last read the seven 色紙 artists' rules. Look at their X in the morning.":
    "12月29日 04:00 左右之后发布的任何内容——那是我最后一次读这七位色纸作者的规则。早上请看一下他们的 X。",
  "Keep ¥7,000 aside for wins: チバサ ¥6,000 for both sizes, れぇ ¥1,000. 上村なびあ's and 海月たく's 色紙 are free.":
    "为中选预留 ¥7,000：チバサ 大小两张共 ¥6,000，れぇ ¥1,000。上村なびあ 和 海月たく 的色纸是免费的。",
  "Follower counts and bookmarks were read on X at about 04:00 on 29 Dec. For the circles that joined the list later they were read that afternoon: at about 14:00 for shimada and 藤枝雅, at about 15:30 for けんご, whose menu had then been up for under two hours, and at about 16:30 for KUMAI. Bookmarks are on each circle's menu post (for 藤枝雅 the first menu, from 28 Dec); for おにのき, チバサ and とり姉 they are on the 色紙 or goods post. The waits are guesses made from those numbers, because nobody publishes queue lengths.":
    "粉丝数和书签数是 12月29日 04:00 左右在 X 上读取的。后来才加入清单的社团则是当天下午读取的：shimada 和 藤枝雅 是 14:00 左右，けんご 是 15:30 左右——那时它的品书发布还不到两小时，KUMAI 是 16:30 左右。书签数取自各社团的品书帖（藤枝雅 取的是 12月28日的第一版品书）；おにのき、チバサ 和 とり姉 取的是色纸帖或周边帖。等待时间是根据这些数字做的推测，因为没有人公布排队长度。",

  // ── Route: result times ──────────────────────────────────────────────────
  "Winning numbers go up just after 13:00. If you won, collect at ウ53a before you leave 東1.":
    "13:00 刚过公布中选号码。中了的话，离开 東1 之前到 ウ53a 领取。",
  "タ55b and X · @tibasa9": "タ55b 和 X · @tibasa9",
  "Results. Winners pay by 14:30: 大 ¥4,000, 小 ¥2,000.": "公布结果。中选者须在 14:30 前付款：大 ¥4,000，小 ¥2,000。",
  "Unclaimed 色紙 go on first-come sale, so be at the table even if you lost.": "无人认领的色纸转为先到先得，所以即使没中也要到摊位去。",
  "Winning numbers. Collect at イ30b by 15:15.": "公布中选号码。请在 15:15 前到 イ30b 领取。",
  "Online · reply on X": "线上 · 在 X 上回复",
  "Entries close. There is no table to visit, so send your reply before this.": "报名截止。没有摊位可去，所以请在这之前发出回复。",
  "Collection ends. Anything left is drawn again, so check X once more.": "领取截止。剩下的会重新抽选，所以请再看一次 X。",

  // ── Route: leg 1 ─────────────────────────────────────────────────────────
  "東1 · イ and ウ islands": "東1 · イ 岛和 ウ 岛",
  "おにのき and 上村なびあ are eight tables apart on the same side of ウ. ちぜ, shimada and 海月たく face the next aisle, between イ and ウ. Coming from ちぜ, shimada is three tables before 海月たく.":
    "おにのき 和 上村なびあ 在 ウ 岛的同一侧，相隔 8 张桌子。ちぜ、shimada 和 海月たく 面向旁边那条通道，也就是 イ 和 ウ 之间。从 ちぜ 走过来，shimada 在 海月たく 前面 3 张桌子。",
  "TAiGA (ウ07b) sits on the corner between 上村なびあ and ちぜ. Its new-book post has 21K likes, far more than any other post I read for this list, so buy 『Sweet Moon』 now if the line is under 10 minutes.":
    "TAiGA（ウ07b）就在 上村なびあ 和 ちぜ 之间的拐角。它的新刊帖有 2.1 万个赞，远超我为这份清单读过的其他帖子，所以如果排队不到 10 分钟，现在就把『Sweet Moon』买了。",
  "KUMAI (エ15a) faces the same aisle as おにのき and 上村なびあ, from the エ side: walking from おにのき towards 上村なびあ, it is the first table after the centre cross aisle, on the other side of the aisle. Its stop is in the last leg, but buy 『おかえり、彩葉』 (¥600) now if there is no line.":
    "KUMAI（エ15a）和 おにのき、上村なびあ 面向同一条通道，在 エ 岛那一侧：从 おにのき 往 上村なびあ 走，过了中央横向通道之后，通道对面的第一张桌子就是。它排在最后一段，但如果没人排队，现在就把『おかえり、彩葉』（¥600）买了。",
  "藤枝雅's wall table (ア21ab) is just around the top end of the イ island from 海月たく. It waits for the outer-wall leg, unless their X says in the morning that 『超ROKAROKA！』 is short and you want it: then buy it now.":
    "藤枝雅 的壁社摊位（ア21ab）从 海月たく 那里绕过 イ 岛的上端就到。它留到外墙那一段再去，除非他们早上在 X 上说『超ROKAROKA！』数量不足而你又想要：那就现在买。",
  "Buy a 色紙 first: 10 exist, ¥1,000, 1 per person. The 新刊 is ¥500.": "先买色纸：一共 10 张，¥1,000，每人限 1 张。新刊 ¥500。",
  "Buy any ¥500 book and take the 抽選券. The hand-out stops at 13:00 and low numbers win more easily.":
    "随便买一本 ¥500 的本子并拿抽選券。发到 13:00 为止，号码小的更容易中。",
  "Ask how the 大吉色紙 are sold: nothing has been posted. The 新刊 is ¥1,000.": "问一下 大吉色紙 怎么卖：目前没有任何公布。新刊 ¥1,000。",
  "新刊 『Lucid Dream』 (¥500). The three 既刊 are ¥500 each. No 色紙 here.": "新刊『Lucid Dream』（¥500）。三本既刊每本 ¥500。这里没有色纸。",
  "Buy a 新刊 and ask for the 抽選券. The books are a ¥2,500 two-book set and a ¥1,000 R-18 novel (photo ID).":
    "买一本新刊并索取抽選券。新刊有 ¥2,500 的两册套组和 ¥1,000 的 R-18 小说（需带照片的身份证件）。",

  // ── Route: leg 2 ─────────────────────────────────────────────────────────
  "東2 · タ island": "東2 · タ 岛",
  "くまくま, ひよこねこ and チバサ face the same aisle, between タ and チ. けんご faces the next one, between タ and ソ.":
    "くまくま、ひよこねこ 和 チバサ 都面向同一条通道，在 タ 和 チ 之间。けんご 面向另一侧的通道，在 タ 和 ソ 之间。",
  "ひよこねこ's table is on the corner of a cross aisle. Walk through that cross aisle to the other side of the island and けんご is the fifth table down, as the map draws it. Come back the same way for ひよこねこ.":
    "ひよこねこ 的摊位在一条横向通道的拐角。穿过这条横向通道到岛的另一侧，按地图的画法往下数第 5 张桌子就是 けんご。买完原路返回去 ひよこねこ。",
  "If ひよこねこ's line looks longer than 25 minutes, get チバサ's 抽選券 first.":
    "如果 ひよこねこ 的队看起来要排 25 分钟以上，就先去拿 チバサ 的抽選券。",
  "色紙 (¥5,000, first-come) if any are left, then the venue-only 新刊セット (¥4,000).":
    "还有的话先买色纸（¥5,000，先到先得），再买会场限定的 新刊セット（¥4,000）。",
  "新刊 『KIRAMEKI TIME』 (¥500, 1 per person), and a free postcard if any are left. No 色紙 here.":
    "新刊『KIRAMEKI TIME』（¥500，每人限 1 本），免费明信片还有的话也拿一张。这里没有色纸。",
  "32-piece 新刊セット (¥5,000), while stocks last.": "32 件的 新刊セット（¥5,000），售完即止。",
  "Buy one book (¥1,000) and ask for both 抽選券: 大 and 小.": "买一本（¥1,000），并索取两种抽選券：大 和 小。",

  // ── Route: leg 3 ─────────────────────────────────────────────────────────
  "東3 · モ island, then the far wall": "東3 · モ 岛，然后去最里面的墙边",
  "れぇ is on the left wall of 東3, the end furthest from 東1.": "れぇ 在 東3 左侧的墙边，也就是离 東1 最远的一端。",
  "The draw happens at the table and ends when the 色紙 run out. If it matters more to you than おにのき's and ちぜ's 色紙, start in 東3 and walk the first three legs in reverse. With an アーリー ticket every ticket deadline still holds.":
    "抽签在摊位当场进行，色纸发完就结束。如果它对你来说比 おにのき 和 ちぜ 的色纸更重要，就从 東3 开始，把前三段倒过来走。持 アーリー 入场券的话，所有抽选券的截止时间仍然来得及。",
  "CHEERS!グラス (¥1,500, probably 1 per person) if any are left: few were made. The 新刊 is ¥800 and the 既刊 ¥600.":
    "CHEERS!グラス（¥1,500，大概每人限 1 个）还有的话先买：数量很少。新刊 ¥800，既刊 ¥600。",
  "Buy both 新刊 (¥1,200 + ¥600), say you want a 色紙 and draw the lot. A win costs ¥1,000.":
    "两本新刊都买（¥1,200 + ¥600），说想要色纸并抽签。抽中的话 ¥1,000。",
  "上伊那ぼたん 聖地巡礼ガイド (¥3,000). Check X first: a late print run would move a book to Day 3.":
    "上伊那ぼたん 聖地巡礼ガイド（¥3,000）。先看一下 X：如果印刷延误，本子会改到第3天。",

  // ── Route: leg 4 ─────────────────────────────────────────────────────────
  "東2 → 東1 · along the outer wall": "東2 → 東1 · 沿着外墙走",
  "松尾省吾 and メレ are at the outer-wall end of their islands. ケ08 is about 60 m down the same side of ケ as メレ.":
    "松尾省吾 和 メレ 都在各自岛靠外墙的一端。ケ08 和 メレ 在 ケ 岛的同一侧，往下走大约 60 米。",
  "西澤皓人 is on the top wall, as the map draws it. 藤枝雅 and HIRO are on the right wall: 藤枝雅 near the top corner, HIRO five tables further down.":
    "按地图的画法，西澤皓人 在上方的墙边。藤枝雅 和 HIRO 在右侧的墙边：藤枝雅 靠近上方的角落，HIRO 再往下 5 张桌子。",
  "Just after 13:00, look up 上村なびあ's numbers on X. If you won, collect at ウ53a before you leave 東1.":
    "13:00 刚过，在 X 上查一下 上村なびあ 的中选号码。中了的话，离开 東1 之前到 ウ53a 领取。",
  "Artbook (¥500). The free postcards for the first 100 buyers are probably gone by now.":
    "画集（¥500）。给前 100 位购买者的免费明信片这时多半已经没了。",
  "新刊 『1×1= vol.3』 (¥1,200), or the set (¥2,000).": "新刊『1×1= vol.3』（¥1,200），或者套组（¥2,000）。",
  "新刊 & アクスタセット (¥3,000) if any of the 100 are left, otherwise the 新刊 alone (¥2,000).":
    "100 套还有剩的话买 新刊 & アクスタセット（¥3,000），否则只买新刊（¥2,000）。",
  "『EMU』 (¥3,000). Sticker pack while stocks last.": "『EMU』（¥3,000）。贴纸包送完即止。",
  "『さよならララ』 layout collection (¥3,000): venue only, 1 per person.": "『さよならララ』Layout 集（¥3,000）：会场限定，每人限 1 本。",
  "『超ROKAROKA！』 (¥1,000) and 『ソノワノナカニ』 (¥500). “新刊下さい” means both, so name the title if you want only one. No 色紙 here.":
    "『超ROKAROKA！』（¥1,000）和『ソノワノナカニ』（¥500）。说“新刊下さい”就是两本都要，只想要一本的话请说书名。这里没有色纸。",
  "限定版 (¥4,000, 1 per person) if any are left, otherwise the 通常版 (¥1,100).":
    "还有的话买 限定版（¥4,000，每人限 1 本），否则买 通常版（¥1,100）。",

  // ── Route: leg 5 ─────────────────────────────────────────────────────────
  "西2 · West building": "西2 · 西展示栋",
  "Allow about 15 minutes of walking each way, more in the midday crowd.": "单程要预留约 15 分钟的步行时间，中午人多时还要更久。",
  "I did not find the card set in 混沌の女神様's web sale on 29 Dec (newest 54 listings and the first page of the card category), so it needs this trip.":
    "12月29日我在 混沌の女神様 的 WEB 贩售里没有找到这套卡（看了最新的 54 件商品和卡片分类的第一页），所以需要跑这一趟。",
  "チバサ's results go up at 14:00, at タ55b and on X. Winners have until 14:30 to pay, so be back in 東2 before then.":
    "チバサ 的结果 14:00 在 タ55b 和 X 上公布。中选者要在 14:30 前付款，所以要在那之前回到 東2。",
  "キュアアルカナ card set (¥1,000, up to 5 per checkout).": "キュアアルカナ 卡片套组（¥1,000，每次结账最多 5 份）。",
  "『酒とぼたんの日々』 (¥1,000) and 『AURORA』 (¥500).": "『酒とぼたんの日々』（¥1,000）和『AURORA』（¥500）。",

  // ── Route: leg 6 ─────────────────────────────────────────────────────────
  "Back in 東 · around the results": "回到 東 · 配合结果公布",
  "Go to タ55b in 東2 first, for チバサ's results (14:00) and the first-come sale of unclaimed 色紙 (14:30). Then walk to 東1 for these four. 海月たく's numbers go up on X at about 14:30, and a win is collected at イ30b.":
    "先去 東2 的 タ55b，看 チバサ 的结果（14:00）以及无人认领色纸的先到先得贩售（14:30）。然后走到 東1 逛这四家。海月たく 的中选号码 14:30 左右发在 X 上，中了的话到 イ30b 领取。",
  "雪子 and めきめき face each other across the right-wall aisle. TAiGA is one island over. KUMAI is one aisle further, between ウ and エ: on the エ side, the first table below the centre cross aisle as the map draws it.":
    "雪子 和 めきめき 隔着右侧墙边的通道面对面。TAiGA 在隔壁的岛。KUMAI 再过去一条通道，在 ウ 和 エ 之间：位于 エ 岛一侧，按地图的画法是中央横向通道下方的第一张桌子。",
  "新刊セット (¥1,400) if any are left, otherwise the book alone (¥1,000). みかん氏 (166K followers) made the book too and shares the table.":
    "还有的话买 新刊セット（¥1,400），否则只买本子（¥1,000）。みかん氏（16.6 万粉丝）也是这本书的作者，并共用这个摊位。",
  "Both 新刊 (¥900 and ¥1,100).": "两本新刊都买（¥900 和 ¥1,100）。",
  "『Sweet Moon』 (¥1,000), unless you bought it in the first leg.": "『Sweet Moon』（¥1,000），如果第一段没买的话。",
  "『おかえり、彩葉』 (¥600) and the consigned 『青い、濃い、橙色の日』 (¥500), unless you bought them in the first leg. The menu lists no 色紙.":
    "『おかえり、彩葉』（¥600）和委托贩售的『青い、濃い、橙色の日』（¥500），如果第一段没买的话。品书上没有色纸。",
};
