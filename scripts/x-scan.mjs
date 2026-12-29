#!/usr/bin/env node
/**
 * X scan: reads the recent public posts of every circle on the page and lists the ones that are
 * new since the last scan, so the page can be brought up to date.
 *
 * It never logs in to X and never calls X's API. The posts come from Yahoo!リアルタイム検索
 * (search.yahoo.co.jp/realtime), which indexes public posts: one search per account, "ID:<handle>".
 * Reposts are not in that index, and a few posts never reach it, so this is a best effort.
 *
 *   node scripts/x-scan.mjs scan                read every account, list what is new, move the bookmarks
 *   node scripts/x-scan.mjs images <post id>    download the pictures of a listed post, to look at them
 *   node scripts/x-scan.mjs check               check updates.ts, and that every new text has its Chinese
 *   node scripts/x-scan.mjs setup               in the project folder: create the job's own checkout
 *   node scripts/x-scan.mjs start               in the job checkout: take what is published, then scan
 *   node scripts/x-scan.mjs publish -m "<msg>"  in the job checkout: check, commit and push to main
 *
 * Files:
 *   scripts/x-scan.state.json   newest post already seen for each account (committed)
 *   src/data/scan.json          when the last scan ran; the page prints it (committed)
 *   public/scan.json            the same plus the number of updates, for pages already open (committed)
 *   .x-scan/report.md           what the last scan found, for whoever updates the data (not committed)
 *   .x-scan/posts.json          the same as data (not committed)
 *
 * The scheduled job works in its own checkout, .x-scan-job/ (a git worktree of this repository that
 * always starts from origin/main), so it never touches work in progress in the project folder and
 * never publishes somebody else's unpushed commit.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SELF = fileURLToPath(import.meta.url);
const STATE_FILE = join(ROOT, "scripts/x-scan.state.json");
const HEARTBEAT_FILE = join(ROOT, "src/data/scan.json");
/** Served as /scan.json: an open page fetches it to learn that newer data is live (src/lib/live.ts). */
const PUBLIC_FILE = join(ROOT, "public/scan.json");
const OUT_DIR = join(ROOT, ".x-scan");
const REPORT_FILE = join(OUT_DIR, "report.md");
const POSTS_FILE = join(OUT_DIR, "posts.json");
const RUN_FILE = join(OUT_DIR, "run.json");

/** Folder name of the job's own checkout, inside the project folder. */
const JOB_DIR = ".x-scan-job";
const IN_JOB_CHECKOUT = basename(ROOT) === JOB_DIR;

/** Accounts that are not a circle's own but post about its table. */
const ALSO_WATCH = [{ handle: "mikanuji", id: "yukiko", why: "みかん氏 made the book with 雪子 and shares the table" }];

/** The only files a scan run may change. Anything else stops `publish`. */
const HEARTBEAT_PATHS = ["src/data/scan.json", "scripts/x-scan.state.json", "public/scan.json"];
const DATA_PATHS = [
  "src/data/updates.ts",
  "src/data/circles.ts",
  "src/data/recommendations.ts",
  "src/data/event.ts",
  "src/data/route.ts",
  "src/i18n/zh-data.ts",
];
/** Data files whose texts the page prints in Chinese through src/i18n/zh-data.ts. */
const TRANSLATED_FILES = ["src/data/circles.ts", "src/data/recommendations.ts", "src/data/event.ts", "src/data/route.ts"];

const SEARCH = "https://search.yahoo.co.jp/realtime";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const PAGE = 40;
/** Pages of 40 read for one account before giving up on reaching the bookmark. */
const MAX_PAGES = 3;
/** An account seen for the first time is read back this far. */
const FIRST_LOOK_MS = 24 * 3600_000;
const JST_MS = 9 * 3600_000;
/** The scheduled job stops after this moment: the end of Day 3, the last day of Comic Market 109. */
const JOB_ENDS = "2027-01-01T00:00:00+09:00";

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function fail(message) {
  console.error(`x-scan: ${message}`);
  process.exit(1);
}

function readJson(file, fallback) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

// ── time ──────────────────────────────────────────────────────────────────────

