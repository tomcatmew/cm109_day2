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
