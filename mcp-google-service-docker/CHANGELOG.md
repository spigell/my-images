# mcp-google-service changelog

## 0.1.0

### Changed in our image
- Builds publish ordered `0.1.0-r<number>` tags alongside `0.1.0-latest` and `0.1.0-<sha>`, with a GitHub release `mcp-google-service-0.1.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `zchee/mcp-google-service` at commit `8aaf664`.
