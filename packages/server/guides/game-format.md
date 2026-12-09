# The game format

A Zirbel game is a web page and the files it loads: a built folder, as a bundler leaves it or as you write it by hand.

```
index.html          the page, at the top
zirbel.json         optional: how many play, and the keys gamepads press
assets/main.js      everything else, beside it, loaded by relative paths
models/hero.glb
sounds/jump.ogg
```

## index.html

`index.html` at the top is the game's page. It is UTF-8 text of at most 400,000 characters; Zirbel keeps it without a byte order mark or the white space around it. A game can be this page alone, with its scripts and styles inline, or the page of a folder of files.

## The files beside it

Every other file sits beside `index.html` at a relative path, which the page and its scripts load by that path (`./assets/main.js`, or `assets/main.js`). A path:

- has at most 8 parts (up to 7 folders and the file), and at most 240 characters;
- has parts of letters, digits, `.`, `_` and `-`, each starting with a letter, a digit or `_`, so no hidden files or folders, and no `..`;
- ends in one of these extensions, in lower case, which set the type the file is served with:

| Kind | Extensions |
| --- | --- |
| Pages, code and data | `html` `js` `mjs` `css` `json` `map` `txt` `csv` `wasm` |
| 3D models | `glb` `gltf` `bin` `ktx2` `obj` `mtl` `fbx` `hdr` `exr` |
| Shaders and source, served as plain text and never run | `glsl` `vert` `frag` `ts` `tsx` `jsx` |
| Images | `png` `jpg` `jpeg` `webp` `gif` `avif` `svg` `ico` |
| Fonts | `woff2` `woff` `ttf` `otf` |
| Sound and video | `mp3` `ogg` `opus` `wav` `m4a` `aac` `flac` `mp4` `webm` |

A game holds up to 1000 files besides `index.html`, and up to 36 MB in all, `index.html` included. Imported in the editor, a folder travels as 48 MB of base64, the limit of every package Zirbel moves, and its hidden files and folders (any part starting with `.`, such as `.DS_Store`) are left out of the import, which names them.

## Players: maxPlayers and net

A game says how many play:

- `maxPlayers`: 1 to 16, 1 unless it says otherwise.
- Without `net`, up to 4 players share state through the host: each sends its own small state with `window.zirbel.send`, and every player gets them all with `window.zirbel.onRoom` (below). The game applies its own rules; the host only relays the states.
- With `net: true`, the game brings its own netcode, for up to 16 players: a session of it is a space of the spaces kernel every host runs, and the game joins that space through the player page around it with the net module (`/.skalet/net.js`). More than 4 players needs `net`. How to make a game multiplayer this way is in `zirbel://guide/multiplayer`, and the net module's API in `zirbel://guide/net-api`.

A game without files sets them in `propose`'s `writeGame` (`maxPlayers`, `net`). A folder game sets them with `zirbel.json`.

## zirbel.json

`zirbel.json` beside `index.html` describes the game, as it did for the earlier Zirbel. Zirbel reads `players.max`, a net game's `multiplayer.adapter` (`zirbel://guide/multiplayer`) and `controls` (below) from it, every library of Zirbel's its `title`, `cover`, `stage`, `back`, `madeBy` and `credits` (In the library, below), and the static player its `screen` too (On the static player, below):

```json
{ "players": { "min": 1, "max": 8 } }
```

An integer `players.max` above 1 makes the game a net game for that many players, up to 16. Anything else (no `players.max`, 1, not an integer, not JSON, or a file over 64 KB) makes it a game for one. Zirbel reads it when a folder is imported, and when `write_files` writes it; a change that leaves `zirbel.json` as it is keeps the game's players, adapter and controls as they are.

## Controllers: gamepads, phones and the keyboard

Every screen that shows a game takes controllers: the gamepads of the device it runs on, phones that open the screen's pad page (from the QR code on the phone card in the game's corner, there while nobody holds P1, or at `/pad` with the screen's code, which changes every 10 minutes). The game reads them all through the standard Gamepad API, `navigator.getGamepads()` and the `gamepadconnected` and `gamepaddisconnected` events, so **a game that reads gamepads plays with phones unchanged**, with no line about Zirbel.

