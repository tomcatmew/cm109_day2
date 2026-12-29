export type HallId = "E1" | "E2" | "E3" | "E7" | "W2";

export const HALL_NAME: Record<HallId, string> = {
  E1: "東1",
  E2: "東2",
  E3: "東3",
  E7: "東7",
  W2: "西2",
};

export const HALL_ORDER: HallId[] = ["E1", "E2", "E3", "E7", "W2"];

/** One circle space: hall + block letter + table number + which half of the table. */
export interface Booth {
  hall: HallId;
  block: string;
  num: number;
  ab: "a" | "b" | "ab";
}

export interface Link {
  label: string;
  url: string;
}

export type ItemKind = "new" | "set" | "old" | "goods" | "free" | "consign";

export interface Item {
  kind: ItemKind;
  name: string;
  price?: string;
  detail?: string;
  /** Purchase limit or stock note stated by the artist. */
  limit?: string;
  /** Set when the artist posts that it is gone ("soldout") or nearly gone ("low"). */
  stock?: "soldout" | "low";
}

/** How a 色紙 reaches you. */
export type ShikishiMode =
  | "lottery-buy" // win a lottery, then pay
  | "lottery-free" // win a lottery, get it free
  | "first-come" // sold in order of arrival
  | "auction" // silent auction: bids are written down, and the best one buys it
  | "tba"; // artist has not said how

/** A character drawn on a 色紙, and the work they come from. */
export interface ShikishiFigure {
  /** Which one in the photo, when it shows several: "top left". */
  spot?: string;
  /** The character's name as the work writes it. */
  name: string;
  /** The work's title as it is written in Japan. */
  from: string;
  /** What kind of work that is, and from when: "TV anime, 2026". */
  medium: string;
}

/** Whose word it is that a 色紙 shows these characters. */
export type NamedBy =
  | "artist" // the artist's own post names them
  | "replies" // fans name them in replies to the artist's post; the artist does not
  | "look"; // nobody names them: matched by eye against the official character art

/** One photo of an artist's 色紙, and who is on it. */
export interface ShikishiPhoto {
  /** X media id, as in MenuImage. */
  id: string;
  /** Width ÷ height of the photo. */
  ratio?: number;
  /** How many 色紙 the photo shows, when it is more than one. Such a photo is printed larger. */
  count?: number;
  /** Which 色紙 this is in the artist's line-up: "Lottery · large", "No. 3". */
  caption: string;
  who: ShikishiFigure[];
  namedBy: NamedBy;
  /** What else to know about this one: which day, which is which, how sure the names are. */
  note?: string;
  /** True when it cannot be had on Day 2: sold on another day, or for display only. */
  away?: boolean;
  /** The post the photo is from. */
  url: string;
}

/** The 色紙 one circle has shown so far. */
export interface ShikishiShown {
  /** One entry per photo. Empty when the circle has shown none. */
  photos: ShikishiPhoto[];
  /** What the photos do not cover: 色紙 still being drawn, another day's, or none shown at all. */
  note?: string;
}

export interface Shikishi {
  mode: ShikishiMode;
  /** Held online (replies on X, a web shop) instead of at the table: nothing to queue for at the venue. */
  online?: boolean;
  /**
   * Handed out on another day of the event, at another table: "Day 3 · 東7 S29ab".
   * Nothing to get at the Day 2 table, so the 色紙 page lists it apart.
   */
  otherDay?: string;
  /** One-line answer to "how do I get one?" */
  headline: string;
  price?: string;
  steps: string[];
  /** Clock times that matter, e.g. "14:00 results". */
  times?: { at: string; what: string }[];
  sources: Link[];
}

export type Status =
  | "day2" // confirmed on Day 2
  | "day3" // not on Day 2 (other day only)
  | "online" // moved off-site / may not sell at the venue
  | "unconfirmed"; // no C109 info found

export interface MenuImage {
  /** X media id: the part after pbs.twimg.com/media/. */
  id: string;
  caption: string;
  /** Width ÷ height of the picture, so a card can reserve the right space before it loads. */
  ratio?: number;
}

export interface Circle {
  id: string;
  artist: string;
  handle: string;
  circle?: string;
  status: Status;
  statusNote?: string;
  booth?: Booth;
  /** Printed exactly the way the artist writes it. */
  boothLabel: string;
  otherDays?: string;
  tags: string[];
  /** The user's own note from the request. */
  myNote?: string;
  summary: string;
  items: Item[];
  shikishi?: Shikishi;
  /** Limits, sell-out warnings, deadlines. */
  alerts: string[];
  notes: string[];
  /** pbs.twimg.com media ids, menu first. */
  images: MenuImage[];
  sources: Link[];
}

/** What a stop on the route does for the 色紙 hunt. */
export type RouteGoal =
  | "ticket" // pick up a lottery ticket (抽選券)
  | "draw" // draw a lot at the table
  | "first-come" // buy a 色紙 while there are any
  | "ask"; // method not announced: ask at the table

export interface RouteVisit {
  /** Circle id from circles.ts. */
  id: string;
  /** What to do at the table. */
  todo: string;
  /** X followers and post bookmarks the wait was guessed from, as read on 29 Dec. */
  followers: string;
  bookmarks: number;
}

export interface RouteStop {
  /** One circle, or two when they share a table. */
  visits: RouteVisit[];
  goal?: RouteGoal;
  /** Estimated queue at the time this route reaches the table. */
  wait: string;
}

export interface RouteLeg {
  id: string;
  title: string;
  /** Planned clock window. */
  window: string;
  tips: string[];
  stops: RouteStop[];
}

/** A lottery result or deadline to look out for while walking the route. */
export interface RouteCheck {
  /** Clock time, "13:00". */
  at: string;
  /** How to print the time when it is not exact, e.g. "13:00+". */
  label?: string;
  /** "result": something to act on from this time. "deadline": too late after it. */
  kind: "result" | "deadline";
  /** For a result: the pay-by or collect-by time, after which it is too late. */
  until?: string;
  /** Circle id from circles.ts. */
  id: string;
  /** Where the news appears. */
  where: string;
  todo: string;
}

export interface Recommendation {
  id: string;
  artist: string;
  handle: string;
  circle?: string;
  booth: Booth;
  boothLabel: string;
  group: string;
  what: string;
  why: string;
  shikishi?: string;
  source: Link;
}

/** What kind of news a post is. The first three change what can be bought. */
export type UpdateKind =
  | "soldout" // something is sold out, or a hand-out has ended
  | "low" // something is running low
  | "change" // what is sold changed: an item, a price, a limit, the 色紙 rules, the table, a time
  | "result" // a lottery result is out
  | "info"; // other news worth knowing before you queue

/** One piece of news a circle posted on X after its card was written. */
export interface Update {
  /** Circle id from circles.ts, or suggestion id from recommendations.ts. */
  id: string;
  /** When the artist posted it: ISO time with the +09:00 offset. */
  at: string;
  kind: UpdateKind;
  /** What the post says, in one or two sentences, in each language of the page. */
  text: { zh: string; en: string };
  /** The post it comes from. */
  url: string;
}
