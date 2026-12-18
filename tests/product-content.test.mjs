import test from "node:test";
import assert from "node:assert/strict";
import {
  normaliseProducts,
  loadProducts,
  safeHttps,
} from "../lib/product-content.mjs";
const fallback = [
  {
    slug: "afacsims",
    name: "AFACSIMS",
    tagline: "School platform",
    detail: "School information management",
    href: "https://afacsims.com.ng",
    status: "Platform",
  },
  {
    slug: "certiverf",
    name: "Credential Chain / CertiVerf",
    tagline: "Verification",
    detail: "Research prototype",
    href: "https://mrdolph.github.io/certiVerf/v22/",
    status: "Research prototype",
  },
];
test("unconfigured CMS uses local catalogue", async () =>
  assert.deepEqual(await loadProducts(null, fallback, ""), fallback));
test("CMS network failure uses local catalogue", async () =>
  assert.deepEqual(
    await loadProducts(
      {
        fetch: async () => {
          throw Error("unavailable");
        },
      },
      fallback,
      "",
    ),
    fallback,
  ));
test("empty or invalid CMS payload uses fallback", () => {
  for (const data of [
    null,
    {},
    [],
    [{}],
    [{ name: "Bad", href: "javascript:alert(1)" }],
  ])
    assert.deepEqual(normaliseProducts(data, fallback), fallback);
});
test("CMS partial catalogue preserves established products and metadata", () => {
  const rows = normaliseProducts(
    [
      {
        name: "AFACSIMS",
        tagline: "Updated",
        detail: "Edited description",
        href: "https://afacsims.com.ng",
        status: "Live",
      },
    ],
    fallback,
  );
  assert.equal(rows.length, 2);
  assert.equal(rows[0].slug, "afacsims");
  assert.equal(rows[0].tagline, "Updated");
  assert.equal(rows[1].slug, "certiverf");
});
test("unknown status is safe and duplicate URLs are consolidated", () => {
  const row = {
    name: "Other",
    tagline: "Writing",
    detail: "Description",
    href: "https://example.com",
    status: null,
  };
  const rows = normaliseProducts([row, row], fallback);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].status, "Platform");
});
test("credential prototype qualification cannot be replaced by Live", () => {
  const rows = normaliseProducts(
    [{ ...fallback[1], status: "Live" }],
    fallback,
  );
  assert.equal(rows[0].status, "Research prototype");
});
test("external content links only allow https without embedded credentials", () => {
  for (const value of [
    "javascript:alert(1)",
    "http://example.com",
    "https://user:pass@example.com",
    "/relative",
    null,
  ])
    assert.equal(safeHttps(value), null);
  assert.equal(safeHttps("https://example.com"), "https://example.com/");
});
