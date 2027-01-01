# claude-cache-keeper changelog

## 0.9.9

### Changed in our image
- Builds publish ordered `0.9.9-r<number>` tags alongside `0.9.9-latest` and `0.9.9-<sha>`, with a GitHub release `claude-cache-keeper-0.9.9-r<number>` per build.
- Base image: `busybox:1.38.0`.
- Bundles `claude-cache-keeper` from `spigell/my-nodejs-libs` `v0.9.9`.
