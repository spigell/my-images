# google-gemini-github-runner changelog

## 0.67.0

### Changed in our image
- Builds publish ordered `0.67.0-r<number>` tags alongside `0.67.0-latest` and `0.67.0-<sha>`, with a GitHub release `google-gemini-github-runner-0.67.0-r<number>` per build. The image version is the Gemini workbench version without its build suffix, so these tags can be ordered.
- The tags named after the base build keep their updates: each build still points `<base commit tag>-latest` (such as `0.67.0-782a64-latest`) and `0.67.0-latest-latest`, with their `-<sha>` forms, at itself.
- Base image: `ghcr.io/spigell/google-gemini-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles GitHub Actions runner `2.339.1` on Gemini CLI `0.67.0`.
