import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/node_modules/playwright-core");

const outDir = path.resolve("out");
const shotsDir = "/workspace/humanoidcomic-shots";
fs.mkdirSync(shotsDir, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let filePath = path.join(outDir, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const consoleErrors = [];
const failedRequests = [];

const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.route("**/abacus.jasoncameron.dev/**", (route) =>
  route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ value: 1 }) })
);

const page = await context.newPage();
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(err.message));
page.on("response", (resp) => {
  if (resp.status() >= 400 && !resp.url().includes("abacus")) {
    failedRequests.push(`${resp.status()} ${resp.url()}`);
  }
});

await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

// Desktop Hero screenshot
await page.screenshot({ path: path.join(shotsDir, "desktop-hero.png") });

// Scroll through the whole page to trigger lazy images
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 100));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(700);

// Check all images loaded
const imgStats = await page.evaluate(() => {
  const imgs = Array.from(document.querySelectorAll("img"));
  const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
  return { total: imgs.length, broken };
});

// Test Reader keyboard navigation + Dev Mode toggle
await page.locator("#reader").scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
const beforeTitle = await page.locator("#reader h2").textContent();
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(200);
const afterRightTitle = await page.locator("#reader h2").textContent();
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(200);
const afterLeftTitle = await page.locator("#reader h2").textContent();

// Toggle Dev Mode ON
await page.getByRole("button", { name: /Dev Mode/i }).click();
await page.waitForTimeout(250);
const devModeVisible = await page.locator("#reader").textContent();
await page.screenshot({ path: path.join(shotsDir, "desktop-reader-devmode.png") });

// Check mobile widths: 320, 375, 414 for horizontal overflow
const overflowResults = {};
for (const width of [320, 375, 414]) {
  await page.setViewportSize({ width, height: 812 });
  await page.waitForTimeout(250);
  const ov = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  }));
  overflowResults[width] = ov;
  if (width === 375) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(shotsDir, "mobile-375.png") });
  }
}

// Check subpages load cleanly
const subpages = {};
for (const p of ["/press/", "/license/", "/accessibility/", "/feed.xml", "/sitemap.xml", "/robots.txt"]) {
  const r = await page.request.get(baseUrl + p);
  subpages[p] = r.status();
}

await browser.close();
server.close();

console.log(JSON.stringify({
  imgStats,
  readerNav: { beforeTitle, afterRightTitle, afterLeftTitle, devModeActive: devModeVisible?.includes("DEV MODE //") },
  overflowResults,
  subpages,
  consoleErrors,
  failedRequests,
}, null, 2));