const pad = (n) => String(n).padStart(2, "0");

/** "2026-12-30T11:42:05+09:00" */
function isoJst(ms) {
  const d = new Date(ms + JST_MS);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}+09:00`;
}

/** "12/30 11:42" */
function shortJst(ms) {
  const d = new Date(ms + JST_MS);
  return `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

/** X post ids carry their time, so a time can stand in for "the newest post seen". */
const X_EPOCH = 1288834974657n;
const idAt = (ms) => String((BigInt(Math.floor(ms)) - X_EPOCH) << 22n);
const newer = (a, b) => BigInt(a) > BigInt(b);

// ── who to read ───────────────────────────────────────────────────────────────

/** Every account on the page: my circles, the suggestions, and the extra accounts above. */
async function loadAccounts() {
  const list = [];
  try {
    const circles = await import(pathToFileURL(join(ROOT, "src/data/circles.ts")).href);
    const recs = await import(pathToFileURL(join(ROOT, "src/data/recommendations.ts")).href);
    for (const c of circles.CIRCLES) {
      list.push({ id: c.id, handle: c.handle, artist: c.artist, booth: c.boothLabel, list: "circle", note: c.status === "day2" ? "" : `status: ${c.status}` });
    }
    for (const r of recs.RECOMMENDATIONS) list.push({ id: r.id, handle: r.handle, artist: r.artist, booth: r.boothLabel, list: "suggestion", note: "" });
  } catch {
    // A Node that cannot load .ts files: read ids, names and handles straight from the text.
    for (const [file, kind] of [
      ["src/data/circles.ts", "circle"],
      ["src/data/recommendations.ts", "suggestion"],
    ]) {
      const text = readFileSync(join(ROOT, file), "utf8");
      for (const m of text.matchAll(/\bid: "([^"]+)",\s*artist: "([^"]+)",\s*handle: "([^"]+)"/g)) {
        list.push({ id: m[1], handle: m[3], artist: m[2], booth: "", list: kind, note: "" });
      }
    }
  }
  if (list.length === 0) fail("no accounts found in src/data");
  for (const extra of ALSO_WATCH) {
    const host = list.find((a) => a.id === extra.id);
    if (host) list.push({ ...host, handle: extra.handle, note: extra.why });
  }
  // One request per account, even if two entries name it.
  const seen = new Set();
  return list.filter((a) => {
    const key = a.handle.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ── reading one account ───────────────────────────────────────────────────────

async function fetchPage(handle, olderThan) {
  const query = new URLSearchParams({ p: `ID:${handle}`, rkf: "3", results: String(PAGE) });
  if (olderThan) query.set("oldestTweetId", olderThan);
  const url = `${SEARCH}/api/v1/pagination?${query}`;
  const headers = {
    "user-agent": UA,
    "accept-language": "ja,en;q=0.8",
    accept: "application/json, text/plain, */*",
    referer: `${SEARCH}/search?${new URLSearchParams({ p: `ID:${handle}`, ei: "UTF-8" })}`,
  };
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await sleep(4000 * attempt);
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(25_000) });
      if (!res.ok) {
        lastError = new Error(`HTTP ${res.status}`);
        continue;
      }
      const body = await res.json();
      if (!body || !body.timeline || !Array.isArray(body.timeline.entry)) {
        lastError = new Error("unexpected answer");
        continue;
      }
      return body.timeline.entry;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error("no answer");
}

/** Links as written out in full, pictures' own short links removed. */
function cleanText(entry) {
  let text = String(entry.displayTextBody ?? entry.displayText ?? "");
  for (const m of entry.media ?? []) {
    if (m?.item?.url) text = text.split(m.item.url).join("");
  }
  for (const u of entry.urls ?? []) {
    if (u?.url && u?.expandedUrl) text = text.split(u.url).join(u.expandedUrl);
  }
  return text.replace(/[ \t]+/g, " ").trim();
}

