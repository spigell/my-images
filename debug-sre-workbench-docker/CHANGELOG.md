# debug-sre-workbench changelog

## v0.7.0

### Changed in our image
- Builds publish ordered `v0.7.0-r<number>` tags alongside `v0.7.0-latest` and `v0.7.0-<sha>`, with a GitHub release `debug-sre-workbench-v0.7.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles kubectl `1.37.2`, Helm `3.19.5`, talosctl `1.14.6`, Argo CD `3.6.1` and HolmesGPT `0.46.0`.
