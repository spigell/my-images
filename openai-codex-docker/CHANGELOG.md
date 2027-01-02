# codex-workbench changelog

## v0.180.0 (from v0.172.0)

### Breaking or needs action
- Eligible `workspace-write` sessions now default to automatic approval review (0.180). Review the effective policy if you override this image's explicit `approval_policy = "on-failure"` and `sandbox_mode = "danger-full-access"`; managed and explicit reviewer choices still take precedence.
- `codex exec --json` adds phase, subagent, tool, hook and warning records (0.176/0.178). Update event consumers that assume a closed set. An unresolved `codex exec review` target now exits with an error (0.176).

### Worth knowing
- Local `codex exec`/`review` can override reasoning effort, verbosity and summary with flags (0.180); `exec` adds approval reviewer, service tier, web search and memory switches. The image's low effort, detailed summary and medium verbosity defaults remain explicit.
- MCP tasks now stream progress (0.180). Linux sandbox enforcement across symlinks and bind mounts is stronger (0.174/0.178–0.180). `codex exec` now honors configured approvals on new chats and saved policies on resume (0.174).

### Changed in our image
- Bundled Codex v0.172.0 → v0.180.0 through `codex-binary`; no change to `/etc/codex/config.toml` or the `agent-usage-proxy` sidecar. The sidecar serves usage data and does not set Codex approval or reasoning policy.

### Links
- [Codex 0.173.0–0.180.0 releases](https://github.com/openai/codex/releases/tag/rust-v0.180.0); [full comparison](https://github.com/openai/codex/compare/rust-v0.172.0...rust-v0.180.0)

## v0.172.0

### Changed in our image
- Builds publish ordered `v0.172.0-r<number>` tags alongside `v0.172.0-latest` and `v0.172.0-<sha>`, with a GitHub release `codex-workbench-v0.172.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one), with `codex-binary` and `agent-usage-proxy`.
- Bundles Codex `v0.172.0` from `codex-binary`.
