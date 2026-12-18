import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
import { handle, healthJson } from "../src/servidor.ts";

test("health", () => assert.equal(healthJson(), '{"ok":true,"agente":"ara1733","porta":17330}'));
test("api demo and post", () => {
  assert.equal(handle("GET", "/api/demo", "")[0], 200);
  const [code, , body] = handle("POST", "/api/plan", "{}");
  assert.equal(code, 200); assert.ok(body.includes('"chips"'));
  assert.equal(handle("GET", "/nope", "")[0], 404);
});
test("page trilingual same keys", () => {
  assert.ok(PAGE.includes("localStorage") && PAGE.includes("ara1733-lang"));
  const m = PAGE.match(/const I18N = (\{.*?\});/s);
  assert.ok(m);
  const I = JSON.parse(m[1]);
  const keys = Object.keys(I.en).sort();
  assert.deepEqual(Object.keys(I.pt).sort(), keys);
  assert.deepEqual(Object.keys(I.es).sort(), keys);
  assert.ok(keys.length >= 20);
});
test("readmes link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md") && t.includes("assets/demo.gif"), f);
  }
});
