# codex-github-runner changelog

## 2.339.1

### Changed in our image
- Builds publish ordered `2.339.1-r<number>` tags alongside `2.339.1-latest` and `2.339.1-<sha>`, with a GitHub release `codex-github-runner-2.339.1-r<number>` per build.
- Base image: `ghcr.io/spigell/codex-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles GitHub Actions runner `2.339.1`.
