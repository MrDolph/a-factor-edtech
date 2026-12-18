const fs = require("fs");
const path = require("path");
const root = process.env.AFACTOR_QA_MODULES;
if (!root)
  throw Error(
    "Set AFACTOR_QA_MODULES to the temporary QA node_modules directory",
  );
const { chromium } = require(path.join(root, "playwright"));
const AxeBuilder = require(path.join(root, "@axe-core/playwright")).default;
(async () => {
  fs.mkdirSync("qa-results", { recursive: true });
  const browser = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultNavigationTimeout(90000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const results = [];
  const base = process.env.AFACTOR_QA_URL || "http://127.0.0.1:3100";
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.screenshot({
      path: "qa-results/home-" + width + ".png",
      fullPage: true,
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.push({
      test: "home layout " + width,
      overflow,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({
          html: n.html,
          summary: n.failureSummary,
        })),
      })),
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  const menu = page.locator("#menu-toggle");
  await menu.click();
  if ((await menu.getAttribute("aria-expanded")) !== "true")
    throw Error("Menu did not expand");
  await page.keyboard.press("Escape");
  if ((await menu.getAttribute("aria-expanded")) !== "false")
    throw Error("Escape did not close menu");
  await menu.click();
  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await page.waitForURL("**/services");
  if (
    (await page
      .getByRole("button", { name: /Menu/ })
      .getAttribute("aria-expanded")) !== "false"
  )
    throw Error("Navigation did not close menu");
  results.push({
    test: "mobile menu expand, escape and route close",
    passed: true,
  });
  for (const route of [
    "/products",
    "/services",
    "/portfolio",
    "/research",
    "/about",
    "/contact",
    "/docs",
    "/legal",
    "/products/certiverf",
    "/services/web-development",
    "/portfolio/fecae-redesign",
    "/research/computational-materials",
    "/not-a-page",
  ]) {
    const response = await page.goto(base + route, {
      waitUntil: "networkidle",
    });
    const expected = route === "/not-a-page" ? 404 : 200;
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    const heading = await page.locator("h1").count();
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.push({
      test: route,
      status: response.status(),
      expected,
      overflow,
      heading,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({
          html: n.html,
          summary: n.failureSummary,
        })),
      })),
    });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base);
  results.push({
    test: "reduced motion",
    passed: await page.evaluate(
      () =>
        getComputedStyle(document.documentElement).scrollBehavior === "auto",
    ),
  });
  await page.keyboard.press("Tab");
  results.push({
    test: "skip link first keyboard stop",
    passed: await page.evaluate(
      () => document.activeElement.textContent === "Skip to content",
    ),
  });
  await page.keyboard.press("Enter");
  results.push({
    test: "skip link moves focus to main",
    passed: await page.evaluate(
      () => document.activeElement.id === "main-content",
    ),
  });
  const report = { date: new Date().toISOString(), base, errors, results };
  fs.writeFileSync("qa-results/browser.json", JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
  if (
    errors.length ||
    results.some(
      (r) =>
        r.overflow ||
        r.violations?.length ||
        (r.status && r.status !== r.expected) ||
        (r.heading !== undefined && r.heading !== 1) ||
        r.passed === false,
    )
  )
    process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
