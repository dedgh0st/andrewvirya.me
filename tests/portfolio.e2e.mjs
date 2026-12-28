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
