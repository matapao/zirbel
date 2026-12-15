# Zirbel

[![Checks](https://github.com/matapao/zirbel/actions/workflows/checks.yml/badge.svg)](https://github.com/matapao/zirbel/actions/workflows/checks.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/matapao/zirbel/badge)](https://scorecard.dev/viewer/?uri=github.com/matapao/zirbel)

Zirbel is a games console in the browser. Open [zirbel.webapps.sh](https://zirbel.webapps.sh/apps/zirbel/) on a TV or a laptop, scan the QR code with a phone, and the phone is the controller. There are no accounts and nothing to install.

## Play

- **Controllers.** Each phone that scans the QR code gets the game's own buttons and the next free place, P1 to P8. Gamepads, the keyboard, the mouse and touch work too. In a game the QR code shrinks to a phone button in the corner, so others can join at any time.
- **Play on your phone.** Open a game on your phone to play in one full-screen view. Share the room link or QR code so friends can play on their own phones.
- **Split screen.** On larger screens, use **Split screen** to open 2 to 4 panes. Each pane can start its own game or join a game in another pane.
- **Several screens.** The first screen starts the game. To invite another screen during play, open the phone button in the corner and share the room link.

## Games

| Game           | Players | On a larger screen    | Source                                                                       |
| -------------- | ------- | --------------------- | ---------------------------------------------------------------------------- |
| Derby          | 1–8     | up to 4, split screen | [derby01](https://github.com/matapao/derby01), branch `zirbel-library`       |
| Drifting       | 1–6     | up to 4, split screen | [drifting01](https://github.com/matapao/drifting01), branch `zirbel-library` |
| Kattene Hopper | 1–4     | shared or split view  | its own repository                                                           |

## Privacy

A player is P1 to P8 and nothing more.

- No accounts, names, nicknames or device names, and no scores on the server.
- No cookies, no analytics and no requests to other sites.
- Nothing about visitors is logged. A session lives in the server's memory only while it is played.
- Other screens join by a secret link or its QR code, never a typed code.
- A game's progress stays in the player's own browser.

## Develop

Zirbel is a web app of [WebApps](https://github.com/matapao/webapps-shell): a shell installs it, serves it at `/apps/zirbel/`, and its screens and phones meet in the shell's rooms. Zirbel has no server of its own. Building it takes Node 26 with pnpm 12; the browser tests also take a `webapps-shell` binary.

```sh
pnpm install --frozen-lockfile
pnpm check                                        # what every change must pass
pnpm package                                      # the app, in dist-webapps/zirbel/
WEBAPPS=<webapps-shell binary> pnpm test:browser  # the player in Chromium, on a shell of its own
```

`webapps-shell install -data <data folder> dist-webapps/zirbel` installs the package in a shell. [AGENTS.md](AGENTS.md) has the layout and the rules. A game is its built folder with a `zirbel.json`; `pnpm games:copy <id> <folder>` copies one into `games/<id>/`.

In `zirbel.json`, `players.max` sets the room size and `screen.players` sets the local pane limit. A game can set `screen.phonePlayers` to a whole number from 1 to that local limit. With 1, a phone shows one view and the game stays out of the phone's **Split screen** menu. Omit the field to keep the same choices on every screen.

## Deploy

zirbel.webapps.sh is a webapps-shell with Zirbel installed. A new version is the package from `pnpm package`, installed in that shell over the one before, and the shell restarted.

## Security and license

Report a vulnerability privately, as [.github/SECURITY.md](.github/SECURITY.md) says. Zirbel is MIT licensed, see [LICENSE](LICENSE).
