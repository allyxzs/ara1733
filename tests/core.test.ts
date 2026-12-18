import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demoInput, REC_TEXTS, TITLES } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo score in range", () => { const r = analyze(demoInput()); assert.ok(r.score > 40 && r.score < 95); });
test("metrics count", () => assert.equal(analyze(demoInput()).metrics.length, 4));
test("example file", () => {
  const inp = JSON.parse(readFileSync(new URL("../exemplo/rugby.json", import.meta.url), "utf8"));
  assert.ok(analyze(inp).score > 0);
});
test("clamps extremes", () => {
  const r = analyze({...demoInput(), lineout_won: 9999});
  assert.ok(r.score >= 0 && r.score <= 100);
});
test("grafico deterministic svg", () => {
  assert.ok(graficoSvg().startsWith("<svg")); assert.equal(graficoSvg(), graficoSvg());
});
test("rec texts trilingual", () => {
  for (const l of ["en","pt","es"]) { assert.ok(REC_TEXTS[l].rec_high); assert.ok(TITLES[l]); }
});
