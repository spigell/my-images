# google-gemini-workbench changelog

## 0.67.0

### Changed in our image
- Builds publish ordered `0.67.0-r<number>` tags alongside `0.67.0-latest` and `0.67.0-<sha>`, with a GitHub release `google-gemini-workbench-0.67.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Gemini CLI (`@google/gemini-cli`) `0.67.0`.
