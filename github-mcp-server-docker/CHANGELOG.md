# github-mcp-server changelog

## 2.1.0

### Changed in our image
- Builds publish ordered `2.1.0-r<number>` tags alongside `2.1.0-latest` and `2.1.0-<sha>`, with a GitHub release `github-mcp-server-2.1.0-r<number>` per build.
- Base image: `ghcr.io/sparfenyuk/mcp-proxy:v0.12.0`.
- Bundles `github/github-mcp-server` `v2.1.0`.
