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

test("neighbor profiles include supplied aliases, birthdays, gifts, and preference tags", () => {
  const entries = JSON.parse(
    readFileSync(new URL("../../data/neighbors.json", import.meta.url), "utf8"),
  ) as {
    alias?: string;
    birthday?: { month: number; day: number; status: string };
    favoriteGiftNames?: { en: string }[];
    likes?: { tag: string; items: string[] }[];
    slug: string;
  }[];
  const medowlyn = entries.find(({ slug }) => slug === "medowlyn");

  assert.ok(medowlyn);
  assert.equal(medowlyn.alias, "Floofie");
  assert.deepEqual(medowlyn.birthday, {
    month: 7,
    day: 5,
    status: "confirmed",
  });
  assert.deepEqual(
    medowlyn.favoriteGiftNames?.map(({ en }) => en),
    [
      "Cloudlet Cookies",
      "Fluffy Clouds Plushie",
      "Sleepymoon Nightgown",
      "Wildgrass",
    ],
  );
  assert.deepEqual(
    medowlyn.likes?.map(({ tag, items }) => [tag, items.length]),
    [
      ["Plushie", 0],
      ["Blue", 0],
      ["Dress", 0],
      ["White", 0],
      ["Flower", 0],
      ["Contains Tomato", 0],
    ],
  );
});

test("neighbor profiles preserve unverified birthdays and no-gifting status", () => {
  const entries = JSON.parse(
    readFileSync(new URL("../../data/neighbors.json", import.meta.url), "utf8"),
  ) as {
    birthday?: { month: number; day: number; status: string };
    hasGifting?: boolean;
    slug: string;
  }[];

  assert.deepEqual(
    entries.find(({ slug }) => slug === "frostia")?.birthday,
    { month: 9, day: 9, status: "unverified" },
  );
  assert.equal(entries.find(({ slug }) => slug === "glenn")?.hasGifting, false);
});
