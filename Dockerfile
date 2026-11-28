# check=error=true
# The Node host from dist/, with the spaces kernel beside it, which it runs as its child for games with their own netcode.
# Build first: pnpm build && node deps/skalet/scripts/build-binaries.mjs linux/amd64 linux/arm64 linux/arm/7
# Then: docker build . (or docker buildx build --platform linux/amd64,linux/arm64,linux/arm/v7 .)
# The Node of .nvmrc, pinned by digest (Dependabot moves it).
FROM node:26.13.1-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9
ARG TARGETARCH
ARG TARGETVARIANT
WORKDIR /app
COPY dist/ /app/
# The kernel's static binary for this architecture, where the host finds it: beside server.mjs.
COPY deps/skalet/bin/skalet-linux-${TARGETARCH}${TARGETVARIANT} /app/skalet
# The image's node user, by its ids, which the host resolves the same way.
RUN mkdir /data && chown 1000:1000 /data
USER 1000:1000
VOLUME ["/data"]
EXPOSE 4174
# A small young generation keeps the host near 100 MB under load (Pi-friendly).
ENTRYPOINT ["node", "--max-semi-space-size=2", "/app/server.mjs", "--host-only", "--data", "/data"]
