# Strinova Analytics Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive Indonesian-language game analytics homepage inspired by Stringify's dark, minimal search experience.

**Architecture:** A static single-page site with semantic HTML, separate CSS, and vanilla JavaScript modules. A pure search module filters local fictional player data; the page renders results and updates a selected player's profile without a backend.

**Tech Stack:** HTML, CSS, browser JavaScript modules, and Node's built-in test runner; no external dependencies.

**Spec:** `docs/superpowers/specs/2026-12-19-stringify-inspired-analytics-design.md`

## Global Constraints

- Implementasi menggunakan HTML, CSS, dan JavaScript vanilla tanpa dependensi.
- Use Indonesian UI copy and original branding, not Stringify's brand, text, or data.
- Include navigation for maps, tournaments, leaderboards, creators, and news.
- Search local sample player data in the browser and show a selected player's summary.
- Use `#0B0E14` for the night background, `#20232B` for control surfaces, `#323741` for subtle lines, `#F2F4F8` for primary text, `#9198A5` for secondary text, and `#4387FF` for the search accent.
- Use `Inter, system-ui, sans-serif`; center the hero/search and left-align category content.
- Include visible keyboard focus, responsive layout, and respect reduced-motion preferences.
- Do not add a backend, accounts, live statistics, real replay upload, or separate pages.

## Review Focus

- Empty or whitespace-only searches should not show stale results or all players; test that `searchPlayers` returns `[]`.
- Mixed-case queries with surrounding spaces should still find a matching player; test normalization.
- Queries with no matching name should produce an empty result state; test the search result and verify the UI message.
- Selecting a result should update the profile summary to that player; verify in the browser.
- Small screens and keyboard navigation should keep the search and navigation usable; verify at mobile width and with keyboard focus.

---

### Task 1: Build the analytics homepage and player search

**Files:**
- Create: `index.html` — semantic page structure, navigation, search form, featured profile, category sections, and community footer.
- Create: `styles.css` — dark visual system, desktop layout, mobile layout, focus treatment, and reduced-motion behavior.
- Create: `search.mjs` — pure local player search function.
- Create: `app.mjs` — fictional sample data and DOM interactions.
- Create: `tests/search.test.mjs` — focused tests for search behavior.
- Create: `tests/page.test.mjs` — regression test for the static replay and community footer actions.

**Interfaces:**
- Produces `searchPlayers(players, query) -> Player[]` in `search.mjs`, where each player has `{ name: string, rank: string, winRate: number, kd: number }`; it returns no results for a blank query and performs case-insensitive matching after trimming whitespace.
- `app.mjs` imports `searchPlayers`, displays matching buttons in the results region, and updates the profile summary when a result is selected.

- [x] **Step 1: Write failing search tests** in `tests/search.test.mjs` using `node:test` and `node:assert/strict`. Cover: blank query returns `[]`; trimmed mixed-case query matches a player; unknown query returns `[]`.

- [x] **Step 2: Run the tests to confirm they fail**

Run: `node --test tests/search.test.mjs`
Expected: FAIL because `search.mjs` does not yet exist.

- [x] **Step 3: Implement `searchPlayers(players, query)`** in `search.mjs`. Trim and lowercase the query and each player's name; return matching players, or an empty array when the normalized query is empty.

- [x] **Step 4: Run the search tests**

Run: `node --test tests/search.test.mjs`
Expected: PASS for blank, normalized, and unmatched queries.

- [x] **Step 5: Add semantic page markup** in `index.html`. Include a header with the five category links, a centered title and player search form, an accessible live results region, a selected-player summary, linked category sections, and a community/footer area. Load `styles.css` and `app.mjs` as a module.

- [x] **Step 6: Add sample data and search interactions** in `app.mjs`. Use fictional player handles and summary stats; submit the form to render matching results, show a clear no-results message, and update the profile summary when a result is selected.

- [x] **Step 7: Style the page** in `styles.css`. Match the reference's near-black palette, quiet gray surfaces, pill-shaped search field, and blue action button. Keep the hero/search central, make category content readable, and adapt navigation and content for narrow screens. Provide visible `:focus-visible` styles and disable nonessential motion under `prefers-reduced-motion`.

- [x] **Step 8: Verify the page**

Run: `node --test tests/search.test.mjs tests/page.test.mjs`
Expected: all search and footer tests pass.

Serve the folder with `python3 -m http.server 4173`, open `http://127.0.0.1:4173/`, and check: search matches a fictional player; selecting that result updates the profile; an unknown name shows the empty state; category links reach their sections; and the page remains usable at a mobile viewport with keyboard focus visible.

### Task 2: Add the relevant ECC design skill

**Files:**
- Create: `.github/skills/frontend-design-direction/SKILL.md` — the ECC frontend design guidance, kept intact.
- Create: `.github/skills/frontend-design-direction/scripts/check-evidence.js` — the local rendered-evidence checker bundled with the skill.
- Create: `.github/skills/frontend-design-direction/LICENSE` — preserve the upstream MIT license.

**Interfaces:**
- The installed skill is discoverable under the project-local `.github/skills/` folder.
- The checker runs with `node .github/skills/frontend-design-direction/scripts/check-evidence.js <report.json>` and validates a local evidence report without external dependencies.

- [x] **Step 1: Write a failing package-presence test** in `tests/ecc-skill.test.mjs`. It asserts the skill guide, checker, license, and matching frontmatter name are present.

- [x] **Step 2: Install only the ECC `frontend-design-direction` skill** from `affaan-m/ecc`'s `main` source, including the verified upstream Git blob IDs: `SKILL.md` `6139c73ec7de85b33d62f121cb263f95dfd69f8c`, checker `a45d0f2b34b6385c24afcaa24e906f7976b86ff6`, and MIT license `b832b6f642312312367c07688dc7426db40a82ed`. Include all three files.

- [x] **Step 3: Verify the skill package and evidence checker** with the website's rendered screenshots at desktop and mobile viewports. Run all three Node test files as a regression check.
