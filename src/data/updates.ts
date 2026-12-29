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
 * `id` is a circle id from circles.ts. Only the circles on my own list are scanned: the suggested
 * booths of the Similar tab get no entries (the scan's check refuses them).
 * `at` is when the artist posted, in Japan time. `text` says what the post says, in both languages
 * of the page; Japanese titles, product names and the artist's own key words stay in Japanese.
 */
export const UPDATES: Update[] = [
  // ── Dec 29 · 22:42 scan (posts from 21:43 to 22:42) ──
  {
    id: "ugetsu",
    at: "2026-12-29T21:56:49+09:00",
    kind: "info",
    text: {
      zh: "上伊那ぼたん 圣地巡礼指南的 ¥1,000 优惠：在会场出示旧版（既刊）实物，或出示当时购买既刊的推文，都可以减 ¥1,000（“既刊を会場で見せてくれるか、既刊の購入ポストを見せてくれたら1,000引き”）。",
      en: "The ¥1,000 discount on the 上伊那ぼたん guide: show the earlier edition at the table, or show your post about buying it, and you get ¥1,000 off (“既刊を会場で見せてくれるか、既刊の購入ポストを見せてくれたら1,000引き”).",
    },
    url: post("udk91", "2137895613660553552"),
  },
  {
    id: "kumakuma",
    at: "2026-12-29T21:54:54+09:00",
    kind: "info",
    text: {
      zh: "晒出了 キュアアンサー 色纸的照片：之前说还在画的这一张，照片里已经上色并签名。",
      en: "Posted a photo of the キュアアンサー 色紙: the one that was still being drawn earlier is coloured and signed in the picture.",
    },
    url: post("kuuma25_kuma", "2137895131768644057"),
  },
  // ── Dec 29 · 21:43 scan (posts from 16:52 to 21:43) ──
  {
    id: "kumakuma",
    at: "2026-12-29T21:18:09+09:00",
    kind: "low",
    text: {
      zh: "有人问 キャンバスボード 的库存多不多，作者回复“たくさん…は無いですね”：数量不多，希望大家尽量上午来。",
      en: "Asked whether there are many キャンバスボード in stock, the artist replied “たくさん…は無いですね”: not many, and they suggest coming in the morning.",
    },
    url: post("kuuma25_kuma", "2137885882892128259"),
  },
  {
    id: "kumakuma",
    at: "2026-12-29T21:16:14+09:00",
    kind: "change",
    text: {
      zh: "公布了色纸清单，先到先得（“色紙は先着順です”）。第2天共 7 张：キュアアルカナシャドウ、るるか 2 种、ファム・スール 2 种、キュアアンサー（还在画）和朝右的那张 紅莉栖。另外 7 张（鈴羽 3 种、オカリン、紅莉栖 2 种、ルカ子）在第3天（周四）贩售。",
      en: "色紙 list posted, first-come (“色紙は先着順です”). Day 2 has 7: キュアアルカナシャドウ, るるか ×2, ファム・スール ×2, キュアアンサー (still being drawn) and the 紅莉栖 that faces right. The other 7 (鈴羽 ×3, オカリン, 紅莉栖 ×2, ルカ子) are for Day 3 (Thu).",
    },
    url: post("kuuma25_kuma", "2137885402602369277"),
  },
  {
    id: "kengo",
    at: "2026-12-29T21:04:59+09:00",
    kind: "info",
    text: {
      zh: "有人问有没有通贩计划（“通販予定はありますか？”），作者回复：目前还没决定，但想积极考虑（“現時点では未定ですが、前向きに検討したい”）。",
      en: "Asked whether mail order is planned (“通販予定はありますか？”), the artist replied that nothing is decided yet but they would like to consider it positively (“現時点では未定ですが、前向きに検討したい”).",
    },
    url: post("kengo_kumaxile", "2137882569685491808"),
  },
  {
    id: "ree",
    at: "2026-12-29T20:41:25+09:00",
    kind: "info",
    text: {
      zh: "作者晒出了色纸：照片里大约 10 张，以 ぼっち・ざ・ろっく！ 为主（ひとり、喜多、ぼ喜多、リョウ、虹夏），还有一张看起来是 ヤチヨ。作者在后续推文里说，色纸采用抽选（“色紙は抽選方式となります”），另外也有 のぞみぞ 的色纸。",
      en: "The 色紙 are shown: about ten in the photo, mostly ぼっち・ざ・ろっく！ (ひとり, 喜多, ぼ喜多, リョウ, 虹夏), plus one that looks like ヤチヨ. In follow-ups the artist says they go by lottery (“色紙は抽選方式となります”) and that there is a のぞみぞ one too.",
    },
    url: post("ree_kkr", "2137876638582882429"),
  },
  {
    id: "taiga",
    at: "2026-12-29T19:34:06+09:00",
    kind: "info",
    text: {
      zh: "有粉丝希望会后能开通贩，作者回复“します！余った分は通販する予定です”：卖剩下的会开通贩。",
      en: "To a fan hoping for mail order after the event, the artist replied “します！余った分は通販する予定です”: whatever is left over will be sold by mail order.",
    },
    url: post("T_DiS_62", "2137859700100391008"),
  },
  {
    id: "kurage",
    at: "2026-12-29T18:05:20+09:00",
    kind: "info",
    text: {
      zh: "第2天的免费色纸抽选照常进行：作者手头现在有 1 张，当天会准备多张（“当日複数枚用意があります”）。之后的推文晒出了带编号的抽选券，并希望大家尽量备好正好的金额。",
      en: "The free 色紙 lottery is on for Day 2: the artist has one 色紙 in hand now and says several will be ready on the day (“当日複数枚用意があります”). Later posts show the numbered lottery tickets and ask for exact change where possible.",
    },
    url: post("4tryi", "2137837359295283359"),
  },
  {
    id: "ree",
    at: "2026-12-29T17:31:14+09:00",
    kind: "info",
    text: {
      zh: "有人希望把中奖率设低一点，免得抽选在队伍前面就结束。作者回复“くじ自体はたくさん用意します”：签会准备很多，不过也可能一开始就连着抽中。",
      en: "Asked to keep the odds low so that the lottery does not end at the front of the line, the artist replied “くじ自体はたくさん用意します”: there will be plenty of lots, though the wins may still come early.",
    },
    url: post("ree_kkr", "2137828779758387474"),
  },
  {
    id: "itou",
    at: "2026-12-29T17:15:29+09:00",
    kind: "info",
    text: {
      zh: "新刊印了很多，应该不会卖完（“無くなることはないと思います”）；既刊所剩不多（“既刊が残り少ないです”）。摊位以粉色的封面图海报为标志。",
      en: "The new book was printed in quantity and should not run out (“無くなることはないと思います”); the back issue is nearly gone (“既刊が残り少ないです”). The table is marked by pink posters of the cover art.",
    },
    url: post("mof_nyao", "2137824816405316064"),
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

  // ── Dec 29 · first scan (posts from the evening of Dec 28 to 15:37 on Dec 29) ──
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
