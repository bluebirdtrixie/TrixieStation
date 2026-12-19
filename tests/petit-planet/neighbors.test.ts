import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const expectedNames = [
  "Dorjelang",
  "Elsasani",
  "Frostia",
  "Glenn",
  "Harpeno",
  "Heyu",
  "Isaki",
  "Manna",
  "Medowlyn",
  "Mobai",
  "Mors",
  "Msafiri",
  "Nerina",
  "Rebella",
  "Tika",
  "Trixie",
  "Yunguo",
];

test("neighbor records use the source names without localized variants", () => {
  const entries = JSON.parse(
    readFileSync(new URL("../../data/neighbors.json", import.meta.url), "utf8"),
  ) as {
    name: { en?: string; id?: string; ja?: string };
    slug: string;
  }[];

  assert.deepEqual(
    entries.map(({ name }) => name.en),
    expectedNames,
  );
  assert.equal(new Set(entries.map(({ slug }) => slug)).size, expectedNames.length);
  for (const { name } of entries) {
    assert.equal(name.id, undefined);
    assert.equal(name.ja, undefined);
  }
});

test("neighbor records reference their matching local portraits", () => {
  const entries = JSON.parse(
    readFileSync(new URL("../../data/neighbors.json", import.meta.url), "utf8"),
  ) as { image: string; name: { en: string } }[];

  for (const { image, name } of entries) {
    assert.equal(image, `/images/neighbors/${name.en}.webp`);
    assert.equal(
      existsSync(new URL(`../../public${image}`, import.meta.url)),
      true,
    );
  }
});
