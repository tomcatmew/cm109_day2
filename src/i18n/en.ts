/**
 * Every piece of interface text, in English.
 * `zh.ts` holds the same keys in Chinese; the type below makes a missing one a compile error.
 * Texts that belong to a circle, a suggestion or the route are data, not interface: see `zh-data.ts`.
 */
export const en = {
  meta: {
    title: "C109 Day 2 — my circle list",
  },
  nav: {
    label: "Sections",
    circles: "Circles",
    route: "Route",
    shikishi: "色紙",
    map: "Map",
    similar: "Similar",
    exhibit: "My table",
  },
  header: {
    brand: "C109 Day 2",
    sub: (date: string, circles: number) => `${date} · ${circles} circles`,
    theme: "Toggle dark mode",
    /** The language button names the language it switches to, in that language. */
    langButton: "中文",
    langLabel: "切换到中文",
  },
  footer: {
    disclaimer:
      "A personal planner, not an official Comic Market page. Booths, prices and 色紙 rules were read from each artist's own X posts on 28–29 Dec 2026 and can change — the linked post is always the authority. お品書き images are loaded from X and belong to their artists.",
    saved: "Stars, check marks, 色紙 bookmarks and memos are saved in this browser only.",
    reset: "Reset my checklist",
    resetConfirm: "Clear all stars, check marks, 色紙 bookmarks, memos and added suggestions on this device?",
  },
  common: {
    details: "Details",
    map: "Map",
    post: "Post",
    next: "next",
    close: "Close",
    online: "online",
    onlineBadge: "Online",
    source: "Source:",
    yourNote: (note: string) => `Your note: ${note}`,
    why: "Why: ",
    /** The word on its own, as in "色紙 · Lottery → buy". */
    shikishi: "色紙",
    shikishiLabel: "色紙: ",
  },
  buttons: {
    starOn: "Remove star",
    starOff: "Star as must-buy",
    starOnTitle: "Starred as must-buy",
    doneOn: "Mark as not done",
    doneOff: "Mark as done",
    doneOnTitle: "Done",
    bookmarkOn: "Remove 色紙 bookmark",
    bookmarkOff: "Bookmark this 色紙 booth",
    bookmarkOnTitle: "色紙 booth bookmarked",
  },
  /** Printed the way the artists' own menus label things. */
  kind: {
    new: "新刊",
    set: "セット",
    old: "既刊",
    goods: "グッズ",
    free: "特典",
    consign: "委託",
  },
  shikishiMode: {
    "lottery-buy": "Lottery → buy",
    "lottery-free": "Free lottery",
    "first-come": "First-come sale",
    auction: "Silent auction",
    tba: "Method not announced",
  },
  status: {
    day2: "Day 2",
    day3: "Day 3 only",
    online: "Online instead",
    unconfirmed: "No booth found",
  },
  /** How a tag is printed. Tags stay in Japanese here: they are what the artists write. */
  tag: (tag: string) => tag,
  spot: {
    wallTop: "Wall table on the top (outer) wall of the map",
    wallBottom: "Wall table on the bottom wall of the map",
    wallLeft: "Wall table on the left wall of the map",
    wallRight: "Wall table on the right wall of the map",
    island: (block: string, side: "left" | "right", where: "top" | "bottom" | "upper" | "lower") =>
      `Island ${block}, ${side} column, ${
        { top: "near the top end", bottom: "near the bottom end", upper: "upper middle", lower: "lower middle" }[where]
      } (as drawn on the map)`,
  },
  circles: {
    heading: (date: string) => `My circle list for ${date}`,
    statCircles: "circles on Day 2",
    statShikishi: "bring 色紙",
    statDone: "done",
    times: "Times that matter",
    limited: "Limited by the artist",
    byHall: "— by hall",
    search: "Search artist, book, tag…",
    searchLabel: "Search circles",
    all: (n: number) => `All ${n}`,
    starred: "★ Starred",
    hideDone: "Hide done",
    none: "No circle matches these filters.",
    otherHeading: "Not available on Day 2",
    otherIntro: "Three of the links you sent do not lead to a Day 2 table. Here is what I found for each.",
    opensIn: (left: string) => `Doors open in ${left}`,
    openNow: (left: string) => `Open now — closes in ${left}`,
    finished: "Day 2 has finished",
    duration: (d: number, h: number, m: number) => (d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${m}m` : `${m}m`),
    openMenu: (artist: string) => `Open ${artist}'s お品書き image`,
  },
  detail: {
    bring: "What they bring",
    goodToKnow: "Good to know",
    memo: "My memo",
    memoPlaceholder: "What to buy, how many, budget…",
    memoLabel: "My memo for this circle",
    sources: "Source posts",
    showOnMap: "Show on map",
    dialog: (artist: string) => `${artist} details`,
    openImage: (caption: string) => `Open image: ${caption}`,
  },
  shikishi: {
    heading: "色紙 — how each artist hands them out",
    intro: (atTable: number, online: number) =>
      `${atTable} of your Day 2 circles bring hand-drawn 色紙${
        online > 0 ? `, and ${online} more ${online === 1 ? "artist sells" : "artists sell"} them through an online lottery instead` : ""
      }. The rules below are taken from each artist's own post, which is linked under every entry. Artists change details on the day, so glance at their X before you queue.`,
    fromOpening: "from 10:30",
    noTime: "time not stated",
    freeGift: "free gift",
    noPrice: "price not announced",
    help: {
      "first-come": "Sold in order of arrival. Nothing to wait for — the only risk is being late.",
      "lottery-buy": "You win the right to buy, then pay. A purchase is needed to enter.",
      "lottery-free": "Buy a book, get a ticket, and winners receive the 色紙 as a gift.",
      auction: "You write down what you would pay, and the highest offer usually buys it. Being early does not help.",
      tba: "The artist has not said how these will be handed out.",
    },
    onlineHeading: "Online — not at the venue",
    onlineIntro: "Nothing to queue for. You enter on X and the winners buy online, so on the day only the deadlines matter.",
    otherDayHeading: "Another day — not on Day 2",
    otherDayIntro:
      "These 色紙 are handed out on another day of Comic Market 109, at the table named here. The artist's Day 2 table does not have them, so there is nothing to queue for on Day 2.",
    recHeading: "Also mentioning 色紙 — suggested circles",
    recIntro: "These nearby 超かぐや姫！ circles bring 色紙 too. None has posted full rules, so ask at the table. The 色紙 they have shown are pictured.",
    /** Next to a bookmark icon, under the intro. */
    bookmarkHelp: (n: number) =>
      `Tap the bookmark on a 色紙 you mean to go for, and its table gets a flag on the map${n > 0 ? ` (${n} bookmarked).` : "."}`,
    /** Over one artist's 色紙 photos. */
    photosHeading: "The 色紙 shown so far",
    photosLegend:
      "Under each photo: who is drawn on it, and the work they come from. The mark says whose word the name is.",
    /** Whose word a character's name is. Short: printed under every photo. */
    namedBy: {
      artist: "Named by the artist",
      replies: "Named in fans' replies",
      look: "My own identification",
    },
    /** What each mark means, for the key at the top of the page. */
    namedByHelp: {
      artist: "the artist's post names the character",
      replies: "the artist does not, but fans replying to the post do",
      look: "nobody does: I compared the picture with the official character art",
    },
  },
  recs: {
    heading: "Similar circles on Day 2",
    /** The intro sentence, split around the bold name of the button. */
    introBefore: (n: number) =>
      `${n} circles that draw the same series as your list — most sit in the islands you are already walking through. Each one links to its own announcement. Tap `,
    add: "Add",
    introAfter: (added: number) => ` to pin one on your map${added > 0 ? ` (${added} added so far).` : "."}`,
    added: "Added ✓",
    picked:
      "How these were picked: I searched public posts for C109 Day 2 announcements about the series on your list (超かぐや姫！, 名探偵プリキュア！ / キュアアルカナ, 上伊那ぼたん, さよならララ and animator books) and kept circles whose post states a Day 2 space. I read the post text, not every menu image.",
  },
  booth: {
    panel: (artist: string) => `${artist}: details`,
    suggested: "Suggested",
    remove: "Remove from my map",
    keep: "Keep on my map",
    closeDetails: "Close details",
    suggestionNote: "This is a suggestion, so only its announcement text was read. The price list and menu picture are on the linked post.",
  },
  lightbox: {
    openFullLabel: "Open the full image in a new tab",
    openFull: "Open the full image",
    prev: "Previous image",
    next: "Next image",
    image: (n: number, caption: string) => `Image ${n}: ${caption}`,
  },
  map: {
    overview: " overview",
    allRecs: "Show all suggestions",
    fit: "Fit the whole map",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    mine: "My circles",
    suggested: "Suggested",
    done: "Done",
    uncertain: "Uncertain",
    bookmark: "色紙 bookmarked",
    myTable: "My table",
    myTableOpen: "Open the guide",
    helpEast: "東3 · 東2 · 東1 stand side by side in this order, with the outer shutter wall at the top and the Galleria (entrances) at the bottom. ",
    helpWest: "西2 wraps around the Atrium (lower left on this drawing). The 「き」 island is not used on Day 2. Each box is one table (a and b share it). ",
    helpHall: "Outer shutter wall at the top, Galleria side at the bottom. Each box is one table (a and b share it). ",
    helpE7: "東7 is at the far end of the ガレリア, past 東3. The way in is at the bottom left of this drawing, and the slanted wall is on the right. Each box is one table (a and b share it). ",
    help: "The numbers on my circles are their stops on the Route tab. Tap a number or a coloured table and what that circle sells opens under the map. Zoom with the mouse wheel or + and − (table numbers appear as you zoom in), and drag the map to move it.",
    helpOpenHall: " Open one hall with the buttons above the map.",
    count: (n: number) => `${n} circles`,
    empty: "Nothing marked in this hall.",
    outerWall: "▲ 外周シャッター側 · outer wall",
    galleria: "▼ ガレリア側 · Galleria / entrances",
    label: (halls: string) => `Hall map: ${halls}`,
  },
  route: {
    heading: "Route — 色紙 tickets first",
    progress: "Progress",
    stopsDone: "stops done",
    ticketStopsDone: "抽選券 stops done",
    nextStop: "Next stop",
    allDone: "Every stop is checked off.",
    results: "Result times",
    leg: (n: number) => `Leg ${n}`,
    legLabel: (n: number, title: string) => `Leg ${n}: ${title}`,
    stop: (no: number, done: boolean) => (done ? `Stop ${no}, done` : `Stop ${no}`),
    reach: (followers: string, bookmarks: number) => `${followers} followers · ${bookmarks} bookmarks`,
    wait: (time: string) => `Wait ${time}`,
    goal: {
      ticket: "抽選券",
      draw: "Draw at the table",
      "first-come": "色紙 · first-come",
      ask: "色紙 · ask how",
    },
    check: {
      next: "next",
      now: "now",
      passed: "passed",
    },
    otherTickets: "With another ticket",
    givesUp: "What this order gives up",
    unknown: "Not known",
    cash: "Cash for wins",
  },
  exhibit: {
    kicker: "Circle participant · Day 2",
    heading: (space: string) => `Running my table: ${space}`,
    jump: "Jump to",
    now: "now",
    rule: "Official",
    tip: "My advice",
    legend: "“Official” items repeat the Comic Market Committee's own documents. “My advice” items are suggestions, not rules.",
    ticked: (done: number, all: number) => `${done} / ${all} packed`,
    clearTicks: "Clear ticks",
    clearConfirm: "Clear every tick on this packing list?",
    needsSample: "Needs a sample (見本誌)",
    noSample: "No sample — show it at the サークル窓口",
    mapLabel: "Schematic of 東7 with island K and table K-32 marked",
    mapNote: "Not to scale. Redrawn from the committee's 東7 layout for finding the table; follow the signs in the hall.",
    entrance: "Way in · from ガレリア (東1–3)",
    far: "Far wall",
    say: "Say",
    means: "Means",
    readOn: "Sources (read on 29 Dec 2026)",
  },
  /** What the circles posted on X after their cards were written (src/data/updates.ts). */
  news: {
    heading: "New from the circles' X",
    /** What kind of news a post is. */
    kind: {
      soldout: "Sold out",
      low: "Running low",
      change: "Change",
      result: "Lottery result",
      info: "News",
    },
    /** On one line of a price list. */
    stock: {
      soldout: "Sold out",
      low: "Few left",
    },
    /** On a card: when its newest update was posted. */
    updated: (time: string) => `Updated ${time}`,
    unread: (n: number) => `${n} new`,
    newTag: "NEW",
    empty: "Nothing new since the cards were written.",
    checked: (time: string, accounts: number) => `${accounts} accounts read at ${time} · every 30 min`,
    notRead: (n: number) => `${n} could not be read`,
    stale: (time: string) => `The scan last ran at ${time} and may have stopped. Look at the circles' X yourself.`,
    ago: (minutes: number) =>
      minutes < 1 ? "just now" : minutes < 60 ? `${minutes} min ago` : minutes < 1440 ? `${Math.floor(minutes / 60)} h ago` : `${Math.floor(minutes / 1440)} d ago`,
    markAll: "Mark all read",
    showAll: (n: number) => `Show all ${n}`,
    showFewer: "Show fewer",
    more: (n: number) => `+${n} more`,
    how: "An automatic scan reads each circle's public posts every 30 minutes, and Claude writes these summaries and corrects the cards. Nobody checks them first, so the linked post is the authority. Times are Japan time.",
    filter: (n: number) => `Updated ${n}`,
    bar: (n: number) => `${n} new update${n === 1 ? "" : "s"} from the circles`,
    /** On a page that has been open while more updates were published. */
    reload: (n: number) => `${n} more update${n === 1 ? "" : "s"} published since you opened this page — tap to reload`,
    show: "Show",
    suggestion: "Suggested",
    legend: "Unread update",
  },
};

export type Messages = typeof en;
