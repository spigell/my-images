# codex-binary changelog

## v0.180.0 (from v0.172.0)

### Breaking or needs action
- `codex exec --json` adds message phases, subagent and tool activity, hook prompts, and labeled warnings (0.176/0.178). Consumers that parse events by shape should accept the added records.
- `codex exec review` now exits with an error when Git cannot resolve its target (0.176). Scripts that used to wait for it should handle the failure.

### Worth knowing
- `codex exec` and `codex review` accept `--effort`, `--verbosity`, and `--reasoning-summary`; local `exec` also accepts approval reviewer, service tier, web search, and memory controls (0.180). Long-running MCP tasks report progress in the TUI and `exec` (0.180).
- Linux sandbox fixes preserve restrictions across symlinks and bind mounts and keep shared mounts alive for concurrent runs (0.174/0.178–0.180).

### Changed in our image
- Codex binary and `codex-code-mode-host` v0.172.0 → v0.180.0; the `scratch` image still contains only these executables.

### Links
- [Codex releases 0.173.0–0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0); [full comparison](https://github.com/openai/codex/compare/rust-v0.172.0...rust-v0.180.0)

## v0.172.0

### Changed in our image
- Builds publish ordered `v0.172.0-r<number>` tags alongside `v0.172.0-latest` and `v0.172.0-<sha>`, with a GitHub release `codex-binary-v0.172.0-r<number>` per build.
- Base image: `scratch` (downloaded on `debian:trixie-20260713`).
- Bundles Codex (`openai/codex`) `v0.172.0`.
