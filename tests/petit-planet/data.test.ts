import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const collections = [
  "fish",
  "bugs",
  "shore-dwellers",
  "items",
  "furniture",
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

test("the recipe catalog uses the supplied 112-entry seed and permits localized-name fallback", () => {
  const recipes = JSON.parse(
    readFileSync(new URL("../../data/recipes.json", import.meta.url), "utf8"),
  ) as { id: string; slug: string; name?: { en?: string; id?: string | null; ja?: string | null } }[];

  assert.equal(recipes.length, 112);
  for (const recipe of recipes) {
    assert.ok(recipe.id);
    assert.ok(recipe.slug);
    assert.ok(recipe.name?.en);
    assert.ok(recipe.name.id === null || typeof recipe.name.id === "string");
    assert.ok(recipe.name.ja === null || typeof recipe.name.ja === "string");
  }
});

test("market and language selector labels are translated without Settings", () => {
  for (const locale of ["en", "id", "ja"]) {
    const messages = JSON.parse(
      readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8"),
    ) as {
      navigation?: {
        market?: string;
        settings?: string;
        languageLabel?: string;
        languageOptions?: { en?: string; id?: string; ja?: string };
      };
      settingsPage?: unknown;
      marketPage?: {
        title?: string;
        description?: string;
        comingSoon?: string;
        comingSoonDescription?: string;
      };
    };

    assert.ok(messages.navigation?.market, `${locale} needs a Market navigation label`);
    assert.ok(messages.marketPage?.title, `${locale} needs a Market page title`);
    assert.ok(messages.marketPage?.description, `${locale} needs a Market page description`);
    assert.ok(messages.marketPage?.comingSoon, `${locale} needs Coming Soon market text`);
    assert.ok(messages.marketPage?.comingSoonDescription, `${locale} needs market status details`);
    assert.ok(messages.navigation?.languageLabel, `${locale} needs a language settings label`);
    assert.ok(messages.navigation?.languageOptions?.en, `${locale} needs an English option label`);
    assert.ok(messages.navigation?.languageOptions?.id, `${locale} needs an Indonesian option label`);
    assert.ok(messages.navigation?.languageOptions?.ja, `${locale} needs a Japanese option label`);
    assert.equal(messages.navigation?.settings, undefined, `${locale} should not expose Settings`);
    assert.equal(messages.settingsPage, undefined, `${locale} should not include a Settings page`);
  }
});

test("materials navigation label is translated in every supported locale", () => {
  for (const locale of ["en", "id", "ja"]) {
    const messages = JSON.parse(
      readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8"),
    ) as { navigation?: { materials?: string } };

    assert.ok(messages.navigation?.materials, `${locale} needs a Materials navigation label`);
  }
});
