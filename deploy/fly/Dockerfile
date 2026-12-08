# check=error=true
# Zirbel's player on the internet, for fly.io (fly.toml beside this): Skalet's Shared build, from deps/skalet, serving
# Zirbel's static app (pnpm package:skalet, the games in games/ its library) headless, as Skalet's own user on
# distroless. Fly's proxy ends TLS and passes requests on to the app's lan listener, play, which Skalet takes as sent to
# the public origin (skalet serve --public, from SKALET_PUBLIC in fly.toml). Skalet's launcher, the app's owner
# listener, skalet mcp and inference stay on loopback; the image has no runtime, and with no bubblewrap Skalet runs
# none. No page a visitor sees names Skalet: the controller page is at /pad (the package's spaces.controller), its links
# #space=…&invite=…, and fly's health check asks /.well-known/health. Built from the repository's root with deps/skalet
# checked out at a Skalet whose serve takes --public and whose manifest takes spaces.controller, newer than the
# submodule's own commit, which the editor's SDK still needs:
#   git -C deps/skalet checkout <a Skalet with serve --public> && docker build --file deploy/fly/Dockerfile --tag zirbel-next .
# Nothing is kept between starts: each machine starts from the installed app, its spaces in memory. Every stage is
# Debian 13 (trixie), the Debian that Raspberry Pi OS, Skalet's box, is made from.

# The Node of .nvmrc, for the build alone.
FROM node:26.13.1-trixie-slim@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5 AS node

# The build: Go of deps/skalet's go.mod for Skalet, and that Node beside it for Zirbel's package.
FROM golang:1.27.4-trixie@sha256:0265811751813d84b20ece57dc7af6c2f9832595c5e8dc3d138f05aca9f9bf28 AS build
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
  && npm install --global --no-fund --no-audit pnpm@12.22.0
WORKDIR /src
COPY . .
# Skalet as its skalet-build binaries makes it (static, trimmed), the Shared build; one that can't serve at a public
# origin stops the build.
RUN cd deps/skalet && { CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/skalet ./cmd/skalet \
  && /out/skalet serve -help 2>&1 | grep -q -- '-public'; } \
  || { echo 'deps/skalet is no Skalet whose serve takes --public: check out a newer one there' >&2; exit 1; }
# Zirbel's player as Skalet's app: dist-skalet/zirbel-<version>.tgz, its controller page at /pad.
RUN pnpm install --frozen-lockfile && pnpm package:skalet --controller /pad
# Skalet's own user, skalet, as its Linux layout has it (home /var/lib/skalet, its folders data/ and account/ private
# in it), with nonroot's ids, 65532, and no other group. The app goes in with skalet install while no Skalet runs, and
# takes its ports as a first install does: main (the owner's) 4110, play (the guests') 4111, which fly.toml's
# internal_port names. The owner's token is one nobody keeps, its hash alone in the account folder: no one manages
# this Skalet, which a new image replaces.
ENV SKALET_DATA=/var/lib/skalet/data SKALET_ACCOUNT_DIR=/var/lib/skalet/account
RUN mkdir -p /image/etc \
  && printf 'root:x:0:0:root:/root:/sbin/nologin\nskalet:x:65532:65532:Skalet:/var/lib/skalet:/sbin/nologin\n' >/image/etc/passwd \
  && printf 'root:x:0:\nskalet:x:65532:\n' >/image/etc/group \
  && install -d -m 0700 /var/lib/skalet "$SKALET_DATA" "$SKALET_ACCOUNT_DIR" \
  && /out/skalet install dist-skalet/zirbel-*.tgz \
  && node -e 'if (require(process.argv[1]).ports.zirbel.play !== 4111) throw new Error("play is not on 4111")' \
    "$SKALET_DATA/state/ports.json" \
  && head -c 32 /dev/urandom | sha256sum | cut -d ' ' -f 1 >"$SKALET_ACCOUNT_DIR/owner-token.sha256"

FROM gcr.io/distroless/static-debian13:nonroot@sha256:8ce6dd87e9823c5b48dcfb2c8604714ccb351ce59607327bcc4957448da279b5
COPY --from=build /image/etc/passwd /image/etc/group /etc/
COPY --from=build --chmod=0555 /out/skalet /usr/local/bin/skalet
COPY --from=build --chown=65532:65532 /var/lib/skalet /var/lib/skalet
ENV HOME=/var/lib/skalet SKALET_DATA=/var/lib/skalet/data SKALET_ACCOUNT_DIR=/var/lib/skalet/account
WORKDIR /var/lib/skalet
# skalet (65532), never root: Skalet serves only as its own user.
USER 65532:65532
EXPOSE 4111
# The network for guests on (--lan): the app's lan listener on every interface, for the proxy in front, and the door
# on the machine's private network; the launcher and the owner's listener on loopback. fly.toml sets SKALET_PUBLIC and
# SKALET_CLIENT_ADDRESS_HEADER.
ENTRYPOINT ["/usr/local/bin/skalet", "serve", "--lan"]
