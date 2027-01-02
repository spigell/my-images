# spigell-gemini-github-runner changelog

## v0.39.0-spigell.0

### Changed in our image
- Builds publish ordered `v0.39.0-spigell.0-r<number>` tags alongside `v0.39.0-spigell.0-latest` and `v0.39.0-spigell.0-<sha>`, with a GitHub release `spigell-gemini-github-runner-v0.39.0-spigell.0-r<number>` per build. The image version is the Gemini workbench version without its build suffix, so these tags can be ordered.
- The tags named after the base build keep their updates: each build still points `<base commit tag>-latest` (such as `v0.39.0-spigell.0-782a64-latest`) and `v0.39.0-spigell.0-latest-latest`, with their `-<sha>` forms, at itself.
- Base image: `ghcr.io/spigell/spigell-gemini-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles GitHub Actions runner `2.339.1` on the Gemini CLI fork `v0.39.0-spigell.0`.
