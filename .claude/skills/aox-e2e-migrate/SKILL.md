---
name: aox-e2e-migrate
description: Move one legacy acceptance step at a time to a tagged Playwright spec and confirm covers for existing specs.
---

# aox-e2e-migrate

Migrate acceptance steps after the project adopts `aox core e2e`. Work on one item at a time so each new spec can be run and checked before moving the next step.

## When

Use this skill for M7 when a project still has `scripts/accept/<plan>/<N>/<ID>.ts` steps, or for M9 when Playwright specs already exist but their workgraph items lack `covers`. Read the item and its acceptance criteria before changing a step or recording a spec. The no-prefix plan uses `scripts/accept/<N>/<ID>.ts`.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/playbooks/acceptance.md`: the migration entry point.
- `.aox/core/kit/playbooks/testing.md`: criterion naming, observable behavior, isolation and cleanup.
- `.aox/core/kit/skills/aox-e2e-spec/SKILL.md`: the rules for a tagged spec and its screen files.
- The project's `e2e.dir` config gives the spec directory; its default is `tests/e2e/`.

## Commands

1. For M7, select one `<ID>.ts` under `scripts/accept/`. Read its item, the phase's `index.ts`, shared helpers and the app setup. Identify the behavior and any setup or cleanup the old step relied on. Keep the old step until the new spec passes; do not copy phase-wide setup into every spec.
2. Write a plain Playwright `*.spec.ts` in `e2e.dir`. Put `@<ID>` in each relevant test title and keep the `<ID>#<n>` criterion trace name. Make the test assert observable behavior and clean up data it creates.
3. Read the spec's navigation, imports and page implementation. List the spec and every screen or page file it exercises. Preview, then write `node .aox/core/kit/bin/aox.mjs core e2e covers set <ID> --spec <spec> --files <screen-a>,<screen-b> --write` using project-relative files. Use the actual files, not folders or globs. The command includes the spec itself in `covers`.
4. Run `node .aox/core/kit/bin/aox.mjs core e2e run --ids <ID>`. Report the result and the old and new paths. Once the behavior is proved, remove the migrated legacy step and update the project's own references to it. Repeat from step 1 for the next item.
5. For M9, run `node .aox/core/kit/bin/aox.mjs core e2e detect --covers`. For each proposed spec, read its tagged tests and navigation, confirm every screen or page file it opens or exercises, and check the proposed item IDs. The proposal is a starting point: add missed screens and discard unrelated files. Record each confirmed item with `e2e covers set` as in step 3, then run that item's `e2e run --ids` as in step 4.

## Rules

Example, one M7 step for `P2-F02`:

```ts
// Before: scripts/accept/tasks/2/P2-F02.ts
export async function step(page) {
  await page.goto('/tasks');
  await page.getByRole('button', { name: 'New task' }).click();
  await page.getByLabel('Title').fill('Pay invoice');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByText('Pay invoice').waitFor();
}

// After: tests/e2e/P2-F02.spec.ts (when e2e.dir is tests/e2e/)
import { expect, test } from '@playwright/test';
test('P2-F02#1 creates a task @P2-F02', async ({ page }) => {
  await page.goto('/tasks');
  await page.getByRole('button', { name: 'New task' }).click();
  await page.getByLabel('Title').fill('Pay invoice');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Pay invoice')).toBeVisible();
});
```

If that journey exercises `src/app/tasks/page.tsx` and `src/app/tasks/new/page.tsx`, record `tests/e2e/P2-F02.spec.ts` with those two screens: `node .aox/core/kit/bin/aox.mjs core e2e covers set P2-F02 --spec tests/e2e/P2-F02.spec.ts --files src/app/tasks/page.tsx,src/app/tasks/new/page.tsx --write`. Then run `node .aox/core/kit/bin/aox.mjs core e2e run --ids P2-F02`. Adapt the paths and setup to the real project; the example alone does not prove isolation or cleanup.

A missing screen in `covers` can produce a false green when that screen changes. A spec without `covers` runs every time. Do not accept `detect --covers` output without checking the actual journey.
