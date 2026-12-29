import { Fragment, type ReactNode } from "react";

/**
 * How to say the character names and work titles the site prints: `{kanji|reading}` marks each
 * part that gets hiragana over it. Kana is left bare, since it already says how it is read, so a
 * name written only in kana (ソラ・ハレワタール, かぐや) has no entry here.
 *
 * Readings are the ones the works give for their own characters. A longer entry wins over a
 * shorter one inside it, so a full name is read as a whole (月見 is るなみ only in 月見ヤチヨ).
 */
const MARKED: readonly string[] = [
  // ── Works ──
  "{名探偵|めいたんてい}プリキュア",
  "{超|ちょう}かぐや{姫|ひめ}",
  "{上伊那|かみいな}ぼたん、{酔|よ}へる{姿|すがた}は{百合|ゆり}の{花|はな}",
  "{上伊那|かみいな}ぼたん",
  "わたしが{恋人|こいびと}になれるわけないじゃん",
  "{久保|くぼ}さんは{僕|ぼく}を{許|ゆる}さない",
  "{正反対|せいはんたい}な{君|きみ}と{僕|ぼく}",
  "{魔法少女|まほうしょうじょ}まどか☆マギカ",
  "きみが{死|し}ぬまで{恋|こい}をしたい",
  "{負|ま}けイン",
  // ── 名探偵プリキュア！ ──
  "{森亜|もりあ}るるか",
  "{明智|あけち}あんな",
  "{小林|こばやし}みくる",
  // ── STEINS;GATE ──
  "{牧瀬|まきせ}{紅莉栖|くりす}",
  "{紅莉栖|くりす}",
  "{鈴羽|すずは}",
  "ルカ{子|こ}",
  // ── 超かぐや姫！ ──
  "{酒寄|さかより}{彩葉|いろは}",
  "{彩葉|いろは}",
  "{月見|るなみ}ヤチヨ",
  "{綾紬|あやつむぎ}{芦花|ろか}",
  "{芦花|ろか}",
  "{駒沢|こまざわ}{乃依|のい}",
  "{乃依|のい}",
  // ── わたなれ ──
  "{甘織|あまおり}れな{子|こ}",
  "れな{子|こ}",
  "{王塚|おうづか}{真唯|まい}",
  "{瀬名|せな}{紫陽花|あじさい}",
  "{紫陽花|あじさい}",
  "{琴|こと}{紗月|さつき}",
  "{小柳|こやなぎ}{香穂|かほ}",
  // ── 上伊那ぼたん ──
  "{砺波|となみ}いぶき",
  // ── ヤマノススメ ──
  "{雪村|ゆきむら}あおい",
  "{倉上|くらうえ}ひなた",
  "{青羽|あおば}ここな",
  // ── 久保さんは僕を許さない / 正反対な君と僕 / まどマギ ──
  "{久保|くぼ}{渚咲|なぎさ}",
  "{久保|くぼ}さん",
  "{鈴木|すずき}みゆ",
  "{鈴木|すずき}",
  "{佐倉|さくら}{杏子|きょうこ}",
  // ── ぼっち・ざ・ろっく！ ──
  "{結束|けっそく}バンド",
  "{喜多|きた}",
  "{虹夏|にじか}",
  "リョウ{虹|にじ}",
  "{後藤|ごとう}ひとり",
  "{喜多|きた}{郁代|いくよ}",
  "{山田|やまだ}リョウ",
  "{伊地知|いじち}{虹夏|にじか}",
  // ── Singers, games and VTubers ──
  "{ヰ世界情緒|いせかいじょうちょ}",
  "{花譜|かふ}",
  "{原神|げんしん}",
  "{星街|ほしまち}すいせい",
  "{儒烏風亭|じゅうふうてい}らでん",
];

type Part = string | [base: string, reading: string];

function parse(marked: string): { plain: string; parts: Part[] } {
  const parts: Part[] = [];
  let plain = "";
  let last = 0;
  for (const m of marked.matchAll(/\{([^|}]+)\|([^}]+)\}/g)) {
    if (m.index > last) parts.push(marked.slice(last, m.index));
    parts.push([m[1], m[2]]);
    plain += marked.slice(last, m.index) + m[1];
    last = m.index + m[0].length;
  }
  if (last < marked.length) parts.push(marked.slice(last));
  plain += marked.slice(last);
  return { plain, parts };
}

const ENTRIES = new Map(MARKED.map((m) => { const e = parse(m); return [e.plain, e.parts] as const; }));

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every entry, longest first, so the longest name that fits is the one that is read. */
const FIND = new RegExp([...ENTRIES.keys()].sort((a, b) => b.length - a.length).map(escape).join("|"), "g");

/**
 * A text with hiragana printed over the character names and work titles in it.
 * A text that has none comes back as it was.
 */
export function furi(text: string | undefined): ReactNode {
  if (!text) return text;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(FIND)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    for (const [i, part] of ENTRIES.get(m[0])!.entries()) {
      out.push(
        typeof part === "string" ? (
          <Fragment key={`${m.index}-${i}`}>{part}</Fragment>
        ) : (
          <ruby key={`${m.index}-${i}`}>
            {part[0]}
            <rp>(</rp>
            <rt>{part[1]}</rt>
            <rp>)</rp>
          </ruby>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}
