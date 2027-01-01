# codex-workbench changelog

## v0.172.0

### Changed in our image
- Builds publish ordered `v0.172.0-r<number>` tags alongside `v0.172.0-latest` and `v0.172.0-<sha>`, with a GitHub release `codex-workbench-v0.172.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one), with `codex-binary` and `agent-usage-proxy`.
- Bundles Codex `v0.172.0` from `codex-binary`.
