# google-gemini-github-runner changelog

## 0.67.0

### Breaking or needs action
- The image version is now the Gemini workbench version without its build suffix (`0.67.0`) instead of the whole base tag. Tags named after a base tag, such as `0.67.0-585cab-latest` or `0.67.0-latest-latest`, get no more updates: move a pin once to `0.67.0-r<number>` (or `0.67.0-latest`).

### Changed in our image
- Builds publish ordered `0.67.0-r<number>` tags alongside `0.67.0-latest` and `0.67.0-<sha>`, with a GitHub release `google-gemini-github-runner-0.67.0-r<number>` per build.
- Base image: `ghcr.io/spigell/google-gemini-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles GitHub Actions runner `2.339.1` on Gemini CLI `0.67.0`.
