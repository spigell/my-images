# spigell-gemini-github-runner changelog

## v0.39.0-spigell.0

### Breaking or needs action
- The image version is now the Gemini workbench version without its build suffix (`v0.39.0-spigell.0`) instead of the whole base tag. Tags named after a base tag, such as `v0.39.0-spigell.0-585cab-latest`, get no more updates: move a pin once to `v0.39.0-spigell.0-r<number>` (or `v0.39.0-spigell.0-latest`).

### Changed in our image
- Builds publish ordered `v0.39.0-spigell.0-r<number>` tags alongside `v0.39.0-spigell.0-latest` and `v0.39.0-spigell.0-<sha>`, with a GitHub release `spigell-gemini-github-runner-v0.39.0-spigell.0-r<number>` per build.
- Base image: `ghcr.io/spigell/spigell-gemini-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles GitHub Actions runner `2.339.1` on the Gemini CLI fork `v0.39.0-spigell.0`.
