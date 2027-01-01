# tavily-mcp changelog

## 0.2.20

### Changed in our image
- Builds publish ordered `0.2.20-r<number>` tags alongside `0.2.20-latest` and `0.2.20-<sha>`, with a GitHub release `tavily-mcp-0.2.20-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `tavily-mcp` `0.2.20`.