function toPost(entry, account) {
  const ms = Number(entry.createdAt) * 1000;
  const replyUsers = (entry.replyMentions ?? []).map(String);
  const self = account.handle.toLowerCase();
  let type = "post";
  if (entry.inReplyTo) type = replyUsers.length === 0 || replyUsers.every((u) => u.toLowerCase() === self) ? "thread" : "reply";
  const q = entry.quotedTweet;
  return {
    id: String(entry.id),
    circle: account.id,
    handle: entry.screenName ?? account.handle,
    at: isoJst(ms),
    when: shortJst(ms),
    type,
    replyTo: entry.inReplyTo ? { post: String(entry.inReplyTo), users: replyUsers } : null,
    text: cleanText(entry),
    quoted: q && q.id ? { handle: q.screenName ?? "", url: `https://x.com/${q.screenName ?? "i"}/status/${q.id}`, text: cleanText(q) } : null,
    images: (entry.media ?? []).map((m) => m?.item?.mediaUrl).filter(Boolean),
    url: `https://x.com/${entry.screenName ?? account.handle}/status/${entry.id}`,
  };
}

/** Posts of one account that are newer than `since`, oldest first. */
async function readAccount(account, since) {
  const self = account.handle.toLowerCase();
  const fresh = [];
  let olderThan;
  let indexed = 0;
  let name = "";
  let cut = false;
  for (let page = 0; page < MAX_PAGES; page++) {
    const entries = await fetchPage(account.handle, olderThan);
    const own = entries.filter((e) => String(e.screenName ?? "").toLowerCase() === self && e.id);
    indexed += own.length;
    if (page === 0 && own[0]?.name) name = String(own[0].name);
    const hits = own.filter((e) => newer(e.id, since));
    fresh.push(...hits.map((e) => toPost(e, account)));
    // Reached the bookmark, or the end of what the index holds.
    if (hits.length < own.length || entries.length < PAGE) break;
    if (page === MAX_PAGES - 1) {
      cut = true;
      break;
    }
    olderThan = String(entries[entries.length - 1].id);
    await sleep(500);
  }
  fresh.sort((a, b) => (newer(a.id, b.id) ? 1 : -1));
  return { posts: fresh, indexed, name, cut };
}

// ── scan ──────────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--since") out.since = argv[++i];
    else if (a === "--only") out.only = argv[++i];
    else if (a === "--dry") out.dry = true;
    else if (a === "-m" || a === "--message") out.message = argv[++i];
    else out._.push(a);
  }
  return out;
}

function describe(account) {
  const kind = account.list === "circle" ? "my circle" : "suggestion";
  return `${account.id} — ${account.artist} · ${account.booth || "?"} · @${account.handle} · ${kind}${account.note ? ` · ${account.note}` : ""}`;
}

function renderReport({ now, accounts, results, failed, quiet, renamed, cutShort }) {
  const withNews = results.filter((r) => r.posts.length > 0);
  const total = withNews.reduce((n, r) => n + r.posts.length, 0);
  const lines = [];
  lines.push(`# X scan · ${shortJst(now)} JST`);
  lines.push("");
  lines.push(`${accounts.length - failed.length} of ${accounts.length} accounts read. ${total === 0 ? "NO NEW POSTS." : `${total} new post${total === 1 ? "" : "s"} from ${withNews.length} account${withNews.length === 1 ? "" : "s"}.`}`);
  if (failed.length) lines.push(`Could not be read this time (they are tried again next run): ${failed.map((f) => `@${f.handle} (${f.error})`).join(", ")}`);
  if (renamed.length) {
    lines.push("");
    lines.push("## Display names that changed");
    lines.push("Artists often put a booth change or 完売 in their name.");
    for (const r of renamed) lines.push(`- ${describe(r.account)}: 「${r.from}」 → 「${r.to}」`);
  }
  for (const r of withNews) {
    lines.push("");
    lines.push(`## ${describe(r.account)}`);
    r.posts.forEach((p, i) => {
      const kind = p.type === "reply" ? `reply to ${p.replyTo.users.map((u) => `@${u}`).join(" ") || "someone"}` : p.type === "thread" ? "follow-up in their own thread" : "post";
      lines.push(`[${i + 1}] ${p.when} JST (${p.at}) · ${kind} · ${p.url}`);
      lines.push(`    ${p.text || "(no text)"}`);
      if (p.quoted) lines.push(`    quoting @${p.quoted.handle}: ${p.quoted.text} (${p.quoted.url})`);
      if (p.images.length) lines.push(`    ${p.images.length} picture${p.images.length === 1 ? "" : "s"}: node scripts/x-scan.mjs images ${p.id}`);
    });
    if (cutShort.includes(r.account.handle)) lines.push(`(More than ${PAGE * MAX_PAGES} new posts: the oldest ones are not listed. Open https://x.com/${r.account.handle} if they matter.)`);
  }
  if (quiet.length) {
    lines.push("");
    lines.push(`No posts in the index at all for: ${quiet.map((a) => `@${a.handle}`).join(", ")}. Their news cannot be seen this way.`);
  }
  lines.push("");
  return lines.join("\n");
}

