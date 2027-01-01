# agent-usage-proxy changelog

## 0.9.9

### Changed in our image
- Builds publish ordered `0.9.9-r<number>` tags alongside `0.9.9-latest` and `0.9.9-<sha>`, with a GitHub release `agent-usage-proxy-0.9.9-r<number>` per build.
- Base image: `scratch` (built on `node:26.13.0-bookworm-slim`).
- Bundles `agent-usage-proxy` from `spigell/my-nodejs-libs` `v0.9.9`.
