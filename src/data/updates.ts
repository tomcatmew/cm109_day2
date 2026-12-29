import type { Update } from "@/lib/types";

/** Link to one X post. */
const post = (handle: string, id: string) => `https://x.com/${handle}/status/${id}`;

/**
 * News the circles posted on X after their cards were written. The page marks every booth that has
 * an entry here, and lists the entries newest first whatever their order in this file.
 *
 * Entries are added by the X scan (scripts/x-scan.mjs, run every 30 minutes by a scheduled job):
 * one entry per post that changes what to buy, when, or where. Thanks, small talk and reposted
 * menus get no entry. When a post changes a fact on a card, the card in circles.ts is corrected
 * in the same commit, so the card and this list agree.
 *
 * `id` is a circle id from circles.ts or a suggestion id from recommendations.ts.
 * `at` is when the artist posted, in Japan time. `text` says what the post says, in both languages
 * of the page; Japanese titles, product names and the artist's own key words stay in Japanese.
 */
export const UPDATES: Update[] = [
  // ── Dec 29 · 16:10 scan ──
  {
    id: "rec-index",
    at: "2026-12-29T16:10:07+09:00",
    kind: "info",
    text: {
      zh: "30日本摊位还会委托贩售 国王大剣 的『全斗煥閣下かるた』（“明日当部でも委託頒布いたします”）。价格没有写。",
      en: "On Dec 30 this table also sells 国王大剣's 『全斗煥閣下かるた』 on consignment (“明日当部でも委託頒布いたします”). No price given.",
    },
    url: post("index_unyobu", "2137808363857780995"),
  },
  {
    id: "rec-kei",
    at: "2026-12-29T16:01:39+09:00",
    kind: "info",
    text: {
      zh: "作者说身体已经恢复，正在做“名刺スクラッチ”（刮刮名片）：用总集篇封面插画做的名片，发完为止（“無くなり次第終了”）。帖子引用了 C108 的做法：买新刊的人按本数免费拿，刮出字的有奖。这次的发放条件没有写。",
      en: "The artist says they have recovered and is making 名刺スクラッチ (scratch name cards) with the cover art of the 総集編, handed out until they run out (“無くなり次第終了”). The post quotes how it worked at C108: free to buyers of the new book, one per copy, and a card with writing won something. This time's conditions are not stated.",
    },
    url: post("Kei_Megumi_", "2137806233793155232"),
  },

  // ── Dec 29 · 15:56 scan ──
  {
    id: "fujieda",
    at: "2026-12-29T15:54:45+09:00",
    kind: "info",
    text: {
      zh: "延误的那批印刷品，剩下的三分之二也到了（“残り３分の２も届きました”）。之前担心的库存不足已经解除。",
      en: "The rest of the delayed print run has arrived (“残り３分の２も届きました”), so the worry about short stock is over.",
    },
    url: post("miyabi_fujieda", "2137804497359602086"),
  },
  {
    id: "rec-mimomi",
    at: "2026-12-29T15:47:39+09:00",
    kind: "soldout",
    text: {
      zh: "作者在回复里说，售货员（売り子）的新刊已经没有库存：“売り子の新刊在庫無くなって、明日朝から閉会まで謝罪が確定”，预计第2天要从早道歉到闭会。没有写书名；之前的帖子说 pho 的『全部一緒がいいのに。』第1天的份已售完。",
      en: "In a reply: the helper's (売り子) new book is out of stock — “売り子の新刊在庫無くなって、明日朝から閉会まで謝罪が確定” — so they expect to be apologising for it all through Day 2. The title is not named; the earlier post said pho's 『全部一緒がいいのに。』 had sold out its Day-1 share.",
    },
    url: post("Hongo_mimomi", "2137802711458574625"),
  },
  {
    id: "rec-ritora",
    at: "2026-12-29T15:40:07+09:00",
    kind: "info",
    text: {
      zh: "还在画キュアアルカナ的色纸（“キュアアルカナの色紙も描いてます”），是之前那张アルカナ・シャドウ之外的。",
      en: "Also drawing a キュアアルカナ 色紙 (“キュアアルカナの色紙も描いてます”), besides the アルカナ・シャドウ one.",
    },
    url: post("psy_soda", "2137800813817004189"),
  },

  // ── Dec 29 · first scan (posts from the evening of Dec 28 to 15:37 on Dec 29) ──
  {
    id: "rec-mimomi",
    at: "2026-12-29T15:25:03+09:00",
    kind: "low",
    text: {
      zh: "第1天，少女終末旅行合同卖得比以往快好几倍：①「空想」和②「軌跡」当日份售完，③「運星」只剩1本。作者说第2天会把家里的库存全部带来。",
      en: "On Day 1 the 少女終末旅行 anthologies sold several times faster than before: ①「空想」 and ②「軌跡」 sold out for the day and ③「運星」 was down to 1 copy. All the stock kept at home comes on Day 2.",
    },
    url: post("Hongo_mimomi", "2137797025903325564"),
  },
  {
    id: "rec-mimomi",
    at: "2026-12-29T14:51:12+09:00",
    kind: "soldout",
    text: {
      zh: "既刊总集『春秋手記』已完售，库存为0。pho 的超かぐや姫！新刊『全部一緒がいいのに。』第1天的份也已售完（“本日分完売”）。",
      en: "The back-issue collection 『春秋手記』 is sold out with no stock left. pho's new 超かぐや姫！ book 『全部一緒がいいのに。』 sold out its Day-1 share (“本日分完売”).",
    },
    url: post("Hongo_mimomi", "2137788504725967295"),
  },
  {
    id: "natsuki",
    at: "2026-12-29T14:36:18+09:00",
    kind: "info",
    text: {
      zh: "BOOTH 上的キャンバスボード很快售罄，之后已两次各补约10个。12月29日下午补的这批要到1月7日以后才发货。",
      en: "The キャンバスボード sold out quickly on BOOTH and has been restocked twice, about 10 each time. The batch added on the afternoon of Dec 29 ships from Jan 7.",
    },
    url: post("natsukiyou1", "2137784753910858087"),
  },
  {
    id: "rec-ritora",
    at: "2026-12-29T14:28:05+09:00",
    kind: "info",
    text: {
      zh: "正在画30日贩售的亲笔色纸（中号，キュアアルカナ・シャドウ）。“オークションではなく売り切りです”：直接卖断，不是拍卖。",
      en: "Drawing a hand-drawn 色紙 (medium size, キュアアルカナ・シャドウ) to sell on Dec 30. “オークションではなく売り切りです”: sold outright, not by auction.",
    },
    url: post("psy_soda", "2137782686416806034"),
  },
  {
    id: "toriane",
    at: "2026-12-29T14:12:21+09:00",
    kind: "change",
    text: {
      zh: "お品書き已发布（社团名 あとり工房）：新刊『アネモネの見る夢』(A5/38P) ¥800；CHEERS!グラス ¥1,500，“グラスは多分1限”（大概每人限1个）；既刊『ぼたんといぶきとホタルイカ』(A5/30P) ¥600。只有玻璃杯在考虑事后通贩。",
      en: "お品書き posted (circle name あとり工房): new book 『アネモネの見る夢』 (A5/38P) ¥800; CHEERS!グラス ¥1,500, “グラスは多分1限” (probably 1 per person); back issue 『ぼたんといぶきとホタルイカ』 (A5/30P) ¥600. Mail order afterwards is being considered for the glass only.",
    },
    url: post("sister_tory", "2137778729145536543"),
  },
  {
    id: "rec-tennis",
    at: "2026-12-29T13:48:18+09:00",
    kind: "info",
    text: {
      zh: "公开了芦花色纸：“先着頒布予定”（预定先到先得）。价格未写。",
      en: "A 芦花 色紙 was shown: “先着頒布予定” (to be sold first-come). No price given.",
    },
    url: post("te7nn2is8", "2137772676886548869"),
  },
  {
    id: "yukiko",
    at: "2026-12-29T13:10:41+09:00",
    kind: "change",
    text: {
      zh: "发布了30日的注意事项：每人限购5本（或5套）。签名仅限作者的商业单行本，每人1本，有人排队时不受理，签好后在 X 上通知来取。不接受色纸和速写本委托，也请不要送食品。",
      en: "Rules for Dec 30 posted: at most 5 copies (or 5 sets) per person. Autographs only on the authors' commercially published 単行本, one per person and not while there is a line; they call you on X when it is ready. No 色紙 or sketchbook requests, and no food gifts.",
    },
    url: post("aoiyukiko", "2137763207632794032"),
  },
  {
    id: "mele",
    at: "2026-12-29T09:48:48+09:00",
    kind: "info",
    text: {
      zh: "新刊到货检查时发现印刷问题：有一个跨页的插图页序被调换了。作者说入稿数据没有问题，正在查询原因。",
      en: "The new book arrived with a printing fault: one two-page spread of illustrations is in the wrong order. The artist says the submitted data was fine and is asking how it happened.",
    },
    url: post("mele_ck", "2137712404226338970"),
  },
  {
    id: "kumakuma",
    at: "2026-12-29T08:13:36+09:00",
    kind: "change",
    text: {
      zh: "《命运石之门》色纸：第2天只卖1张紅莉栖，其余在第3天（周四）贩售。作者说之后会再发推说明。",
      en: "Steins;Gate 色紙: only one 紅莉栖 is sold on Day 2; the others are sold on Day 3 (Thu). The artist will post about it again.",
    },
    url: post("kuuma25_kuma", "2137688446579913057"),
  },
  {
    id: "rec-tennis",
    at: "2026-12-29T08:00:01+09:00",
    kind: "info",
    text: {
      zh: "公开了彩葉色纸：“午後から頒布予定”（预定下午开始贩售）。价格未写。",
      en: "A 彩葉 色紙 was shown: “午後から頒布予定” (to go on sale from the afternoon). No price given.",
    },
    url: post("te7nn2is8", "2137685028348006686"),
  },
  {
    id: "matsuo",
    at: "2026-12-29T06:59:54+09:00",
    kind: "info",
    text: {
      zh: "有人问到通贩，作者回复“おそらく後日通販も行う予定です”：之后大概也会开通贩，只是还没来得及准备。",
      en: "Asked about mail order, the artist replied “おそらく後日通販も行う予定です”: it will probably follow later, though nothing is set up yet.",
    },
    url: post("shogo_matsuo", "2137669900793741420"),
  },
  {
    id: "rec-maamaa",
    at: "2026-12-29T02:07:17+09:00",
    kind: "info",
    text: {
      zh: "色纸：“今回は色紙2,3枚になりそう”——这次大概只有2、3张，第二天还会再加1、2张。",
      en: "色紙: “今回は色紙2,3枚になりそう” — two or three this time, with one or two more to be added the next day.",
    },
    url: post("EiNeEna_mikan", "2137596258714013889"),
  },
  {
    id: "rec-gama",
    at: "2026-12-29T00:54:16+09:00",
    kind: "change",
    text: {
      zh: "お品書き已发布。色纸赶不上了（“色紙間に合いません”），摊位上只有两种新刊1P漫画本。",
      en: "お品書き posted. The 色紙 will not be ready in time (“色紙間に合いません”), so the table has only the two new one-page-manga books.",
    },
    url: post("gama_rakugaki", "2137577882037928345"),
  },
  {
    id: "rec-harumi",
    at: "2026-12-28T23:49:22+09:00",
    kind: "info",
    text: {
      zh: "以前出的周边“もふもふブランケット”两天都会带来。",
      en: "The earlier もふもふブランケット goods will also be on the table on both days.",
    },
    url: post("Harumi_77162", "2137561553293730001"),
  },
  {
    id: "rec-zin",
    at: "2026-12-28T22:11:47+09:00",
    kind: "info",
    text: {
      zh: "确认在本摊位委托贩售 Thu (@ThundraDrawings) 的作品。Thu 的告知写着：『二十路酒寄彩葉』(B5/36P) ¥1,000，以及色纸4张 ¥1,000〜¥1,500。色纸怎么卖没有说明。",
      en: "Confirms that Thu's (@ThundraDrawings) work is sold at this table on consignment. Thu's announcement lists 『二十路酒寄彩葉』 (B5/36P) at ¥1,000 and 4 色紙 at ¥1,000–1,500. How the 色紙 are sold is not stated.",
    },
    url: post("ZinMountain", "2137536994410680520"),
  },
  {
    id: "rec-maamaa",
    at: "2026-12-28T22:01:12+09:00",
    kind: "change",
    text: {
      zh: "お品書き更正：えなちゃんステッカーセット是 ¥500（原先写的是 ¥400），オリキャラえなちゃんグッズ全部盛りセット是 ¥2,500。",
      en: "Menu corrected: the えなちゃんステッカーセット is ¥500 (it said ¥400), and the オリキャラえなちゃんグッズ全部盛りセット is ¥2,500.",
    },
    url: post("EiNeEna_mikan", "2137534331639992538"),
  },
  {
    id: "ree",
    at: "2026-12-28T21:26:18+09:00",
    kind: "info",
    text: {
      zh: "作者说可能会把超かぐや姫！本的会场份分出一点转去通贩（“会場分少し分けて通販に回すかも”），现场的数量可能因此变少。",
      en: "The artist may set aside a little of the venue stock of the 超かぐや姫！ book for mail order (“会場分少し分けて通販に回すかも”), so the table may have fewer copies.",
    },
    url: post("ree_kkr", "2137525549283369367"),
  },
  {
    id: "hiyokoneko",
    at: "2026-12-28T21:00:14+09:00",
    kind: "info",
    text: {
      zh: "作者在回复里说，塔罗牌目前只随12/30的新刊セット贩售（“タロットは今のところ、12/30の新刊セットでの頒布です”）。",
      en: "In a reply the artist says the tarot deck is, for now, only sold in the Dec 30 新刊セット (“タロットは今のところ、12/30の新刊セットでの頒布です”).",
    },
    url: post("HiyokoNeko0726", "2137518989274488858"),
  },
];
