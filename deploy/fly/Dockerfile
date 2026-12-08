# check=error=true
# Zirbel's players on the internet, for fly.io (fly.toml beside this): the native Go host with --host-only, which has
# no editor, MCP, git remote, harnesses or box, on distroless as nonroot, with the spaces kernel's binary beside it and
# a library seeded from the built games in games/. Built from the repository's root with its submodule checked out:
#   git submodule update --init && docker build --file deploy/fly/Dockerfile --tag zirbel-next .
# Nothing is kept between starts: each machine starts from the seeded library, its rooms in memory.

# The Node of .nvmrc, for the build alone.
FROM node:26.13.1-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9 AS node

# The build: Go of go.mod, with git (the seed's editor keeps each game as a repository), and that Node beside it.
FROM golang:1.27.4-bookworm@sha256:ce59b41415e2524ae99926fe1f37ce48ba8c194dcbd2a56a65436cdcefa2bd34 AS build
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
  && npm install --global --no-fund --no-audit pnpm@12.22.0
WORKDIR /src
COPY . .
# As AGENTS.md has it: the submodule's SDK and kernel, Zirbel's packages, its build, and the Go host with it embedded.
RUN pnpm run deps && pnpm install --frozen-lockfile && pnpm build && pnpm build:host
# The library, through the editor's API on loopback here (seed.mjs), by the host this image runs: each game's release
# and the lobby's offers. Only those go on: --host-only reads nothing else of the data folder.
RUN node deploy/fly/seed.mjs host/bin/zirbel-host /seed games/kattene-hopper \
  && mkdir /library && cp -R /seed/releases /seed/lobby.json /library/

FROM gcr.io/distroless/static-debian12:nonroot@sha256:afa5c872c891853ca7fcf1f12c3edb23f7eeef36189728842dd51042ff57f7ab
# The kernel where the host finds it, beside its program; it runs as the host's child, on loopback.
COPY --from=build --chmod=0555 /src/host/bin/zirbel-host /app/zirbel-host
COPY --from=build --chmod=0555 /src/deps/skalet/bin/skalet /app/skalet
# The data folder, nonroot's: the host claims it as it starts.
COPY --from=build --chown=nonroot:nonroot /library /data
# nonroot (65532), said here as well as in the base image: the kernel never runs as root.
USER 65532:65532
EXPOSE 8080
# The LAN player listener on every interface, for the proxy in front; its loopback twin and the kernel stay on
# loopback. fly.toml sets ZIRBEL_PUBLIC_URL and ZIRBEL_CLIENT_ADDRESS_HEADER.
ENTRYPOINT ["/app/zirbel-host", "--host-only", "--lan", "--player-port", "8080", "--data", "/data"]