async function scan(args) {
  const now = Date.now();
  const all = await loadAccounts();
  const only = args.only ? new Set(args.only.split(",").map((h) => h.trim().toLowerCase())) : null;
  const accounts = only ? all.filter((a) => only.has(a.handle.toLowerCase())) : all;
  if (accounts.length === 0) fail("no account matches --only");

  const state = readJson(STATE_FILE, {});
  state.since ??= {};
  state.names ??= {};
  let firstLook = now - FIRST_LOOK_MS;
  if (args.since) {
    firstLook = new Date(args.since).getTime();
    if (Number.isNaN(firstLook)) fail(`--since: cannot read "${args.since}" as a time`);
  }

  const results = [];
  const failed = [];
  const quiet = [];
  const renamed = [];
  const cutShort = [];
  for (const account of accounts) {
    const since = args.since ? idAt(firstLook) : (state.since[account.handle] ?? idAt(firstLook));
    try {
      const { posts, indexed, name, cut } = await readAccount(account, since);
      results.push({ account, posts });
      if (indexed === 0) quiet.push(account);
      if (cut) cutShort.push(account.handle);
      state.since[account.handle] = posts.length ? posts[posts.length - 1].id : since;
      if (name) {
        const before = state.names[account.handle];
        if (before && before !== name) renamed.push({ account, from: before, to: name });
        state.names[account.handle] = name;
      }
      process.stderr.write(posts.length ? `+${posts.length} ` : ". ");
    } catch (err) {
      failed.push({ handle: account.handle, error: String(err?.message ?? err).slice(0, 60) });
      results.push({ account, posts: [] });
      process.stderr.write("x ");
    }
    await sleep(350 + Math.floor(Math.random() * 300));
  }
  process.stderr.write("\n");

  // Forget accounts that left the page, so the file does not grow for ever.
  if (!only) {
    const live = new Set(all.map((a) => a.handle));
    for (const key of Object.keys(state.since)) if (!live.has(key)) delete state.since[key];
    for (const key of Object.keys(state.names)) if (!live.has(key)) delete state.names[key];
  }

  const report = renderReport({ now, accounts, results, failed, quiet, renamed, cutShort });
  const posts = results.flatMap((r) => r.posts);
  const mostlyRead = failed.length * 2 < accounts.length;

  if (!args.dry) {
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(REPORT_FILE, report);
    writeJson(POSTS_FILE, { scannedAt: isoJst(now), posts, renamed: renamed.map((r) => ({ circle: r.account.id, handle: r.account.handle, from: r.from, to: r.to })) });
    writeJson(STATE_FILE, { since: sortKeys(state.since), names: sortKeys(state.names) });
    // The page says when the accounts were last read. A scan that reached almost nothing does not count.
    if (mostlyRead && !only) writeJson(HEARTBEAT_FILE, { checkedAt: isoJst(now), accounts: accounts.length, unread: failed.map((f) => f.handle) });
  }
  console.log(report);
  if (!mostlyRead) fail(`only ${accounts.length - failed.length} of ${accounts.length} accounts could be read: the scan did not count. Nothing to publish; try again next run.`);
}

function sortKeys(map) {
  return Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.toLowerCase().localeCompare(b.toLowerCase())));
}

// ── pictures ──────────────────────────────────────────────────────────────────

