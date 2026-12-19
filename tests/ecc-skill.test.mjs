import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const skillDirectory = new URL(
  "../.github/skills/frontend-design-direction/",
  import.meta.url,
);

test("ECC frontend design skill includes its guide, checker, and license", () => {
  const skillFile = new URL("SKILL.md", skillDirectory);
  const checkerFile = new URL("scripts/check-evidence.js", skillDirectory);
  const licenseFile = new URL("LICENSE", skillDirectory);

  assert.ok(existsSync(skillFile), "SKILL.md is installed");
  assert.ok(existsSync(checkerFile), "evidence checker is installed");
  assert.ok(existsSync(licenseFile), "upstream license is installed");
  assert.match(
    readFileSync(skillFile, "utf8"),
    /^name: frontend-design-direction$/m,
  );
});
