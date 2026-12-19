import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const searchModule = existsSync(new URL("../search.mjs", import.meta.url))
  ? await import("../search.mjs")
  : {};
const { searchPlayers } = searchModule;
const players = [
  { name: "Nova", rank: "Diamond", winRate: 0.65, kd: 1.4 },
  { name: "Morrow", rank: "Platinum", winRate: 0.58, kd: 1.2 },
];

test("blank search returns no players", () => {
  assert.deepEqual(searchPlayers?.(players, "  "), []);
});

test("search trims whitespace and ignores case", () => {
  assert.deepEqual(searchPlayers?.(players, "  nOvA "), [players[0]]);
});

test("unknown name returns no players", () => {
  assert.deepEqual(searchPlayers?.(players, "unknown"), []);
});
