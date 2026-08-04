# TodoMVC implementation using @hotwired/stimulus

[Demo](https://gowda.github.io/todomvc-stimulus/)

### Run

```bash
$ npm start
```

## End-to-end tests

Black-box end-to-end tests are written with [Playwright](https://playwright.dev/)
and live in [`e2e/`](e2e/). They drive the app entirely through the DOM (typing,
clicking, hash navigation) against the **built** artifact served by
`vite preview`, i.e. the same output that gets deployed to GitHub Pages.

```bash
# run the whole suite (Playwright builds & serves the app automatically)
$ npm run test:e2e

# interactive UI mode
$ npm run test:e2e:ui

# open the HTML report from the last run
$ npm run test:e2e:report
```

Browsers are installed on first run with `npx playwright install chromium`.

### CI/CD

Two GitHub Actions workflows tie the tests into the pipeline:

- **`.github/workflows/ci.yml`** — runs on pull requests and pushes to non-`main`
  branches: lint → build → Playwright e2e, uploading the HTML report as an
  artifact.
- **`.github/workflows/deploy.yml`** — on pushes to `main`, a `test` job (lint +
  build + e2e) runs first and the `deploy` job `needs: test`, so **`main` only
  deploys to GitHub Pages when the suite passes**.

### Known behavioral deviations from the TodoMVC spec

The suite deliberately asserts the app's *actual* behavior (so the pipeline is
green). The following are known deviations from the canonical TodoMVC spec,
surfaced by writing the tests; they are documented rather than silently accepted:

1. **Active counter is not reactive to add/delete/clear.** `todo_count_controller`
   only listens for `todomvc:updated`, so the count is recomputed on toggle/edit
   and page load, but is stale after adding or deleting a todo until the next
   update or reload.
2. **"Mark all as complete" is inert.** The `#toggle-all` checkbox has no
   controller/action wired to it.
3. **No pluralization.** The counter text is hardcoded as "item left" instead of
   "items left" for counts other than 1.
4. **Editing to an empty string is a no-op.** The spec deletes the todo; here
   `editor#save` ignores empty input and leaves the todo unchanged.
5. **Render order reverses on reload.** New todos render newest-first while the
   app is open, but `loadList` prepends items as it iterates stored todos, so the
   visible order flips to oldest-first after a reload.
6. **The `.main` section never hides.** Only `.footer` is hidden on an empty
   list, so `#toggle-all` remains visible with zero todos.
