import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const shortcutUrl = new URL("../../src/lib/search-shortcut.ts", import.meta.url);
const shortcutModule = existsSync(shortcutUrl)
  ? await import(shortcutUrl.href)
  : {};
const shouldFocusSearch = shortcutModule.shouldFocusSearch as
  | ((
      event: { key: string; altKey: boolean; ctrlKey: boolean; metaKey: boolean },
      targetIsEditable: boolean,
    ) => boolean)
  | undefined;

test("slash shortcut only focuses search outside editable targets and modifiers", () => {
  const slash = { key: "/", altKey: false, ctrlKey: false, metaKey: false };

  assert.equal(shouldFocusSearch?.(slash, false), true);
  assert.equal(shouldFocusSearch?.(slash, true), false);
  assert.equal(shouldFocusSearch?.({ ...slash, ctrlKey: true }, false), false);
  assert.equal(shouldFocusSearch?.({ ...slash, key: "k" }, false), false);
});
