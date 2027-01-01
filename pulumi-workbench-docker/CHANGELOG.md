# pulumi-workbench changelog

## 3.252.0

### Changed in our image
- Builds publish ordered `3.252.0-r<number>` tags alongside `3.252.0-latest` and `3.252.0-<sha>`, with a GitHub release `pulumi-workbench-3.252.0-r<number>` per build.
- Base image: `ghcr.io/spigell/debug-sre-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Pulumi `3.252.0` with `@pulumi/mcp-server` `0.2.0`.
