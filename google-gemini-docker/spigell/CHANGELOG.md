# spigell-gemini-workbench changelog

## v0.39.0-spigell.0

### Changed in our image
- Builds publish ordered `v0.39.0-spigell.0-r<number>` tags alongside `v0.39.0-spigell.0-latest` and `v0.39.0-spigell.0-<sha>`, with a GitHub release `spigell-gemini-workbench-v0.39.0-spigell.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Gemini CLI fork `spigell/gemini-cli` `v0.39.0-spigell.0`, built from source.
