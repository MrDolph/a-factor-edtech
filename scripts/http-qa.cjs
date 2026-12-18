const fs = require("fs");
const assert = require("node:assert/strict");
(async () => {
  const base = process.env.AFACTOR_QA_URL || "http://127.0.0.1:3100";
  const production = process.env.AFACTOR_QA_ENV === "production";
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  assert.equal(routes.length, 29);
  const results = [];
  for (const route of routes) {
    const r = await fetch(base + route);
    const html = await r.text();
    assert.equal(r.status, 200, route);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route + " h1");
    assert(html.includes('id="main-content"'), route + " main");
    assert(
      html.includes(
        production
          ? 'name="robots" content="index, follow"'
          : 'name="robots" content="noindex, nofollow"',
      ),
      route + " indexing metadata",
    );
    if (production)
      assert(
        !r.headers.get("x-robots-tag")?.includes("noindex"),
        route + " production header",
      );
    else assert.equal(r.headers.get("x-robots-tag"), "noindex, nofollow");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.equal(
      new URL(canonical[1]).href,
      new URL("https://www.a-factoredtechsolutions.com.ng" + route).href,
      route + " canonical",
    );
    assert(
      !/500\+|hundreds of institutions|thousands of individual|CAC registration|Nigerian-Registered Company/.test(
        html,
      ),
      route + " unsupported claim",
    );
    const schema = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    assert.equal(
      JSON.parse(schema[1]).email,
      "hello@a-factoredtechsolutions.com.ng",
    );
    results.push({ route, status: r.status });
  }
  for (const route of [
    "/not-a-page",
    "/products/unknown",
    "/services/unknown",
    "/portfolio/unknown",
    "/research/unknown",
  ]) {
    const r = await fetch(base + route);
    assert.equal(r.status, 404, route);
    assert((await r.text()).includes("undiscovered possibility"));
    results.push({ route, status: 404 });
  }
  const robots = await (await fetch(base + "/robots.txt")).text();
  assert(
    production
      ? robots.includes("Allow: /") &&
          !robots.includes("Disallow: /") &&
          robots.includes(
            "https://www.a-factoredtechsolutions.com.ng/sitemap.xml",
          )
      : robots.includes("Disallow: /"),
  );
  const contact = await (
    await fetch(base + "/contact?topic=Software%20enquiry")
  ).text();
  assert(contact.includes("Software%20enquiry"));
  assert(!contact.includes("<form"));
  assert(contact.includes("https://wa.me/2348137872189?text="));
  const products = await (await fetch(base + "/products")).text();
  assert.equal((products.match(/class="product-card"/g) || []).length, 6);
  const report = {
    date: new Date().toISOString(),
    base,
    routes: results,
    environment: production ? "production" : "preview",
    indexingRulesVerified: true,
    confirmedEmail: true,
    contactEmailAndWhatsApp: true,
    products: 6,
  };
  fs.mkdirSync("qa-results", { recursive: true });
  fs.writeFileSync("qa-results/http.json", JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
