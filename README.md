# C109 Day 2 — my circle list

A personal planner for **Comic Market 109, Day 2 (Wed 30 Dec 2026, 10:30–16:00, Tokyo Big Sight)**.
It is not a catalogue of the whole event — it only tracks the circles on my own list.

## What is on the page

| Tab | What it shows |
| --- | --- |
| **Circles** | One card per circle: booth, what they sell with prices and limits, 色紙 handling, warnings, お品書き images, and links to the source posts. Entry times and every lottery deadline sit in a timeline at the top. Circles that turned out not to be at a Day 2 table are listed separately with the reason. |
| **Route** | A suggested visiting order, built to hold every 色紙 lottery ticket before its cut-off: numbered stops in six legs, what to do at each table, an estimated wait, the lottery result times, and what the order gives up. Check a stop off and the next one is highlighted. The order, the clock times and the waits are estimates, not something an artist published. |
| **色紙** | For every circle that brings 色紙: whether it is first-come, a lottery for the right to buy, or a free lottery; the price; the steps; the clock times; and the X post each rule came from. A lottery held online instead of at the table is listed separately. |
| **Map** | A schematic of 東1 / 東2 / 東3 / 西2 with one box per table. My circles are highlighted and carry their stop number from the Route tab; tap a number (or its coloured table) and that circle's pictures, price list and 色紙 rules open right under the map. Zoom with the mouse wheel or **+** / **−** to read table numbers, drag to move. "Show on map" on any card jumps straight to that table. |
| **Similar** | Other Day 2 circles drawing the same series, mostly in the islands I am already walking through. "Add" pins one on the map. |

Stars, check marks, memos and added suggestions are stored in the browser (`localStorage`), so they stay on the device they were made on.

## Where the data lives

| File | Contents |
| --- | --- |
| `src/data/circles.ts` | The circles on my list: booth, items, 色紙 rules, notes, image ids, source posts |
| `src/data/route.ts` | The visiting order: legs, stops, estimated waits, result times |
| `src/data/recommendations.ts` | Suggested similar circles |
| `src/data/event.ts` | Hours, entry times, official links |
| `src/lib/halls.ts` | Hall layout generator (islands, wall tables, numbering) used by the map |

To change something on the day (a sold-out item, a new lottery time), edit the entry in `src/data/circles.ts` and push — Vercel redeploys on every push to `main`.

## Sources and accuracy

- Booths, items, prices and 色紙 rules were read from each artist's own X posts on 28–29 Dec 2026. Every card links to the posts it was built from. Artists change details on the day; the linked post is the authority.
- お品書き images are loaded directly from X and belong to their artists.
- The map is a redrawn schematic. Table layout and numbering follow the official Comic Market 109 circle-space map published by the Comic Market Committee, cross-checked against the unofficial イベここマップ. It is **not** an official map — follow the signs in the hall.
- This is a fan-made personal page with no connection to the Comic Market Committee or to any circle listed.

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
