# C109 Day 2 — my circle list

A personal planner for **Comic Market 109, Day 2 (Wed 30 Dec 2026, 10:30–16:00, Tokyo Big Sight)**.
It is not a catalogue of the whole event — it only tracks the circles on my own list, plus a guide to running my own table.

The page opens in **Chinese (简体中文)**. The button at the top right switches to English, and the choice is remembered in the browser.

## What is on the page

| Tab | What it shows |
| --- | --- |
| **Circles** | One card per circle: booth, what they sell with prices and limits, 色紙 handling, warnings, お品書き images, and links to the source posts. Entry times and every lottery deadline sit in a timeline at the top. Circles that turned out not to be at a Day 2 table are listed separately with the reason. |
| **Route** | A suggested visiting order, built to hold every 色紙 lottery ticket before its cut-off: numbered stops in six legs, what to do at each table, an estimated wait, the lottery result times, and what the order gives up. Check a stop off and the next one is highlighted. The order, the clock times and the waits are estimates, not something an artist published. |
| **色紙** | For every circle that brings 色紙: whether it is first-come, a lottery for the right to buy, or a free lottery; the price; the steps; the clock times; and the X post each rule came from. Each circle's 色紙 photos are shown with, under every photo, the character drawn on it, the work that character is from, and a mark for whose word the name is: the artist's, fans' replies, or my own identification. A lottery held online instead of at the table is listed separately. |
| **Map** | A schematic of 東1 / 東2 / 東3 / 東7 / 西2 with one box per table. 東7 also marks my own table, K-32a. My circles are highlighted and carry their stop number from the Route tab; tap a number (or its coloured table) and that circle's pictures, price list and 色紙 rules open right under the map. Zoom with the mouse wheel or **+** / **−** to read table numbers, drag to move. "Show on map" on any card jumps straight to that table. |
| **Similar** | Other Day 2 circles drawing the same series, mostly in the islands I am already walking through. "Add" pins one on the map. |
| **My table** (出摊) | How to run my own table, 東7 K-32a, as a circle participant: where the table is (two drawings), a packing list to tick off, the day by the clock, getting in, setting up, サークル受付 and which goods need a sample, what may not be sold, selling (with a Japanese phrase card), closing and shipping, and where to get help. Every line is marked either **Official** (it repeats the committee's documents) or **My advice**. |

Stars, check marks, memos, added suggestions, packing-list ticks and the language are stored in the browser (`localStorage`), so they stay on the device they were made on.

## Where the data lives

| File | Contents |
| --- | --- |
| `src/data/circles.ts` | The circles on my list: booth, items, 色紙 rules, notes, image ids, source posts |
| `src/data/shikishi-photos.ts` | The 色紙 each circle has shown: one entry per photo, with the characters on it, the work they are from, and who named them |
| `src/data/route.ts` | The visiting order: legs, stops, estimated waits, result times |
| `src/data/recommendations.ts` | Suggested similar circles |
| `src/data/event.ts` | Hours, entry times, official links |
| `src/data/exhibitor.ts` | The exhibitor guide, written in both languages side by side |
| `src/lib/halls.ts` | Hall layout generator (islands, wall tables, numbering) used by the map |
| `src/i18n/en.ts`, `src/i18n/zh.ts` | Every label, button and heading of the page, in English and in Chinese |
| `src/i18n/zh-data.ts` | The Chinese for the circle, 色紙 photo, route, suggestion and event data, keyed by the English text |

To change something on the day (a sold-out item, a new lottery time), edit the entry in `src/data/circles.ts` and push — Vercel redeploys on every push to `main`.

### The two languages

The circle, route, suggestion and event data are written once, in English. `src/i18n/zh-data.ts` holds the Chinese for each of those sentences, looked up by the exact English text, so a sentence that is new or reworded shows in English on the Chinese page until its entry is added or updated there. Japanese names, titles and quoted wording are left as they are in both languages. A new label or heading goes into both `src/i18n/en.ts` and `src/i18n/zh.ts`; the type checker reports a key that is missing from the Chinese file.

## Sources and accuracy

- Booths, items, prices and 色紙 rules were read from each artist's own X posts on 28–29 Dec 2026. Every card links to the posts it was built from. Artists change details on the day; the linked post is the authority.
- お品書き images and 色紙 photos are loaded directly from X and belong to their artists.
- A character name under a 色紙 photo is only as sure as its mark. "Named by the artist" repeats the artist's post. "Named in fans' replies" means the artist named nobody and the name is what people replying to the post call that 色紙. "My own identification" means nobody named it and I compared the picture with the official character art, so it can be wrong.
- The map is a redrawn schematic. Table layout and numbering follow the official Comic Market 109 circle-space map published by the Comic Market Committee, cross-checked against the unofficial イベここマップ. It is **not** an official map — follow the signs in the hall.
- The **My table** guide follows what the Comic Market Committee had published by 29 Dec 2026: コミケットアピール109 and its venue sheets, the サークル受付 page, the 東7 layout sheet, and the committee's guide for first-time circles, all linked at the bottom of that tab. Lines marked "My advice", the arrival times and which half of the table is "a" are my own estimates. The papers mailed with the pass and the staff on the day are the authority.
- This is a fan-made personal page with no connection to the Comic Market Committee or to any circle listed.

## Updates from X

A scheduled job reads the public X posts of every circle on my list every 30 minutes and puts what changed on the page. The suggested booths of the Similar tab are not read: only the booths I am going to get news.

- **On the page.** The Circles tab opens with "New from the circles' X": one row per piece of news, newest first, each linked to its post. A booth with news carries an "Updated" mark with the time on its card, its route stop and the map. The mark stays coloured until you open that circle (remembered per browser), and the other tabs show a one-line banner while anything is unread. Items reported sold out or running low are tagged in the price lists. The 色紙 tab shows each circle's news as well. A page that stays open asks every few minutes, and whenever you come back to it, whether more updates have been published since it was loaded, and shows a "tap to reload" bar when they have.
- **What counts as news.** A post that changes what to buy, when or where: sold out, running low, a new or dropped item, a price, a limit, 色紙 rules, a lottery result, a table or a time. Thanks, small talk and reposted menus are left out.
- **How it works.** `scripts/x-scan.mjs` lists each account's new posts through Yahoo!リアルタイム検索, so it needs no X login and never calls X's API. Claude reads the list, adds entries to `src/data/updates.ts` in Chinese and English, corrects the card in `src/data/circles.ts` when a fact changed, and pushes to `main`, which redeploys the site. `src/data/scan.json` records when the accounts were last read, and the page says so when that is more than 80 minutes ago. `public/scan.json` is the copy that open pages fetch. `scripts/x-scan.state.json` remembers the last post seen per account.
- **Limits.** The summaries are written by an AI and nobody checks them before they go live, so the linked post is the authority. Yahoo's index trails X by a few minutes and does not carry reposts. Pictures are opened only when a post's text points at them. The job is a scheduled task of the Claude desktop app: it runs only while that app is open and the computer is awake and online.

```bash
node scripts/x-scan.mjs setup   # create the job's own checkout in .x-scan-job/
npm run scan -- --dry           # list new posts without moving the bookmarks
npm run scan:check              # check that src/data/updates.ts is well-formed
```

The job works in `.x-scan-job/`, a git worktree that it resets to `origin/main` at the start of every run, so it never touches work in progress in this folder. Because it pushes to `main` every 30 minutes, pull before you push: `git pull --rebase --autostash`.

## Run it locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run typecheck`.

Built with Next.js (App Router), React, Tailwind CSS v4 and lucide-react. The page is fully static — no API routes, no environment variables.

## Deploy on Vercel

1. In Vercel choose **Add New → Project** and import this repository.
2. Keep the detected **Next.js** preset and the default build settings.
3. Deploy. Later pushes to `main` redeploy automatically.