- Each controller holds a place, P1 to P8: its gamepad's `index` is its place (0 to 7), with `null` at empty places, so "gamepad i is player i + 1" puts P1 on player 1. People choose and swap places on the screen.
- A phone has the standard layout (`mapping` `'standard'`, 17 buttons and 4 axes: a left stick, a d-pad, A B X Y, LB RB LT RT, Select and Start), unless the game gives it its own (`zirbel.controls.layout`, or `controls.layout` in `zirbel.json`), and its `vibrationActuator.playEffect('dual-rumble', …)` vibrates it where the phone can.
- A gamepad's press doesn't count as a user gesture in every browser: unlock audio and fullscreen on a click, a tap or a key too (a TV remote's OK arrives as Enter).

A game that reads only the keyboard gets keys from its `zirbel.json`, written beside the game and never in it. `controls.keys` are P1's keys; `controls.players`, a list of up to 8, gives each place its own `keys`, and the `name` (at most 24 characters) and `color` (`#rrggbb`) of what it drives there, which the screen and that place's phone show. Where `players` is given, `keys` is not used:

```json
{ "controls": { "keys": { "a": "Space", "start": "Enter", "up": "ArrowUp", "down": "ArrowDown", "left": "ArrowLeft", "right": "ArrowRight" } } }
```

```json
{ "controls": { "players": [
  { "keys": { "up": "KeyW", "down": "KeyS", "left": "KeyA", "right": "KeyD", "a": "Space" }, "name": "Red car", "color": "#d03030" },
  { "keys": { "up": "ArrowUp", "down": "ArrowDown", "left": "ArrowLeft", "right": "ArrowRight", "a": "Enter" }, "name": "Blue car", "color": "#3050d0" }
] } }
```

The inputs are `a` `b` `x` `y` `lb` `rb` `lt` `rt` `select` `start` `ls` `rs` `up` `down` `left` `right` `home`; `up`, `down`, `left` and `right` are the d-pad, and the left stick past half way. The values are `KeyboardEvent.code`s: letters and digits, 1 to 24 of them (`KeyA`, `Digit1`, `Space`, `ShiftLeft`, `ArrowUp`, `Enter`, `Escape`). Each press of the gamepad at a place is one `keydown`, each release one `keyup`, with the `code`, and the `key` and `keyCode` a keyboard gives, at the focused element, bubbling to `document` and `window`. Keys with an input Zirbel doesn't know, or a code that isn't one, leave the game without `keys`; a player that isn't right leaves it without `players`.

`controls.layout` is what phones show while the game runs and hasn't sent a layout of its own: one `zirbel.controls.layout` takes (below), for every place. The frame sends it as the page loads, before the game's own scripts run, so a game that sets its own replaces it. Its controls' standard ids (`a`, `dpad`, `ls`, `rt` and the rest) reach a game that reads gamepads as its buttons and axes, and a keyboard-only game as its `keys`. It is checked as a layout a game sends: one that isn't right (a field or type Zirbel doesn't know, a zone past 16 controls, past 256 values or 8 KB of compact JSON) leaves the game without it, and the phones with the standard pad:

```json
{ "controls": { "layout": {
  "title": "DRIFTING",
  "left": [{ "type": "dpad", "id": "dpad", "axes": "x" }],
  "right": [{ "type": "button", "id": "lt", "label": "BRAKE", "size": "m" }, { "type": "button", "id": "rt", "label": "GAS", "size": "m", "color": "accent" }]
} } }
```

`controls.page` names the game's own controller page, an HTML file of its folder by its relative path (`"pad/index.html"`): while the game runs, its phones go from Skalet's controller page to that page, as the same player, and back when it ends. The page draws what the game needs as the game designs it, and with `controls.controller()` from `/.skalet/controls.js` it sends the ids the game reads (`ls.x`, `rt`, `a` …). Write it for old phones too: plain ES2017, touch events, no newer CSS.

`controls.theme` gives the phones' controller page the game's colours, as `zirbel.controls.theme` takes them (below): up to 16 by name (`ink`, `accent`, `accentText`, `surface`, `pressed`, `background`, `good`, `wait`, `bad`), each a colour as `#hex`, a name or a colour function of numbers such as `rgb(…)` (no gradients: a theme with one is left out whole). The frame sends it with the layout, and a game that sends its own theme replaces it. A button's `color` in the layout may be a CSS colour of its own too.

## Where the game runs

Players open a game in Zirbel's player, which runs the page in a sandboxed frame of its own, at `/game/<room>/<key>/` on the host's player side (a net game at `/game/@<room>/<key>/`), with its files beside it. The host serves the page with its own start in front of it: the character set and viewport, an import map, the game's assets, and the SDK that makes `window.zirbel`. A `<!doctype html>` at the top of the page is replaced by the host's own.

The frame has an opaque origin of its own and a strict content policy. A game can:

- load scripts, styles, images, fonts, sounds, video and data from its own folder, by relative path, and `fetch` them;
- run inline scripts and styles, ES modules, WebAssembly and workers (from its folder or `blob:` URLs);
- make and read `data:` and `blob:` URLs, as loaders do with embedded textures and decoders;
- import three.js as `three`, and its addons as `three/addons/…` (for example `three/addons/loaders/GLTFLoader.js`), both from the host's own build: the import map is there already, so bundle `three` as an external or import it by those names. `THREE.REVISION` says which three.js it is.
- lock the pointer, from a click in the game (the browser shows how to leave it);
- as a net game, import `/.skalet/net.js` and `/.skalet/spaces.js` from its host and reach `/.skalet/spaces`, and nothing else there.

A game can't:

- reach any other origin: no CDNs, web fonts, analytics or APIs on the internet, and no address of the host outside its folder (a path starting with `/` leaves the folder: use relative paths, for Vite `--base ./`);
- use storage: `localStorage`, `sessionStorage`, IndexedDB and cookies throw, so wrap them in `try` and keep going without them;
- run `eval` or `new Function`;
- open popups or frames, submit forms, use `<base>`, or navigate the page around it;
- reach the editor, other projects or anything of the owner's.

## window.zirbel

The SDK the host puts in every game's page, before the game's own scripts:

- `zirbel.assets`: the images imported into the project in the editor, with their author and licence, as `data:` URLs by asset id.
- `zirbel.register(id, properties)`: shows one of the game's objects in the editor's inspector. The id has 1 to 120 characters; the properties are compact JSON (at most 4096 characters, 8 levels deep and 256 values, strings up to 2048 characters). Call it again when the object changes, for up to 512 objects. A game whose `registerObjects` is `false` has it do nothing.
- `zirbel.unregister(id)`: takes an object out of the inspector.
- `zirbel.send(state)`: in a game sharing state, this player's state for the others: compact JSON of at most 4096 characters, bounded as properties are. A larger one is dropped.
- `zirbel.place(k, { name, color })`: what place `k` (0 to 7) drives, for the screen and that place's phone to show, as `controls.players` says it for a game that knows it ahead. It is an adapter's, for what a game decides as it runs; a game needs no line about Zirbel.
- `zirbel.onRoom(listener)`: calls `listener({ self, seats, states })` now, if the room is known, and whenever it changes, also after a reconnect. `self` and each of `seats` are `{ id, name, role, connected }`, `role` being `player` or `spectator`; `states` holds each seat's last state by its id. It returns a function that removes the listener.

Errors the page doesn't catch, and rejected promises nobody handles, go to the page around the frame: in the editor, the owner sees them.

## In the library

Every library of Zirbel's (the static player's, a host's lobby, the editor's Library) shows each game as a cartridge: its cover on the label, its title, a badge for its stage, and a small flip (i) that turns it to its back. Choosing the cartridge plays the game. The cover is `cover.webp`, `cover.png` or `cover.jpg` beside `index.html` (the first of these the folder has); the label shows about 5:4 of it, so a landscape picture such as 1280×800 loses least. `zirbel.json` may say more:

```json
{
  "title": "Kattene Hopper",
  "cover": { "hue": 205, "focus": [0.5, 0.62] },
  "stage": "beta",
  "back": ["Hop the cats from cloud to cloud.", "Gather every balloon before the sun sets."],
  "madeBy": "Ada with Claude Code",
  "credits": [{ "slot": "Music", "work": "Morning", "artist": "Bo", "license": "CC-BY-4.0", "url": "https://example.com/morning" }]
}
```

`title` (1 to 80 characters) names the game, before its page's `<title>`. `cover.hue` (0 to 360) colours the cartridge's shell, its label's band and its glow in focus; without it, the hue comes from the game's id. `cover.focus` (`[x, y]`, each from 0 to 1, from the top left) is the point of the picture kept in view where the label crops it; without it, the middle. A game without a cover gets a sunset over a grid in its hue. `stage` is `alpha`, `beta` or `released`; alpha and beta show as a badge. The back reads `back` (1 to 6 lines, each 1 to 300 characters), `madeBy` (a name of 1 to 120 characters, or `{ "name": …, "url": … }` where the name links to an https `url`) and `credits` (1 to 40 works, each with its `work`, and its `artist`, `slot` and `license` where given, 1 to 120 characters each, and an https `url`). On the static player a value that isn't right fails the build; a host leaves it out and shows the rest.

## On the static player

Zirbel's player also comes as a static app of Skalet (`pnpm package:skalet`): a library of built games, each a folder `games/<id>/` with its `index.html`, its files and its `zirbel.json` (a game sharing state says `{ "maxPlayers": 2 }` to 4 in `.zirbel/game.json`), played full screen on a TV or a laptop, with phones (Skalet's controls) and the device's own gamepads as controllers.

