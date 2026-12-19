import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const footer = page.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";

test("footer marks replay upload as unavailable and links to the community", () => {
  assert.match(footer, /<button[^>]*disabled[^>]*>[\s\S]*Unggah replay/);
  assert.match(footer, /href="#kreator"/);
});
