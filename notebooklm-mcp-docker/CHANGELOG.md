# notebooklm-mcp changelog

## v0.20.3

### Changed in our image
- Builds publish ordered `v0.20.3-r<number>` tags alongside `v0.20.3-latest` and `v0.20.3-<sha>`, with a GitHub release `notebooklm-mcp-v0.20.3-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `notebooklm-mcp-cli` `0.20.3` with Playwright `1.66.1`.