async function images(args) {
  const id = args._[0];
  if (!id) fail("usage: node scripts/x-scan.mjs images <post id>");
  const found = readJson(POSTS_FILE, { posts: [] }).posts.find((p) => p.id === id);
  if (!found) fail(`post ${id} is not in the last scan (.x-scan/posts.json)`);
  if (found.images.length === 0) {
    console.log("That post has no pictures.");
    return;
  }
  const dir = join(OUT_DIR, "images");
  mkdirSync(dir, { recursive: true });
  for (const [i, url] of found.images.entries()) {
    const res = await fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(30_000) });
    if (!res.ok) {
      console.log(`picture ${i + 1}: HTTP ${res.status}`);
      continue;
    }
    const type = res.headers.get("content-type") ?? "";
    const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("gif") ? "gif" : "jpg";
    const file = join(dir, `${id}-${i + 1}.${ext}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(file);
  }
}

// ── checking what was written ─────────────────────────────────────────────────

const KINDS = ["soldout", "low", "change", "result", "info"];

/** Things the type checker cannot see in src/data/updates.ts: unknown ids, odd times, a post listed twice. */
/** Every text in a data file's exports that the page looks up in the Chinese table. */
function textsOf(module, verbatim) {
  const out = new Set();
  const walk = (value) => {
    if (typeof value === "string") out.add(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && Object.getPrototypeOf(value) === Object.prototype) {
      for (const [key, inner] of Object.entries(value)) if (!verbatim.has(key)) walk(inner);
    }
  };
  Object.values(module).forEach(walk);
  return out;
}

/**
 * Texts added to the data since origin/main that read as English and have no Chinese yet.
 * The page is Chinese first: a sentence without an entry in zh-data.ts would show in English.
 */
async function untranslated() {
  const load = (file) => import(pathToFileURL(file).href);
  const { makeTranslator, VERBATIM_KEYS } = await load(join(ROOT, "src/i18n/translate.ts"));
  const { ZH_DATA, ZH_RULES } = await load(join(ROOT, "src/i18n/zh-data.ts"));
  const zh = makeTranslator(ZH_DATA, ZH_RULES);
  const baseDir = join(OUT_DIR, "base");
  mkdirSync(baseDir, { recursive: true });
  const missing = [];
  for (const file of TRANSLATED_FILES) {
    const now = textsOf(await load(join(ROOT, file)), VERBATIM_KEYS);
    let before = new Set();
    const copy = join(baseDir, `${basename(file, ".ts")}-${process.pid}.ts`);
    try {
      writeFileSync(copy, execFileSync("git", ["show", `origin/main:${file}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
      before = textsOf(await load(copy), VERBATIM_KEYS);
    } catch {
      // Not on origin/main yet: every text in the file counts as new.
    }
    rmSync(copy, { force: true });
    for (const text of now) {
      if (before.has(text)) continue;
      // Two English words in a row make a sentence or a label; a title, a name or a price does not.
      if (!/[A-Za-z]{3,}[ ,.:;—-]+[A-Za-z]{2,}/.test(text)) continue;
      if (zh.text(text) === text) missing.push(`${file}: ${text}`);
    }
  }
  return missing;
}

