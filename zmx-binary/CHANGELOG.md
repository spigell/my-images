# zmx-binary changelog

## 1.0.1

### Changed in our image
- Builds publish ordered `1.0.1-r<number>` tags alongside `1.0.1-latest` and `1.0.1-<sha>`, with a GitHub release `zmx-binary-1.0.1-r<number>` per build.
- Base image: `scratch` (built with Zig `0.17.1` on `ubuntu:24.04`).
- Bundles zmx (`neurosnap/zmx`) `v1.0.1`.
