# github-mcp-server changelog

## 2.4.2 (from 2.1.0)

### Breaking or needs action
- None found. The `thread_resolution_reason` feature flag is removed (2.3.0); `pull_request_review_write` and `resolve_review_thread` now always accept `resolutionReason` (except on GHES), so drop it from `--features`/`GITHUB_FEATURES` if you set it.

### Worth knowing
- New tools: Dependabot, code scanning and secret scanning alert updates, pull request auto-merge, `list_code_quality_findings`, Copilot automation tools; `get_file_blame` no longer needs Insiders mode.
- Opt-in features (`GITHUB_FEATURES` or `--features`): `get_files_raw_patch` (raw PR patches), `files_extension` (public file downloads), `copilot_assignment_approval`, `search_code_retry_408`, and MCP skills (`skills`, which replaces server instructions). `--log-tool-calls` logs the tool name, duration and outcome, never arguments or results. Alert list tools accept a `fields` parameter.
- The docs now say that `--toolsets` takes precedence over `GITHUB_TOOLSETS`. The image's default command passes no `--toolsets`, so `GITHUB_TOOLSETS` still applies.
- Alpine 3.25 (released 2026-12-03) is used only by the stage that downloads the server binary. The runtime image is still `ghcr.io/sparfenyuk/mcp-proxy`.

### Changed in our image
- Bundles `github/github-mcp-server` `v2.1.0` → `v2.4.2`. Base image (`ghcr.io/sparfenyuk/mcp-proxy:v0.12.0`), entrypoint, port `8080` and the `github-mcp-server stdio` start command are unchanged.
- Download stage `alpine:3.24` → `alpine:3.25`.

### Links
- Upstream releases: [v2.2.0](https://github.com/github/github-mcp-server/releases/tag/v2.2.0), [v2.3.0](https://github.com/github/github-mcp-server/releases/tag/v2.3.0), [v2.4.1](https://github.com/github/github-mcp-server/releases/tag/v2.4.1), [v2.4.2](https://github.com/github/github-mcp-server/releases/tag/v2.4.2); [v2.1.0...v2.4.2 comparison](https://github.com/github/github-mcp-server/compare/v2.1.0...v2.4.2)
- Alpine: [3.25.0 release notes](https://alpinelinux.org/posts/alpine-3.25.0-released/)

## 2.1.0

### Changed in our image
- Builds publish ordered `2.1.0-r<number>` tags alongside `2.1.0-latest` and `2.1.0-<sha>`, with a GitHub release `github-mcp-server-2.1.0-r<number>` per build.
- Base image: `ghcr.io/sparfenyuk/mcp-proxy:v0.12.0`.
- Bundles `github/github-mcp-server` `v2.1.0`.
