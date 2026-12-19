import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const collections = [
  "recipes",
  "fish",
  "bugs",
  "shore-dwellers",
  "items",
  "furniture",
  "neighbors",
];

test("each local collection has five entries with English, Indonesian, and Japanese names", () => {
  for (const collection of collections) {
    const entries = JSON.parse(
      readFileSync(new URL(`../../data/${collection}.json`, import.meta.url), "utf8"),
    ) as { name?: { en?: string; id?: string; ja?: string } }[];

    assert.equal(entries.length, 5, `${collection} should contain five samples`);
    for (const entry of entries) {
      assert.ok(entry.name?.en, `${collection} entry needs an English name`);
      assert.ok(entry.name?.id, `${collection} entry needs an Indonesian name`);
      assert.ok(entry.name?.ja, `${collection} entry needs a Japanese name`);
    }
  }
});