A game is an entry in the browser's history: its Back goes back to the library, as a controller's Home does. Nothing else of Zirbel's is on the screen but a toast as someone joins or leaves, and the phone card in the bottom left corner: a QR code a phone's camera opens the controller page by, and on a local network the code to type at the door. It shows compact as the game starts (on a screen as small as a phone's, the button alone), and folds into a small phone button at the screen's own first key, click or tap in the game, as a controller takes a place, or as it is clicked; the button opens it again, full size, while a place is free for a phone, so a phone joins at any time without leaving the game. Escape and every other key are the game's: the page only hears that one was pressed.

A game for several may be played by several on one screen, which splits into a pane each, as `zirbel.json`'s `screen` says:

```json
{ "players": { "min": 1, "max": 4 }, "screen": { "players": 4, "orientation": "landscape" } }
```

`screen.players` (an integer, 2 to 8, and never more than the game's own `players.max`; anything else is one) is the most on one screen; `screen.orientation` is the shape of the game's view, `landscape` (about 16:9, the default) or `portrait` (about 9:16). As such a game starts, the screen asks how many play here, 1 to that most, and splits into that many panes, with a hairline between them, in the grid whose panes come closest to the game's shape on that screen. Each pane is the game's own frame, its own player of the session (a member of its space, named P1, P2 …), so a net game plays split screen as it plays on several screens, with no change. Pane k is P(k)'s: the controller at seat k is the frame's place 0, its gamepad 0, and what the frame asks of its controllers (`layout`, `rumble`) goes to seat k's alone. Only P1's pane is heard: the others' Web Audio and media elements are silent. A pane nobody holds shows a QR code for its own seat over the dimmed game, until the screen's own key, click or tap plays in that pane (a click on its QR code gives it the focus); the phone button in the corner still offers that pane's seat to a phone.

A game for several screens (a net game, or one sharing state, for more than one) starts in its **room**: beside the question of how many play here, a QR code of the room's link for other screens, the link with Copy link (and Share where the browser has a share sheet), and the places P1 to P8 as the screens fill them, each in its colour with the screen it plays on, "Screen 1", "Screen 2" by the order they came in. A screen that opens the link lands in the same room and chooses how many play on it; Screen 1's Start starts the game on every screen in the room, and alone, the choice starts it at once. The places are one numbering for every screen: a screen's players are its places in the room, P2 and P3 on Screen 2 say, on its panes, its phones (their controller pages say P2), its QR codes and its toasts, and as the `name` of the places its game reads (`zirbel.controls.places`), whose place 0 is still the screen's first; a screen keeps its places once it starts, and one that comes later takes the lowest left. A phone that pairs once the screen's own keys play in its game is a new player, not a second controller of the keys' player: it goes to the screen's next place, and in a room the screen takes one more place for it, where the game has one left. While the game plays, the phone button in the corner opens the same door, and a screen that comes then starts at once with its choice. The room is the game's session itself: each screen tells the others how many play on it and whether it started, as JSON messages on channel 255 of its space, which is Zirbel's, so a game leaves it alone; nothing else of a screen's goes into it. Where the host refuses a space, the game plays on that screen alone, and says other screens can't join right now.

The library's Split screen splits the screen into 2 to 4 panes beside each other, each with a library of its own and a QR code for its seat while nobody holds it. Whoever holds a pane picks its game with its controller, and the screen's own keyboard and mouse pick in the pane with the focus (P1's first, or the one last clicked); a TV remote's arrows go on past the edge of a pane's games into the next pane, and into a pane that plays by its menu (Play, which gives the game the remote's keys, its games, and its phone card). Each pane plays its game as its own frame and instance, any game, a game for one too, and a net game in a session of its own: pane k's game sees the controller at seat k as its place 0, as above, and only the pane with the focus is heard, which a speaker in its corner marks. Where a pane picks a game for several (a net game, or one sharing state) that another pane plays already, it asks first: "Join P1's Derby", in focus, joins that pane's session as another member of it, as the panes above do, and "New Derby" opens one of its own; a game for one never asks. Home on a pane's controller, or the pane's back button, brings that pane back to its library while the others play on, and the browser's Back leaves them all. The address keeps the panes' games and who joined whose (`?split=4&p1=derby&p2=derby@1&p3=kattene-hopper`), so a reload plays them again, together as they were. A game that only plays on the whole screen keeps out of these panes with `screen.split` false, and one too heavy for every pane gives the most panes that play it at once, 1 to 3:

```json
{ "players": { "min": 1, "max": 1 }, "screen": { "split": false } }
```

```json
{ "players": { "min": 1, "max": 4 }, "screen": { "split": 2 } }
```

A game's controller theme (`zirbel.controls.theme`) isn't sent from such a pane: the controls have one theme for every phone.

There the page builds the game's frame itself, and the frame has no network at all: a sandboxed `srcdoc` frame (`allow-scripts allow-pointer-lock`) with an opaque origin, and this policy, where `<folder>` is the game's folder, `<origin>/games/<id>/`:

```
default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' data: blob:; style-src 'unsafe-inline' data: blob:; img-src data: blob:; media-src data: blob:; font-src data: blob:; connect-src data: blob:; worker-src blob:; frame-src 'none'; form-action 'none'; base-uri <folder>
```

The document's `<base>` is the game's folder, so relative addresses, `document.baseURI` and `import.meta.url` read as they do on a host, and the page hands the files over:

- Every `.js` and `.mjs` file of the game, and the three.js modules and addons it imports, are in the import map, each a `data:` URL with its specifiers made absolute: `import … from '…'`, `export … from '…'`, `import '…'` and `import('…')` with a literal. An `import()` of a computed address works only for a module the map holds.
- What `index.html` names as it is parsed is in the document: scripts, stylesheets as `<style>` with their `url()`s and `@import`s as `data:` URLs (fonts too), pictures, sources, posters and inline styles. `modulepreload` and `preload` links go, as the modules are there already.
- The rest comes as the game asks for it: `fetch`, an asynchronous `XMLHttpRequest`, an element's `src`, `href` or `poster` (as a property or by `setAttribute`), `new Audio(src)` and `new Worker(url)`, for an address in the game's folder or the runtime's `three/addons/…` (the loaders' decoders). An element keeps the address it was given and loads a `blob:` URL of the file; a stylesheet a game adds as it runs gets its `url()`s inlined.

The frame can't read a file with a synchronous `XMLHttpRequest`, a font by `new FontFace(name, 'url(…)')` (name it in a stylesheet), or a module a worker imports (a worker is one module, with no import map); a `<base>` of the game's own goes. A net game imports `/.skalet/net.js`, which the page puts in its map, and joins with `via: 'parent'`; a game sharing state plays with `zirbel.send` and `zirbel.onRoom` over Skalet's `shared-state-v1`. The player's address takes `?game=<id>` to open a game, and another screen joins a session of a game for several screens by the QR code it shows in a corner as the game starts.

## zirbel.controls

`window.zirbel.controls` reads the controllers by their controls, and sets what phones show: on the static player, and on a host's player page, whose phones get the game's layout through the host. Places count from 0: place 0 is P1, the gamepad at index 0, as `zirbel.place` counts them. Elsewhere it is there with no places.

- `places`: the places held now, `[{ place, name, kind, connected }]`, `kind` being `phone` or `local` (a gamepad of the device); `name` is the place's own, `P1` to `P8`: a player is called nothing else, and no phone's or gamepad's name reaches the game. `kind` is for input alone (a layout for phones only, say): a game shows a player only as Pk, never their controller's kind or any name, and logs nothing about them; `on('places', listener)` calls the listener with them whenever they change, and returns a function that removes it.
- `self`: the name of place 0, `P1` to `P8`, whether or not a controller holds it: the screen's first place in its game's room (`P2` on Screen 2, each pane's own on a split screen), `P1` without a room. A game calls a player at place 0 that plays by the screen's own keys by it, so every screen of a room numbers its players alike.
- `update()`, once a frame, before reading. Then, for a control's id (`a`, `dpad.x`, `ls.y`, or a layout's own, such as a slider's `speed`) at a place, or at any place where none is given:
  - `pressed(id, place?)`: pressed since the update before, a tap shorter than a frame too; `pressValue(id, place?)`: its value as it was pressed (the lowest place's where none is given), or `null`;
  - `active(id, place?)`: held now; `value(id, place?)`: its value now (where no place is given, that of the controller that changed last), or `null` where it isn't held (a slider's from 0 to 1); `axis(id, place?)`: -1 to 1, summed over the places where none is given;
  - `state(place)`: every control held at the place, by id; `consume(id)`: the control counts for nothing until every controller lets go of it.
- `layout(layout, place?)`: what phones show, at every place or at one: compact JSON up to 8 KB, with lists of controls in `top`, `left`, `center` and `right` (`{ type: 'button', id, label?, icon?, size?: 's' | 'm' | 'l', color? }`, `{ type: 'dpad', id, axes: 'x' | 'y' | 'xy' }`, `{ type: 'slider', id, axis?, label?, knob? }`, `{ type: 'stick', id }`, `{ type: 'tilt', id, label?, size?, color? }`), and `title`, `titleColor`, `text` and `image`. As a game starts, phones show its `zirbel.json`'s `controls.layout`, or else the standard gamepad; as it ends, a remote again.
- A `tilt` steers by tilting the phone: a round button, off until the player taps it (the phone may ask the player's permission first), and off again with another tap. While it is on, `active(id)` is true and `value(id + '.x')` and `value(id + '.y')` run from -1 to 1 as a marble on the phone would roll, 30° of tilt to 1: `x` toward the pad's right edge (that edge lowered, like a steering wheel turned clockwise), level at 0; `y` toward its bottom edge, from the angle the phone was held at as the tilt went on. Apply your own deadzone. A tilt stays on in later layouts with the same `id`. Only a host's pad page draws one, and only over https (or on the host's own machine): on a box's plain-http pad, where the phone has no motion sensor or the player refuses it, and on the static player, there is no tilt, so keep other controls to steer with.
- `assets(pictures)`: the pictures layouts name (`image`, a slider's `knob`) by key (`A-Z a-z 0-9 _ . -`, up to 40): `data:image/` URLs, or the game's own pictures by relative path. Up to 32, and 128 KB of data URLs.
- `theme(colors, texts?)`: the controller page's colours (`ink`, `accent`, `accentText`, `surface`, `pressed`, `background`, `good`, `wait`, `bad`) and its texts, by name (a letter, then letters and digits, up to 32), up to 16 colours and 32 texts of 200 characters.
- `rumble(place, { ms, strong, weak })`: vibrates the controller at the place, up to 5000 ms, each strength 0 to 1.

A phone at a place is also a standard gamepad at that index of `navigator.getGamepads()` (its id `Zirbel P2 (STANDARD GAMEPAD)`: its place, never what the controller is), its layout's standard ids (`a`, `dpad.x`, `ls.y` and the rest) its buttons and axes, and presses the keys of `zirbel.json`'s `controls` in a keyboard-only game; a gamepad of the device takes a place as it is first pressed, and is the browser's own gamepad in the frame. A controller that shows no layout of the game's (the device's own gamepad, a phone with the standard pad) reads as the standard ids.

On a host's player page the host checks what goes to phones: a layout up to 8 KB as sent, colours that are CSS colours (`#rgb` to `#rrggbbaa`, a name, or `rgb()`, `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`: no gradients, and no fonts), pictures that are `data:image/` URLs (each up to 64 KB, 128 KB together), and 32 of them. One past a limit is refused whole, and the page's console says so; the phones keep what they had. As the game ends, or the screen goes to another game, its phones show the standard pad again.
