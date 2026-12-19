import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const expectedCodes = [
  "PTPL1204",
  "CUPTPL1204",
  "EB6BZW2FK4YV",
  "PTPL1204COZY",
  "PTPL1204SMURFS",
  "PTPL1204LIFESIM",
  "PTPL1204CHIITAN",
  "PTPL1204MUFFIN",
  "PTPL1204WINX",
  "PTPL1204LOOPY",
  "PTPL1204MIRALA",
  "PTPL1204PLANET",
  "PTPL1204GA",
  "PTPL1204LIFE3",
  "PTPLCOZYGIFT",
  "9T7BHKY6WLQD",
];

const expectedRewards = [
  "10 Curio Whistles (Limited Banner Currency)",
  "1 Quartz, 10 Stone & 100 Dough",
  "1 Sea Whistle (Standard Banner Currency) & 60 Lucasprout",
  "60 Lucasprout",
  "100 Dough & 10 Flamewood",
  "100 Dough, 10 Broken Wood & 8 Stone",
  "2 Quartz & 100 Dough",
  "100 Dough & 10 Broken Wood",
  "100 Dough & 10 Raw Timber",
  "100 Dough & 2 Iron Ore",
  "100 Dough & 10 Broken Wood",
  "100 Dough & 10 Broken Seashell",
  "100 Dough, 10 Broken Wood & 8 Stone",
  "3 Quartz",
  "5 Curio Whistles (Limited Banner Currency)",
  "50 Dough",
];

test("reward code data contains the supplied codes, rewards, and localized fields", () => {
  const entries = JSON.parse(
    readFileSync(new URL("../../data/codes.json", import.meta.url), "utf8"),
  ) as {
    code: string;
    description: { en?: string; id?: string; ja?: string };
    endsAt: string | null;
    isPlaceholder: boolean;
    name: { en?: string; id?: string; ja?: string };
    slug: string;
    status: string;
  }[];

  assert.deepEqual(entries.map(({ code }) => code), expectedCodes);
  assert.deepEqual(
    entries.map(({ description }) => description.en),
    expectedRewards,
  );
  assert.equal(new Set(entries.map(({ slug }) => slug)).size, expectedCodes.length);

  for (const entry of entries) {
    assert.equal(entry.status, "active");
    assert.equal(entry.endsAt, null);
    assert.equal(entry.isPlaceholder, false);
    for (const locale of ["en", "id", "ja"] as const) {
      assert.ok(entry.name[locale], `${entry.code} needs a ${locale} name`);
      assert.ok(entry.description[locale], `${entry.code} needs a ${locale} reward`);
    }
  }
});
