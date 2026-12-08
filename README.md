# Zirbel

[![Checks](https://github.com/matapao/zirbel/actions/workflows/checks.yml/badge.svg)](https://github.com/matapao/zirbel/actions/workflows/checks.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/matapao/zirbel/badge)](https://scorecard.dev/viewer/?uri=github.com/matapao/zirbel)

Author, play and host web games locally. Describe a game and a harness (Codex or Claude Code) writes it. Zirbel keeps each revision as a git commit, runs the game in a sandboxed player, and can host it for guests on your network, from a laptop or a small computer on your network.

## Setup

Zirbel needs Node 26 (`.nvmrc`) with pnpm 12, git 2.38 or later (every game is a git repository: the editor says so and doesn't start without it), and Go 1.27 for the native host and the spaces kernel. One submodule is in `deps/`: `deps/skalet`, the repository of the host Zirbel runs in as an app, whose SDK is Zirbel's one `link:` dependency in `package.json` and whose spaces kernel games with their own netcode play over. Clone with `--recurse-submodules` (or run `git submodule update --init`), then build it.

```sh
pnpm run deps                     # the SDK (its core, UI and SDK, in that order), and the kernel with Go
pnpm install --frozen-lockfile
pnpm build                        # the editor, in dist/
pnpm start --open                 # editor at http://127.0.0.1:4173/
```

`pnpm build:host && host/bin/zirbel-host --open` runs the same editor natively, without Node. It has no harness chat yet, so use an MCP agent there: start it with `--enable-mcp` and connect over loopback `POST /mcp` with a project grant, or over stdio with `node dist/server.mjs mcp` and `ZIRBEL_MCP_TOKEN`. The server tells an agent as it connects what its grant allows, and serves guides to working on a game as resources (`zirbel://guide/overview` first), so the agent needs no skill of its own; `read_file` and `write_files` read and change a game's files by path. Projects live in `~/.zirbel`. Override with `--data DIR` or `ZIRBEL_DATA`. Projects and releases an earlier Zirbel made with scenes, which this one no longer opens, are moved at start to `scene-projects/` and `scene-releases/` there, and the editor says so. Harness credentials live outside the data dir (`ZIRBEL_ACCOUNT_DIR` overrides). `node dist/server.mjs --help` lists every flag.

## Two ways to run

**On its own**, as a plain web app: a server and a browser, from the source as above. It needs no manifest and keeps its own places: projects in `~/.zirbel` (`--data`, `ZIRBEL_DATA`), harness credentials and threads in its account folder in your system's settings folder (`ZIRBEL_ACCOUNT_DIR`), the editor on loopback port 4173 (`--port`, `ZIRBEL_PORT`) and players on port 4174 (`--player-port`, `ZIRBEL_PLAYER_PORT`). Each form carries the spaces kernel's binary beside the program and runs it as a child behind Zirbel's own listeners, which pass `/.skalet/*` to it, so each has the same setup: sessions as spaces, the net module and spaces SDK at `/.skalet/*`, phones, TV and controllers, and your own harnesses. The kernel never runs as root: started as root, Zirbel runs none, says so, and games with their own netcode play alone, so run it as a standard user.

**As an app of a host that runs apps**, installed from the package `pnpm package` writes (`dist-package/zirbel-<version>-<os>-<arch>.tgz`, for this machine or `--target os/arch`; its built server runs on Node 24.22.1 or later), by its manifest, `skalet.json` at the top of the repository, with the build in `dist/` beside it and the packages its server loads at runtime. The Node host reads where it runs through the host's SDK, and the Go host reads the same variables itself, by the same rules. They are read only once the host says it started Zirbel (`SKALET_APP_ID`), and then whole: Zirbel's id and version, the host's own and Zirbel's installed folder (`SKALET_APP_VERSION`, `SKALET_VERSION`, `SKALET_APP_DIR`); its data and private folders (`SKALET_APP_DATA`, `SKALET_APP_PRIVATE`), in place of `~/.zirbel` and the account folder; a loopback address for each listener (`SKALET_LISTEN_EDITOR`, `SKALET_LISTEN_PLAYER`), where people reach it through the host's front (`SKALET_URL_EDITOR`, `SKALET_URL_PLAYER`), and the token its fronts pass requests on with (`SKALET_PROXY_TOKEN`), each needed and checked; its own spaces kernel (`SKALET_SPACES` with `SKALET_SPACES_TOKEN`); the runtimes the manifest's `runtimes` ask for (Codex's home in `CODEX_HOME`, Claude Code's config folder in `CLAUDE_CONFIG_DIR`, each program the host found); and `SKALET_EXIT_WITH_STDIN=1`, to end Zirbel by closing its stdin. Zirbel then opens its player listener at start, answering `/health`; links name the host a guest reached the front by, and the editor's share link, its QR code and the Lobby… dialog the host's player address; it runs no kernel of its own, the host's fronts answering `/.skalet/*`; and Codex runs signed in as the host keeps it, with nothing copied. The Node host tells the host how it is, for the dot on Zirbel's tile: working while an agent's turn runs, and needing you while a turn's question or approval waits for your answer; the Go host, which runs no agents, tells it nothing. Without `SKALET_APP_ID`, none of these variables is read.

**As a static app of Skalet**, the player alone: `pnpm package:skalet` writes `dist-skalet/package/` and `dist-skalet/zirbel-<version>.tgz`, a library of the games in `games/<id>/` (built folders, as `packages/server/guides/game-format.md` says; Derby, Drifting and Kattene Hopper), shown as cartridges and played full screen on a TV or a laptop with phones and gamepads as controllers. `--games <folder>` (as often as needed) packs other folders of games instead; `pnpm test:skalet` packs `games/` and the test games in `test/games/` into `dist-skalet-test/`. A layout's tilt goes to Skalet's controller page where Skalet's controls list `'tilt'` in `controls.features`, and is left out for an older Skalet, which knows none.

**On the internet**, `deploy/fly/` builds that static app into an image of Skalet for fly.io (the app `zirbel-next`): Skalet's Shared build from `deps/skalet` runs `skalet serve --lan` as its own user on distroless, with Zirbel installed, and fly's proxy, which ends TLS, reaches only Zirbel's lan listener `play` (port 4111). `SKALET_PUBLIC=zirbel/play=https://zirbel-next.fly.dev` has Skalet take requests to that host as sent there, its QR codes and links on it, and `SKALET_CLIENT_ADDRESS_HEADER=Fly-Client-IP` counts each player's address apart; any other host name is refused, and Skalet's launcher, the owner's listener and everything for agents stay on loopback. No page a visitor sees names Skalet: the image's package gives the controller page the path `/pad` (`pnpm package:skalet --controller /pad`, which only a Skalet that knows `spaces.controller` installs), so its QR codes read `https://<host>/pad#space=…&invite=…`, and fly's health check asks `/.well-known/health`. With a public origin Skalet takes up to 1024 spaces, 960 of them opened by players and 16 from one address, and the app, which names no `openSpaces` of its own, may hold half; a space a player opened closes as its last member leaves. From the repository's root, with `deps/skalet` checked out at a Skalet whose `serve` takes `--public` (newer than the submodule's own commit, which the editor's SDK still needs): `fly deploy . --config deploy/fly/fly.toml --dockerfile deploy/fly/Dockerfile --ignorefile deploy/fly/Dockerfile.dockerignore --ha=false` (one machine: the sessions are in its memory).

## Use

The game runs in the middle, playable, with its thread beside it. Before a game exists, the editor shows one prompt. Zirbel has no games of its own: a game is one you make in it, or one made elsewhere that you bring in as a built game folder (with its own `zirbel.json` when it says more than its page), from a git URL, or as a project file or release.

- **The game's title** at the top left switches games, starts a **New game** and opens the **Library**, which imports `.zirbel-project.json` files and built game folders (leaving out a folder's hidden files and folders, which it names). **Remove…** moves a project to `removed-projects/`; published releases stay.
- **The thread**: pick a harness and **Model**, then describe the game or a change. Each turn shows the harness's tool calls, file edits, messages and requests inline, with the current step and the time it has run. The Node editor keeps each turn's steps in `activity/` in the data directory as they come. A thread keeps one working folder and one harness session in the account folder (`turns/`), so each turn continues where the last one left off; they go when the project is removed. A turn belongs to the editor: closing the window leaves it running, and opening the thread again shows it where it is. Only **Stop** ends it. A turn the editor was running when it ended shows **Interrupted**, and **Continue** resumes it.
- **The game is a folder the harness builds**: each turn starts with `game/` in the thread's folder holding the current revision (`index.html` at its top, with the files it loads), and `node_modules/` linking three.js with its addons, TypeScript and esbuild, which the harness may read and never write. When the harness replies, the editor keeps `game/` as the next revision under the same rules as an imported folder (up to 1,000 files and 36 MB).
- **`view_game`**: each turn gets one MCP tool from the editor, on a server of its own for that turn's folder. It serves `game/` through the editor's player and game sandbox in a temporary room, renders it in a real browser with WebGL outside the harness's sandbox, takes the keys, clicks, waits and text it is given, and returns PNG screenshots with the page's console. It uses an installed Chrome, Edge or Chromium, headless with a throwaway profile (`ZIRBEL_BROWSER` names another), and says so when there is none.
- **Edit** (or the E key) shows the editing tools on the running game: the object list to mark objects for chat, and the **Source**, which you can change and save as a revision. A click into the game ends Edit.
- **Every game is a git repository**: each revision is a commit, and **⋯ → History** shows who made it and when. **⋯ → Clone with git…** gives the clone command (on a box, with this device's git token); push to the game's branches and the editor takes a push as the branch's next revision while it is still a game (an `index.html` at the top, the files a game folder takes, within the limits), and refuses anything else before the branch moves. **Import from a git URL…** makes a game of a public https repository with its history, and **⋯ → Update from source** fetches it again and merges its changes under the game's own, saying which files conflict rather than forcing them. A game's multiplayer can live in the editor alone: its `zirbel.json` and adapter are commits on top of a source that never has them.
- A change staged for review is a card in the thread: **Before** and **After** switch the running game, then **Apply** or **Discard** it. **⋯ → History** switches branches, applies a proposal to a new branch and restores revisions.
- **Assets** lists the imported images and imports another. **Share → Development multiplayer** opens an invite-only LAN room pinned to the saved revision (up to 4 players, or 16 for a game with its own netcode, if the game declares it).

### Game API

A revision is one HTML document, or a built web folder imported with its files. Module scripts can `import * as THREE from 'three'`, and three.js's addons from `three/addons/...` (for example `three/addons/loaders/GLTFLoader.js`); the host serves both from its own build, with the Draco, Basis and meshopt decoders the addons load. Every game gets the same sandbox: WebAssembly, workers, and `data:` and `blob:` URLs, but no network. The sandbox provides:

| API                                             | Purpose                                                                      |
| ----------------------------------------------- | ---------------------------------------------------------------------------- |
| `zirbel.register(id, props)` / `unregister(id)` | Show or update an object in the inspector (max 512 entries, 4096 chars each) |
| `zirbel.assets[id]`                             | Data URL for an imported image                                               |
| `zirbel.send(state)`                            | Share this player's JSON state                                               |
| `zirbel.onRoom(cb)`                             | Get seat, room seats and state per seat. Returns an unsubscribe function     |

A game can bring its own netcode instead, for up to 16 players: its document says `net: true`, or the built folder it was imported from has a `zirbel.json` whose `players.max` is above 1. A session of it is a **space** of the spaces kernel, which each host runs beside it as a child process (its binary from `deps/`, or `--spaces-binary`, `ZIRBEL_SPACES_BINARY`): the space's members are the session's players, one of them leads, and the space carries their messages without reading them. The host passes `/.skalet/*` on its listeners to the kernel. The player page joins the space with the invitation or ticket in its link and shares it with the game's frame, and the game joins it through its parent with the net module, which it imports from `/.skalet/net.js`; its sandbox may reach that module, `/.skalet/spaces.js` and `/.skalet/spaces`, and nothing else on the network. Its `zirbel.json` can also name an adapter, `"multiplayer": { "adapter": "zirbel-adapter.js" }`, one of the folder's `.js` or `.mjs` files: the game page loads it as a module after the game's own document, so the game itself carries nothing of Zirbel's. [`skills/zirbel-multiplayer/SKILL.md`](skills/zirbel-multiplayer/SKILL.md) shows how, and [`packages/server/guides/net-api.md`](packages/server/guides/net-api.md) describes the net module's API. Without the kernel's binary, the lobby says multiplayer isn't available and these games play alone; under a host that runs the kernel already (its socket and token in `SKALET_SPACES` and `SKALET_SPACES_TOKEN`), Zirbel runs none and uses that one.

### Host

Edit on a laptop, export a release, and host it anywhere. The Node and Go hosts are interchangeable on one data directory; the contract tests in `test/` run against both.

```sh
pnpm build:host linux/arm64            # native Go host for an os/arch[/arm] target -> host/bin/
zirbel-host --host-only --lan --data DIR --import release.json --release ID
node --max-semi-space-size=2 dist/server.mjs --host-only --lan ...   # same flags on Node
```

The Go host is one static binary with the player files embedded, so it needs no Node. A release plays only on a host built from the same runtime.

Every player listener serves the lobby's TV page at `/tv`, for a TV's own browser, a console's or a laptop cast to a TV: big tiles moved around with a remote's arrows, OK and Back or any gamepad, and places P1 to P8 that phones take by its one QR code and gamepads by pressing A. Starting or joining a session there plays the game on that screen, and the browser's Back (a remote's Back) comes back.

Behind a proxy that ends TLS, such as a cloud's, `--host-only --lan --public-url https://games.example` takes requests to that host as sent there: links, game pages and the TV page's QR codes are on it, and `--client-address-header` names the header the proxy gives each player's address in (`Fly-Client-IP` on fly.io).

### A Zirbel box

`node dist/server.mjs --box --port 80` (or `ZIRBEL_BOX=1`) runs the editor for a small computer on your network, such as a single-board computer without a screen, reached at `http://<hostname>.local`. The box itself uses the editor as on a laptop. Other devices on its network must pair first, at `/pair`: with a one-time code from a device already paired or from the box itself, valid for ten minutes, or, while no device has ever paired, by claiming the box with one click. Paired devices and their sessions are kept hashed in the account folder, and can be removed in Box settings.

Box settings has two switches. **Harnesses** runs Claude Code or Codex on the box. It starts on where they are made for the system and the box has at least 2 GB of memory, and while it is off nothing of theirs runs. **External MCP access** lets agents elsewhere on the network use the box's games at `/mcp`, each with a project grant from the game's Agent access. It starts off, and while off `/mcp` answers only the box itself. The Go host takes `--box` too (`zirbel-host --box --port 80`), with the same pairing, switches and files. It runs no harnesses, so it suits a box whose system Claude Code and Codex are not made for, such as a 32-bit board: agents on your own computer use its games over MCP, and it shows a pairing link and code without a QR code.

### What Zirbel trusts

The editor and MCP listen only on loopback, except in box mode, where devices on the box's network reach the editor only once paired, `/mcp` only while external MCP access is on and with a project grant, and a game's git repository (`/git/<game>.git`) only with a paired device's or an editor's git token, or a project grant while external MCP access is on. The editor imports and updates games only from public https repositories, holds no outside credentials and never pushes outside. A box serves plain HTTP, so pair devices and use it only on a network you trust. Keep those ports and the data dir private. Game JS runs in an opaque-origin iframe, so only play games from creators you trust. LAN room links are secrets, and so are a net game's space links. End the room to revoke its link; its space closes with it. The spaces kernel listens on loopback alone, for Zirbel's own proxy, which sends each request with the kernel's token and the listener it came by and drops whatever of that a client sent. As a host's app, Zirbel's listeners are on loopback alone, behind the host's fronts, and it takes the host name and address a request came from only from a request that carries the run's proxy token; nothing of the host's environment reaches a harness.

## Develop

`pnpm install --frozen-lockfile && pnpm check` checks a change; [AGENTS.md](AGENTS.md) has the rest: what `pnpm check` runs, the layout, and the rules.

## Security

Report a vulnerability privately, as [.github/SECURITY.md](.github/SECURITY.md) says.

## License

MIT, see [LICENSE](LICENSE).
