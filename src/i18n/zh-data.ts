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
  "チバサ's four first-come 色紙: they go to the first people at タ55b at 10:30.":
    "チバサ 那 4 张先到先得的色纸：10:30 时最先到 タ55b 的人就会买走。",
  "ぎゅーひー's 100 アクスタ sets and 松尾省吾's postcards for the first 100 buyers: probably gone before you get there.":
    "ぎゅーひー 的 100 套 アクスタ 套组，以及 松尾省吾 给前 100 位购买者的明信片：你到的时候多半已经没了。",
  "How many 色紙 ちぜ brings, and whether the ten or so in れぇ's photo are all of them. ちぜ has not posted how the 大吉色紙 are sold.":
    "ちぜ 带多少张色纸，以及 れぇ 照片里的十来张是不是全部。ちぜ 还没有公布 大吉色紙 怎么卖。",
  "Anything posted after about 04:00 on 29 Dec, when I last read the seven 色紙 artists' rules. Look at their X in the morning.":
    "12月29日 04:00 左右之后发布的任何内容——那是我最后一次读这七位色纸作者的规则。早上请看一下他们的 X。",

  // ── Route: result times ──────────────────────────────────────────────────
  "タ55b and X · @tibasa9": "タ55b 和 X · @tibasa9",
  "Results. Winners pay by 14:30: 大 ¥4,000, 小 ¥2,000.": "公布结果。中选者须在 14:30 前付款：大 ¥4,000，小 ¥2,000。",
  "Online · reply on X": "线上 · 在 X 上回复",
  "Entries close. There is no table to visit, so send your reply before this.": "报名截止。没有摊位可去，所以请在这之前发出回复。",
  "Collection ends. Anything left is drawn again, so check X once more.": "领取截止。剩下的会重新抽选，所以请再看一次 X。",

  // ── Route: leg 1 ─────────────────────────────────────────────────────────
  "おにのき and 上村なびあ are eight tables apart on the same side of ウ. ちぜ, shimada and 海月たく face the next aisle, between イ and ウ. Coming from ちぜ, shimada is three tables before 海月たく.":
    "おにのき 和 上村なびあ 在 ウ 岛的同一侧，相隔 8 张桌子。ちぜ、shimada 和 海月たく 面向旁边那条通道，也就是 イ 和 ウ 之间。从 ちぜ 走过来，shimada 在 海月たく 前面 3 张桌子。",
  "TAiGA (ウ07b) sits on the corner between 上村なびあ and ちぜ. Its new-book post has 21K likes, far more than any other post I read for this list, so buy 『Sweet Moon』 now if the line is under 10 minutes.":
    "TAiGA（ウ07b）就在 上村なびあ 和 ちぜ 之间的拐角。它的新刊帖有 2.1 万个赞，远超我为这份清单读过的其他帖子，所以如果排队不到 10 分钟，现在就把『Sweet Moon』买了。",
  "Buy a 色紙 first: 10 exist, ¥1,000, 1 per person. The 新刊 is ¥500.": "先买色纸：一共 10 张，¥1,000，每人限 1 张。新刊 ¥500。",
  "Buy any ¥500 book and take the 抽選券. The hand-out stops at 13:00 and low numbers win more easily.":
    "随便买一本 ¥500 的本子并拿抽選券。发到 13:00 为止，号码小的更容易中。",
  "Ask how the 大吉色紙 are sold: nothing has been posted. The 新刊 is ¥1,000.": "问一下 大吉色紙 怎么卖：目前没有任何公布。新刊 ¥1,000。",
  "新刊 『Lucid Dream』 (¥500). The three 既刊 are ¥500 each. No 色紙 here.": "新刊『Lucid Dream』（¥500）。三本既刊每本 ¥500。这里没有色纸。",
  "Buy a 新刊 and ask for the 抽選券. The books are a ¥2,500 two-book set and a ¥1,000 R-18 novel (photo ID).":
    "买一本新刊并索取抽選券。新刊有 ¥2,500 的两册套组和 ¥1,000 的 R-18 小说（需带照片的身份证件）。",

  // ── Route: leg 2 ─────────────────────────────────────────────────────────
  "色紙 (¥5,000, first-come) if any are left, then the venue-only 新刊セット (¥4,000).":
    "还有的话先买色纸（¥5,000，先到先得），再买会场限定的 新刊セット（¥4,000）。",
  "新刊 『KIRAMEKI TIME』 (¥500, 1 per person), and a free postcard if any are left. No 色紙 here.":
    "新刊『KIRAMEKI TIME』（¥500，每人限 1 本），免费明信片还有的话也拿一张。这里没有色纸。",
  "32-piece 新刊セット (¥5,000), while stocks last.": "32 件的 新刊セット（¥5,000），售完即止。",
  "Buy one book (¥1,000) and ask for both 抽選券: 大 and 小.": "买一本（¥1,000），并索取两种抽選券：大 和 小。",

  // ── Route: leg 3 ─────────────────────────────────────────────────────────
  "CHEERS!グラス (¥1,500, probably 1 per person) if any are left: few were made. The 新刊 is ¥800 and the 既刊 ¥600.":
    "CHEERS!グラス（¥1,500，大概每人限 1 个）还有的话先买：数量很少。新刊 ¥800，既刊 ¥600。",
  "Buy both 新刊 (¥1,200 + ¥600), say you want a 色紙 and draw the lot. A win costs ¥1,000.":
    "两本新刊都买（¥1,200 + ¥600），说想要色纸并抽签。抽中的话 ¥1,000。",
  "上伊那ぼたん 聖地巡礼ガイド (¥3,000). Check X first: a late print run would move a book to Day 3.":
    "上伊那ぼたん 聖地巡礼ガイド（¥3,000）。先看一下 X：如果印刷延误，本子会改到第3天。",

  // ── Route: leg 4 ─────────────────────────────────────────────────────────
  "松尾省吾 and メレ are at the outer-wall end of their islands. ケ08 is about 60 m down the same side of ケ as メレ.":
    "松尾省吾 和 メレ 都在各自岛靠外墙的一端。ケ08 和 メレ 在 ケ 岛的同一侧，往下走大约 60 米。",
  "西澤皓人 is on the top wall, as the map draws it. 藤枝雅 and HIRO are on the right wall: 藤枝雅 near the top corner, HIRO five tables further down.":
    "按地图的画法，西澤皓人 在上方的墙边。藤枝雅 和 HIRO 在右侧的墙边：藤枝雅 靠近上方的角落，HIRO 再往下 5 张桌子。",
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
  "キュアアルカナ card set (¥1,000, up to 5 per checkout).": "キュアアルカナ 卡片套组（¥1,000，每次结账最多 5 份）。",
  "『酒とぼたんの日々』 (¥1,000) and 『AURORA』 (¥500).": "『酒とぼたんの日々』（¥1,000）和『AURORA』（¥500）。",

  // ── Route: leg 6 ─────────────────────────────────────────────────────────
  "雪子 and めきめき face each other across the right-wall aisle. TAiGA is one island over. KUMAI is one aisle further, between ウ and エ: on the エ side, the first table below the centre cross aisle as the map draws it.":
    "雪子 和 めきめき 隔着右侧墙边的通道面对面。TAiGA 在隔壁的岛。KUMAI 再过去一条通道，在 ウ 和 エ 之间：位于 エ 岛一侧，按地图的画法是中央横向通道下方的第一张桌子。",
  "新刊セット (¥1,400) if any are left, otherwise the book alone (¥1,000). みかん氏 (166K followers) made the book too and shares the table.":
    "还有的话买 新刊セット（¥1,400），否则只买本子（¥1,000）。みかん氏（16.6 万粉丝）也是这本书的作者，并共用这个摊位。",
  "Both 新刊 (¥900 and ¥1,100).": "两本新刊都买（¥900 和 ¥1,100）。",

  // ── Added 29 Dec, late evening: まあまあ, 深青こいぬ, けいき, のる, and れぇ's 色紙 photo ──
  "『Lunar signal.exe』": "『Lunar signal.exe』（插画集）",
  "『Pigment Memory...』": "『Pigment Memory...』（色纸与手绘稿合集）",
  "『Instant Riot!?。』": "『Instant Riot!?。』（合同志）",
  "『Fanatic Summer!?。』": "『Fanatic Summer!?。』（C108 既刊）",
  "『Graffiti Colors...』": "『Graffiti Colors...』（复印本）",
  "『Cosmo Princeeeeess!!!』": "『Cosmo Princeeeeess!!!』（既刊）",
  "Two new 超かぐや姫！ books: an illustration collection, and a book of the artist's past 色紙 and analogue drawings. Also original-character goods. Any 色紙 brought are given out by lottery.": "两本 超かぐや姫！ 新刊：一本插画集，一本收录作者以往色纸和手绘稿的画集。另有原创角色周边。带来的色纸一律抽选。",
  "超かぐや姫！ イラストまとめ本。B5 / 16P。Guests: MEDGED, j": "超かぐや姫！ イラストまとめ本。B5 / 16P。嘉宾：MEDGED、j",
  "The menu image prints ¥400; the artist corrected it to ¥500 on Dec 28.": "品书图上印的是 ¥400；作者在12月28日更正为 ¥500。",
  "By lottery, the menu says. The price and how to enter are not stated: ask at the table.": "品书上写的是抽选。价格和参加方法都没有说明：请到摊位上问。",
  "The menu says that any 色紙 are given out by lottery only (“色紙頒布がある場合、全て抽選での頒布となります”).": "品书上写明：如果有色纸，一律以抽选方式发放（“色紙頒布がある場合、全て抽選での頒布となります”）。",
  "One was shown on Dec 29, with one or two more to come (“今回は色紙2,3枚になりそう”).": "12月29日晒出了 1 张，之后还会再加一两张（“今回は色紙2,3枚になりそう”）。",
  "Price, entry condition and result time are not posted. Ask when you buy a book.": "价格、参加条件和公布结果的时间都没有发布。买书时问一下。",
  "High-resolution お品書き": "高清版品书",
  "Books can be held for you on request by reply or DM; goods cannot.": "书可以通过回复或私信请作者预留；周边不可以。",
  "Whatever is left goes to mail order later.": "卖剩的之后会开通贩。",
  "A collection of the artist's プリキュア fan art from 2023–2026. Everything else at the table is free, including seven mini 色紙 given by lottery.": "收录作者 2023–2026 年 プリキュア 同人图的画集。摊位上其他东西全部免费，包括以抽选发放的 7 张迷你色纸。",
  "Handed over with the new book.": "随新刊一起给。",
  "7, by lottery": "7 张，抽选",
  "Buy the new book and draw a lot: 7 wins among about 50 lots, and a winner picks a mini 色紙 to take home free.": "买新刊后抽一次签：约 50 支签里有 7 支中奖，中奖者自己挑一张迷你色纸免费带走。",
  "Buy 『CLASH』 (¥1,000). The draw comes with the book.": "买『CLASH』（¥1,000）。抽签是买书附带的。",
  "Draw one folded-paper lot from the box marked “ミニ色紙くじ”. About 50 lots, 7 of them wins.": "从写着“ミニ色紙くじ”的盒子里抽一支折纸签。约 50 支，其中 7 支中奖。",
  "Lining up again for another draw is allowed for now, but the artist may change that on the day.": "目前允许重新排队再抽一次，但作者当天可能会改。",
  "Lottery rule (Dec 29)": "抽选规则（12月29日）",
  "All seven 色紙": "全部 7 张色纸",
  "The 色紙 changed from first-come to a lottery on Dec 29, to keep the line short. The menu image still says 先着.": "为了避免排长队，色纸在12月29日从先到先得改成了抽选。品书图上仍写着 先着。",
  "Shares table タ34 with くまくま (タ34b), so one stop covers both.": "和 くまくま（タ34b）共用 タ34 这张桌子，去一趟就能两家都逛。",
  "The lottery box": "抽签盒",
  "A ヰ世界情緒-only fan-art book, and small watercolour originals on 色紙 sold at the table.": "ヰ世界情緒 单人同人画集，另在摊位上出售画在色纸上的小幅水彩原画。",
  "1 original per person": "原画每人限 1 张",
  "Watercolour originals sold at the table in two sizes, one per person.": "水彩原画在摊位上出售，分两种尺寸，每人限 1 张。",
  "The menu lists them with a price and no lottery, so they are sold while there are any. That this means first-come is my reading.": "品书上只标了价格，没有提抽选，所以是有货就卖。“先到先得”是我自己的理解。",
  "One original per person (“おひとり1枚まで”).": "原画每人限 1 张（“おひとり1枚まで”）。",
  "Seven were shown on the morning of Dec 29, and the artist hoped to paint more that day.": "12月29日上午晒出了 7 张，作者说当天还想再多画几张。",
  "The artist hopes to put a few copies of the book on BOOTH later.": "作者希望之后在 BOOTH 上架少量新刊。",
  "星街すいせい fan-art books and large acrylic goods. The hand-drawn mini 色紙 are for the artist's FANBOX supporters only, by application at the table.": "星街すいせい 同人画集和大尺寸亚克力周边。手绘迷你色纸只面向作者的 FANBOX 支援者，在摊位上报名。",
  "FANBOX supporters only": "仅限 FANBOX 支援者",
  "FANBOX supporters only: show your fan card and pick No. 1 or No. 2 at the table by 14:30; results on X at about 14:45, pay and collect by 15:15.":
    "仅限 FANBOX 支援者：14:30 前在摊位出示粉丝卡（ファンカード）并选 1 号或 2 号；14:45 左右在 X 上公布结果，15:15 前付款领取。",
  "Two hand-drawn mini 色紙 of 星街すいせい (“すいちゃん”), ¥3,000 each, for the artist's FANBOX supporters only. The notice is a ¥500-plan FANBOX post of Dec 29.":
    "2 张 星街すいせい（“すいちゃん”）手绘迷你色纸，每张 ¥3,000，只面向作者的 FANBOX 支援者。通知是 12月29日发的 FANBOX ¥500 档文章。",
  "Apply at the table from the start of sales until 14:30: show your FANBOX fan card (ファンカード) and say which one you want, “1番” (left in the photo) or “2番” (right).":
    "从开始贩售到 14:30 在摊位报名：出示 FANBOX 的粉丝卡（ファンカード），并说明想要照片里的“1番”（左）还是“2番”（右）。",
  "One application per person, for one of the two. You are given a reception number (受付番号); nothing is paid when you apply.":
    "每人只能报名 1 次，2 张里只能选 1 张。报名后会拿到受付番号（受理号码），报名时不用付款。",
  "At about 14:45 the reception numbers that can buy are posted on X (@nolc_00). A draw is held only for a design that more than one person asked for. You do not have to be at the table for the announcement.":
    "14:45 左右在 X（@nolc_00）上公布可以购买的受付番号。只有多人想要同一张时才抽选。公布结果时不需要到摊位集合。",
  "If your number is posted, bring your 受付券 to the table by 15:15 and pay when the 色紙 is handed over.":
    "号码被公布的话，15:15 前带着受付券到摊位，领取色纸时付款。",
  "The artist may also bring large 色紙 if there is time; the FANBOX notice covers only these two.":
    "来得及的话作者还会带大尺寸色纸；FANBOX 的通知只写了这 2 张。",
  "Applications close": "报名截止",
  "Results on X (planned)": "在 X 上公布结果（预定）",
  "Collection ends": "领取截止",
  "The 色紙 are not open to everyone: FANBOX supporters only, and you show your fan card (ファンカード) when you apply. Have it open on your phone.":
    "色纸不是人人都能买：仅限 FANBOX 支援者，报名时要出示粉丝卡（ファンカード）。请提前在手机上打开。",
  "New. 60mm × 60mm": "新品。60mm × 60mm",
  "New. はがきサイズ": "新品。はがきサイズ",
  "見本誌 (Dec 29)": "見本誌（12月29日）",
  "見本誌": "見本誌",
  "色紙 photo": "色纸照片",
  "Ask about the 色紙 lottery: only “by lottery” is posted. 『Pigment Memory...』 (¥1,500) collects the artist's past 色紙.": "问一下色纸抽选：目前只公布了“抽选”。『Pigment Memory...』（¥1,500）收录了作者以往的色纸。",
  "The other half of the same table. Buy 『CLASH』 (¥1,000) and draw a ミニ色紙くじ: 7 wins in about 50.": "同一张桌子的另一半。买『CLASH』（¥1,000）再抽一次 ミニ色紙くじ：约 50 支里 7 支中奖。",
  "Watercolour 色紙, 中 ¥1,000 or 小 ¥500, one per person. The 新刊 is ¥500.": "水彩色纸，中 ¥1,000 或 小 ¥500，每人限 1 张。新刊 ¥500。",
  "『Interlude』 (¥1,000) or the set (¥3,000). The ミニ色紙 (¥3,000) are for FANBOX supporters: apply with your fan card by 14:30.": "『Interlude』（¥1,000）或套装（¥3,000）。ミニ色紙（¥3,000）仅限 FANBOX 支援者：14:30 前带粉丝卡报名。",
  "TV anime, 2022": "电视动画，2022年",
  "Virtual singer — not an anime": "虚拟歌手——不是动画",
  "VTuber — not an anime": "VTuber——不是动画",
  "About ten · shown on the evening of Dec 29": "约 10 张 · 12月29日晚晒出",
  "top": "上方",
  "far right": "最右",
  "“HITORI”, “KITA” and “bokita” (ひとり with 喜多) are written on three of them; the other names are my reading. The artist says one is のぞみぞ. I could not place the fox-eared girl at the bottom right.": "其中三张上写着“HITORI”“KITA”和“bokita”（ひとり 和 喜多）；其余名字是我自己辨认的。作者说有一张是 のぞみぞ。右下角那个狐耳女孩我没认出来。",
  "Only lottery winners can buy one, and which you get was not explained. The two new books are 超かぐや姫！ and ぼっち・ざ・ろっく！.": "只有抽中的人才能买，至于能拿到哪一张没有说明。两本新刊分别是 超かぐや姫！ 和 ぼっち・ざ・ろっく！。",
  "The first one · Dec 26": "第一张 · 12月26日",
  "Posted without a name. She matches the cover of the artist's new book.": "发帖时没有写名字。和作者新刊封面上的是同一个角色。",
  "Added Dec 28 · two 色紙": "12月28日追加 · 2 张色纸",
  "Posted without names. Matched by the hair, the cat ears and the heart brooch.": "发帖时没有写名字。我是根据发型、猫耳和心形胸针辨认的。",
  "Added Dec 29 · four 色紙": "12月29日追加 · 4 张色纸",
  "All seven: 1 + 2 + 4. A winner chooses which one to take.": "全部 7 张：1 + 2 + 4。中奖者自己挑一张。",
  "Watercolour originals · seven in one photo": "水彩原画 · 一张照片里 7 张",
  "The artist names nobody. The grey-haired girl under the umbrella looks like ヰ世界情緒 and the two pink-haired ones like 花譜; that is my reading. The artist says some are from 原神 (“原神が混ざってるのは、私が描きたくなっちゃって”): probably the blond ones and the green-haired one.": "作者没有写是谁。撑伞的灰发女孩看起来是 ヰ世界情緒，两个粉发的像 花譜；这是我自己的辨认。作者说里面混了 原神 的角色（“原神が混ざってるのは、私が描きたくなっちゃって”）：大概是金发的几张和绿发的那张。",
  "The artist hoped to paint more on Dec 29; no later photo.": "作者说12月29日还想再画几张；之后没有新照片。",
  "Mini 色紙 · No. 1 (left), No. 2 (right)": "迷你色纸 · 1 号（左）、2 号（右）",
  "The X post only says “キラギラにしてみた”; the artist's FANBOX notice calls them “すいちゃんの直筆ミニ色紙”. The notice numbers them “1番（左）” and “2番（右）” in its own photo, which I have not seen: I take it to be this one.":
    "X 的帖子只写了“キラギラにしてみた”；作者的 FANBOX 通知里称它们为“すいちゃんの直筆ミニ色紙”。通知按自己的照片编号为“1番（左）”和“2番（右）”，那张照片我没看到：我当作就是这一张。",
  "The artist may also bring large 色紙 if there is time.": "来得及的话作者还会带大尺寸色纸。",

  // ── Booths added on the night of Dec 29 (cards, 色紙 photos and route) ─────────────────────
  "If you win, choose the 色紙 you like. The artist signs it and writes your name on the back at the table, against resale.":
    "中奖后挑一张喜欢的色纸。作者会当场签名，并在背面写上你的名字，以防转卖。",
  "A 40-page fan-art book for the 30th anniversary of 機動戦艦ナデシコ, plus a few hand-drawn 色紙. How the 色紙 are handed out is only told at the table.":
    "機動戦艦ナデシコ 30 周年纪念的 40 页同人画集，另有少量手绘色纸。色纸怎么发，只有到摊位上才知道。",
  "2 shown. Ask the seller how they are handed out": "已公开 2 张。怎么发请问摊位上的售货员",
  "Two 色紙 shown. Neither the price nor the method is posted: the artist asks you to ask the seller at the table.":
    "已公开两张色纸。价格和方式都没有公布：作者请大家到摊位上问售货员。",
  "Both the menu and the Dec 29 post say to ask the seller at the table (“頒布方法につきましては…当日当サークル売り子までお問い合わせください”).":
    "品书和 12月29日的帖子都说请到摊位上问售货员（“頒布方法につきましては…当日当サークル売り子までお問い合わせください”）。",
  "Two were shown on the evening of Dec 29. The photos carry a mosaic that the real 色紙 do not have (“本物はモザイクはありません”).":
    "12月29日晚上公开了两张。照片上打了马赛克，实物没有（“本物はモザイクはありません”）。",
  "No price is posted.": "没有公布价格。",
  "The two 色紙": "这两张色纸",
  "Cash only, in yen (“全て日本円現金でお願い致します”).": "只收日元现金（“全て日本円現金でお願い致します”）。",
  "It is an anniversary book on slightly better paper, and the artist says the price is higher for that.":
    "这是一本纪念本，用纸稍好一些，作者说价格因此定得高一点。",
  "Book announcement": "新刊告知",
  "Paper and price note": "关于用纸和价格的说明",
  "A 16-page book of the illustrations the artist posted online, acrylic stands of アルカナ・シャドウ and ましろ, and five hand-drawn 色紙, all of 森亜るるか.":
    "一本 16 页的本子，收录作者在网上发过的插画；还有 アルカナ・シャドウ 和 ましろ 的亚克力立牌，以及五张手绘色纸，画的全是 森亜るるか。",
  "Only a few brought": "只带了少量",
  "Five 色紙 at ¥3,500 each. How they are sold is not posted, so ask the seller as soon as you get there.":
    "色纸五张，每张 ¥3,500。怎么卖没有公布，所以一到摊位就问售货员。",
  "The menu lists “じきひつ色紙 各3500yen” among the goods and says nothing about a lottery or a limit.":
    "品书在周边里列了“じきひつ色紙 各3500yen”，没有提抽选，也没有提限购。",
  "Five were shown on the evening of Dec 29, all of 森亜るるか (“明日の色紙！全部森亜です！”).":
    "12月29日晚上公开了五张，全是 森亜るるか（“明日の色紙！全部森亜です！”）。",
  "A price and no lottery usually means sold from opening while they last, but the artist has not said so. That reading is mine: ask at the table.":
    "标了价格又没提抽选，通常意味着开场起卖完为止，但作者并没有这么说。这是我自己的判断：请到摊位上问。",
  "yuzuco is not at the table (“作者はサークルスペースにいません”). Sellers run it.":
    "yuzuco 本人不在摊位（“作者はサークルスペースにいません”），由售货员看摊。",
  "The five 色紙": "这五张色纸",
  "お品書き with the price": "带价格的品书",
  "The artist is not at the table on the day: sellers run it. No スケブ.":
    "当天作者不在摊位，由售货员看摊。不接受签绘本（スケブ）。",
  "Check what you were handed before you leave the table: the menu asks every buyer to.":
    "离开摊位前请核对拿到的东西：品书要求每位购买者都这样做。",
  "Posters are given away from 14:00 to people who want one. How is announced on the artist's X on the day.":
    "14:00 起向想要的人赠送海报。具体方式当天在作者的 X 上公布。",
  "An adults-only table. The new book is an R-18 キュアアルカナ・シャドウ manga, and two hand-drawn 色紙 of her go on first-come sale at 13:30.":
    "仅限成人的摊位。新刊是 R-18 的 キュアアルカナ・シャドウ 漫画，另有两张画她的手绘色纸，13:30 起先到先得贩售。",
  "Few brought on Day 2": "第2天只带少量",
  "Not on the menu: the artist said on Dec 29 that it will be on the table.":
    "品书上没有：作者在 12月29日说会摆在摊位上。",
  "2, sold from 13:30. The price is shown only at the table": "2 张，13:30 起贩售。价格只在摊位上标出",
  "Two 色紙, on show from opening but sold only from 13:30: first-come, and じゃんけん if several people are waiting then.":
    "色纸两张，开场起就摆出来，但 13:30 才开始卖：先到先得，届时如果有好几个人在等就猜拳（じゃんけん）。",
  "The two 色紙 sit on the table from opening, but the sale starts at 13:30 (“開場からスペースには置いておきますが13時30分からの先着になります”).":
    "两张色纸开场起就摆在摊位上，但 13:30 才开卖（“開場からスペースには置いておきますが13時30分からの先着になります”）。",
  "First-come from 13:30. If several people are there at that time, it is decided by じゃんけん (“時間に複数いたらじゃんけん予定”).":
    "13:30 起先到先得。届时如果有好几个人在场，就用猜拳（じゃんけん）决定（“時間に複数いたらじゃんけん予定”）。",
  "The price is not posted: “値段は会場で確認してください”. Look at it when you pass the table earlier in the day.":
    "价格没有公布：“値段は会場で確認してください”。早些时候路过摊位时先看一眼。",
  "If the crowd forces a change, the artist will announce it on X, so check @ymnk_deepsilky before 13:30.":
    "如果因为人多而需要调整，作者会在 X 上通知，所以 13:30 之前看一下 @ymnk_deepsilky。",
  "色紙 sale starts (じゃんけん if several are waiting)": "色纸开卖（有好几个人在等就猜拳（じゃんけん））",
  "色紙 rule and photo": "色纸规则和照片",
  "Adults only: everything here is 成年向け, the 色紙 included. The menu tells under-18s and high-school students not to come, so have photo ID ready.":
    "仅限成人：这里的东西全是 成年向け，色纸也是。品书写明未满 18 岁和高中生请勿前来，所以请准备好带照片的身份证件。",
  "Check your change and what you bought before you leave the table: nothing is put right afterwards.":
    "离开摊位前请核对找零和买到的东西：事后一概不处理。",
  "Both new books will be consigned to Melonbooks, mail order included.":
    "两本新刊都会委托 Melonbooks 贩售，包括通贩。",
  "No スケブ. The postcards are Day 3 only.": "不接受签绘本（スケブ）。明信片只在第3天有。",
  "Where the table is": "摊位位置",
  "既刊 on the table too": "摊位上也有既刊",
  "One book, a full-colour 響け！ユーフォニアム illustration collection, with an A5 clear file for the first buyers. Three hand-drawn 色紙 are sold first-come.":
    "只有一本书：全彩的 響け！ユーフォニアム 插画集，先买的人附送 A5 文件夹。三张手绘色纸先到先得。",
  "フルカラーイラスト本 / 16P。Guest: seta": "フルカラーイラスト本 / 16P。嘉宾：seta",
  "Comes with the book, first-come. There are fewer files than books.": "随书附送，先到先得。文件夹的数量比书少。",
  "3, first-come, 1 per person": "3 张，先到先得，每人限 1 张",
  "Three 色紙, first-come, one per person. ¥500 each, and ¥300 for 久石奏.":
    "色纸三张，先到先得，每人限 1 张。每张 ¥500，久石奏 那张 ¥300。",
  "First-come, one per person, the menu says (“先着順”, “お1人1枚”).": "品书上写的是先到先得、每人限 1 张（“先着順”“お1人1枚”）。",
  "Three exist (“色紙は結局この3枚です！”).": "一共三张（“色紙は結局この3枚です！”）。",
  "The menu prints ¥1,000. On the evening of Dec 29 the artist lowered it to ¥500, and to ¥300 for 久石奏, whose scarf was first painted red by mistake.":
    "品书上印的是 ¥1,000。12月29日晚上作者把价格降到 ¥500，久石奏 那张降到 ¥300——她的领巾一开始被误涂成了红色。",
  "The three 色紙 and the new prices": "三张色纸和新价格",
  "Only three 色紙 exist, and they are first-come from opening.": "色纸只有三张，开场起先到先得。",
  "The picture on the clear file is also in the book, the artist says.": "作者说，文件夹上的图也收录在书里。",
  "The artist also drew for 『Sound! Weave』, sold four tables away at ホ06a.":
    "作者也参与了『Sound! Weave』，这本书在隔四张桌子的 ホ06a 贩售。",
  "Clear file note": "关于文件夹的说明",
  "『Sound! Weave』, a 響け！ユーフォニアム illustration anthology by 21 artists to mark the end of the story, and nine hand-drawn 色紙 sold first-come.":
    "『Sound! Weave』是 21 位作者为纪念 響け！ユーフォニアム 完结而出的插画合同志；另有九张手绘色纸，先到先得。",
  "The menu shows it beside the new book.": "品书上它就印在新刊旁边。",
  "The menu shows 『Vivacissimo!』. The artist also brings けいおん！ and わたなれ illustration books. No prices are posted.":
    "品书上印着『Vivacissimo!』。作者还会带 けいおん！ 和 わたなれ 的插画本。价格都没有公布。",
  "9, first-come, 1 per person": "9 张，先到先得，每人限 1 张",
  "Nine 色紙, first-come, one per person, ¥1,000 each.": "色纸九张，先到先得，每人限 1 张，每张 ¥1,000。",
  "First-come, one per person (“先着順お一人様1枚まで1000円”).": "先到先得，每人限 1 张（“先着順お一人様1枚まで1000円”）。",
  "Nine exist, one each of 久美子, 麗奈, 真由, 奏, 夏紀, 優子, 希美, みぞれ and 梓.":
    "一共九张，久美子、麗奈、真由、奏、夏紀、優子、希美、みぞれ 和 梓 各一张。",
  "The artist is away from the table in the morning. The seller, who cosplays 黒江真由, hands the 色紙 over (“真由ちゃんから受け取って”).":
    "上午作者不在摊位。色纸由 cos 成 黒江真由 的售货员交给你（“真由ちゃんから受け取って”）。",
  "The nine 色紙": "这九张色纸",
  "The artist is away in the morning: come in the afternoon if it is the artist you want to see.":
    "作者上午不在：想见作者本人的话请下午来。",
  "Poster じゃんけん at the table at about 14:45.": "14:45 左右在摊位猜拳（じゃんけん）送海报。",
  "The mail order at Melonbooks sold out twice and will not be restocked, so the venue is the sure way to get the book.":
    "Melonbooks 的通贩已经两次售罄，不会再补货，所以想要这本书，到会场买最稳妥。",
  "Morning absence": "上午不在摊位",
  "Mail order sold out": "通贩已售罄",
  "Day 3: 東7 S29ab (Chum: the アルカナ goods and the 色紙)": "第3天：東7 S29ab（Chum：アルカナ 周边和色纸）",
  "On Day 2 this is the artist's ホロライブ table: a 2027 desk calendar and フワモコ plush badges. The four hand-drawn アルカナ 色紙 are not here. They are at the Day 3 table, by silent auction.":
    "第2天这里是作者的 ホロライブ 摊位：2027 年桌历和 フワモコ 毛绒徽章。四张手绘的 アルカナ 色纸不在这里，而是在第3天的摊位，以无声拍卖的方式出让。",
  "卓上 / 182 × 150 × 76 mm。Shows every ホロライブ member's birthday and first-stream day.":
    "卓上 / 182 × 150 × 76 mm。标有每位 ホロライブ 成员的生日和初配信日。",
  "Not on Day 2. The four アルカナ 色紙 go by silent auction at the Day 3 table (Thu Dec 31, 東7 S29ab), with bids taken until 13:30.":
    "第2天没有。四张 アルカナ 色纸在第3天的摊位（12月31日周四，東7 S29ab）以无声拍卖出让，出价截止到 13:30。",
  "They are at “Chum”, the artist's Day 3 table: Thu Dec 31, 東7 S29ab. The Day 3 menu lists them, the Day 2 menu does not, and each 色紙 is dated 2026.12.31.":
    "它们在作者第3天的摊位“Chum”：12月31日周四，東7 S29ab。第3天的品书上有，第2天的品书上没有，而且每张色纸都写着日期 2026.12.31。",
  "Silent auction, not first-come (“サイレントオークションでお迎え先を決める”). Bids are taken at the table until 13:30, so there is no need to be early.":
    "是无声拍卖，不是先到先得（“サイレントオークションでお迎え先を決める”）。在摊位出价，截止到 13:30，所以不用赶早。",
  "The Day 3 menu plans the result for about 14:00. It was written before the artist chose an auction.":
    "第3天的品书预定 14:00 左右出结果。不过那是在作者决定改用拍卖之前写的。",
  "No starting price and no bidding rules are posted. Ask at the Day 3 table.":
    "起拍价和出价规则都没有公布。请到第3天的摊位上问。",
  "The poster and the two panels from the table are given away too, by じゃんけん if several people want them. The time is announced on X on the day.":
    "摊位上的海报和两块展板也会送出，想要的人多就猜拳（じゃんけん）。时间当天在 X 上公布。",
  "Bids close (Day 3)": "出价截止（第3天）",
  "Result, as the Day 3 menu plans it": "结果（按第3天品书的预定）",
  "Silent auction": "无声拍卖",
  "Day 3 お品書き (X shows it only in the app)": "第3天的品书（X 只在 App 里显示）",
  "The four 色紙 side by side": "四张色纸并排",
  "The 色紙 you linked are Day 3 only (Thu Dec 31, 東7 S29ab). This Day 2 table sells ホロライブ goods and has no 色紙.":
    "你给的链接里的色纸只在第3天有（12月31日周四，東7 S29ab）。第2天的这个摊位卖的是 ホロライブ 周边，没有色纸。",
  "Day 3 also has a 20cm BIG アクリルスタンド (¥2,500) and アルカナ ぬいぐるみ缶バッジ (各 ¥1,000), both venue only.":
    "第3天还有 20cm 的 BIG アクリルスタンド（¥2,500）和 アルカナ ぬいぐるみ缶バッジ（各 ¥1,000），都是会场限定。",
  "Check your change and what you bought at the table: nothing is put right once you leave, the menu says. A purchase limit may be set on the day.":
    "请在摊位上核对找零和买到的东西：品书说离开后一概不处理。当天可能会设限购。",
  "The Day 3 色紙 and panels": "第3天的色纸和展板",
  "ミク, リン and レン illustration book and key rings in 東7, and a table of hand-painted 色紙 from ¥5,000. The 雪ミク ones are one per person until 11:59.":
    "摊位在 東7：ミク、リン、レン 的插画本和钥匙扣，还有一桌 ¥5,000 起的手绘色纸。雪ミク 的色纸在 11:59 之前每人限 1 张。",
  "雪ミク: 1 per person until 11:59": "雪ミク：11:59 之前每人限 1 张",
  "Sold at the table from ¥5,000. A 雪ミク 色紙 is one per person until 11:59; from 12:00 that limit is gone.":
    "在摊位贩售，¥5,000 起。雪ミク 色纸在 11:59 之前每人限 1 张；12:00 起取消这个限制。",
  "The menu prices 色紙 at “5,000円〜”, so some cost more. Each is a hand-painted one-off.":
    "品书上色纸的价格写的是“5,000円〜”，所以有的更贵。每张都是手绘的孤品。",
  "Until 11:59 one person can buy one 雪ミク 色紙. From 12:00 there is no limit on them.":
    "11:59 之前每人只能买一张 雪ミク 色纸。12:00 起不再限购。",
  "The artist posted 19 photos of the 雪ミク 色紙 the night before. Look through them and decide before you reach the table.":
    "作者前一天晚上发了 19 张 雪ミク 色纸的照片。先看一遍，到摊位之前就想好要哪张。",
  "The 色紙 that are not 雪ミク have no limit on number or time: ask at the table.":
    "雪ミク 以外的色纸没有数量和时间限制：请到摊位上问。",
  "A friend of the artist sells a few small 色紙 at the same table, for the first time.":
    "作者的朋友也在同一摊位第一次贩售几张小色纸。",
  "The one-per-person limit on 雪ミク 色紙 ends": "雪ミク 色纸每人限 1 张的限制结束",
  "お品書き, with the 色紙 price and limit": "品书（含色纸价格和限购）",
  "No limit on the other 色紙; a friend's small 色紙": "其他色纸不限购；朋友的小色纸",
  "東7 is not drawn on this site's map. M07b is on the M island, next to the left wall as the official sheet draws it, two islands from K.":
    "本站的地图没有画 東7。M07b 在 M 岛上，按官方配置图的画法紧挨左侧的墙，是从 K 岛数过去的第二个岛。",
  "Large notes may be refused just after opening: bring ¥1,000 notes and coins.":
    "刚开场时可能不收大额纸币：请带 ¥1,000 纸币和硬币。",
  "The table's poster is the third image of the menu post: look for it.": "摊位上的海报就是品书帖里的第三张图：认准它。",
  "スケブ is only for people who buy something, and no commissions are taken.":
    "签绘本（スケブ）只接受购买者的请求，不接受委托。",
  "Notes for the day": "当天注意事项",
  "Placement": "摊位告知",
  "初音ミク illustration book 『KEY』 and a ¥4,000 goods set in 東7. Three 色紙 for people who buy the book: two by lottery, one by written bids until 14:00.":
    "摊位在 東7：初音ミク 插画集『KEY』和 ¥4,000 的周边套组。三张色纸只面向买书的人：两张抽选，一张书面出价，14:00 截止。",
  "Up to 2 sets per person": "每人最多 2 套",
  "Lottery, for buyers of the new book": "抽选，仅限购买新刊的人",
  "Two 色紙 by lottery (¥5,000 and ¥10,000) and one by written bids until 14:00. All three are for people who buy the new book or the set.":
    "两张色纸抽选（¥5,000 和 ¥10,000），一张书面出价，14:00 截止。三张都只面向购买新刊或套组的人。",
  "Buy the 新刊 『KEY』 (¥1,000) or the 新刊セット (¥4,000) and say at checkout that you want a 抽選券. The tickets are limited, and the hand-out ends when they are gone.":
    "购买新刊『KEY』（¥1,000）或 新刊セット（¥4,000），结账时说想要抽選券。抽選券数量有限，发完即止。",
  "Lottery 色紙 ① is 初音ミク on a 中 size board, ¥5,000. ② is a winking 初音ミク on a 大 size board, ¥10,000.":
    "抽选色纸 ① 是中号色纸上的 初音ミク，¥5,000。② 是大号色纸上眨眼的 初音ミク，¥10,000。",
  "The third 色紙, 幕張ちゃん on a 大 size board, is a 書き込みオークション: write the price you would pay in the memo pad on the table. Bids close at 14:00, and the artist has set an upper limit.":
    "第三张色纸是大号的 幕張ちゃん，采用 書き込みオークション（书面出价拍卖）：把你愿意出的价格写在桌上的便签本里。14:00 截止，作者设了价格上限。",
  "One 色紙 per person.": "每人限 1 张色纸。",
  "Winners of both are announced on X. No time is posted for the lottery, so keep @Chouyax_x open in the afternoon. If you are at the table when the bids close, the 色紙 is handed over there, after a wait for the signature.":
    "两种的结果都在 X 上公布。抽选没有写公布时间，所以下午请一直开着 @Chouyax_x。出价截止时如果你人在摊位，色纸会当场交给你，不过签名需要等一会儿。",
  "Written bids for the 幕張ちゃん 色紙 close": "幕張ちゃん 色纸的书面出价截止",
  "色紙 rules on FANBOX": "FANBOX 上的色纸规则",
  "The FANBOX article itself": "FANBOX 文章原文",
  "東7 is not drawn on this site's map. M-25ab is the top corner of the M island, by the left wall: the artist says to look for the toilets.":
    "本站的地图没有画 東7。M-25ab 在 M 岛最上方的角上，靠左侧的墙：作者说以洗手间为记号。",
  "Check your change and your items at the table: a shortage cannot be put right later.":
    "请在摊位上核对找零和物品：事后发现少了无法处理。",
  "Large notes are welcome only from the afternoon, so bring small money in the morning.":
    "大额纸币下午才欢迎，所以上午请带零钱。",
  "The set's goods are also sold singly only where a price is listed, and in smaller numbers than the sets.":
    "套组里的周边只有标了价格的才单卖，而且数量比套组少。",
  "FANBOX supporters could have items held, by DM until 29 Dec.": "FANBOX 支援者可以预留物品，需在 12月29日前私信。",
  "No スケブ. Autographs are possible when the table is not crowded.": "不接受签绘本（スケブ）。摊位不拥挤的时候可以签名。",
  "The book and the set are also sold through Melonbooks.": "新刊和套组也在 Melonbooks 贩售。",
  "Autographs in the afternoon": "下午可以签名",
  "超かぐや姫！ manga 『酒寄さん家のかぐやっちょ』. The ¥1,000 新刊セット adds one hand-drawn ミニ色紙, which you pick without seeing it.":
    "超かぐや姫！ 漫画『酒寄さん家のかぐやっちょ』。¥1,000 的 新刊セット 多一张手绘 ミニ色紙，要在看不到图案的情况下自己抽。",
  "One ミニ色紙 per set; 16 in the photo": "每套一张 ミニ色紙；照片里有 16 张",
  "One hand-drawn ミニ色紙 comes with each ¥1,000 新刊セット. You pick it at random, so you cannot choose the character.":
    "每套 ¥1,000 的 新刊セット 附一张手绘 ミニ色紙。随机抽取，所以不能挑角色。",
  "Ask for the C109新刊セット (¥1,000): the new book and one ミニ色紙. The book alone is ¥500 and has no 色紙.":
    "要 C109新刊セット（¥1,000）：新刊加一张 ミニ色紙。单买新刊是 ¥500，不带色纸。",
  "Every ミニ色紙 is a one-off drawn by hand. They lie face down and you pick one.":
    "每张 ミニ色紙 都是手绘的孤品。它们背面朝上放着，由你抽一张。",
  "The photo from the night before shows 16. The artist said a few more might be drawn.":
    "前一天晚上的照片里有 16 张。作者说可能还会再画几张。",
  "No limit per person is posted, and no way to buy a ミニ色紙 alone.": "没有写每人限购多少，也没有单买 ミニ色紙 的办法。",
  "Face down, pick one": "背面朝上，抽一张",
  "The ミニ色紙 come only with the set, and there are about as many sets as the 16 in the photo.":
    "ミニ色紙 只随套组附送，套组的数量大概就是照片里那 16 张的数量。",
  "On the right wall of 東1, one table below めきめき (ア10ab) and straight across the aisle from 雪子 (イ11a).":
    "在 東1 右侧的墙边，比 めきめき（ア10ab）靠下一张桌子，隔着通道正对 雪子（イ11a）。",
  "Anna has no table of their own: two R-18 超かぐや姫！ books are sold on consignment at 生地's table, 脳内発酵. Anna's 色紙 are not at Comic Market 109 at all.":
    "Anna 没有自己的摊位：两本 R-18 的 超かぐや姫！ 本子委托在 生地 的摊位「脳内発酵」贩售。Anna 的色纸完全不会出现在 Comic Market 109。",
  "Number not posted (“未知数”)": "数量未公布（“未知数”）",
  "Anna's 色紙 are neither sold nor shown at C109. The 色紙 priced on the table's menu are 生地's own, and how they are sold is not posted.":
    "Anna 的色纸在 C109 既不贩售也不展示。这个摊位品书上标价的色纸是 生地 自己的，怎么卖没有公布。",
  "Anna wrote on 25 Dec that only the books are consigned: “色紙の頒布・展示はありません”. So the 色紙 in your link stays at home.":
    "Anna 在 12月25日写明只委托本子：“色紙の頒布・展示はありません”。所以你给的链接里的那张色纸不会带到会场。",
  "生地's menu prices their own 色紙 by size and says the number is “未知数”, not yet known.":
    "生地 的品书按尺寸给自己的色纸标了价，并说数量是“未知数”，还不确定。",
  "Nothing says whether 生地's 色紙 are first-come or by lottery: ask at the table.":
    "没有说 生地 的色纸是先到先得还是抽选：请到摊位上问。",
  "Books only: no 色紙 sold or shown": "只委托本子：色纸不贩售也不展示",
  "Anna's 色紙 are not at C109: only the two books are on the table.": "Anna 的色纸不在 C109：摊位上只有那两本本子。",
  "Both of Anna's books are R-18 — have photo ID ready.": "Anna 的两本本子都是 R-18——请准备好带照片的身份证件。",
  "The new book is the Japanese edition. The 既刊 is a reprint.": "新刊是日语版。既刊是再版。",
  "The table is 生地's first at Comic Market. A cosplayer of 乃依 helps sell there.":
    "这是 生地 第一次在 Comic Market 出摊。摊位上有一位 cos 成 乃依 的售货员帮忙。",
  "Anna's consignment notice": "Anna 的委托告知",
  "Anna's new book": "Anna 的新刊",
  "魔法少女まどか☆マギカ〈ワルプルギスの廻天〉 illustration book, sold alone or in a three-piece set. 色紙 at ¥2,000 go by lottery to people who bought something: tickets until 13:00, results at 13:30.":
    "魔法少女まどか☆マギカ〈ワルプルギスの廻天〉 插画本，可以单买，也可以买三件套组。色纸每张 ¥2,000，在购买者中抽选：抽選券发到 13:00，13:30 出结果。",
  "Lottery, buyers only": "抽选，仅限购买者",
  "The right to buy a 色紙 (¥2,000 each) is drawn by lottery among people who bought something at the table.":
    "在摊位买过东西的人当中抽选色纸的购买权（每张 ¥2,000）。",
  "Buy anything at the table and say 「色紙希望」 at checkout. You get a 抽選券.":
    "在摊位买任意一样东西，结账时说「色紙希望」，就能拿到抽選券。",
  "抽選券 are handed out until 13:00.": "抽選券发到 13:00 为止。",
  "Winning numbers go up at 13:30, on X and at the table.": "13:30 在 X 和摊位上公布中选号码。",
  "Winners choose their 色紙 in the order they come back, so be quick if you won.":
    "中选者按回到摊位的先后顺序挑色纸，所以中了就尽快回去。",
  "A 色紙 nobody has claimed by closing goes home with the artist.": "到闭场还没人来领的色纸，作者会带回家。",
  "抽選券 hand-out ends": "抽選券停止发放",
  "Results on X and at the table": "在 X 和摊位上公布结果",
  "Winners choose in the order they arrive": "中选者按到达顺序挑选",
  "More 色紙 may be added": "可能还会追加色纸",
  "Choose your charm before you reach the table: there are 15 characters and the artist asks you to decide in advance.":
    "到摊位之前先想好要哪个吊饰：一共 15 个角色，作者请大家事先决定。",
  "The new book was printed in large numbers, the artist says.": "作者说新刊印了很多。",
  "The photo shows four 色紙. On the night of 29 Dec the artist said more might be added.":
    "照片里有四张色纸。12月29日晚上作者说可能还会追加。",
  "Charm advice and print run": "关于吊饰和印量的说明",
  "拓ゆい (デリシャスパーティ♡プリキュア) manga collection of 128 pages, small goods, and two 豆色紙 at ¥500: one person can buy only one of the two.":
    "128 页的 拓ゆい（デリシャスパーティ♡プリキュア）漫画再录集、小周边，以及两张 ¥500 的 豆色紙：每人只能在两张里买一张。",
  "2 exist; one of the two per person": "共 2 张；每人只能买其中一张",
  "Two 豆色紙, the smallest size, at ¥500 each. One person can buy only one of the two.":
    "两张 豆色紙（最小的尺寸），每张 ¥500。每人只能买其中一张。",
  "One shows るるかちゃん with マシュ, as the artist names them. The other was posted without a name.":
    "一张画的是 るるかちゃん 和 マシュ（这是作者写的名字）。另一张发帖时没有写名字。",
  "Either one, not both (“どちらか一点のみ”).": "两张只能选一张（“どちらか一点のみ”）。",
  "色紙 are not held for anyone, and no lottery is mentioned, so expect whoever asks first to get them.":
    "色纸不给任何人预留，也没有提到抽选，所以估计是谁先开口谁得。",
  "No holds for 色紙": "色纸不预留",
  "Only two 色紙 exist. The consigned book is R-18 and needs an age check.":
    "色纸只有两张。委托的那本是 R-18，需要确认年龄。",
  "No スケブ. Avoid large notes early in the day.": "不接受签绘本（スケブ）。开场后不久请避免使用大额纸币。",
  "Free name cards and stickers are on the table.": "摊位上有免费的名片和贴纸。",
  "Mail order at Melonbooks and とらのあな is sold out for now.": "Melonbooks 和 とらのあな 的通贩目前已售罄。",
  "Illustration books of the virtual singer HACHI, on sale in Japan for the first time. One hand-drawn 色紙, sold first-come from 13:00.":
    "虚拟歌手 HACHI 的插画本，都是第一次在日本贩售。手绘色纸一张，13:00 起先到先得。",
  "1 exists; first-come from 13:00": "仅 1 张；13:00 起先到先得",
  "Small free handouts at the table.": "摊位上有少量免费赠品。",
  "One hand-drawn 色紙, made for C109. It goes on sale at 13:00, first-come, and by じゃんけん if several people want it.":
    "为 C109 画的手绘色纸，只有一张。13:00 开卖，先到先得；如果有好几个人想要就猜拳（じゃんけん）。",
  "Only one exists (“1点のみ”).": "只有一张（“1点のみ”）。",
  "It is sold from 13:00, not from opening. If several people are there for it, they play じゃんけん.":
    "13:00 才开卖，不是开场就卖。如果有好几个人为它而来，就猜拳（じゃんけん）。",
  "No price is posted: ask at the table.": "没有公布价格：请到摊位上问。",
  "The artist is not there. A friend sells on their behalf.": "作者本人不在，由朋友代为贩售。",
  "The one 色紙 goes on sale (じゃんけん if several want it)": "唯一的色纸开卖（有好几个人想要就猜拳（じゃんけん））",
  "お品書き post, with the 13:00 rule": "品书帖（含 13:00 的规则）",
  "The one 色紙 is sold from 13:00, and the artist is not at the table: a friend runs it.":
    "唯一的色纸 13:00 才开卖，而且作者不在摊位，由朋友看摊。",
  "First time at Comic Market: everything here is sold in Japan for the first time.":
    "第一次参加 Comic Market：这里的东西都是第一次在日本贩售。",
  "The next table, そ23a, is 柒麟's 「ハニカムチーズ」, also HACHI.": "隔壁的 そ23a 是 柒麟 的「ハニカムチーズ」，也是 HACHI。",
  "Free handouts, and the neighbour": "免费赠品和隔壁摊位",
  "初音ミク penlight-film art book 『LIGHTS!』 and a venue-only ¥4,000 set, at ヒナギ's table in 東7. Three framed 色紙 are sold by lottery: tickets from opening, winners at 14:00.":
    "初音ミク 荧光棒贴膜图案画集『LIGHTS!』和会场限定的 ¥4,000 套组，在 東7 ヒナギ 的摊位上。三张装了框的色纸抽选贩售：开场起发抽選券，14:00 公布中选者。",
  "Only a few made": "只做了很少",
  "Singly from the afternoon only, a few": "下午才单卖，数量很少",
  "Three framed 色紙 are sold by lottery. 抽選券 are handed out from opening, and the winners are announced at 14:00.":
    "三张装了框的色纸抽选贩售。开场起发抽選券，14:00 公布中选者。",
  "Ask for a 抽選券 at the table. They are handed out from opening, and everyone who enters gets a postcard.":
    "到摊位上索取抽選券。开场起发放，参加的人都能拿到一张明信片。",
  "Three 色紙: 雪ミク and 桜ミク on 大 boards, and “めたもる” on a 中 board. Each is handed over in a frame.":
    "色纸三张：雪ミク 和 桜ミク 是大色纸，“めたもる”是中色纸。每张都装在画框里交给你。",
  "Winners are announced at 14:00. Where is not said, so watch the table and @mofmama. Collect by 14:30.":
    "14:00 公布中选者。没有说在哪里公布，所以摊位和 @mofmama 都要留意。请在 14:30 前领取。",
  "If you have left by then, a win can be sent through BOOTH, with postage and packing on top: send a DM before 14:30.":
    "如果那时你已经离场，中选的色纸可以通过 BOOTH 寄送，运费和包装费另计：请在 14:30 前发私信。",
  "A win that is neither collected nor answered by DM by 14:30 is drawn again.":
    "到 14:30 既没来领取、也没有私信联系的，会重新抽选。",
  "No price is posted, and nothing says you must buy something first: ask when you take the ticket.":
    "价格没有公布，也没有说必须先买东西：拿抽選券的时候问一下。",
  "Winners announced": "公布中选者",
  "Collect or send a DM by now; after that it is drawn again": "在此之前领取或发私信；过后重新抽选",
  "The three lottery 色紙": "三张抽选色纸",
  "Sending a win, and the redraw": "寄送和重新抽选",
  "The lottery opens with the hall": "抽选从开场起受理",
  "東7 is not drawn on this site's map. M-19ab is on the M island, on the side that faces L.":
    "本站的地图没有画 東7。M-19ab 在 M 岛上，面向 L 岛的那一侧。",
  "Just after opening only the set, the book and the tapestry are sold. Single goods come out in the afternoon, a few of each, announced on X.":
    "刚开场时只卖套组、新刊和挂画。周边单品下午才卖，每种只有少量，会在 X 上通知。",
  "mof's checkout is separate from ヒナギ's, whose table it is.": "这是 ヒナギ 的摊位，mof 和 ヒナギ 分开结账。",
  "mof's first Comic Market. The new book was printed in plenty, the artist says.":
    "mof 第一次参加 Comic Market。作者说新刊印得很足。",
  "ヒナギ sells their own 色紙 at the same table, with a dice game for each one bought (“サイコロチャレンジ”).":
    "ヒナギ 也在同一摊位卖自己的色纸，每买一张可以玩一次掷骰子（“サイコロチャレンジ”）。",
  "How things are sold on the day": "当天的贩售方式",
  "色紙 — only 5, and how they are sold is not posted": "色纸——只有 5 张，怎么卖没有公布",
  "色紙 — only 3, first-come, 1 per person": "色纸——只有 3 张，先到先得，每人限 1 张",
  "色紙 — only 9, first-come, 1 per person": "色纸——只有 9 张，先到先得，每人限 1 张",
  "色紙 — only 2, on sale from 13:30 and not before": "色纸——只有 2 张，13:30 才开卖",
  "雪ミク 色紙 — first-come, 1 per person until 11:59": "雪ミク 色纸——先到先得，11:59 之前每人限 1 张",
  "色紙 抽選券 from opening; the venue-only set, and only a few tapestries": "开场起发色纸抽選券；会场限定套组，挂画只有很少",
  "色紙 抽選券 — limited, and only with the new book or the set": "色纸抽選券——数量有限，且须购买新刊或套组",
  "ミニ色紙 — one with each ¥1,000 set, about 16": "ミニ色紙——每套 ¥1,000 的套组附一张，大约 16 张",
  "豆色紙 — only 2, one of them per person": "豆色紙——只有 2 张，每人只能买其中一张",
  "色紙 抽選券 — the hand-out stops at 13:00": "色纸抽選券——发到 13:00 为止",
  "色紙 — only 1, on sale from 13:00 and not before": "色纸——只有 1 张，13:00 才开卖",
  "抽選券 hand-out ends. You need to have bought something and said 「色紙希望」.":
    "抽選券停止发放。必须买过东西并说了「色紙希望」。",
  "The two 色紙 go on sale: first-come, and じゃんけん if several people are waiting. Check @ymnk_deepsilky first, in case the crowd changed the plan.":
    "两张色纸开卖：先到先得，如果有好几个人在等就猜拳（じゃんけん）。先看一下 @ymnk_deepsilky，以防因为人多而改了安排。",
  "Winning numbers. Winners choose their 色紙 (¥2,000) in the order they come back, so go at once if you won.":
    "公布中选号码。中选者按回到摊位的先后顺序挑色纸（¥2,000），所以中了就马上过去。",
  "Winners announced; where is not posted, so check both. Collect by 14:30, or send a DM by then to have it sent through BOOTH: after that it is drawn again.":
    "公布中选者；没有说在哪里公布，所以两边都看。14:30 前领取，或者在此之前发私信请对方通过 BOOTH 寄送：过后会重新抽选。",
  "Written bids for the 幕張ちゃん 色紙 close. The lottery winners are announced on X, at a time that is not posted.":
    "幕張ちゃん 色纸的书面出价截止。抽选的中选者在 X 上公布，时间没有写。",
  "Standing at more than one 14:00 result. チバサ's is at タ55b in 東2, and mof's and 蝶夜's are in 東7. mof sends a win through BOOTH if you DM by 14:30 and 蝶夜 announces on X, so チバサ's table is the one to be at.":
    "同时守在不止一处的 14:00 结果公布现场。チバサ 的在 東2 的 タ55b，mof 和 蝶夜 的在 東7。mof 可以在你 14:30 前私信的情况下通过 BOOTH 寄送，蝶夜 在 X 上公布，所以应该守在 チバサ 的摊位。",
  "東7 · M island, before the walk to 東1": "東7 · M 岛，出发去 東1 之前",
  "Choose a 雪ミク 色紙 (from ¥5,000): one per person until 11:59. The 新刊 is ¥800.":
    "挑一张 雪ミク 色纸（¥5,000 起）：11:59 之前每人限 1 张。新刊 ¥800。",
  "Ask for a 色紙 抽選券 and the postcard that comes with it. Just after opening only the 新刊セット (¥4,000), the book (¥1,000) and the tapestry are sold.":
    "索取色纸抽選券和随之附送的明信片。刚开场时只卖 新刊セット（¥4,000）、新刊（¥1,000）和挂画。",
  "Buy 『KEY』 (¥1,000) or the set (¥4,000) and ask for a 抽選券. To bid for the 幕張ちゃん 色紙, write your price in the memo pad before 14:00.":
    "买『KEY』（¥1,000）或套组（¥4,000），并索取抽選券。想竞拍 幕張ちゃん 色纸的话，14:00 前把出价写在便签本里。",
  "佐倉まさち (ア09b) is on the right wall, one table below めきめき and straight across the wall aisle from 雪子. From ちぜ, go around the lower end of the イ island and up the wall aisle to it. Afterwards the centre cross aisle takes you back to shimada and 海月たく.":
    "佐倉まさち（ア09b）在右侧的墙边，比 めきめき 靠下一张桌子，隔着墙边的通道正对 雪子。从 ちぜ 那里绕过 イ 岛的下端，沿墙边的通道往上走就到。之后穿过中央横向通道，就能回到 shimada 和 海月たく 那边。",
  "よしまさ (シ23a) is on the way to 東2: シ is the last island before 東2. The table faces サ and is the first one below the first cross aisle, as the map draws it. Nothing is posted about how the two 色紙 are handed out, so ask before you buy the book.":
    "よしまさ（シ23a）在去 東2 的路上：シ 是 東2 之前的最后一个岛。摊位面向 サ，按地图的画法是第一条横向通道下方的第一张桌子。两张色纸怎么发没有任何说明，所以买书之前先问。",
  "Ask for the C109新刊セット (¥1,000): the new book and one ミニ色紙, picked face down. The photo shows 16 ミニ色紙, so about that many sets.":
    "要 C109新刊セット（¥1,000）：新刊加一张背面朝上抽取的 ミニ色紙。照片里有 16 张 ミニ色紙，所以套组大概也就这么多。",
  "Ask how the two 色紙 are handed out and what they cost: neither is posted. 『Nadesico's Recollections』 is ¥2,000, cash only.":
    "问清两张色纸怎么发、多少钱：这两点都没有公布。『Nadesico's Recollections』¥2,000，只收现金。",
  "くまくま, ひよこねこ, yuzuco and チバサ face the same aisle, between タ and チ, and 夢月あき faces it from the チ side. けんご faces the next one, between タ and ソ.":
    "くまくま、ひよこねこ、yuzuco 和 チバサ 都面向同一条通道，在 タ 和 チ 之间；夢月あき 从 チ 岛一侧面向这条通道。けんご 面向另一侧的通道，在 タ 和 ソ 之间。",
  "A 豆色紙 if either of the two is left: ¥500, one per person. The 新刊 『愛をこめておかわり!!』 is ¥800.":
    "两张 豆色紙 如果还有剩就买一张：¥500，每人限 1 张。新刊『愛をこめておかわり!!』¥800。",
  "Ask about the 色紙 first: five exist at ¥3,500 each, and how they are sold is not posted. The 新刊 is ¥500 and the アクリルスタンド ¥1,500 each.":
    "先问色纸：一共五张，每张 ¥3,500，怎么卖没有公布。新刊 ¥500，アクリルスタンド 每个 ¥1,500。",
  "Buy something and say 「色紙希望」 for a 抽選券: the hand-out stops at 13:00. The 新刊 is ¥800, or ¥1,300 in the set.":
    "买一样东西并说「色紙希望」来拿抽選券：发到 13:00 为止。新刊 ¥800，套组 ¥1,300。",
  "うっきー and ムラカミ are on the ホ island, the fourth from the 東2 side. Both face ヘ at the lower end, as the map draws it: ホ02b is the second table from that end and ホ06a the sixth.":
    "うっきー 和 ムラカミ 在 ホ 岛，从 東2 一侧数起的第四个岛。按地图的画法，两家都在下端、面向 ヘ：ホ02b 是从这一端数起的第 2 张桌子，ホ06a 是第 6 张。",
  "A 色紙 if any of the three are left: ¥500, or ¥300 for 久石奏, 1 per person. 『響け！の絵本』 is ¥500, with a clear file while they last.":
    "三张色纸如果还有剩就买一张：¥500，久石奏 那张 ¥300，每人限 1 张。『響け！の絵本』¥500，附文件夹，送完即止。",
  "A 色紙 if any of the nine are left: ¥1,000, 1 per person. 『Sound! Weave』 is ¥1,000.":
    "九张色纸如果还有剩就买一张：¥1,000，每人限 1 张。『Sound! Weave』¥1,000。",
  "ちゃむ (こ45ab) is on the same island as 2525, on its other side and further down, as the map draws it.":
    "按地图的画法，ちゃむ（こ45ab）和 2525 在同一个岛，在岛的另一侧、更靠下的位置。",
  "Dr.MU (そ23b) is on the island after けいき's せ, on its far side: the first table below the cross aisle, as the map draws it. The one 色紙 went on sale at 13:00, so by now expect only the books.":
    "Dr.MU（そ23b）在 けいき 所在的 せ 岛的下一个岛，位于远离 せ 的那一侧：按地图的画法是横向通道下方的第一张桌子。唯一的色纸 13:00 就开卖了，所以这时候估计只剩本子。",
  "ホロライブカレンダー 2027 (¥1,000) and the フワモコ badge set (¥1,500). No 色紙 here: the four アルカナ 色紙 are at the Day 3 table.":
    "ホロライブカレンダー 2027（¥1,000）和 フワモコ 徽章套组（¥1,500）。这里没有色纸：四张 アルカナ 色纸在第3天的摊位。",
  "『Honey Glaze』 (¥1,000). The one 色紙 went on sale at 13:00, so it is probably gone by the time this route gets here.":
    "『Honey Glaze』（¥1,000）。唯一的色纸 13:00 就开卖了，这条路线走到这里时多半已经没有了。",
  "Anna's books are at エ50a, 生地's table, on the same island as KUMAI: on its other side, the fifth table below the centre cross aisle as the map draws it. Anna's 色紙 are not there.":
    "Anna 的本子在 エ50a，也就是 生地 的摊位，和 KUMAI 在同一个岛：位于岛的另一侧，按地图的画法是中央横向通道下方的第 5 张桌子。Anna 的色纸不在那里。",
  "Anna's two consigned books: the new one (¥800) and the reprint (¥700), both R-18 (photo ID). Anna's 色紙 are not here, and the 色紙 on the menu are 生地's.":
    "Anna 委托的两本本子：新刊（¥800）和再版（¥700），都是 R-18（需带照片的身份证件）。Anna 的色纸不在这里，品书上的色纸是 生地 的。",
  "How yuzuco's five 色紙 (¥3,500 each) and よしまさ's two are handed out, and what よしまさ's cost. Neither artist has posted it.":
    "yuzuco 的五张色纸（每张 ¥3,500）和 よしまさ 的两张怎么发，以及 よしまさ 的卖多少钱。两位作者都没有公布。",
  "The price of 夢月あき's two 色紙: it is shown only at the table.": "夢月あき 两张色纸的价格：只在摊位上标出。",
  "The price of mof's three lottery 色紙 and of Dr.MU's one, where mof announces the winners, and when 蝶夜 draws.":
    "mof 三张抽选色纸和 Dr.MU 那一张的价格，mof 在哪里公布中选者，以及 蝶夜 什么时候抽选。",
  "How 生地's own 色紙 are sold at エ50a. Anna's are not at Comic Market at all.":
    "エ50a 那里 生地 自己的色纸怎么卖。Anna 的色纸完全不会出现在 Comic Market。",
  "Posted without names. The one at the top right wears 森亜るるか's black ribbon. I could not match the other three with any confidence: the artist's book covers プリキュア from 2023 to 2026.":
    "发帖时没有写名字。右上那张戴着 森亜るるか 的黑色缎带。另外三张我没有把握认出是谁：作者的新刊收录的是 2023 到 2026 年的 プリキュア。",
  "One of the two": "两张中的一张",
  "The other one · signed 2026.12.29": "另一张 · 落款 2026.12.29",
  "Posted without names. ホシノ・ルリ and ミスマル・ユリカ are the two heroines of the series, and matching them by the hair is my reading. The mosaic squares are only on the photos: the real 色紙 have none.":
    "发帖时没有写名字。ホシノ・ルリ 和 ミスマル・ユリカ 是该作的两位女主角，我是根据发型辨认的，这是我自己的判断。马赛克方块只是照片上的：实物没有。",
  "All five · ¥3,500 each": "全部五张 · 每张 ¥3,500",
  "“全部森亜です！”: all five are 森亜るるか, each in a different pose.": "“全部森亜です！”：五张都是 森亜るるか，姿势各不相同。",
  "Each is dated 2026.12.30. How they are sold is not posted.": "每张都写着日期 2026.12.30。怎么卖没有公布。",
  "Both 色紙 · sold from 13:30": "两张色纸 · 13:30 起贩售",
  "The artist shows only part of each. See the real colours and the price at the table (“実物の色味＋値段は会場で確認してください”).":
    "作者每张只露出了一部分。实物的颜色和价格请到摊位上看（“実物の色味＋値段は会場で確認してください”）。",
  "Two in all, at an adults-only table.": "一共两张，摊位仅限成人。",
  "All three · first-come": "全部三张 · 先到先得",
  "middle": "中间",
  "The artist names only 奏, the one with “ごめん…” written beside the repainted scarf. The other two are my reading: the long straight hair and blue eyes of 真由, the wavy bob of 久美子.":
    "作者只写了 奏 的名字，就是重新涂过的领巾旁边写着“ごめん…”的那张。另外两张是我自己的判断：长直发、蓝眼睛的是 真由，波浪短发的是 久美子。",
  "¥500 each, and ¥300 for 奏. The artist wanted to draw 麗奈 too (“麗奈も描きたかったぁ”).":
    "每张 ¥500，奏 那张 ¥300。作者本来也想画 麗奈（“麗奈も描きたかったぁ”）。",
  "All nine · ¥1,000 each, first-come": "全部九张 · 每张 ¥1,000，先到先得",
  "top row, 1st": "上排第 1 张",
  "top row, 2nd": "上排第 2 张",
  "top row, 3rd": "上排第 3 张",
  "top row, 4th": "上排第 4 张",
  "middle row, 1st": "中排第 1 张",
  "middle row, 2nd": "中排第 2 张",
  "middle row, 3rd": "中排第 3 张",
  "bottom row, 1st": "下排第 1 张",
  "bottom row, 2nd": "下排第 2 张",
  "The artist lists the nine names. Which 色紙 is whose is my reading, counted from the left in each row.":
    "九个名字是作者列出的。哪张是谁是我自己的判断，每排从左数起。",
  "Nine in all, one per person.": "一共九张，每人限 1 张。",
  "Day 3 only · the four 色紙 on the rack": "仅第3天 · 架子上的四张色纸",
  "The artist writes “アルカナ” for all four. Each is dated 2026.12.31, the Day 3 date. The two cut-out panels in front are the ones given away.":
    "四张作者都只写了“アルカナ”。每张都写着日期 2026.12.31，也就是第3天。前面那两块异形展板就是要送出的那两块。",
  "None of these is at the Day 2 table.": "这些都不在第2天的摊位。",
  "One of the 雪ミク 色紙": "雪ミク 色纸之一",
  "All 19 photos are 雪ミク, in the artist's words: 初音ミク in her winter outfits, a virtual singer and not an anime. Until 11:59 one person can buy one of them. The other 色紙 on the table, and a friend's small ones, are not in these photos.":
    "按作者的说法，19 张照片全是 雪ミク：也就是穿冬季服装的 初音ミク，她是虚拟歌手，不是动画角色。11:59 之前每人只能买其中一张。摊位上的其他色纸，以及朋友的小色纸，不在这些照片里。",
  "“SNOW MIKU 2017” is written on it.": "上面写着“SNOW MIKU 2017”。",
  "Lottery · 中色紙, in a decorated frame": "抽选 · 中色纸，装在装饰过的画框里",
  "“めたもる” is the artist's own name for this ミク. The heart ornaments and the rabbit match the 雪ミク 2027 key ring on the menu, so I take it to be that design.":
    "“めたもる”是作者自己对这位 ミク 的称呼。心形饰品和兔子与品书上的 雪ミク 2027 钥匙扣一致，所以我认为就是那一款造型。",
  "All three are handed over framed. Winners are announced at 14:00.": "三张都是装框后交付。14:00 公布中选者。",
  "The artist calls this one ウインクミク.": "作者把这张叫作 ウインクミク。",
  "The third 色紙, 幕張ちゃん on a 大 board, goes by written bids until 14:00. I found no photo of it on X.":
    "第三张色纸是大号的 幕張ちゃん，书面出价，14:00 截止。我在 X 上没有找到它的照片。",
  "The 16 ミニ色紙 for the 新刊セット": "新刊セット 附送的 16 张 ミニ色紙",
  "Posted without names, and I named only the one I am sure of. You pick face down, so this shows what you might get, not what you will.":
    "发帖时没有写名字，我只标了有把握的那一张。因为是背面朝上抽，所以这张照片只说明可能抽到什么，不代表你一定拿到哪张。",
  "One comes with each ¥1,000 新刊セット. The artist said a few more might be drawn.":
    "每套 ¥1,000 的 新刊セット 附一张。作者说可能还会再画几张。",
  "Four of the lottery 色紙 · ¥2,000 each": "抽选色纸中的四张 · 每张 ¥2,000",
  "Posted without names. The black hairband and the long hair gave me this one; I could not match the other three with any confidence. Each is dated 2026.12.30.":
    "发帖时没有写名字。这一张我是根据黑色发箍和长发认出来的；另外三张我没有把握认出是谁。每张都写着日期 2026.12.30。",
  "More may have been added on the night of 29 Dec. Winners choose in the order they come back.":
    "12月29日夜里可能又追加了几张。中选者按回到摊位的先后顺序挑选。",
  "The artist writes “るるかちゃん&マシュ”: マシュ is the purple fairy beside her, partly under the gold border.":
    "作者写的是“るるかちゃん&マシュ”：マシュ 是她身旁的紫色妖精，有一部分被金色边框盖住了。",
  "豆色紙 · ¥500 · posted without a name": "豆色紙 · ¥500 · 发帖时没有写名字",
  "One person can buy only one of the two.": "每人只能买两张中的一张。",
  "Not sold or shown at C109": "C109 不贩售也不展示",
  "“Yachiyo” is written on it.": "上面写着“Yachiyo”。",
  "Anna has posted several 色紙 this month. None of them is at エ50a: only the two books are consigned there.":
    "Anna 这个月发过好几张色纸。它们都不在 エ50a：那里只委托了两本本子。",
  "The one 色紙 · on sale from 13:00": "唯一的色纸 · 13:00 起贩售",
  "Posted without a name. The bee-striped hair clip and the plaster on the nose are HACHI's, and the circle's books show the same character.":
    "发帖时没有写名字。蜜蜂条纹的发夹和鼻子上的创可贴是 HACHI 的特征，而且该社团的本子画的也是同一个角色。",
  "5 brought": "带了 5 张",
  "Summer アクスタ note": "关于夏季 アクスタ 的说明",
  "お品書き (Day 2)": "品书（第2天）",
  "Poster じゃんけん time": "海报猜拳（じゃんけん）的时间",
  "Day 3: ク07b (創作 競泳水着, 成年向け)": "第3天：ク07b（創作 競泳水着，成年向け）",
  "Day 3 · 東7 S29ab": "第3天 · 東7 S29ab",
  "Day 2 お品書き": "第2天的品书",
  "Day 2 table (MIKUZIN)": "第2天的摊位（MIKUZIN）",
  "Day 3 table (Chum)": "第3天的摊位（Chum）",
  "from ¥5,000": "¥5,000 起",
  "The 雪ミク 色紙": "雪ミク 色纸",
  "色紙 photos, 2nd batch": "色纸照片（第 2 批）",
  "色紙 photos, 3rd batch": "色纸照片（第 3 批）",
  "色紙 photos, 4th batch": "色纸照片（第 4 批）",
  "Lottery 色紙 ①": "抽选色纸 ①",
  "Lottery 色紙 ②": "抽选色纸 ②",
  "① is the 中 size": "① 是中号",
  "¥1,000 (the 新刊セット)": "¥1,000（新刊セット）",
  "The ミニ色紙": "这些 ミニ色紙",
  "Anna's 色紙": "Anna 的色纸",
  "Unclaimed 色紙 go home": "无人认领的色纸会带回家",
  "The 色紙": "这张色纸",
  "Lottery; 3 exist": "抽选；共 3 张",
  "ヒナギ's dice 色紙": "ヒナギ 的掷骰子色纸",
  "Lottery · 大色紙, framed": "抽选 · 大色纸，带画框",
  "Lottery ① · 中 size · ¥5,000": "抽选 ① · 中号 · ¥5,000",
  "Lottery ② · 大 size · ¥10,000": "抽选 ② · 大号 · ¥10,000",
  "生地's お品書き": "生地 的品书",
  "生地's: ¥3,000 (大) · ¥2,000 (中) · ¥1,000 (小) · ¥600 (豆)":
    "生地 的：¥3,000（大）· ¥2,000（中）· ¥1,000（小）· ¥600（豆）",
  // Product names stay as the menus print them; the Chinese only adds what kind of thing each is.
  "新刊 フルカラーイラスト本 (Manya illustration book No.4)":
    "新刊 フルカラーイラスト本（全彩插画本 · Manya illustration book No.4）",
  "アクリルキーホルダー (MIKU NYAN 01 / RIN NYAN 02 / LEN NYAN 02)":
    "アクリルキーホルダー（亚克力钥匙扣 · MIKU NYAN 01 / RIN NYAN 02 / LEN NYAN 02）",
  "既刊 フルカラーイラスト本 『Miku SELECT』": "既刊 フルカラーイラスト本（全彩插画本）『Miku SELECT』",
  "『ねぇ？記憶共有して？』 -UPDATE Ver.-": "『ねぇ？記憶共有して？』 -UPDATE Ver.-（部分修订的再版）",
  "『Honey Glaze』": "『Honey Glaze』（插画本）",
  "『Regina Apis Vol.1』": "『Regina Apis Vol.1』（插画本）",
  "『BUSY BEES』": "『BUSY BEES』（插画本）",
  "Regina Apis アクリルスタンド": "Regina Apis アクリルスタンド（亚克力立牌）",
  "Regina Apis 箔押しポストカード": "Regina Apis 箔押しポストカード（烫金明信片）",

  // ── Booths added in the small hours of Dec 30 (フブキ, 空色しゅら, ふたはね, 佐倉あいぐ。) ──────────────
  "Past set, found while sorting stock": "以前的套组，整理库存时找到的",
  "Times and price": "时间和价格",
  "The artist also brings two past sets found while sorting stock. Their picture labels the C108 set “新刊セット”: read it as the C108 set.":
    "作者还会带两种整理库存时找到的旧套组。图上把 C108 套组标成了“新刊セット”：请当作 C108 套组来看。",
  "Past sets": "旧套组",
  "Past sets (Dec 29)": "旧套组（12月29日）",
  "A 144-page 装甲騎兵ボトムズ gag-manga collection and a 閃光のハサウェイ gag book. Five hand-drawn mini 色紙 at ¥1,000 each, first-come.":
    "144 页的 装甲騎兵ボトムズ 搞笑漫画再录集，以及一本 閃光のハサウェイ 搞笑本。手绘迷你色纸五张，每张 ¥1,000，先到先得。",
  "With an A5 クリアファイル while they last": "附 A5 文件夹（クリアファイル），送完即止",
  "Few copies. With a ホログラムクリアポストカード while they last": "数量很少。附 ホログラムクリアポストカード，送完即止",
  "Age check when you buy": "购买时需确认年龄",
  "5 exist; first-come": "共 5 张；先到先得",
  "Five hand-drawn mini 色紙 at ¥1,000 each, first-come.": "手绘迷你色纸五张，每张 ¥1,000，先到先得。",
  "Five exist, one of each: ハサウェイ, イラム and キリコ, then アッシュ and マキ, which were added on the evening of Dec 29.":
    "一共五张，各一张：ハサウェイ、イラム 和 キリコ，以及 12月29日晚上追加的 アッシュ 和 マキ。",
  "¥1,000 each, first-come (“1枚1000円先着”). No limit per person is posted.":
    "每张 ¥1,000，先到先得（“1枚1000円先着”）。没有写每人限购多少。",
  "Each is 136 × 121 mm, in ink on a gold ground.": "每张 136 × 121 mm，金色底上的墨线画。",
  "This is the first time the artist sells 色紙, and a poll that evening asked who plans to buy one. Nothing changed after it, but look at @fubuki_pix in the morning in case the method does.":
    "这是作者第一次卖色纸，当晚还发了投票，问有谁打算买。之后规则没有变，不过早上还是看一下 @fubuki_pix，以防贩售方式有变。",
  "The first three, with size and price": "最初的三张，含尺寸和价格",
  "Poll about the 色紙": "关于色纸的投票",
  "Only five mini 色紙, first-come from opening.": "迷你色纸只有五张，开场起先到先得。",
  "The printer added a few more copies of the 新刊 for the venue, so the artist says there is no need to hurry for the book. The 既刊 is still few.":
    "印刷所给会场多送了一些新刊，所以作者说买书不用赶。既刊仍然很少。",
  "The 新刊 is also sold by mail order at Melonbooks and とらのあな.": "新刊在 Melonbooks 和 とらのあな 也有通贩。",
  "The consigned novel is also on のりと's own table, 東2 ノ24b.": "委托的那本小说在 のりと 自己的摊位（東2 ノ24b）也有。",
  "More 新刊 copies for the venue": "会场的新刊数量增加",
  "Consigned novel": "委托的小说",
  "Two ガールズ&パンツァー illustration books and thirteen hand-drawn 色紙 in three sizes: ¥2,000, ¥1,000 and ¥500.":
    "两本 ガールズ&パンツァー 插画本，以及三种尺寸的手绘色纸共十三张：¥2,000、¥1,000 和 ¥500。",
  "The first 8 copies are in slightly better print quality": "前 8 本的印刷质量稍好一些",
  "Thirteen 色紙 sold at the table: one large at ¥2,000, four medium at ¥1,000 and eight small at ¥500.":
    "色纸十三张，在摊位贩售：大号一张 ¥2,000，中号四张每张 ¥1,000，小号八张每张 ¥500。",
  "Large, the only one: みほ and ありす.": "大号，仅此一张：みほ 和 ありす。",
  "The menu gives the prices and nothing else: no lottery and no limit per person. I read that as first-come from opening, but the artist does not say so.":
    "品书上只写了价格：没有提抽选，也没有每人限购。我的理解是开场起先到先得，但作者并没有这么说。",
  "All thirteen 色紙": "全部十三张色纸",
  "お品書き with the prices": "带价格的品书",
  "『ガルパン イラスト集』 is a copy book of illustrations already posted on X.":
    "『ガルパン イラスト集』是复印本，收录已在 X 上发过的插画。",
  "The twin sisters ふたばめい and ふたばみい share this table. Their joint 名探偵プリキュア！ illustration book of るるか and くれあ is ¥600, and they have shown five hand-drawn 色紙. No price or method for the 色紙 is posted.":
    "双胞胎姐妹 ふたばめい 和 ふたばみい 共用这个摊位。两人合作的 名探偵プリキュア！ 插画本画的是 るるか 和 くれあ，¥600；另外公开了五张手绘色纸。色纸的价格和贩售方式都没有公布。",
  "5 shown; price and method not posted": "已公开 5 张；价格和方式未公布",
  "Five 色紙 shown, two by ふたばめい and three by ふたばみい. Price and method are not posted: ask at the table.":
    "已公开五张色纸：ふたばめい 两张，ふたばみい 三张。价格和方式都没有公布：请到摊位上问。",
  "ふたばめい drew two, one of るるか and one of くれあ, and writes your name in the empty space (“空いてるスペースはお名前記入します”).":
    "ふたばめい 画了两张，るるか 和 くれあ 各一张，并会在空白处写上你的名字（“空いてるスペースはお名前記入します”）。",
  "ふたばみい drew three of the pair. One of them is a small size.": "ふたばみい 画了三张两人的合图，其中一张是小尺寸。",
  "They are for the venue only (“色紙は会場のみ”).": "色纸只在会场有（“色紙は会場のみ”）。",
  "Neither sister has posted a price, a limit, or whether it is first-come or a lottery, and the menu does not list 色紙 at all.":
    "两人都没有公布价格、限购，也没有说是先到先得还是抽选，品书上根本没有列色纸。",
  "ふたばみい's two more": "ふたばみい 追加的两张",
  "色紙 at the venue only": "色纸只在会场有",
  "The menu is on ふたばみい's account, @mii8818.": "品书发在 ふたばみい 的账号 @mii8818 上。",
  "The illustration book may go to mail order later if copies are left.": "插画本如果有剩，之后可能会开通贩。",
  "ご注文はうさぎですか？ illustration book of チノ and フユ, acrylic key rings that link together, and four hand-drawn 色紙 at ¥1,000, one per person.":
    "ご注文はうさぎですか？ 的 チノ 和 フユ 插画本、可以连在一起的亚克力钥匙扣，以及四张手绘色纸，每张 ¥1,000，每人限 1 张。",
  "『Kitty & Rabbit Diary』": "『Kitty & Rabbit Diary』（插画本）",
  "4 exist; one per person": "共 4 张；每人限 1 张",
  "Four hand-drawn 色紙 at ¥1,000, two of チノ and two of フユ. One per person.":
    "手绘色纸四张，每张 ¥1,000，チノ 和 フユ 各两张。每人限 1 张。",
  "Four exist, two of チノ and two of フユ, each 12 × 13.5 cm.": "一共四张，チノ 和 フユ 各两张，每张 12 × 13.5 cm。",
  "One per person (“おひとり様1枚まで”).": "每人限 1 张（“おひとり様1枚まで”）。",
  "They redraw the artist's earlier illustrations (“既存イラストだけど”).": "画的是作者以前发表过的插画（“既存イラストだけど”）。",
  "No lottery is mentioned anywhere, so I read it as first-come from opening. The artist does not say so in words.":
    "哪里都没有提抽选，所以我的理解是开场起先到先得。作者并没有明说。",
  "The four 色紙": "这四张色纸",
  "お品書き with the 色紙 rules": "带色纸规则的品书",
  "Only four 色紙 exist, one per person.": "色纸只有四张，每人限 1 张。",
  "Mini 色紙 — only 5, first-come": "迷你色纸——只有 5 张，先到先得",
  "色紙 — only 4, 1 per person": "色纸——只有 4 张，每人限 1 张",
  "色紙 — 13 in three sizes, only 1 large": "色纸——三种尺寸共 13 张，大号只有 1 张",
  "A mini 色紙 if any of the five are left: ¥1,000 each, first-come. The 新刊 『アストラギウスで逢いましょう』 is ¥1,500 and the 既刊 ¥700.":
    "五张迷你色纸如果还有剩就买一张：每张 ¥1,000，先到先得。新刊『アストラギウスで逢いましょう』¥1,500，既刊 ¥700。",
  "Pick from the thirteen 色紙: ¥2,000 for the one large, ¥1,000 for a medium, ¥500 for a small. 『ガルパンよせ鍋』 is ¥700 and the copy book ¥500.":
    "从十三张色纸里挑：唯一的大号 ¥2,000，中号 ¥1,000，小号 ¥500。『ガルパンよせ鍋』¥700，复印本 ¥500。",
  "Ask what the five 色紙 cost and how they are sold: neither is posted. 『るるくれスタイル♡』 is ¥600.":
    "问一下五张色纸多少钱、怎么卖：这两点都没有公布。『るるくれスタイル♡』¥600。",
  "A 色紙 if any of the four are left: ¥1,000, one per person, チノ or フユ. 『Kitty & Rabbit Diary』 is ¥500 and the アクキー ¥300 each.":
    "四张色纸如果还有剩就买一张：¥1,000，每人限 1 张，チノ 或 フユ。『Kitty & Rabbit Diary』¥500，アクキー 每个 ¥300。",
  "What the five 色紙 at ふたばめい and ふたばみい's table cost and how they are sold, and whether 空色しゅら's and 佐倉あいぐ。's are first-come as I read them.":
    "ふたばめい 和 ふたばみい 摊位上的五张色纸多少钱、怎么卖；以及 空色しゅら 和 佐倉あいぐ。 的色纸是否如我理解的那样先到先得。",
  "Anime films, from 2021": "动画电影，2021年起",
  "Mini 色紙 · ¥1,000 · added Dec 29": "迷你色纸 · ¥1,000 · 12月29日追加",
  "Anime film, 2026": "动画电影，2026年",
  "The artist gives the names in each post, in the order of the photos. Five in all, first-come.":
    "名字是作者在各帖里按照片顺序写的。一共五张，先到先得。",
  "Large · ¥2,000 · the only one": "大号 · ¥2,000 · 仅此一张",
  "“MIHO & ALICE” is written on it.": "上面写着“MIHO & ALICE”。",
  "The artist names the pair as ユリ&ヨウコ; I cannot say which is which.": "作者写的是 ユリ&ヨウコ；我分不出哪个是谁。",
  "“ANDO × OSHIDA” is written on it.": "上面写着“ANDO × OSHIDA”。",
  "The artist's list says “ロズ山” here.": "作者的清单里这一张写的是“ロズ山”。",
  "The artist lists the names by size in the post. Which photo is which follows the order of that list and what each 色紙 shows.":
    "名字是作者在帖子里按尺寸列出的。哪张照片是谁，是按清单的顺序和各张色纸的画面对应的。",
  "Posted without names. The sisters' book is about るるか and くれあ, and ふたばめい marks るるか with a white heart and くれあ with a blue one. She writes your name in the empty space.":
    "发帖时没有写名字。姐妹俩的本子画的是 るるか 和 くれあ，而 ふたばめい 发帖时给 るるか 配白色爱心、给 くれあ 配蓝色爱心。她会在空白处写上你的名字。",
  "Posted as “るるくれ色紙”. The two wear other colours here than on the other 色紙. I take these for their プリキュア forms, but the post does not say.":
    "帖子写的是“るるくれ色紙”。这张上两人的配色和其他色纸不同。我认为这是她们的 プリキュア 形态，但帖子没有说明。",
  "By ふたばみい · added Dec 29": "ふたばみい 画 · 12月29日追加",
  "By ふたばみい · small size": "ふたばみい 画 · 小尺寸",
  "Five shown by the two sisters. No price or method is posted.": "姐妹俩共公开了五张。价格和方式都没有公布。",
  "The two チノ 色紙": "两张 チノ 色纸",
  "The two フユ 色紙": "两张 フユ 色纸",
  "The menu says two of チノ and two of フユ. Which photo shows which pair is my reading of the hair clips. ¥1,000 each, one per person.":
    "品书上写的是 チノ 和 フユ 各两张。哪张照片是哪两张，是我根据发夹判断的。每张 ¥1,000，每人限 1 张。",
  "アッシュ and マキ added": "追加了 アッシュ 和 マキ",
  "1 exists": "仅 1 张",
  "4 exist": "共 4 张",
  "8 exist": "共 8 张",
  "Medium: ユリ and ヨウコ, 澤ちゃん, 安藤 and 押田, and アンチョビ.": "中号：ユリ 和 ヨウコ、澤ちゃん、安藤 和 押田、アンチョビ。",
  "Small: ローズヒップ, エリカ, みほ, フリント, ケイ, お銀, ねこにゃ and カチューシャ.":
    "小号：ローズヒップ、エリカ、みほ、フリント、ケイ、お銀、ねこにゃ 和 カチューシャ。",
  "ふたばめい's two 色紙": "ふたばめい 的两张色纸",
  "ふたばみい's first 色紙": "ふたばみい 的第一张色纸",
  "ふたばみい's お品書き": "ふたばみい 的品书",
  "新刊 notice": "新刊告知",
  "Mini 色紙 · ¥1,000": "迷你色纸 · ¥1,000",
  "Medium · ¥1,000": "中号 · ¥1,000",
  "Small · ¥500": "小号 · ¥500",
  "By ふたばめい": "ふたばめい 画",
  "By ふたばみい": "ふたばみい 画",

  // ── Booths added before dawn on Dec 30 (かめえぇ〜！, 才谷屋龍一, あいすてぃー, われためがね, sim, 水鏡ひづめ) ──
  "First time at Comic Market: a 足立レイ and 初音ミク illustration book with an acrylic stand, a key ring and stickers, and hand-drawn 色紙 from ¥3,000. Five are shown and more were being drawn overnight.":
    "第一次参加 Comic Market：足立レイ 和 初音ミク 的插画本，另有亚克力立牌、钥匙扣和贴纸，以及 ¥3,000 起的手绘色纸。已公开五张，夜里还在继续画。",
  "『exploring the world』・アクスタ・BIG！アクリルキーホルダー・クリアステッカー2枚組":
    "『exploring the world』（探索世界）・アクスタ・BIG！アクリルキーホルダー・クリアステッカー2枚組",
  "¥600 less than the four bought one by one": "比四样分开买便宜 ¥600",
  "『exploring the world』": "『exploring the world』（探索世界）",
  "5 shown; more being drawn": "已公开 5 张；还在继续画",
  "With a purchase of ¥1,000 or more": "购物满 ¥1,000 赠送",
  "Five are shown: 初音ミク in a kimono, in a bunny suit and with a bad test paper, and 足立レイ twice. The artist was drawing more in the small hours of Dec 30.":
    "已公开五张：穿和服的、穿兔女郎装的、考试没考好的 初音ミク 各一张，足立レイ 两张。12月30日凌晨作者还在继续画。",
  "No lottery is mentioned, so I read it as first-come from opening. The artist does not say so in words.":
    "没有提到抽选，所以我的理解是开场起先到先得。作者并没有明说。",
  "One more 色紙 by the artist, ひこうミク, is at そら's table, 東7 K-46a.":
    "作者还有一张色纸 ひこうミク 放在 そら 的摊位，東7 K-46a。",
  "The five together": "五张合照",
  "お品書き with the 色紙 price": "带色纸价格的品书",
  "The artist says to look for blue and orange hair at the table.": "作者说，到摊位请认准蓝色和橙色的头发。",
  "The artist also drew for two joint books sold nearby: ひこうミク in そら's ポケミク book (東7 K-46a) and a 雪ミク page in ぽんちせ's 『MIKLI』 (東7 K47ab).":
    "作者还给附近两家的合同志画了稿：そら 的 ポケミク 合同志（東7 K-46a）里的 ひこうミク，以及 ぽんちせ 的 『MIKLI』（東7 K47ab）里的一幅 雪ミク。",
  "The fifth book in the artist's リコリス・リコイル series, and twelve hand-drawn 色紙 in three sizes. The price of the 色紙 and the time they go on sale are not posted.":
    "作者的 リコリス・リコイル 系列第五本，以及三种尺寸共十二张手绘色纸。色纸的价格和开卖时间都没有公布。",
  "新刊 『リコリス・リコイル 痛みとの闘い 笑顔に変えるみちしるべ 05 Results are everything(結果が全て)前編』":
    "新刊 『リコリス・リコイル 痛みとの闘い 笑顔に変えるみちしるべ 05 Results are everything(結果が全て)前編』（结果就是一切·前篇）",
  "Venue price not posted": "会场价格未公布",
  "12 in all; price not posted": "共 12 张；价格未公布",
  "Twelve hand-drawn 色紙 in three sizes. No price is posted and the artist had not decided when they go on sale: ask at the table.":
    "三种尺寸共十二张手绘色纸。价格没有公布，作者也还没决定什么时候开卖：请到摊位上问。",
  "Mini, seven: 千束, たきな, クルミ and ミズキ from リコリス・リコイル, and リベット, スパラ and エレン.":
    "迷你七张：リコリス・リコイル 的 千束、たきな、クルミ 和 ミズキ，以及 リベット、スパラ 和 エレン。",
  "Middle size, two: ミズキ in a Santa outfit, and クルミ.": "中号两张：圣诞装的 ミズキ，以及 クルミ。",
  "No price is posted. Asked on Dec 27 whether they are first-come, the artist answered that the timing was not decided yet (“まだ、どのタイミングで出すかは決めてません”).":
    "价格没有公布。12月27日有人问是不是先到先得，作者回答说还没决定什么时候拿出来卖（“まだ、どのタイミングで出すかは決めてません”）。",
  "At COMITIA on Dec 13 the artist sold the mini and middle-size 色紙 from the start and put the full-size ones out from noon. So some may not be on the table at opening: that is my guess from one event, not something the artist said about today.":
    "在 12月13日的 COMITIA 上，作者的迷你和中号色纸是开场就卖，全尺寸的则是中午才拿出来。所以开场时可能不是全部都摆在桌上：这是我根据那一次活动做的推测，不是作者对今天的说明。",
  "The four リコリコ mini 色紙": "リコリコ 迷你色纸四张",
  "The two middle-size 色紙": "中号色纸两张",
  "Full size: 梨紗 and 聡子": "全尺寸：梨紗 和 聡子",
  "Timing not decided (Dec 27)": "开卖时间未定（12月27日）",
  "The artist has posted no お品書き, so this card has no menu picture.": "作者没有发布品书，所以这张卡片没有品书图。",
  "The 新刊 can be ordered from Melonbooks.": "新刊可以在 Melonbooks 订购。",
  "色紙 at COMITIA: full size from noon": "COMITIA 上的色纸：全尺寸中午才卖",
  "響け！ユーフォニアム: a 50-page book of sketches and illustrations, a ¥3,500 set with two set-only goods, and 25 small watercolour 色紙 at ¥1,000 and ¥500. Everything on the table is new.":
    "響け！ユーフォニアム：50 页的涂鸦和插画本，含两样套装限定周边的 ¥3,500 套装，以及 25 张小幅水彩色纸，¥1,000 和 ¥500。摊位上全是新品。",
  "The 自立ミニアクスタ and the 原画キーホルダー come only in the set": "自立ミニアクスタ 和 原画キーホルダー 只在套装里有",
  "With two photo cards": "附两张照片卡",
  "[委託] Eki-art 『ユーフォ×ヘアアレンジ5』": "[委托] Eki-art 『ユーフォ×ヘアアレンジ5』",
  "25 small watercolour 色紙 sold at the table: nine ミニ色紙 at ¥1,000 and sixteen ミニミニ色紙 at ¥500.":
    "25 张小幅水彩色纸在摊位上出售：ミニ色紙 九张，每张 ¥1,000；ミニミニ色紙 十六张，每张 ¥500。",
  "ミニミニ色紙, ¥500: sixteen are shown, one character each.": "ミニミニ色紙，¥500：已公开十六张，每张一个角色。",
  "The menu gives the two prices and nothing else: no lottery and no limit per person. I read that as first-come from opening, but the artist does not say so.":
    "品书上只写了这两个价格：没有提抽选，也没有每人限购。我的理解是开场起先到先得，但作者并没有这么说。",
  "The set's 原画キーホルダー holds a hand-drawn 久美子, dated and signed on the back. Each is different and you cannot choose.":
    "套装里的 原画キーホルダー 装的是手绘的 久美子，背面有日期和签名。每个都不一样，不能挑选。",
  "The book's cover is on aurora paper with a glitter finish: its colour changes with the angle, and it can look different from the menu picture. The artist posted photos and a video of it.":
    "本子的封面用的是极光纸加闪粉工艺：颜色会随角度变化，可能和品书上的图不一样。作者发过实物的照片和视频。",
  "There may be no free paper this time: the artist ran out of time for it.": "这次可能没有无料小报：作者说时间不够了。",
  "Photos of the book and goods": "本子和周边的实物照片",
  "響け！ユーフォニアム: a 28-page illustration book of the 南中カルテット at ¥700, a free postcard, and hand-drawn 色紙 at ¥300 each by lottery, for buyers of the book only.":
    "響け！ユーフォニアム：28 页的 南中カルテット 插画本 ¥700，免费明信片，以及每张 ¥300 的手绘色纸——抽选，只限买了本子的人。",
  "One per person": "每人限 1 份",
  "One per person, while they last": "每人限 1 张，送完即止",
  "Lottery, for buyers of the 新刊; one per person": "抽选，限购买新刊的人；每人限 1 张",
  "Buy the 新刊 and say you want a 色紙: you choose one design and get its ticket. Results on X at 13:30, collect by 14:30. ¥300.":
    "买新刊并说明想要色纸：选一个图案，拿那个图案的抽選券。13:30 在 X 上公布结果，14:30 前领取。¥300。",
  "Only for people who buy the 新刊 (¥700), and one 色紙 per person.": "只限购买新刊（¥700）的人，每人限 1 张色纸。",
  "You have to say you want one: no ticket is handed out unless you ask (“申告してもらわないと抽選券お渡しできません”).":
    "必须自己说想要：不说就不会给抽選券（“申告してもらわないと抽選券お渡しできません”）。",
  "Choose one design. You get the ticket for that design only.": "选一个图案，只能拿到那个图案的抽選券。",
  "Results go up on X (@meganeee31) at 13:30. Collect at the table by 14:30.":
    "13:30 在 X（@meganeee31）上公布结果。14:30 前到摊位领取。",
  "The artist expected four to six 色紙 (“多分4〜6枚くらい”). Two are shown.":
    "作者预计会有四到六张色纸（“多分4〜6枚くらい”）。已公开两张。",
  "Results on X": "在 X 上公布结果",
  "Lottery rules (Dec 29)": "抽选规则（12月29日）",
  "Two of the 色紙": "其中两张色纸",
  "A 色紙 ticket comes only with the 新刊, and only if you ask for one.": "色纸的抽選券只随新刊发放，而且要自己开口要。",
  "Holds were taken by DM until midnight on Dec 29, from mutual followers and exhibitors only.":
    "预留只接受互相关注的人和出摊者的私信，已在 12月29日午夜截止。",
  "The artist may take sketchbook requests on the day if people want them.":
    "如果有人想要，作者当天可能会接速写本（スケブ）委托。",
  "Holds by DM": "私信预留",
  "First time exhibiting. An adults-only ぼっち・ざ・ろっく！ manga, acrylic key rings of 喜多 and ぼっち, and three hand-drawn 喜多 色紙. No price or method for the 色紙 is posted.":
    "第一次出摊。成人向的 ぼっち・ざ・ろっく！ 漫画、喜多 和 ぼっち 的亚克力钥匙扣，以及三张手绘的 喜多 色纸。色纸的价格和贩售方式都没有公布。",
  "Adults only. With a postcard at the venue while they last": "仅限成人。会场购买附明信片，送完即止",
  "Printed at home; while they last": "自家打印；送完即止",
  "3 shown; price and method not posted": "已公开 3 张；价格和方式未公布",
  "Three 喜多 色紙 shown, one large and two small. Price and method are not posted: ask at the table.":
    "已公开三张 喜多 色纸：一大两小。价格和方式都没有公布：请到摊位上问。",
  "Three are shown, finished on Dec 29: a large one of 喜多 in a white swimsuit with a small ぼっち in the corner, and two small ones of 喜多, one with cat ears and one in gym clothes.":
    "已公开三张，12月29日完成：大的一张是穿白色泳装的 喜多，角落里有个小小的 ぼっち；小的两张也是 喜多，一张戴猫耳，一张穿运动服。",
  "The menu only says that 色紙 are planned (“その他色紙などを予定”). No price, no limit and no method is posted.":
    "品书上只写了预定会有色纸（“その他色紙などを予定”）。价格、限购和贩售方式都没有公布。",
  "The table's book is adults-only, so expect an age check when you buy.": "这个摊位的本子是成人向，购买时可能要确认年龄。",
  "The three 色紙": "三张色纸",
  "The 新刊 is adults-only (R18).": "新刊是成人向（R18）。",
  "Because the 新刊 is adults-only, its menu picture is left off this page. The お品書き link opens it.":
    "因为新刊是成人向，这个页面没有放它的品书图。点「品书」链接可以打开。",
  "The 新刊 is also sold by mail order at Melonbooks, which asked for more copies on Dec 27.":
    "新刊在 Melonbooks 也有通贩；应 Melonbooks 的要求，12月27日增加了委托数量。",
  "Free illustration card": "赠送的插画卡",
  "More copies at Melonbooks": "Melonbooks 增加委托数量",
  "Not on Day 2. ひづめん (@hidumendayon), the account you linked, is 水鏡ひづめ's second account, and the table is on Day 3: Thu Dec 31, 西1 ほ-39b.":
    "第2天不出摊。你给的链接里的 ひづめん（@hidumendayon）是 水鏡ひづめ 的小号，摊位在第3天：12月31日（周四），西1 ほ-39b。",
  "Day 3 only. Listed so you know what the 色紙 are and what can be had without going: the 新刊 set is on BOOTH.":
    "只在第3天出摊。列在这里是为了让你知道色纸的情况，以及哪些不去也能买到：新刊套装在 BOOTH 上有售。",
  "①新刊『Butterfly Reverie』 ②アクリル色紙 (105 × 148 mm) ③開運蝶みくじ (ポチ袋) ④箔押しチェキ (ランダム3種) ⑤2027年カレンダー ⑥ポリ袋":
    "①新刊『Butterfly Reverie』（蝴蝶幻梦） ②アクリル色紙 (105 × 148 mm) ③開運蝶みくじ (ポチ袋) ④箔押しチェキ (ランダム3種) ⑤2027年カレンダー ⑥ポリ袋",
  "Also on BOOTH": "BOOTH 上也有售",
  "新刊 『Butterfly Reverie』 (単品)": "新刊 『Butterfly Reverie』（蝴蝶幻梦）(単品)",
  "Sold alone only while copies last, then in the set only": "单本卖完后只能买套装",
  "First-come, Day 3": "先到先得，第3天",
  "Not on Day 2. Sold first-come at the Day 3 table (Thu Dec 31, 西1 ほ-39b): large ¥40,000, small ¥10,000. Buyers of the set can also win one free.":
    "第2天没有。在第3天的摊位（12月31日周四，西1 ほ-39b）先到先得出售：大 ¥40,000，小 ¥10,000。买套装的人还有机会免费得到一张。",
  "They are at ぱいなぽう on Day 3, Thu Dec 31, 西1 ほ-39b. Each 色紙 is dated 2026.12.31.":
    "色纸在第3天（12月31日周四）的 ぱいなぽう，西1 ほ-39b。每张色纸上都写着日期 2026.12.31。",
  "For sale, first-come (“先着順”): the menu prices 色紙大 at ¥40,000 and 色紙小 at ¥10,000. Four large ones and six small ones are shown, and more were being drawn.":
    "出售的部分先到先得（“先着順”）：品书上 色紙大 ¥40,000，色紙小 ¥10,000。已公开大的四张、小的六张，还在继续画。",
  "Free, by luck: each 新刊 set (¥3,000) has a 開運蝶みくじ envelope, and a winning slip inside it gets you a hand-drawn 色紙.":
    "免费的部分看运气：每份新刊套装（¥3,000）里有一个 開運蝶みくじ 小纸袋（ポチ袋），里面如果是中奖的纸条，就能得到一张手绘色纸。",
  "The 色紙 you linked was drawn in one go (“一発描きの子”), and the artist asked whether anyone wants it. No price for it is posted.":
    "你给的链接里那张色纸是不打草稿一次画成的（“一発描きの子”），作者问有没有人想要。它的价格没有公布。",
  "Just after midnight on Dec 30 the artist asked followers what they think of a 色紙 auction. Nothing is decided, so check @pinapo_25 before Day 3.":
    "12月30日刚过午夜，作者问粉丝对色纸拍卖怎么看。什么都还没定，所以第3天之前请看一下 @pinapo_25。",
  "The one-go 色紙": "一次画成的那张色纸",
  "First-come, and the free ones in the set": "先到先得，以及套装里的免费色纸",
  "Auction idea": "拍卖的想法",
  "You only attend Day 2. These 色紙 are sold on Day 3, so they need someone to buy for you. The 新刊 set can be ordered on BOOTH.":
    "你只参加第2天。这些色纸在第3天出售，所以需要有人代购。新刊套装可以在 BOOTH 上订购。",
  "Signing at the table depends on how busy it is.": "能否在摊位上签名要看当时忙不忙。",
  "BOOTH mail order": "BOOTH 通贩",
  "色紙 — only a few, from ¥3,000": "色纸——只有几张，¥3,000 起",
  "色紙 — 25 small ones at ¥1,000 and ¥500": "色纸——25 张小幅，¥1,000 和 ¥500",
  "色紙 抽選券 — only with the 新刊; results at 13:30": "色纸抽選券——只随新刊发放；13:30 出结果",
  "Follower counts and bookmarks were read on X at about 04:00 on 29 Dec. For the circles that joined the list later they were read later that day: at about 14:00 for shimada and 藤枝雅, at about 15:30 for けんご, whose menu had then been up for under two hours, at about 16:30 for KUMAI, and at about 23:30 for よしまさ, yuzuco, 夢月あき, うっきー, ムラカミ and ちゃむ. For まにゃ, mof, 蝶夜, 佐倉まさち, けい。, いとぅー, Anna, Dr.MU, フブキ, 空色しゅら, ふたばめい and 佐倉あいぐ。 they were read at about 00:30 on 30 Dec; Anna's stop uses the bookmarks on 生地's menu post, and ふたばめい's those on ふたばみい's. For かめえぇ〜！, 才谷屋龍一, あいすてぃー, われためがね and sim they were read at about 01:00 on 30 Dec; 才谷屋龍一 has posted no menu, so that stop uses the bookmarks on the 色紙 post you linked. Bookmarks are on each circle's menu post (for 藤枝雅 the first menu, from 28 Dec); for おにのき, チバサ and とり姉 they are on the 色紙 or goods post. The waits are guesses made from those numbers, because nobody publishes queue lengths.":
    "粉丝数和书签数是 12月29日 04:00 左右在 X 上读取的。后来才加入清单的社团则是当天晚些时候读取的：shimada 和 藤枝雅 是 14:00 左右，けんご 是 15:30 左右——那时它的品书发布还不到两小时，KUMAI 是 16:30 左右，よしまさ、yuzuco、夢月あき、うっきー、ムラカミ 和 ちゃむ 是 23:30 左右。まにゃ、mof、蝶夜、佐倉まさち、けい。、いとぅー、Anna、Dr.MU、フブキ、空色しゅら、ふたばめい 和 佐倉あいぐ。 是 12月30日 00:30 左右读取的；Anna 那一站用的是 生地 品书帖的书签数，ふたばめい 那一站用的是 ふたばみい 品书帖的书签数。かめえぇ〜！、才谷屋龍一、あいすてぃー、われためがね 和 sim 是 12月30日 01:00 左右读取的；才谷屋龍一 没有发布品书，所以那一站用的是你给的那条色纸帖的书签数。书签数取自各社团的品书帖（藤枝雅 取的是 12月28日的第一版品书）；おにのき、チバサ 和 とり姉 取的是色纸或周边的帖子。等待时间是根据这些数字推测的，因为没有人公布排队的长度。",
  "Keep ¥7,000 aside for wins: チバサ ¥6,000 for both sizes, れぇ ¥1,000. 上村なびあ's and 海月たく's 色紙 are free. Add ¥2,000 for いとぅー's and ¥5,000 or ¥10,000 for 蝶夜's if you take their tickets. A われためがね win is ¥300. mof's price is not posted.":
    "为中选预留 ¥7,000：チバサ 大小两张共 ¥6,000，れぇ ¥1,000。上村なびあ 和 海月たく 的色纸是免费的。如果拿了 いとぅー 和 蝶夜 的抽選券，再分别加 ¥2,000 和 ¥5,000 或 ¥10,000。われためがね 中选是 ¥300。mof 的价格没有公布。",
  "All four are on the M island of 東7: the island beside the left wall on the official sheet, two islands from K. This site's map does not draw 東7, so these stops have no pin.":
    "四家都在 東7 的 M 岛：按官方配置图是紧挨左侧墙的那个岛，从 K 岛数过去第二个。本站的地图没有画 東7，所以这几站在地图上没有标记。",
  "By the numbering rule on the My table tab, まにゃ (M07b) is on the side of M that faces L, the sixth table below the cross aisle, with かめえぇ〜！ (M09b) two tables above it, and mof (M-19ab) is on the same side, the seventh table above the cross aisle. 蝶夜 (M-25ab) is around the top end of the island, the first table on the wall side: its own map says to look for the toilets.":
    "按「出摊」页里的编号规则，まにゃ（M07b）在 M 岛面向 L 岛的一侧，是横向通道下方的第 6 张桌子，かめえぇ〜！（M09b）在它往上数的第 2 张桌子；mof（M-19ab）在同一侧，是横向通道上方的第 7 张桌子。蝶夜（M-25ab）要绕过岛的上端，是靠墙一侧的第一张桌子：它自己的地图说以洗手间为记号。",
  "まにゃ's and かめえぇ〜！'s 色紙 are first-come and 蝶夜's 抽選券 are limited, so those three cannot wait. No cut-off is posted for mof's 抽選券, only the result at 14:00.":
    "まにゃ 和 かめえぇ〜！ 的色纸先到先得，蝶夜 的抽選券数量有限，所以这三家等不得。mof 的抽選券没有写发到几点，只写了 14:00 出结果。",
  "A 色紙 if one is left: from ¥3,000. The 新刊4セット is ¥2,000 and the book alone ¥500.":
    "如果还有色纸就买：¥3,000 起。新刊4セット ¥2,000，单买本子 ¥500。",
  "東1 · イ and ウ islands, then カ and シ on the way out": "東1 · イ 岛和 ウ 岛，离开时顺路去 カ 和 シ",
  "才谷屋龍一 (カ08b) is on the way from the ウ island to シ: カ is the third island after ウ, past エ and オ. The table is on the side of カ that faces オ, the first one above the lower cross aisle. Neither the price of the 色紙 nor the time they go on sale is posted, so ask.":
    "才谷屋龍一（カ08b）在从 ウ 岛去 シ 的路上：カ 是 ウ 之后的第三个岛，中间隔着 エ 和 オ。摊位在 カ 岛面向 オ 岛的一侧，是下方横向通道上面的第 1 张桌子。色纸的价格和开卖时间都没有公布，请当面问。",
  "Ask what the twelve 色紙 cost and when they go on sale: neither is posted. The 新刊 is the fifth リコリス・リコイル book.":
    "问一下十二张色纸多少钱、什么时候开卖：两样都没有公布。新刊是 リコリス・リコイル 系列的第五本。",
  "あいすてぃー (ホ01b) is the end table of that row, next to うっきー. われためがね (ヘ54b) is on the other side of the same aisle, one table above ムラカミ: the first table below the lower cross aisle on the ヘ side.":
    "あいすてぃー（ホ01b）是那一排最靠端头的桌子，紧挨着 うっきー。われためがね（ヘ54b）在同一条通道的另一侧，比 ムラカミ 高一张桌子的位置：ヘ 岛一侧、下方横向通道下面的第 1 张桌子。",
  "sim (ユ28b) is on the same wall-facing side of ユ as 佐倉あいぐ。, near the top end as the map draws it: the second table from the top. From れぇ, keep going up the wall aisle.":
    "sim（ユ28b）和 佐倉あいぐ。 在 ユ 岛面向墙的同一侧，按地图的画法靠近上端：从上往下数第 2 张桌子。从 れぇ 那里沿墙边通道继续往上走。",
  "Pick from the 25 small 色紙 if any are left: ミニ ¥1,000, ミニミニ ¥500. 『響け！つめあわせ』 is ¥1,000 and the set ¥3,500.":
    "如果 25 张小色纸还有剩就挑一张：ミニ ¥1,000，ミニミニ ¥500。『響け！つめあわせ』 ¥1,000，套装 ¥3,500。",
  "Buy the 新刊 (¥700) and say you want a 色紙: choose one design and take its ticket. A win costs ¥300.":
    "买新刊（¥700）并说明想要色纸：选一个图案，拿它的抽選券。中选后付 ¥300。",
  "Ask what the three 喜多 色紙 cost and how they are sold: neither is posted. The 新刊 is ¥500 and adults-only; the key rings are ¥500 each.":
    "问一下三张 喜多 色纸多少钱、怎么卖：两样都没有公布。新刊 ¥500，成人向；钥匙扣每个 ¥500。",
  "What 才谷屋龍一's twelve 色紙 and sim's three cost, how either is sold, and when 才谷屋龍一 puts them out. Which of かめえぇ〜！'s cost more than ¥3,000, and whether あいすてぃー's are first-come as I read them.":
    "才谷屋龍一 的十二张色纸和 sim 的三张多少钱、各自怎么卖，以及 才谷屋龍一 什么时候拿出来卖。かめえぇ〜！ 的色纸里哪几张高于 ¥3,000；以及 あいすてぃー 的色纸是否如我理解的那样先到先得。",
  "“着物ミクさん”: in a kimono, for the New Year.": "“着物ミクさん”：因为快到新年了，穿的是和服。",
  "“全バニー初音ミク”: in a bunny suit.": "“全バニー初音ミク”：穿的是兔女郎装。",
  "She shows off the word からあげ that she has just written.": "她得意地展示自己刚写好的「からあげ」几个字。",
  "The five together · evening of Dec 29": "五张合照 · 12月29日晚",
  "Mini · the four リコリコ": "迷你 · リコリコ 四张",
  "Each 色紙 has the name written in its corner.": "每张色纸的角落里都写着角色名。",
  "Mini · three more": "迷你 · 另外三张",
  "才谷屋龍一's own characters": "才谷屋龍一 的原创角色",
  "Original characters — not an anime": "原创角色——并非动画",
  "bottom": "下方",
  "The artist drew リベット because someone at COMITIA asked for a “パワパス” 色紙. I take all three for the artist's own characters; the posts do not say which work スパラ and エレン are from.":
    "作者说，因为上次 COMITIA 有人想要“パワパス”的色纸，所以画了 リベット。我把这三位都当作作者的原创角色；帖子里没有写 スパラ 和 エレン 出自哪部作品。",
  "Middle size · two": "中号 · 两张",
  "ミズキ is in a Santa outfit.": "ミズキ 穿的是圣诞装。",
  "Full size · two, before colouring": "全尺寸 · 两张，上色前",
  "“クリスマス梨紗と聡子”. I take them for the artist's own characters: 聡子 and 梨紗 were on the 色紙 at COMITIA, which takes original work only. The posts name no work.":
    "“クリスマス梨紗と聡子”。我把她们当作作者的原创角色：聡子 和 梨紗 出现在 COMITIA 的色纸上，而 COMITIA 只接受原创作品。帖子里没有写作品名。",
  "Full size · before colouring": "全尺寸 · 上色前",
  "Twelve in all: seven mini, two middle size and three full size. No price is posted.":
    "共十二张：迷你七张、中号两张、全尺寸三张。价格没有公布。",
  "Posted without names. Two characters on each. The ribbon and the ponytail make the middle-left pair 優子 and 夏紀, and the glasses make one of the top-right pair あすか: my reading. I would be guessing at the others.":
    "发帖时没有写名字。每张画两个角色。从蝴蝶结和马尾看，中排左边那张是 優子 和 夏紀；从眼镜看，右上那张里有 あすか：这是我的判断。其余的我只能靠猜。",
  "Posted without names. One character on each. あすか in the witch's hat is my reading; I would be guessing at the others.":
    "发帖时没有写名字。每张画一个角色。戴魔女帽的 あすか 是我的判断；其余的我只能靠猜。",
  "All 25 are in watercolour, dated 2026.12.30 and signed icetea.":
    "25 张都是水彩，写着日期 2026.12.30，签名为 icetea。",
  "Two of the 色紙 · ¥300 each, by lottery": "其中两张色纸 · 每张 ¥300，抽选",
  "Posted without names. The book is about the 南中カルテット and these are its four: 希美 and みぞれ on the left 色紙, 優子 and 夏紀 on the right one.":
    "发帖时没有写名字。本子画的是 南中カルテット，这正是其中四人：左边那张是 希美 和 みぞれ，右边那张是 優子 和 夏紀。",
  "Four to six were planned, so there may be designs that are not pictured. You choose one design when you take a ticket.":
    "原计划画四到六张，所以可能还有没公开的图案。拿抽選券时要选定一个图案。",
  "All three · finished Dec 29": "全部三张 · 12月29日完成",
  "Posted without names. All three are 喜多; the small figure in the corner of the large one is ぼっち.":
    "发帖时没有写名字。三张都是 喜多；大的那张角落里的小人是 ぼっち。",
  "One large and two small. No price or method is posted.": "一大两小。价格和贩售方式都没有公布。",
  "Drawn in one go · the one you linked": "一次画成 · 你给的链接里那张",
  "An original girl, like every 色紙 by this artist: there is no character name to give.":
    "原创的女孩子，这位作者的色纸都是如此：没有角色名可写。",
  "Large · finished after midnight": "大 · 午夜后完成",
  "Small · six in one photo": "小 · 一张照片里六张",
  "All of them are for Day 3 and dated 2026.12.31. More were being drawn, including the ones given as みくじ prizes.":
    "这些都是第3天的，写着日期 2026.12.31。还在继续画，包括作为 みくじ 奖品的那几张。",
  "Hand-drawn 色紙 from ¥3,000, sold at the table. Five are shown and more were being drawn overnight.":
    "手绘色纸 ¥3,000 起，在摊位上出售。已公开五张，夜里还在继续画。",
  "The menu prices them from ¥3,000 and says they are by かめえぇ〜！ and by the helper ときたりん. Which 色紙 costs how much is not posted.":
    "品书上标价 ¥3,000 起，并写明是 かめえぇ〜！ 和售货帮手 ときたりん 画的。哪张卖多少钱没有公布。",
  "In a reply on Dec 28 the artist told a follower that they set things aside for someone who says so and is coming on the day (“言ってくれれば取っておきますよ”). A reply or DM before you go is worth trying.":
    "12月28日作者在回复里对一位粉丝说，只要当天会来、事先说一声，就可以帮忙留货（“言ってくれれば取っておきますよ”）。去之前回复或私信一下值得一试。",
  "Only a few 色紙. The artist told one follower they would set things aside on request, so some may already be spoken for.":
    "色纸只有几张。作者对一位粉丝说过可以应要求留货，所以可能有的已经被预留了。",
  "Full size, three: 梨紗 and 聡子 in Christmas outfits, and 心寧. The last photos of them, from the evening of Dec 29, are before colouring.":
    "全尺寸三张：圣诞装的 梨紗 和 聡子，以及 心寧。这三张最后公开的照片是 12月29日晚上的，当时还没有上色。",
  "ミニ色紙, ¥1,000: nine are shown, each with two characters.": "ミニ色紙，¥1,000：已公开九张，每张画两个角色。",
  "Everything on the table is limited in number (“どれも数に限りがあって”). The venue comes first: the artist hopes to consign whatever is left afterwards.":
    "摊位上的东西数量都有限（“どれも数に限りがあって”）。以会场为先：作者打算把剩下的拿去委托贩售。",
  "“テストの点が悪かったミクちゃん”: a ミク who did badly on a test.": "“テストの点が悪かったミクちゃん”：考试没考好的 ミク。",
  "Priced from ¥3,000. More were being drawn in the small hours of Dec 30. These five are by かめえぇ〜！; the helper ときたりん's are not pictured here.":
    "¥3,000 起。12月30日凌晨还在继续画。这五张是 かめえぇ〜！ 画的；售货帮手 ときたりん 的色纸这里没有照片。",
  "From ¥3,000": "¥3,000 起",
  "Day 3: 東7 T24a": "第3天：東7 T24a",
  "リベット, スパラ and エレン": "リベット、スパラ 和 エレン",
  "新刊 at Melonbooks": "Melonbooks 上的新刊",
  "9 shown": "已公开 9 张",
  "16 shown": "已公开 16 张",
  "All 25 色紙": "全部 25 张色纸",
  "原画キーホルダー samples": "原画キーホルダー 样品",
  "Day 3 · 西1 ほ39b": "第3天 · 西1 ほ39b",
  "Large 色紙": "大色纸",
  "Small 色紙": "小色纸",
  "Day 3 お品書き": "第3天的品书",
  "ミニ色紙 · ¥1,000 · nine": "ミニ色紙 · ¥1,000 · 九张",
  "ミニミニ色紙 · ¥500 · sixteen": "ミニミニ色紙 · ¥500 · 十六张",
  "left 色紙": "左边那张色纸",
  "right 色紙": "右边那张色纸",
  "Large · ¥40,000": "大 · ¥40,000",

  // ── Route re-timed before dawn on Dec 30: new legs, windows and the texts that quote them ──
  "The two 色紙 go on sale at 13:30: first-come, and じゃんけん if several people are waiting. The price is shown only at the table. The 新刊 is ¥500. Everything here is R-18 (photo ID).":
    "两张色纸 13:30 开卖：先到先得，有好几个人在等的话就猜拳（じゃんけん）。价格只在摊位上标出。新刊 ¥500。这里的东西全是 R-18（需带照片的身份证件）。",
  "『Sweet Moon』 (¥1,000), unless you bought it on the first pass through 東1.":
    "『Sweet Moon』（¥1,000），如果第一次经过 東1 时没买的话。",
  "『おかえり、彩葉』 (¥600) and the consigned 『青い、濃い、橙色の日』 (¥500), unless you bought them on the first pass through 東1. The menu lists no 色紙.":
    "『おかえり、彩葉』（¥600）和寄售的『青い、濃い、橙色の日』（¥500），如果第一次经过 東1 时没买的话。品书上没有列色纸。",
  "The clock starts here, at K-32a at 10:30, and counts all four tables: about 25 minutes. Skipping mof or 蝶夜 brings everything after it forward by about 10 minutes each, and either of the other two by 3 to 5, so decide before opening which of the four you want.":
    "时间从这里算起：10:30 在 K-32a 出发，四家都算上，大约 25 分钟。跳过 mof 或 蝶夜，后面的一切各能提前约 10 分钟；跳过另外两家中的一家，能提前 3 到 5 分钟。所以请在开场前决定四家里要去哪几家。",
  "東3 → 東2 · on the walk to 東1": "東3 → 東2 · 去 東1 的路上",
  "佐倉あいぐ。 (ユ43b) is on the last island before the left wall, on the side that faces the wall: the fourth table below the centre cross aisle. とり姉 (モ01a) is two islands on towards 東2, the end table on the ガレリア side.":
    "佐倉あいぐ。（ユ43b）在左侧墙边前的最后一个岛上，面向墙的那一侧：中央横向通道下方的第 4 张桌子。とり姉（モ01a）在往 東2 方向再过两个岛的地方，是靠 ガレリア 一端最边上的桌子。",
  "You come in from the 東2 side, past シ and カ, but walk straight through to the ウ island first: おにのき's 色紙 are first-come and 上村なびあ's low numbers win more easily. よしまさ and 才谷屋龍一 are listed last because the way back to 東2 passes them again.":
    "你是从 東2 一侧进来的，会先经过 シ 和 カ，但请先直接走到 ウ 岛：おにのき 的色纸是先到先得，上村なびあ 的抽選券号码越小越容易中。よしまさ 和 才谷屋龍一 排在最后，是因为回 東2 的路上还会再经过他们。",
  "KUMAI (エ15a) faces the same aisle as おにのき and 上村なびあ, from the エ side: walking from おにのき towards 上村なびあ, it is the first table after the centre cross aisle, on the other side of the aisle. Its stop comes after 15:20, when this route is back in 東1, but buy 『おかえり、彩葉』 (¥600) now if there is no line.":
    "KUMAI（エ15a）和 おにのき、上村なびあ 面向同一条通道，在 エ 岛那一侧：从 おにのき 往 上村なびあ 走，过了中央横向通道之后，通道对面的第一张桌子就是。它排在 15:20 之后、这条路线回到 東1 的时候，但如果没人排队，现在就把『おかえり、彩葉』（¥600）买了。",
  "藤枝雅's wall table (ア21ab) is just around the top end of the イ island from 海月たく. The outer-wall leg it belongs to has no time of its own any more, so if you want 『超ROKAROKA！』, buy it now: about 7 minutes.":
    "藤枝雅 的壁社摊位（ア21ab）从 海月たく 那里绕过 イ 岛的上端就到。它所在的外墙那一段已经没有单独的时间了，所以想要『超ROKAROKA！』的话就现在买：大约 7 分钟。",
  "東2 · セ to チ islands, through the 13:30 and 14:00 results":
    "東2 · セ 岛到 チ 岛，一直到 13:30 和 14:00 的结果公布",
  "フブキ (セ38a) comes first, on the way in from 東1: it is in the aisle between セ and ソ, the second table below the centre cross aisle, on the セ side. Then cross to the aisle between タ and チ for チバサ's 抽選券.":
    "フブキ（セ38a）排第一，从 東1 过来正好顺路：在 セ 和 ソ 之间的通道，位于 セ 岛一侧，是中央横向通道下方的第 2 张桌子。然后走到 タ 和 チ 之间的通道去拿 チバサ 的抽選券。",
  "Walking up that aisle from チバサ: ふたばめい and ふたばみい (タ50a) are five tables up, yuzuco (タ45b) is the first table past the centre cross aisle, ひよこねこ is on the corner of the next cross aisle, and くまくま and 深青こいぬ are the fourth table beyond it.":
    "从 チバサ 沿这条通道往上走：ふたばめい 和 ふたばみい（タ50a）在往上 5 张桌子的地方，yuzuco（タ45b）是过了中央横向通道后的第一张，ひよこねこ 在下一条横向通道的拐角上，くまくま 和 深青こいぬ 是再往上的第 4 张桌子。",
  "けい。 (チ31b) is the corner table at the outer-wall end of the チ island, on the side that faces ツ. From くまくま, walk to that end of the aisle and around the corner.":
    "けい。（チ31b）是 チ 岛靠外墙那一端拐角上的桌子，在面向 ツ 的一侧。从 くまくま 那里走到通道的这一端并绕过拐角就到。",
  "空色しゅら (ソ33b) and けんご (タ19b) are in the next aisle, between ソ and タ. From けい。, go around the outer-wall end of the タ island: 空色しゅら is the third table from that end on the ソ side, and けんご is further down on the タ side, the fourth table above the centre cross aisle.":
    "空色しゅら（ソ33b）和 けんご（タ19b）在旁边那条通道，也就是 ソ 和 タ 之间。从 けい。 那里绕过 タ 岛靠外墙的一端：空色しゅら 在 ソ 岛一侧，是从这一端数起的第 3 张桌子；けんご 在 タ 岛一侧再往下，是中央横向通道上方的第 4 张桌子。",
  "夢月あき (チ03a) is across the aisle from チバサ and three tables further down: the third table from that end of the チ island. The two 色紙 go on sale at 13:30, so be there a few minutes before: several people waiting means じゃんけん.":
    "夢月あき（チ03a）在 チバサ 的通道对面，再往下 3 张桌子：是 チ 岛那一端数起的第 3 张。两张色纸 13:30 开卖，所以要提前几分钟到：有好几个人在等的话就猜拳（じゃんけん）。",
  "Just after 13:00, look up 上村なびあ's numbers on X. No pick-up time is posted, so if you won, go back to ウ53a at once: 東1 is three or four minutes away.":
    "13:00 刚过，在 X 上查一下 上村なびあ 的中选号码。没有公布领取的截止时间，所以中了就马上回 ウ53a：走到 東1 只要三四分钟。",
  "At 13:30 three things happen at once. 夢月あき's sale is where you are standing. いとぅー's numbers go up on X and at テ09b, two islands on towards 東3, and winners choose in the order they come back. われためがね's go up on X, and a win is collected at ヘ54b in 東3 by 14:30, about three minutes beyond テ09b.":
    "13:30 同时有三件事。夢月あき 的开卖就在你站的地方。いとぅー 的中选号码在 X 和 テ09b 公布，テ09b 在往 東3 方向再过两个岛的地方，中选者按回到摊位的先后顺序挑色纸。われためがね 的结果在 X 上公布，中了要在 14:30 前到 東3 的 ヘ54b 领取，从 テ09b 再走 3 分钟左右。",
  "If you are applying for のる's 色紙, leave for 西2 by 14:05: applications close there at 14:30 and the walk is about 15 minutes.":
    "如果要报名 のる 的色纸，最晚 14:05 出发去 西2：那边 14:30 截止报名，走过去大约要 15 分钟。",
  "のる (え40ab) comes first. Applications for the two ミニ色紙 close at 14:30: FANBOX supporters only, with the fan card. By this clock you arrive about ten minutes before that, so go straight to the table. The numbers that can buy go up on X at about 14:45, and a win is paid for and collected by 15:15.":
    "先去 のる（え40ab）。两张 ミニ色紙 的报名 14:30 截止：仅限 FANBOX 支援者，要出示粉丝卡。按这份时间表，你到的时候离截止只有 10 分钟左右，所以直接去摊位。可以购买的号码 14:45 左右在 X 上公布，中了要在 15:15 前付款领取。",
  "海月たく's numbers go up on X at about 14:30, and a win is collected at イ30b in 東1 by 15:15. If yours is there, leave 西2 by 14:55 and skip what is left here.":
    "海月たく 的中选号码 14:30 左右发在 X 上，中了要在 15:15 前到 東1 的 イ30b 领取。如果有你的号码，最晚 14:55 离开 西2，这里剩下的就不去了。",
  "If you are not applying at のる's table, 西2 costs 30 minutes of walking for five tables. The other use of this time is the outer-wall leg, the last one below: it starts in 東2, where you are standing at 14:05.":
    "如果不报名 のる 的色纸，去 西2 要为五家摊位来回走 30 分钟。这段时间的另一种用法是下面最后一段的外墙：它从 東2 开始，14:05 你正好就在那里。",
  "Back in 東1 · until closing": "回到 東1 · 直到闭场",
  "A 海月たく win is collected at イ30b by 15:15, which is before this clock gets you back to 東1: go there before anything else.":
    "海月たく 中选的色纸要在 15:15 前到 イ30b 领取，这比时间表上你回到 東1 的时间还早：所以先去那里，别的都往后放。",
  "These five fill the time to about 15:55. Tables start to pack up before 16:00 and limited items are long gone, so go first to the one you want most.":
    "这五家正好排到 15:55 左右。16:00 之前摊位就开始收摊，限量的东西也早就没了，所以先去最想去的那一家。",
  "The 東1 tables of the outer-wall leg (メレ, ぎゅーひー and いとう, 西澤皓人, 藤枝雅, HIRO) are the other way to spend this half hour. There is not time for both sets.":
    "外墙那一段里在 東1 的摊位（メレ、ぎゅーひー 和 いとう、西澤皓人、藤枝雅、HIRO）是这半小时的另一种用法。两组都逛的时间是不够的。",
  "雨月 (ホ37ab) is on the ホ island too, on the other side from うっきー and near the outer-wall end. It is about two minutes from われためがね's table, so it fits the walk to 東1, or a pick-up there after 13:30.":
    "雨月（ホ37ab）也在 ホ 岛，在 うっきー 的另一侧、靠外墙的一端。从 われためがね 的摊位过去大约 2 分钟，所以可以在走去 東1 的路上顺便去，或者 13:30 之后去那里领取时顺便去。",
  "松尾省吾 (テ31ab) is on the same island as いとぅー, at the other end and on the other side: about a minute from テ09b when you read the 13:30 result there.":
    "松尾省吾（テ31ab）和 いとぅー 在同一个岛，在另一端、另一侧：13:30 到 テ09b 看结果时，走过去大约 1 分钟。",
  "Winning numbers go up just after 13:00. This route is in 東2 then. No pick-up time is posted, so if you won, go back to ウ53a at once.":
    "13:00 刚过公布中选号码。这条路线那时在 東2。没有公布领取的截止时间，所以中了就马上回 ウ53a。",
  "Winning tickets go up on X. Collect at 東3 ヘ54b by 14:30: ¥300. This route is at テ09b in 東2 then, about three minutes away.":
    "中选号码在 X 上公布。14:30 前到 東3 ヘ54b 领取：¥300。这时这条路线正在 東2 的 テ09b，走过去大约 3 分钟。",
  "Unclaimed 色紙 go on first-come sale. This route has left for 西2 by then: stay for it only if you are not applying at のる's table.":
    "无人认领的色纸转为先到先得。这时这条路线已经出发去 西2 了：只有不报名 のる 的色纸时才留下来等。",
  "Applications for the two ミニ色紙 close: FANBOX supporters only, with the fan card. This route gets there at about 14:20.":
    "两张 ミニ色紙 的报名截止：仅限 FANBOX 支援者，要出示粉丝卡。这条路线 14:20 左右到那里。",
  "The reception numbers that can buy are posted. Pay and collect at え40ab by 15:15.":
    "公布可以购买的受付番号。请在 15:15 前到 え40ab 付款领取。",
  "Winning numbers. Collect at イ30b by 15:15. This route is in 西2 then, so leave there by 14:55 if you won.":
    "公布中选号码。请在 15:15 前到 イ30b 领取。这条路线那时在 西2，所以中了的话最晚 14:55 离开那里。",
  "Clock times start at table K-32a in 東7 at 10:30. Each stop counts as the middle of its wait plus about two minutes to buy and move on, and 西2 as 15 minutes' walk each way. Counted that way the list is about an hour and a half longer than the day, so the last two legs have no time of their own. Waits are estimates, not published figures: go by the cut-off times, not by the windows.":
    "时间从 10:30 在 東7 的 K-32a 摊位出发算起。每一站按等待时间的中间值再加 2 分钟左右的购买和移动时间来算，西2 按单程步行 15 分钟算。这样算下来，整张清单比一天的时间长出一个半小时左右，所以最后两段没有单独的时间。等待时间是估计值，不是官方公布的数字：请以各个截止时间为准，不要以各段的时间为准。",
  "アーリー or 午前 ticket (in at the 東1 end)": "アーリー 或 午前 入场券（从 東1 一端入场）",
  "Start at the 東1 leg and go on to 東2 as listed. Before 13:00, walk on to テ09b for いとぅー's 抽選券 and to the ホ corner of 東3 for われためがね's. The clock above starts in 東7 and does not fit you, so go by the cut-off times. The 東7 tables come last, if at all.":
    "从 東1 那一段开始，再按所列顺序去 東2。13:00 前继续走到 テ09b 拿 いとぅー 的抽選券，再到 東3 的 ホ 岛那个角落拿 われためがね 的。上面的时间是从 東7 出发算的，对你不适用，所以请以各个截止时间为准。東7 的摊位放到最后，来不及就算了。",
  "Go straight to 上村なびあ, then to いとぅー at テ09b in 東2, both before 13:00. Then 海月たく, and チバサ before 14:00. Everything else comes after those four.":
    "先直接去 上村なびあ，再去 東2 テ09b 的 いとぅー，两家都要赶在 13:00 前。然后是 海月たく，再在 14:00 前到 チバサ。其他的都排在这四家之后。",
  "Dr.MU's one 色紙 and けいき's watercolours: Dr.MU's goes on sale at 13:00 and けいき's are first-come as I read it, and this route reaches 西2 at about 14:20.":
    "Dr.MU 唯一的色纸和 けいき 的水彩色纸：Dr.MU 的 13:00 开卖，けいき 的按我的理解是先到先得，而这条路线 14:20 左右才到 西2。",
  "チバサ's first-come sale of unclaimed 色紙 at 14:30, if you apply at のる's table: its applications close at 14:30 too, in 西2.":
    "チバサ 14:30 开始的无人认领色纸的先到先得贩售——如果你要报名 のる 的色纸的话：那边的报名也是 14:30 截止，而且在 西2。",
  "HIRO's 限定版 and 雪子's limited set: 雪子's table comes after 15:20 and HIRO's has no time of its own, so expect both to be gone.":
    "HIRO 的 限定版 和 雪子 的限量套组：雪子 的摊位排在 15:20 之后，HIRO 的则没有单独的时间，所以估计两样都已经卖完。",
  "TAiGA's and KUMAI's new books, if they sell out before 15:20. The tips in the 東1 leg are the way around that.":
    "TAiGA 和 KUMAI 的新刊——如果在 15:20 之前就卖完的话。東1 那一段里的提示就是为了避开这种情况。",
  "Which door lets a ticket holder in. The note for ticket holders above assumes the 東1 end.":
    "持入场券的人从哪个门放行入场。上面给持券者的说明假设从 東1 一端进。",
  "How long the line at のる's table is at 14:20, and whether applying for the 色紙 means standing in it.":
    "14:20 时 のる 摊位的队有多长，以及报名色纸是否也要排这条队。",

  // ── れぇ's draw added to the walk to 東1: the texts that moved with it ──
  "The リンクスペース comes out beside 東3, the hall furthest from 東1, so the walk to 東1 passes 東3 and 東2 from end to end. These eight are れぇ's draw, the 抽選券 and the small first-come stocks near the ガレリア side, in the order you pass them: about an hour with the walking. Without the draw it is about 35 minutes, and taking only the two 抽選券, われためがね's and いとぅー's, gets you to 東1 by about 11:20.":
    "リンクスペース 出来就是 東3，也就是离 東1 最远的展馆，所以走去 東1 的路上要从头到尾经过 東3 和 東2。这八家是 れぇ 的抽签、靠 ガレリア 一侧的抽選券和数量很少、先到先得的东西，按路过的顺序排列：连走路大约一个小时。不去抽签的话大约 35 分钟；如果只拿 われためがね 和 いとぅー 这两张抽選券，11:20 左右就能到 東1。",
  "れぇ's wall table (ア82ab) is a little further up the wall aisle than 佐倉あいぐ。, so it comes before とり姉. The draw happens at the table and ends when the 色紙 run out. It is counted here as about 20 minutes: that is what moved 東1 to noon and took the time ひよこねこ's line had in 東2. If the line looks much longer than that when you get there, skipping it gives those 20 minutes back to 東1.":
    "れぇ 的壁社摊位（ア82ab）沿墙边通道比 佐倉あいぐ。 再往上一点，所以排在 とり姉 之前。抽签在摊位当场进行，色纸发完就结束。这里按大约 20 分钟算：正因为如此，東1 推到了中午，東2 的 ひよこねこ 排队也让出了时间。如果到的时候队伍看起来要排久得多，不排的话这 20 分钟就还给 東1。",
  "うっきー and ムラカミ sell their 響け！ 色紙 first-come from opening, three and nine of them. This walk gets there about an hour after opening, so some may already be gone.":
    "うっきー 和 ムラカミ 的 響け！ 色纸都是开场起先到先得，分别只有三张和九张。这条路走到那里已是开场后一个小时左右，所以可能已经卖掉了一些。",
  "いとぅー (テ09b) is in 東2, in the aisle between ツ and テ: the ninth table from the lower end, on the テ side. Take the 抽選券 now. The hand-out stops at 13:00, and this route is not back in 東2 until about 12:55.":
    "いとぅー（テ09b）在 東2，位于 ツ 和 テ 之间的通道：テ 岛一侧从下端数起的第 9 张桌子。现在就拿抽選券。发到 13:00 为止，而这条路线要到 12:55 左右才回到 東2。",
  "ひよこねこ's line no longer fits this leg: its stop is in the last leg below. After the 13:30 errands there is time for the four stops listed after 夢月あき (くまくま and 深青こいぬ, けい。, 空色しゅら, けんご) or for the line, not both. If the 新刊セット matters more to you, join the line at about 13:40 instead, provided it looks shorter than 25 minutes: チバサ's results go up at 14:00, at タ55b and on X, and winners pay by 14:30.":
    "ひよこねこ 的排队已经排不进这一段了：它那一站放在下面的最后一段。13:30 的几件事办完之后，时间只够去 夢月あき 后面列出的四站（くまくま 和 深青こいぬ、けい。、空色しゅら、けんご），或者排这条队，两样不能都要。如果 新刊セット 对你更重要，就改为 13:40 左右去排队，前提是看起来不用排 25 分钟：チバサ 的结果 14:00 在 タ55b 和 X 上公布，中选者要在 14:30 前付款。",
  "By the wait estimates this leg is full to the minute: フブキ, チバサ, ふたばめい and yuzuco come before 13:30 and the other four after it. Be back at タ55b at 14:00 whatever is left, and if you run late, leave out けんご. If you won at われためがね, collecting at ヘ54b takes about ten of those minutes, so leave out けい。 and 空色しゅら too.":
    "按等待时间的估计，这一段排得刚刚好：フブキ、チバサ、ふたばめい 和 yuzuco 在 13:30 之前，另外四家在之后。不管还剩哪家没去，14:00 都要回到 タ55b；来不及的话就不去 けんご。如果 われためがね 中了，到 ヘ54b 领取要占掉其中 10 分钟左右，那就连 けい。 和 空色しゅら 也不去了。",
  "東3 · left over: ユ and ホ": "東3 · 排不进去的：ユ 岛和 ホ 岛",
  "no time of its own · about 10 min": "没有单独的时间 · 约 10 分钟",
  "By the wait estimates the day is full without these two. They are what is left of the old 東3 leg, and the walk of the second leg is the one time this route is near them.":
    "按等待时间的估计，不算这两家，一天就已经排满了。它们是原来 東3 那一段剩下的部分，这条路线只有在第二段的路上才会走到它们附近。",
  "From れぇ's table sim is about a minute further up the wall aisle, so the time to ask about the 喜多 色紙 is straight after the draw: about 5 minutes.":
    "从 れぇ 的摊位沿墙边通道再往上走 1 分钟左右就是 sim，所以要问 喜多 色纸的话，抽完签马上去最合适：大约 5 分钟。",
  "東2 → 東1 · left over: ひよこねこ's line and the outer wall": "東2 → 東1 · 排不进去的：ひよこねこ 的排队和外墙",
  "no time of its own · about 90 min": "没有单独的时间 · 约 90 分钟",
  "ひよこねこ's line and the outer wall take about 90 minutes and the day has none left for them, so trade them for something. The line, 20 to 25 minutes, fits after the 13:30 errands in place of the 東2 leg's last four stops. All six outer-wall tables fit from 14:05 to about 15:15 in place of 西2. After 15:20 the 東1 ones can replace the sixth leg's, but not all five: they add up to about 55 minutes.":
    "ひよこねこ 的排队和外墙加起来大约要 90 分钟，而一天里已经没有时间留给它们了，所以只能拿别的来换。排队要 20 到 25 分钟，可以放在 13:30 的事办完之后，代替 東2 那一段的最后四站。外墙的六家可以从 14:05 逛到 15:15 左右，代替 西2。15:20 之后也可以用其中在 東1 的摊位代替第六段的，但五家逛不完：加起来大约要 55 分钟。",
  "The one 色紙 goes on sale: first-come, and じゃんけん if several people want it. This route is in 東2 then and reaches 西2 at about 14:20, so it only works if you leave 東1 for 西2 by about 12:40 and come back for 13:30.":
    "唯一的色纸开卖：先到先得，如果有好几个人想要就猜拳（じゃんけん）。这条路线那时在 東2，14:20 左右才到 西2，所以只有在 12:40 左右就离开 東1 去 西2、再赶回来办 13:30 的事才赶得上。",
  "The walk starts at the 東7 tables at 10:30 and goes down the ガレリア once: past 東3 and 東2, where it takes what it passes, to 東1's イ and ウ islands. Then it turns back into 東2 for the 13:30 and 14:00 results, reaches 西2 by about 14:20 and ends in 東1. れぇ's draw comes straight after 東7, at about 11:00, because it ends when the 色紙 run out. Every 抽選券 is in your hand by about 13:15, before any cut-off: われためがね's and いとぅー's on the way, 上村なびあ's and 海月たく's in 東1, チバサ's as you come back into 東2.":
    "10:30 从 東7 的摊位出发，沿 ガレリア 只走一趟：经过 東3 和 東2 时顺路把路过的拿了，一直走到 東1 的 イ、ウ 岛。然后折回 東2 等 13:30 和 14:00 的结果，14:20 左右到 西2，最后在 東1 结束。れぇ 的抽签紧接在 東7 之后，11:00 左右，因为色纸发完它就结束。这样到 13:15 左右所有抽選券就都到手了，早于任何截止时间：われためがね 和 いとぅー 的在路上拿，上村なびあ 和 海月たく 的在 東1 拿，チバサ 的在折回 東2 时拿。",
  "おにのき's ten 色紙 and 佐倉まさち's ミニ色紙 sets, about 16 of them: first-come from opening, and this route gets to ウ45b at about 12:00 and to ア09b at about 12:25.":
    "おにのき 的十张色纸和 佐倉まさち 的 ミニ色紙 套组（约 16 套）：都是开场起先到先得，而这条路线 12:00 左右才到 ウ45b，12:25 左右才到 ア09b。",
  "A low number at 上村なびあ's table: low numbers win more easily, and this route takes its 抽選券 at about 12:05.":
    "上村なびあ 那里的小号码：号码越小越容易中，而这条路线 12:05 左右才拿到抽選券。",
  "yuzuco's five 色紙, if they are sold from opening: this route gets to タ45b at about 13:20.":
    "yuzuco 的五张色纸——如果是开场就卖的话：这条路线 13:20 左右才到 タ45b。",
  "くまくま's ¥5,000 色紙 and 深青こいぬ's lots, 7 wins in about 50: this route gets to タ34 at about 13:40.":
    "くまくま 的 ¥5,000 色纸和 深青こいぬ 的抽签（约 50 支签里 7 支中）：这条路线 13:40 左右才到 タ34。",
  "フブキ's five mini 色紙 and けい。's two 豆色紙: first-come, and this route gets to セ38a at about 12:55 and to チ31b at about 13:50.":
    "フブキ 的五张迷你色纸和 けい。 的两张 豆色紙：先到先得，而这条路线 12:55 左右才到 セ38a，13:50 左右才到 チ31b。",
  "けんご's free postcards: only a few exist, and this route gets to タ19b at about 13:55.":
    "けんご 的免费明信片：只有很少几张，而这条路线 13:55 左右才到 タ19b。",
  "ひよこねこ's 新刊セット, unless you trade the 東2 leg's last four stops for the line: れぇ's draw took its place in the clock.":
    "ひよこねこ 的 新刊セット——除非用 東2 那一段的最后四站来换这条队：它在时间表里的位置让给了 れぇ 的抽签。",
  "うっきー's three 色紙, ムラカミ's nine, あいすてぃー's 25 small ones and 佐倉あいぐ。's four, if they go in the first hour: first-come as I read them, and this route gets to 佐倉あいぐ。 at about 11:00 and to the ホ corner at about 11:30.":
    "うっきー 的三张色纸、ムラカミ 的九张、あいすてぃー 的 25 张小色纸和 佐倉あいぐ。 的四张——如果开场一小时内就卖完的话：按我的理解都是先到先得，而这条路线 11:00 左右才到 佐倉あいぐ。，11:30 左右才到 ホ 岛那个角落。",
  "とり姉's CHEERS!グラス: few were made, and this route gets to モ01a at about 11:25. Mail order afterwards is being considered.":
    "とり姉 的 CHEERS!グラス：做得很少，而这条路线 11:25 左右才到 モ01a。作者在考虑事后开通贩。",
  "A win at れぇ's draw, if the wins have gone by 11:00: plenty of lots are promised, but the wins can come early in the line.":
    "れぇ 抽签的中选——如果到 11:00 中签的已经被抽完的话：作者说签会准备很多，但中签的可能在队伍前面就被抽走。",
  "けい。, 空色しゅら and けんご, if you win at われためがね: the result comes at 13:30, and collecting at ヘ54b by 14:30 takes the minutes they needed.":
    "けい。、空色しゅら 和 けんご——如果 われためがね 中了的话：结果 13:30 公布，14:30 前到 ヘ54b 领取会占掉这三家所需的时间。",
  "The last two legs, unless you trade another leg for them: sim and 雨月 in 東3, ひよこねこ's line and the outer wall (松尾省吾 to HIRO) add up to about 95 minutes that the day does not have.":
    "最后两段——除非拿别的段来换：東3 的 sim 和 雨月、ひよこねこ 的排队以及外墙（松尾省吾 到 HIRO）加起来大约 95 分钟，而一天里已经挤不出这些时间。",
};
