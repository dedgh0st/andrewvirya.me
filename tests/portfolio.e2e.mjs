import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";

// Run against a running site with pnpm test:e2e. Uses the installed Chrome.
const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
let browser;
before(async () => {
  browser = await chromium.launch({ channel: "chrome" });
});
after(async () => browser?.close());

async function open(t, path) {
  const page = await browser.newPage({
    baseURL,
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  const response = await page.goto(path, { waitUntil: "domcontentloaded" });
  assert.equal(response.status(), 200);
  return page;
}

test("section headings keep the root marker and icons stay decorative", async (t) => {
  const page = await open(t, "/");
  for (const section of ["writing", "tools", "ctf", "certifications"]) {
    const marker = page.locator(`#${section} h2 > span[aria-hidden="true"]`);
    assert.equal(await marker.textContent(), "#");
    assert.ok(await marker.isVisible());
  }
  const kira = page.locator("#tools h3").filter({ hasText: "Kira" });
  assert.equal(await kira.locator("span").innerText(), "under development");
  assert.equal(await kira.locator("svg, img").count(), 0);
  const icons = page.locator(".roles svg, #tools svg.directory-icon");
  assert.equal(await icons.count(), 5);
  assert.ok(
    await icons.evaluateAll((nodes) =>
      nodes.every((icon) => icon.getAttribute("aria-hidden") === "true"),
    ),
  );
});

test("motion follows the OS setting and keyboard access works without it", async (t) => {
  const page = await open(t, "/");
  const prompt = page.locator(".prompt");
  const animations = () =>
    prompt.evaluate((el) => [
      getComputedStyle(el.querySelector(".prompt-command")).animationName,
      getComputedStyle(el, "::after").animationName,
    ]);
  assert.equal(await prompt.innerText(), "dedgh0st:~$ whoami");
  assert.deepEqual(await animations(), ["none", "none"]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.ok((await animations()).every((name) => name !== "none"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.deepEqual(await animations(), ["none", "none"]);

  const certificate = page.locator("#certifications details").first();
  const summary = certificate.locator("summary");
  const link = certificate.getByRole("link", { name: "View certificate" });
  await summary.press("Enter");
  assert.ok(await link.isVisible());
  await page.keyboard.press("Tab");
  assert.ok(await link.evaluate((el) => el === document.activeElement));
  await summary.press("Space");
  assert.ok(await link.isHidden());
});

test("profile and tools open in the same tab, with one link per tool", async (t) => {
  const page = await open(t, "/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByText("/whoami").click();
  await page.waitForURL("**/who-am-i");
  await nav.getByText("/tools").click();
  await page.waitForURL("**/#tools");
  await page.locator("#tools").waitFor();
  assert.deepEqual(
    await page
      .locator("#tools a[href^='/']")
      .evaluateAll((links) => links.map((link) => link.pathname)),
    ["/social-cards", "/password-tools"],
  );
  await page.getByRole("link", { name: "Social Card Generator" }).click();
  await page.waitForURL("**/social-cards");
  await page.locator("#preview canvas").waitFor();
});

test("the old profile URL redirects and the sitemap contains the public tools", async (t) => {
  const page = await open(t, "/about");
  assert.equal(new URL(page.url()).pathname, "/who-am-i");
  const response = await page.request.get("/sitemap.xml");
  assert.equal(response.status(), 200);
  const paths = Array.from(
    (await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  for (const path of ["/who-am-i", "/social-cards", "/password-tools"])
    assert.ok(paths.includes(path), path);
  assert.ok(!paths.includes("/about"));
});

test("lab briefings link forward and back", async (t) => {
  const first = "/labs/clickjacking/clickjacking-poc";
  const page = await open(t, first);
  const nav = page.getByRole("navigation", { name: "More labs" });
  await nav.getByRole("link", { name: /Next lab/ }).click();
  await page.waitForURL(
    (url) =>
      url.pathname !== first &&
      url.pathname.startsWith("/labs/") &&
      !url.pathname.endsWith("/demo"),
  );
  await nav.getByRole("link", { name: /Previous lab/ }).click();
  await page.waitForURL(`**${first}`);
});

test("password generator deep link works and switching tabs updates the URL", async (t) => {
  const page = await open(t, "/password-tools?tab=generate");
  await page.getByRole("button", { name: /^Generate password$/i }).click();
  assert.equal(
    await page.locator("#pass-gen-output").evaluate((el) => el.value.length),
    20,
  );
  await page.getByRole("tab", { name: "Check" }).click();
  await page.waitForURL("**/password-tools");
  await page.getByRole("tab", { name: "Generate" }).click();
  await page.waitForURL("**/password-tools?tab=generate");
  await page.reload({ waitUntil: "domcontentloaded" });
  assert.equal(await page.locator("#pass-gen-output").inputValue(), "");
});

async function sendImage(target, action) {
  await target.evaluate(async (el, action) => {
    const image = document.createElement("canvas");
    const blob = await new Promise((resolve) => image.toBlob(resolve));
    const data = new DataTransfer();
    data.items.add(new File([blob], "cover.png", { type: blob.type }));
    const options = { bubbles: true, cancelable: true };
    if (action === "paste") {
      el.dispatchEvent(
        new ClipboardEvent("paste", { ...options, clipboardData: data }),
      );
    } else {
      for (const type of ["dragover", "drop"])
        el.dispatchEvent(
          new DragEvent(type, { ...options, dataTransfer: data }),
        );
    }
  }, action);
}

test("pasting and dropping covers works, only style choices persist", async (t) => {
  const page = await open(t, "/social-cards");
  const button = (name) =>
    page.getByRole("button", { name, exact: typeof name === "string" });
  await page.waitForFunction(() =>
    localStorage.getItem("social-cards:preferences"),
  );
  await sendImage(page.locator("#link"), "paste");
  await button("Replace cover").waitFor();
  await button("Remove cover").click();
  await button("Upload cover").waitFor();
  await sendImage(page.locator("#preview canvas"), "drop");
  await button("Replace cover").waitFor();
  await page.locator("#title").fill("Private draft");
  const choices = [/^Story/, "Modern", "Ink"];
  for (const name of choices) await button(name).click();
  await page.waitForFunction(
    () =>
      JSON.parse(localStorage.getItem("social-cards:preferences"))?.theme ===
      "Ink",
  );
  assert.deepEqual(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("social-cards:preferences")),
    ),
    { format: "Story", typeface: "Modern", theme: "Ink" },
  );
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#preview canvas[height='1920']").waitFor();
  for (const name of choices)
    assert.equal(await button(name).getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#title").inputValue(), "");
  await button("Upload cover").waitFor();
});

test("Mono navigation jumps to homepage sections and keeps theme on internal pages", async (t) => {
  const page = await open(t, "/");
  const combo = page.getByRole("combobox");
  await page.getByRole("button", { name: "Quick navigation" }).click();
  await combo.fill("writing");
  await combo.press("Enter");
  await page.waitForURL("**/#writing");
  await page.waitForFunction(
    () =>
      Math.abs(document.querySelector("#writing").getBoundingClientRect().top) <
      30,
  );
  await page.waitForSelector('nav a[href="/#writing"][aria-current="page"]', {
    state: "attached",
  });
  await page.keyboard.press("Control+k");
  await combo.fill("password");
  await combo.press("ArrowDown");
  await combo.press("Enter");
  await page.waitForURL("**/password-tools?tab=generate");
  await page.locator("#pass-gen-output").waitFor();
  const theme = page.getByRole("button", { name: "Switch to light mode" });
  await theme.click();
  await page.waitForSelector("html.light");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByText("/whoami")
    .click();
  await page.waitForURL("**/who-am-i");
  await page.waitForSelector("html.light");
  assert.ok(
    await page
      .locator("h1")
      .evaluate((el) => getComputedStyle(el).fontFamily.includes("Mono")),
  );
});

test("media links stay usable even when Medium is offline", async (t) => {
  const page = await open(t, "/");
  const feed = page.locator("#writing");
  assert.equal(
    await feed
      .getByRole("link", { name: "Medium", exact: true })
      .first()
      .getAttribute("href"),
    "https://medium.com/@dedgh0st",
  );
  const links = await feed.locator("a.post").evaluateAll((els) =>
    els.map((a) => ({
      url: a.href,
      date: a.querySelector("time")?.dateTime,
      title: a.querySelector("h3")?.textContent,
    })),
  );
  assert.ok(links.length <= 3);
  assert.equal(new Set(links.map((a) => a.url)).size, links.length);
  for (const { url, date, title } of links) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(Number.isFinite(Date.parse(date)));
    assert.ok(title);
  }
});

const writeups = [
  { slug: "hotel-booking", findings: 3, shots: 5 },
  { slug: "corporate-access", findings: 2, shots: 2 },
  { slug: "university-xss", findings: 1, shots: 2 },
];

async function checkLayout(page) {
  for (const width of [320, 390, 768, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${page.url()} overflows at ${width}px`,
    );
  }
}

test("writeups index opens separate articles and preserves old links", async (t) => {
  const page = await open(t, "/writeups");
  assert.equal(await page.locator("main article").count(), writeups.length);
  assert.equal(await page.locator("main figure").count(), 0);
  await checkLayout(page);
  const sitemap = await (await page.request.get("/sitemap.xml")).text();
  for (const { slug } of writeups) {
    const href = `/writeups/${slug}`;
    assert.ok(sitemap.includes(href));
    const link = page.locator(`main a[href="${href}"]`);
    await link.locator("img").evaluate((img) => img.decode());
    await link.click();
    await page.waitForURL(`**${href}`);
    await page.getByRole("link", { name: "All writeups" }).click();
    await page.waitForURL("**/writeups");
  }
  await page.goto("/writeups#corporate-access");
  await page.waitForURL("**/writeups/corporate-access");
  await page.getByRole("link", { name: /Next writeup/ }).click();
  await page.waitForURL("**/writeups/university-xss");
});

for (const { slug, findings, shots } of writeups) {
  test(`writeup ${slug} has a methodology and enlarges only redacted images`, async (t) => {
    const page = await open(t, `/writeups/${slug}`);
    assert.equal(
      await page.locator('.site-nav a[aria-current="page"]').innerText(),
      "/writeups",
    );
    assert.equal(await page.locator("main article").count(), 1);
    const method = page.getByRole("region", { name: "Methodology" });
    assert.equal(await method.getByRole("listitem").count(), 3);
    assert.equal(
      await page.locator("article section:has(> div > figure)").count(),
      findings,
    );
    await checkLayout(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("link", { name: "Findings", exact: true }).click();
    await page.waitForURL("**#findings");
    const buttons = page.getByRole("button", { name: /^Enlarge evidence/ });
    assert.equal(await buttons.count(), shots);
    for (const button of await buttons.all()) {
      await button.scrollIntoViewIfNeeded();
      const thumb = button.locator("img");
      await thumb.evaluate((img) => img.decode());
      const thumbnailSrc = await thumb.getAttribute("src");
      await button.click();
      const viewer = page.getByRole("dialog");
      await viewer.waitFor();
      const full = viewer.locator("img");
      await full.evaluate((img) => img.decode());
      assert.equal(await full.getAttribute("src"), thumbnailSrc);
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "hidden" });
    }
  });
}

test("quick navigation opens a writeup and copy link skips the section hash", async (t) => {
  const page = await open(t, "/writeups");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.getByRole("button", { name: "Quick navigation" }).click();
  const search = page.getByRole("combobox");
  await search.fill("university");
  await search.press("Enter");
  await page.waitForURL("**/writeups/university-xss");
  await page.getByRole("button", { name: "Switch to dark mode" }).waitFor();
  await page.getByRole("link", { name: "Retest plan", exact: true }).click();
  await page.waitForURL("**#retest");
  // Keep browser tests from writing to the system clipboard.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(value) {
          window.copiedLink = value;
        },
      },
    });
  });
  await page.getByRole("button", { name: "Copy link" }).click();
  await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
  assert.equal(
    await page.evaluate(() => window.copiedLink),
    new URL("/writeups/university-xss", baseURL).href,
  );
});

test("writeups use IDR and defer integrations until needed", async (t) => {
  const page = await open(t, "/writeups");
  const hotel = page.getByRole("link", {
    name: /hotel booking marked paid for IDR 1/,
  });
  await hotel.waitFor();
  const tags = page.locator('script[src*="googletagmanager.com/gtm.js"]');
  const calendar = page.locator('script[src*="app.cal.com/embed"]');
  assert.equal(await calendar.count(), 0);
  assert.equal(await tags.count(), 0);
  await page.keyboard.press("Tab");
  await tags.waitFor({ state: "attached" });
  await hotel.click();
  await page.waitForURL("**/writeups/hotel-booking");
  await page.waitForFunction(() => document.title.includes("IDR 1"));
  assert.match(await page.title(), /IDR 1/);
  assert.doesNotMatch(await page.locator("main").innerText(), /Rp\s*1/);
  assert.equal(await calendar.count(), 0);
  await page.getByRole("link", { name: "~/home" }).click();
  await calendar.waitFor({ state: "attached" });
});

test("homepage previews the latest writeups immediately before media", async (t) => {
  const page = await open(t, "/");
  const section = page.locator("#latest-writeups");
  assert.equal(await page.locator("#latest-writeups + #writing").count(), 1);
  const entries = section.locator("article a");
  assert.deepEqual(
    await entries.evaluateAll((links) => links.map((a) => a.pathname)),
    writeups.slice(0, 3).map(({ slug }) => `/writeups/${slug}`),
  );
  await checkLayout(page);
  await section.getByRole("link", { name: "View all" }).click();
  await page.waitForURL("**/writeups");
});

test("labs and writeups share covers and motion preferences", async (t) => {
  const page = await open(t, "/labs");
  for (const path of ["/labs", "/writeups"]) {
    if (path !== "/labs") await page.goto(path);
    const cards = page.locator("main article a");
    assert.equal(await cards.count(), 3);
    await checkLayout(page);
    for (const cover of await cards.locator("img").all())
      await cover.evaluate((img) => img.decode());
    const cursor = () =>
      page
        .locator("main h1")
        .evaluate((el) => getComputedStyle(el, "::after").animationName);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert.notEqual(await cursor(), "none");
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await cursor(), "none");
    const nav = page.locator(".site-nav");
    const other = nav.getByText("/whoami");
    await other.hover();
    assert.notEqual(
      await other.evaluate((el) => getComputedStyle(el).color),
      await nav
        .locator("[aria-current]")
        .evaluate((el) => getComputedStyle(el).color),
    );
  }
});