async function check() {
  let updates;
  let known;
  try {
    const load = (file) => import(pathToFileURL(join(ROOT, file)).href);
    updates = (await load("src/data/updates.ts")).UPDATES;
    const circles = (await load("src/data/circles.ts")).CIRCLES;
    const recs = (await load("src/data/recommendations.ts")).RECOMMENDATIONS;
    known = new Set([...circles.map((c) => c.id), ...recs.map((r) => r.id)]);
  } catch (err) {
    fail(`the data files do not load: ${String(err?.message ?? err).slice(0, 300)}`);
  }
  const problems = [];
  const keys = new Set();
  const soon = Date.now() + 10 * 60_000;
  updates.forEach((u, i) => {
    const where = `updates.ts, entry ${i + 1} (${u?.id ?? "no id"})`;
    if (!known.has(u.id)) problems.push(`${where}: "${u.id}" is not a circle id or a suggestion id`);
    const ms = Date.parse(u.at);
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?\+09:00$/.test(String(u.at)) || Number.isNaN(ms)) problems.push(`${where}: "at" must look like 2026-12-30T11:42:00+09:00`);
    else if (ms > soon) problems.push(`${where}: "at" is in the future`);
    if (!KINDS.includes(u.kind)) problems.push(`${where}: kind must be one of ${KINDS.join(", ")}`);
    if (!u.text || !String(u.text.zh ?? "").trim() || !String(u.text.en ?? "").trim()) problems.push(`${where}: text needs both zh and en`);
    if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(String(u.url))) problems.push(`${where}: url must be the post's own address, https://x.com/<handle>/status/<id>`);
    const key = `${u.id}|${u.url}|${u.kind}`;
    if (keys.has(key)) problems.push(`${where}: the same post is listed twice with the same kind`);
    keys.add(key);
  });
  if (problems.length) fail(`src/data/updates.ts needs fixing:\n  ${problems.join("\n  ")}`);
  const missing = await untranslated();
  if (missing.length) {
    fail(`these new texts have no Chinese yet. Add each to src/i18n/zh-data.ts, with the English text exactly as the key:\n  ${missing.join("\n  ")}`);
  }
  console.log(`updates.ts: ${updates.length} entr${updates.length === 1 ? "y" : "ies"}, all well-formed. Every new text has its Chinese.`);
}

// ── the job's own checkout ────────────────────────────────────────────────────

function git(argv, options = {}) {
  return execFileSync("git", argv, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...options }).trim();
}

function run(command, argv, cwd = ROOT) {
  const done = spawnSync(command, argv, { cwd, stdio: "inherit" });
  return done.status === 0;
}

/** Installs the packages when package-lock.json is not the one they were installed from. */
function ensurePackages(dir) {
  const lock = createHash("sha1").update(readFileSync(join(dir, "package-lock.json"))).digest("hex");
  const stamp = join(dir, "node_modules", ".x-scan-lock");
  if (existsSync(stamp) && readFileSync(stamp, "utf8") === lock) return;
  console.log("Installing packages for the job checkout (npm ci)…");
  if (!run("npm", ["ci", "--no-audit", "--no-fund"], dir)) fail("npm ci failed");
  writeFileSync(stamp, lock);
}

function setup() {
  if (IN_JOB_CHECKOUT) fail("setup is run from the project folder, not from the job checkout");
  const dir = join(ROOT, JOB_DIR);
  if (!existsSync(join(dir, ".git"))) {
    git(["fetch", "origin", "main"]);
    git(["worktree", "prune"]);
    git(["worktree", "add", "--detach", dir, "origin/main"]);
    console.log(`Created ${dir} from origin/main.`);
  }
  ensurePackages(dir);
  console.log(`Job checkout ready: ${dir}`);
}

function requireJobCheckout(command) {
  if (!IN_JOB_CHECKOUT) {
    fail(`"${command}" only runs in the job checkout (${JOB_DIR}/), because it discards local changes and pushes to main. From the project folder: node scripts/x-scan.mjs setup, then cd ${JOB_DIR}.`);
  }
}

