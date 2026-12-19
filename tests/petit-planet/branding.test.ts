import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the brand includes the requested development status in every locale", () => {
  for (const locale of ["en", "id", "ja"]) {
    const messages = JSON.parse(
      readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8"),
    ) as { navigation: { developmentStatus?: string } };

    assert.equal(messages.navigation.developmentStatus, "(Development)");
  }
});
