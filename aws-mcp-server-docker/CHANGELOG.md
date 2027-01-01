# aws-mcp-server changelog

## v0.1.0

### Changed in our image
- Builds publish ordered `v0.1.0-r<number>` tags alongside `v0.1.0-latest` and `v0.1.0-<sha>`, with a GitHub release `aws-mcp-server-v0.1.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `awslabs.eks-mcp-server` `0.2.1` and `awslabs.aws-pricing-mcp-server` `1.1.1`.
