# codex-binary changelog

## v0.172.0

### Changed in our image
- Builds publish ordered `v0.172.0-r<number>` tags alongside `v0.172.0-latest` and `v0.172.0-<sha>`, with a GitHub release `codex-binary-v0.172.0-r<number>` per build.
- Base image: `scratch` (downloaded on `debian:trixie-20260713`).
- Bundles Codex (`openai/codex`) `v0.172.0`.
