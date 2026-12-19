import assert from "node:assert/strict";
import test from "node:test";

const neighborSearchUrl = new URL(
  "../../src/lib/neighbor-search.ts",
  import.meta.url,
);
const neighborSearch = (await import(neighborSearchUrl.href)) as {
  filterNeighbors: <T extends { id: string }>(neighbors: readonly T[], query: string) => T[];
  getNeighborNameHighlight: (
    name: string,
    query: string,
  ) => { start: number; end: number } | null;
  normalizeNeighborSearchText: (value: string) => string;
};
const {
  filterNeighbors,
  getNeighborNameHighlight,
  normalizeNeighborSearchText,
} = neighborSearch;

test("neighbor search ignores accents, letter case, and repeated spaces", () => {
  assert.equal(normalizeNeighborSearchText("  CAFÉ   Moon "), "cafe moon");
});

test("neighbor names rank ahead of aliases while preserving order within each rank", () => {
  const neighbors = [
    {
      id: "alias-match",
      name: { en: "Mori" },
      alsoKnownAs: [{ en: "Café Moon" }],
    },
    { id: "name-match", name: { en: "Café Moon" } },
    { id: "second-name-match", name: { en: "Cafe Moons" } },
  ];

  assert.deepEqual(
    filterNeighbors(neighbors, "cafe   moon").map(({ id }) => id),
    ["name-match", "second-name-match", "alias-match"],
  );
});

test("neighbor search matches the profile alias", () => {
  const neighbors = [
    { id: "manna", name: { en: "Manna" }, alias: "Moonlight Keeper" },
  ];

  assert.deepEqual(filterNeighbors(neighbors, "moonlight").map(({ id }) => id), [
    "manna",
  ]);
});

test("neighbor names return the original character range for normalized matches", () => {
  assert.deepEqual(getNeighborNameHighlight("Café Moon", "cafe moon"), {
    start: 0,
    end: 9,
  });
});
