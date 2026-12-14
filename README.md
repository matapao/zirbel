# Zirbel

[![Checks](https://github.com/matapao/zirbel/actions/workflows/checks.yml/badge.svg)](https://github.com/matapao/zirbel/actions/workflows/checks.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/matapao/zirbel/badge)](https://scorecard.dev/viewer/?uri=github.com/matapao/zirbel)

Zirbel is a games console in the browser. Open [zirbel.app](https://zirbel.app) on a TV or a laptop, scan the QR code with a phone, and the phone is the controller. There are no accounts and nothing to install.

## Play

- **Controllers.** Each phone that scans the QR code gets the game's own buttons and the next free place, P1 to P8. Gamepads, the keyboard, the mouse and touch work too. In a game the QR code shrinks to a phone button in the corner, so others can join at any time.
- **Split screen.** The library's **Split screen** button splits the screen into 2 to 4 panes. Each pane picks its own game, or joins a game another pane is playing.
- **Several screens.** Derby and Drifting can be played together from different screens, anywhere: the other screens join the game's room by its link or QR code, each chooses how many play on it, and the first screen starts the game. A screen can also join a game that has started, from the phone button in the corner.

## Games

| Game           | Players | On one screen         | Source                                                                       |
| -------------- | ------- | --------------------- | ---------------------------------------------------------------------------- |
| Derby          | 1–8     | up to 4, split screen | [derby01](https://github.com/matapao/derby01), branch `zirbel-library`       |
| Drifting       | 1–6     | up to 4, split screen | [drifting01](https://github.com/matapao/drifting01), branch `zirbel-library` |
| Kattene Hopper | 1       | one per pane          | its own repository                                                           |

## Privacy

A player is P1 to P8 and nothing more.

- No accounts, names, nicknames or device names, and no scores on the server.
- No cookies, no analytics and no requests to other sites.
- Nothing about visitors is logged. A session lives in the server's memory only while it is played.
- Other screens join by a secret link or its QR code, never a typed code.
- A game's progress stays in the player's own browser.

## Develop

Building it takes Node 26 with pnpm 12, Go 1.27 and git. Clone with `--recurse-submodules`: `deps/skalet` is [Skalet](https://github.com/matapao/skalet), the host Zirbel runs on.

```sh
pnpm run deps                     # build Skalet's SDK and spaces kernel
pnpm install --frozen-lockfile
pnpm check                        # what every change must pass
```

[AGENTS.md](AGENTS.md) has the layout and the rules. To add a game, build it as [game-format.md](packages/server/guides/game-format.md) describes and copy it into `games/<id>/` with `scripts/copy-game.mjs`.

## Run the player

`pnpm package:skalet` builds the player and the games in `games/` into `dist-skalet/zirbel-<version>.tgz`, and `skalet install dist-skalet/zirbel-*.tgz` installs it in a Skalet. `SKALET=<skalet binary> pnpm test:skalet` plays them in a browser against a real Skalet.

## Deploy

zirbel.app runs on fly.io as Skalet with Zirbel installed: `deploy/fly/` builds the image, and visitors see only Zirbel. Check out `deps/skalet` at the Skalet to ship, deploy to the test app, check it, then deploy to zirbel.app:

```sh
fly deploy . --config deploy/fly/fly.toml --dockerfile deploy/fly/Dockerfile --ignorefile deploy/fly/Dockerfile.dockerignore --ha=false        # zirbel-next.fly.dev
fly deploy . --config deploy/fly/zirbel-app.toml --dockerfile deploy/fly/Dockerfile --ignorefile deploy/fly/Dockerfile.dockerignore --ha=false  # zirbel.app
```

## The editor

The repository also holds Zirbel's editor, where a coding agent (Codex or Claude Code) writes and changes games, each revision a git commit. `pnpm build && pnpm start --open` opens it at http://127.0.0.1:4173/. It listens on loopback only, except in box mode (`--box`) for a computer on the local network, where other devices must pair first. It runs game code in a sandboxed frame, so games belong only from trusted creators. `node dist/server.mjs --help` lists its options.

## Security and license

Report a vulnerability privately, as [.github/SECURITY.md](.github/SECURITY.md) says. Zirbel is MIT licensed, see [LICENSE](LICENSE).
