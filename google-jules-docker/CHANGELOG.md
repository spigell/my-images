# google-jules-workbench changelog

## v0.1.42

### Changed in our image
- Builds publish ordered `v0.1.42-r<number>` tags alongside `v0.1.42-latest` and `v0.1.42-<sha>`, with a GitHub release `google-jules-workbench-v0.1.42-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Jules CLI (`@google/jules`) `0.1.42`.
