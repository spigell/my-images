# pulumi-talos-cluster-workbench changelog

## 3.252.0

### Changed in our image
- Builds publish ordered `3.252.0-r<number>` tags alongside `3.252.0-latest` and `3.252.0-<sha>`, with a GitHub release `pulumi-talos-cluster-workbench-3.252.0-r<number>` per build.
- Base image: `ghcr.io/spigell/pulumi-workbench` (the build of the same run on `main`).
- Bundles Pulumi `3.252.0` from the base, K9s `0.51.0` and Packer `1.16.1`.
