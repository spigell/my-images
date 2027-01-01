# tenv-workbench changelog

## v5.0.1

### Changed in our image
- Builds publish ordered `v5.0.1-r<number>` tags alongside `v5.0.1-latest` and `v5.0.1-<sha>`, with a GitHub release `tenv-workbench-v5.0.1-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles tenv `v4.15.1` with Terraform `1.16.3`, Terragrunt `1.1.5` and AWS CLI `2.37.9`.
