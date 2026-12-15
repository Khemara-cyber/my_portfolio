#!/usr/bin/env node
/**
 * npm run cv — render /cv to public/cv/Srun-Chankhemara-CV.pdf.
 *
 * 1. Uses the page at $CV_URL if set, else a dev server already running on
 *    :3000 (`npm run dev`), else starts its own `next dev` on :3123 and stops
 *    it afterwards. (Next allows one dev server per project.)
 * 2. Prints it to PDF in headless Chrome / Brave / Edge / Chromium through the
 *    DevTools protocol (no extra browser download). Set $CHROME_PATH to pick one.
 * 3. Refuses to save if the page shows a placeholder ("TODO", "___") or the
 *    PDF isn't exactly one page, then sets the PDF title and author.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";

const ROOT = process.cwd();
const OUT = join(ROOT, "public/cv/Srun-Chankhemara-CV.pdf");
const TITLE = "Srun Chankhemara – CV";
const AUTHOR = "Srun Chankhemara";
const DEV_PORT = 3123;
const CDP_PORT = 9333;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = async (msg) => {
  console.error(`\n✗ ${msg}`);
  await cleanup();
  process.exit(1);
};

const BROWSERS = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

let devServer = null;
let browser = null;
let profile = null;
/** Stop the browser (and our dev server), then remove the temporary profile. */
async function cleanup() {
  devServer?.kill();
  if (browser && browser.exitCode === null) {
    const exited = new Promise((r) => browser.once("exit", r));
    browser.kill();
    await Promise.race([exited, sleep(3000)]);
  }
  if (profile) {
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // A temp folder the OS clears anyway; never fail the run over it.
    }
  }
}
process.on("SIGINT", () => void fail("Interrupted."));

async function reachable(url) {
  try {
    return (await fetch(url)).ok;
  } catch {
    return false;
  }
}

async function waitFor(check, what, timeoutMs) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    const v = await check();
    if (v) return v;
    await sleep(400);
  }
  return fail(`Timed out waiting for ${what}.`);
}

// 1. The page
let url = process.env.CV_URL;
if (!url && (await reachable("http://localhost:3000/cv"))) url = "http://localhost:3000/cv";
if (url) {
  console.log(`Using ${url}`);
} else {
  url = `http://localhost:${DEV_PORT}/cv`;
  console.log(`Starting next dev on :${DEV_PORT}…`);
  let log = "";
  devServer = spawn("npx", ["next", "dev", "-p", String(DEV_PORT)], { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
  devServer.stdout.on("data", (d) => (log += d));
  devServer.stderr.on("data", (d) => (log += d));
  devServer.on("exit", (code) => {
    if (!code) return;
    devServer = null;
    const other = log.match(/Local:\s+(http:\/\/\S+)/g)?.pop()?.split(/\s+/).pop();
    void fail(
      `next dev could not start.${other && /Another next dev server/.test(log) ? ` A dev server is already running at ${other}; run: CV_URL=${other}/cv npm run cv` : `\n${log.trim()}`}`,
    );
  });
}
await waitFor(() => reachable(url), url, 120_000);

// 2. The browser
const exe = BROWSERS.find((p) => existsSync(p));
if (!exe) await fail("No Chrome, Brave, Edge or Chromium found. Set CHROME_PATH to one.");
profile = mkdtempSync(join(tmpdir(), "cv-pdf-"));
browser = spawn(exe, ["--headless=new", `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${profile}`, "--no-first-run", "about:blank"], {
  stdio: "ignore",
});
const target = await waitFor(async () => {
  try {
    const list = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json`)).json();
    return list.find((t) => t.type === "page");
  } catch {
    return null;
  }
}, "the browser", 20_000);

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
const events = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method && events.has(m.method)) events.get(m.method)();
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const i = ++id;
    pending.set(i, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

await send("Page.enable");
const loaded = new Promise((r) => events.set("Page.loadEventFired", r));
await send("Page.navigate", { url });
await loaded;
await evaluate("document.fonts.ready.then(() => true)");

// 3. Checks on the rendered page
const text = await evaluate(`document.querySelector(".cv-sheet")?.innerText ?? ""`);
if (!text) await fail(`No .cv-sheet on ${url}.`);
const leak = text.match(/TODO|_{3,}|\[TODO/);
if (leak) await fail(`The CV shows a placeholder ("${leak[0]}"). Fill it in or set it to null in src/content/cv.ts.`);
const overflow = await evaluate(`(() => { const s = document.querySelector(".cv-sheet"); return s.scrollHeight - s.clientHeight; })()`);
if (overflow > 1) await fail(`The CV is ${overflow}px longer than one A4 page. Shorten bullets in src/content/cv.ts (don't shrink the font).`);

const { data } = await send("Page.printToPDF", {
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: false,
  margin: { top: 0, bottom: 0, left: 0, right: 0 },
});

// 4. One page, metadata, save
const pdf = await PDFDocument.load(Buffer.from(data, "base64"), { updateMetadata: false });
if (pdf.getPageCount() !== 1) await fail(`The PDF has ${pdf.getPageCount()} pages; it must be exactly 1.`);
pdf.setTitle(TITLE, { showInWindowTitleBar: true });
pdf.setAuthor(AUTHOR);
pdf.setSubject("Curriculum vitae");
pdf.setCreator("npm run cv (portfolio /cv page)");
pdf.setProducer("Chromium print-to-PDF + pdf-lib");
pdf.setCreationDate(new Date());
pdf.setModificationDate(new Date());
writeFileSync(OUT, await pdf.save());

console.log(`✓ Saved ${OUT.replace(ROOT + "/", "")} (1 page, ${Math.round(statSync(OUT).size / 1024)} KB)`);
ws.close();
await cleanup();
process.exit(0);
