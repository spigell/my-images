# qwen-workbench changelog

## 0.27.0

### Changed in our image
- Builds publish ordered `0.27.0-r<number>` tags alongside `0.27.0-latest` and `0.27.0-<sha>`, with a GitHub release `qwen-workbench-0.27.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Qwen Code (`@qwen-code/qwen-code`) `0.27.0`.
