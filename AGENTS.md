# Working on Zirbel

Zirbel is a games console in the browser and a web app of WebApps (webapps-shell): TypeScript ESM, built with esbuild
into one folder with its `app.json`, which a shell installs and serves at `/apps/zirbel/`. It has no server of its own.
Its screens and phones meet in the shell's rooms (`/.webapps/rooms.js`), over which it builds the spaces, controls and
netcode the player and the games use. This file is for the people and coding agents who change it.

## Checks

Setup: Node 26.13.1 (`.nvmrc`) and pnpm 12 (`packageManager`, which pnpm switches itself to).

```sh
pnpm install --frozen-lockfile
pnpm check        # the one gate: must pass before a change is said to work
```

`pnpm check` (`scripts/check.mjs`) runs each of these, every one even after one fails, and lists what passed:
`typecheck` (`tsc --noEmit`, strict), `lint` (oxlint `--type-aware` with `.oxlintrc.json`, and knip), `format:check`
(Prettier; `pnpm format` writes it), `check:files` (the line limit, the Markdown, leftovers, suppressions with their
reasons) and `test` (node:test, `test/*.test.ts`). `pnpm check --coverage` runs `test:coverage` in place of `test`, as CI
does.

The browser tests: `WEBAPPS=<webapps-shell binary> pnpm test:browser` builds the package with the test games
(`test/games/`) into `dist-webapps-test/zirbel` and runs `test/browser-*.mjs` in Chromium (Playwright). Each test
installs the app in a shell of its own, on a scratch data folder and a free port of 127.0.0.1 (`test/webapps-serve.mjs`):
live, with the runtime's controls, spaces and netcode, or with the stub controls (`test/stub-controls.js`) for the
runtime's and neither spaces nor netcode, where the test sets the seats and their input itself
(`test/browser-fixture.mjs`). CI builds the shell from `matapao/webapps-shell` at the commit
`.github/workflows/checks.yml` names (move it on when the app needs something newer of the shell) and runs the browser
tests in three jobs side by side (`--test-shard`), one file at a time in each.

Add `pnpm check:security` after changing dependencies, workflows or anything at the trust boundary: the lockfile (one
YAML document, every package from the registry with its hash), hidden characters, licences, secrets in every commit
(Betterleaks), zizmor and actionlint; `--live` adds OSV-Scanner and Semgrep's registry rules, and CI adds `pnpm audit`.

Tests give the same answer for the same code. They run in a random order: node:test prints
`Randomized test order seed: N`, and `--test-random-seed=N` runs that order again. Every test process runs in UTC
(`test/setup.ts`, held by `test/determinism.test.ts`). Tests reach nothing beyond 127.0.0.1.

## Layout

| Path               | Role                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/static`  | The player: `app.ts` the page (the library's cartridges moved by the d-pad, the pairing, the players as they join), `play.ts` a game full screen in its sandboxed frame (`frame-document.ts`, `game-load.ts` and the `rewrite-*` modules put its files in the frame), `panes.ts` and `split.ts` panes and the split screen, `game-room.ts` and `room*.ts` a game for several screens, `controls.ts` the controls as the player uses them, `catalog.ts` the library, read at build time |
| `packages/webapps` | Zirbel on its host: `rooms.ts` the parts of the shell's rooms client it reads, `spaces.ts` the spaces over rooms (`room-space.ts`, `room-lane.ts` the binary lane), `controls-rules.ts` the controls' rules, run by the display that opened its room, `pad.ts` the controller page a phone opens, `privacy.html`                                                                                                                                                                       |
| `packages/runtime` | The spaces (`spaces/`), the controls (`controls/`, the controller page in `controls/controller/`) and the netcode (`net/`) the player, the controller page and the games use, built as `runtime/spaces.js`, `controls.js`, `net.js` and `pad/`; `shared/legacy.ts` what browsers before 2021 lack                                                                                                                                                                                      |
| `packages/web`     | What runs in a game's frame (`game-sdk.ts`, `window.zirbel`, built as `runtime/game-sdk.js`) and what the player shares with it: pads and keys, the library's cards, QR codes                                                                                                                                                                                                                                                                                                          |
| `packages/sdk`     | A game's formats and limits: `game.ts`, `controls.ts` (a game's controls from its zirbel.json), `pad-controls.ts` (a layout for its phones), `looks.ts`, `file-types.ts`, `bounded.ts`                                                                                                                                                                                                                                                                                                 |
| `packages/core`    | `game-files.ts`: what a game folder's zirbel.json says of players, netcode and controls                                                                                                                                                                                                                                                                                                                                                                                                |
| `games/`           | The library: each game its own build with the library's zirbel.json and cover, copied in by `pnpm games:copy` (vendored, `.gitattributes`)                                                                                                                                                                                                                                                                                                                                             |
| `public/`          | The library's look (`library.css`), the wordmark's font with its licence, the phone card's CSS                                                                                                                                                                                                                                                                                                                                                                                         |
| `scripts/`         | `package-webapps.mjs` the package (`pnpm package`), `package-check.mjs` its limits, `copy-game.mjs`; the standard's own `check.mjs`, `check-files.mjs`, `check-security.mjs` and `github-settings.mjs`                                                                                                                                                                                                                                                                                 |
| `test/`            | Unit tests (`*.test.ts`), the browser tests (`browser-*.mjs`) with their fixture, and the test games (`test/games/`)                                                                                                                                                                                                                                                                                                                                                                   |

## Rules

- A game reaches the runtime by address: `/.zirbel/net.js` in its frame, which the player gives it, and
  `/.zirbel/controls.js` on its own controller page, which the package points at `runtime/controls.js`. Nothing else of
  the host's is a game's.
- Game logic and its sync are Zirbel's and each game's own, tuned per game, never the shell's.
- Check what comes from outside: a game's zirbel.json through `sdk/controls.ts` and `sdk/pad-controls.ts` (Zod), and
  whatever arrives over a room defensively (`packages/webapps`, `runtime/spaces`).
- `game-sdk.ts` runs in every game frame. Keep it free of Zod (use `sdk/bounded.ts`) and within what TV browsers have
  (Chromium 89, Safari 16.4): no `structuredClone` or `Object.hasOwn` without a fallback. A game reads every controller
  through the standard Gamepad API, and a keyboard-only game gets keys from its zirbel.json's `controls`.
- A gamepad press is no user gesture in every browser: the player page and the pad page unlock audio and full screen on
  a click, a tap or a key (a TV remote's OK is Enter), never on a gamepad's button alone.
- Pin exact dependency versions, each at least a week old (pnpm-workspace.yaml; check with `npm view <pkg> time`). Run
  `pnpm check:security --live` after changing them. The lockfile stays one YAML document (`pmOnFail: ignore`).
- Keep changes small, typed (`strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`: guards and narrowed
  types, never `!` or casts in bulk) and covered by a test in `test/`. Code Node runs directly is only stripped of its
  types, so it stays erasable (`erasableSyntaxOnly`).

## Don't

- Push, merge, tag, publish or deploy: those are the person's.
- Add Markdown besides README.md, AGENTS.md and `.github/SECURITY.md`.
- Write a file over 500 lines (split it by responsibility), or a suppression without its reason
  (`// oxlint-disable-next-line <rule> -- <why>`, `@ts-expect-error <why>`, `nosemgrep: <rule> -- <why>`).
- Edit generated files: `dist-webapps/`, `pnpm-lock.yaml` (only through pnpm).
- Add a server of Zirbel's own, or ask the shell for anything only Zirbel would use: what it needs of a host is the
  shell's rooms and its pages.
