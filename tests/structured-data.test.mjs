import test from "node:test";
import assert from "node:assert/strict";
import { serializeJsonLd } from "../lib/structured-data.mjs";
test("JSON-LD cannot close its containing script", () => {
  const value = { name: "</script><script>alert(1)</script>" };
  const result = serializeJsonLd(value);
  assert(!result.includes("<"));
  assert.deepEqual(JSON.parse(result), value);
});
