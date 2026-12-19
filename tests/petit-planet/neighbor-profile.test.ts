import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const profileUrl = new URL("../../src/lib/neighbor-profile.ts", import.meta.url);
const profile = existsSync(profileUrl) ? await import(profileUrl.href) : {};
const getDaysUntilBirthday = profile.getDaysUntilBirthday as
  | ((month: number, day: number, today?: Date) => number)
  | undefined;

test("birthday countdown uses the next occurrence when it is still ahead this year", () => {
  assert.equal(
    getDaysUntilBirthday?.(7, 5, new Date("2026-07-01T00:00:00.000Z")),
    4,
  );
});

test("birthday countdown returns zero on the birthday", () => {
  assert.equal(
    getDaysUntilBirthday?.(7, 5, new Date("2026-07-05T00:00:00.000Z")),
    0,
  );
});

test("birthday countdown advances to next year after the birthday passed", () => {
  assert.equal(
    getDaysUntilBirthday?.(7, 5, new Date("2026-07-06T00:00:00.000Z")),
    364,
  );
});

test("February 29 birthdays use February 28 in non-leap years", () => {
  assert.equal(
    getDaysUntilBirthday?.(2, 29, new Date("2025-02-28T00:00:00.000Z")),
    0,
  );
});

test("February 29 birthdays remain on February 29 in leap years", () => {
  assert.equal(
    getDaysUntilBirthday?.(2, 29, new Date("2024-02-28T00:00:00.000Z")),
    1,
  );
});

test("birthday countdown rejects impossible month and day values", () => {
  assert.throws(
    () => getDaysUntilBirthday?.(2, 30, new Date("2026-01-01T00:00:00.000Z")),
    RangeError,
  );
});
