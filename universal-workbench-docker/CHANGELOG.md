# universal-workbench changelog

## 1.7.1

### Changed in our image
- Builds publish ordered `1.7.1-r<number>` tags alongside `1.7.1-latest` and `1.7.1-<sha>`, with a GitHub release `universal-workbench-1.7.1-r<number>` per build.
- Base image: `ubuntu:24.04`, with `zmx-binary`.
- Bundles Go `1.27.4`, Python `3.13.18`, Node.js `26.13.1`, Rust `1.100.0`, `mcp-proxy` `v0.12.0` and `mcp-shell` `v0.7.0`.