function start(argv) {
  requireJobCheckout("start");
  if (Date.now() >= Date.parse(JOB_ENDS)) {
    console.log(`THE EVENT IS OVER (${JOB_ENDS} has passed). Nothing was scanned: pause this scheduled task.`);
    process.exit(3);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const running = readJson(RUN_FILE, null);
  if (running && Date.now() - new Date(running.startedAt).getTime() < 20 * 60_000) {
    fail(`another run started at ${running.startedAt} and has not published yet. Leave it alone and end this run.`);
  }
  writeJson(RUN_FILE, { startedAt: isoJst(Date.now()) });
  // Always begin from what is live: an earlier run that died half-way leaves nothing behind.
  git(["fetch", "origin", "main"]);
  git(["checkout", "--force", "--detach", "origin/main"]);
  ensurePackages(ROOT);
  // The checkout may have brought a newer version of this file: run that one.
  const done = spawnSync(process.execPath, [SELF, "scan", ...argv], { cwd: ROOT, stdio: "inherit" });
  process.exit(done.status ?? 1);
}

/** Writes the copy of the heartbeat that open pages fetch: the last scan, and how many updates exist. */
async function writePublicHeartbeat() {
  const beat = readJson(HEARTBEAT_FILE, null);
  if (!beat) return;
  let updates = [];
  try {
    updates = (await import(pathToFileURL(join(ROOT, "src/data/updates.ts")).href)).UPDATES;
  } catch {
    // check() says what is wrong with a file that does not load.
  }
  const latest = updates.map((u) => Date.parse(u.at)).filter((ms) => !Number.isNaN(ms)).sort((a, b) => b - a)[0];
  writeJson(PUBLIC_FILE, {
    checkedAt: beat.checkedAt,
    accounts: beat.accounts,
    unread: (beat.unread ?? []).length,
    updates: updates.length,
    latest: latest === undefined ? null : isoJst(latest),
  });
}

function changedPaths() {
  // -z keeps the two status columns intact (a leading space matters) and never quotes a path.
  const entries = execFileSync("git", ["status", "--porcelain", "--untracked-files=all", "-z"], { cwd: ROOT, encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
  const paths = [];
  for (let i = 0; i < entries.length; i++) {
    paths.push(entries[i].slice(3));
    // A rename or copy is followed by the path it came from.
    if (/^[RC]/.test(entries[i])) paths.push(entries[++i]);
  }
  return paths;
}

async function publish(args) {
  requireJobCheckout("publish");
  const message = args.message;
  if (!message) fail('publish needs a commit message: -m "…"');
  await writePublicHeartbeat();
  const changed = changedPaths();
  if (changed.length === 0) {
    console.log("Nothing changed: nothing to publish.");
    rmSync(RUN_FILE, { force: true });
    return;
  }
  const allowed = new Set([...HEARTBEAT_PATHS, ...DATA_PATHS]);
  const stray = changed.filter((p) => !allowed.has(p));
  if (stray.length) fail(`these files are not the scan's to change — put them back (git checkout -- <file>, or delete a new file), then publish again:\n  ${stray.join("\n  ")}`);

  const dataChanged = changed.some((p) => DATA_PATHS.includes(p));
  const checks = () => run("npm", ["run", "typecheck"]) && run("npm", ["run", "lint"]) && run("npm", ["run", "build"]);
  if (dataChanged) {
    await check();
    if (!checks()) fail("the checks failed, so nothing was published. Fix the data files and publish again.");
  }

  git(["add", "--", ...changed]);
  git(["commit", "-m", message]);
  for (let attempt = 1; ; attempt++) {
    try {
      git(["push", "origin", "HEAD:main"]);
      break;
    } catch (err) {
      if (attempt >= 3) fail(`push failed three times: ${String(err.stderr ?? err.message).trim().slice(-300)}`);
      // Somebody else pushed in the meantime: put this commit on top of theirs and check again.
      console.log("origin/main moved; rebasing onto it…");
      git(["fetch", "origin", "main"]);
      try {
        git(["rebase", "origin/main"]);
      } catch {
        try {
          git(["rebase", "--abort"]);
        } catch {
          /* nothing to abort */
        }
        fail("the new commit conflicts with what was pushed meanwhile. Nothing was published; the next run starts again from origin/main.");
      }
      if (dataChanged && !checks()) fail("the checks failed after rebasing, so nothing was published.");
    }
  }
  rmSync(RUN_FILE, { force: true });
  console.log(`Published ${git(["rev-parse", "--short", "HEAD"])} to origin/main: ${message.split("\n")[0]}`);
}

// ── main ──────────────────────────────────────────────────────────────────────

const [command, ...rest] = process.argv.slice(2);
const args = parseArgs(rest);
if (command === "scan") await scan(args);
else if (command === "images") await images(args);
else if (command === "check") await check();
else if (command === "setup") setup();
else if (command === "start") start(rest);
else if (command === "publish") await publish(args);
else fail("usage: node scripts/x-scan.mjs scan | images <post id> | check | setup | start | publish -m <message>");
