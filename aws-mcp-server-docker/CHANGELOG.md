# aws-mcp-server changelog

## v0.1.0 (eks-mcp-server 0.2.6, aws-pricing-mcp-server 1.1.3)

### Breaking or needs action
- None found. Upstream changelogs have no entries for these ranges; our analysis of the PyPI wheels and a `tools/list` over `start-shell-mcp` for both versions: the 16 EKS tools and 9 Pricing tools keep their names and parameters, console scripts, CLI options (`--allow-write`, `--allow-sensitive-data-access`) and environment variables (including `AWS_PRICING_MCP_OUTPUT_DIR`) are unchanged.

### Worth knowing
- EKS `generate_app_manifest` now rejects an invalid `app_name`, `namespace`, `cpu`, `memory`, `image_uri` or `load_balancer_scheme` (`internal` or `internet-facing`) before writing files, and builds manifests from parsed data, so `replicas` and `port` are YAML integers (0.2.4).
- EKS `apply_yaml` reports only the line and column of invalid YAML, not the offending content. The blocked write directories (`~/.aws`, `~/.ssh`, `~/.kube`, `~/.gnupg`, `~/.docker`, `/etc`, `/root`) are now resolved before matching and compared case-insensitively on macOS and Windows; upstream calls this check best-effort, not access control (0.2.4).
- EKS `get_cloudwatch_logs`: `filter_pattern` is documented as a full Logs Insights command (for example `filter @message like /(?i)error/`); a plain term such as `ERROR` was never valid. Failed queries now include the query text (0.2.6).
- Pricing `generate_cost_report` writes reports through a temporary file in the confined output directory without following symlinks (1.1.3).
- EKS 0.2.2, 0.2.3, 0.2.5 and Pricing 1.1.2 change only their version.

### Changed in our image
- Bundled `awslabs.eks-mcp-server` `0.2.1` → `0.2.6` and `awslabs.aws-pricing-mcp-server` `1.1.1` → `1.1.3`. Image version stays `v0.1.0`: entrypoint, commands, port `8080` and `universal-workbench` base resolution are unchanged.

### Links
- [eks-mcp-server 0.2.6 on PyPI](https://pypi.org/project/awslabs.eks-mcp-server/0.2.6/) · [aws-pricing-mcp-server 1.1.3 on PyPI](https://pypi.org/project/awslabs.aws-pricing-mcp-server/1.1.3/) · [awslabs/mcp](https://github.com/awslabs/mcp)

## v0.1.0

### Changed in our image
- Builds publish ordered `v0.1.0-r<number>` tags alongside `v0.1.0-latest` and `v0.1.0-<sha>`, with a GitHub release `aws-mcp-server-v0.1.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `awslabs.eks-mcp-server` `0.2.1` and `awslabs.aws-pricing-mcp-server` `1.1.1`.
