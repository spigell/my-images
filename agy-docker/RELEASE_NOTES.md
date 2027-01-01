# agy-workbench release notes

## 1.6.4 (from 1.5.19)

### Breaking or needs action
- `-p --conversation <id>` exits non-zero when `<id>` does not exist instead of starting a new conversation with exit `0` (1.5.20).
- New `-p` and `--input-format stream-json` sessions are hidden from Remote Control conversation lists, notifications, and search until resumed interactively (1.6.0, 1.6.4). Unresumed sessions started in 1.6.4+ are also absent from `@conversation:` completions and ACP `session/list`. `showHeadlessSessions` (on by default) controls their visibility in `/resume` and Agent View; exact `/resume <id>` and `--continue` still work.
- `-p /usage` JSON omits `remaining_fraction` when a quota bucket has no remaining count instead of emitting `0` (1.5.28; `agent-usage-proxy` treats those groups as unobserved).
- `read_file` omits `<line>:` prefixes by default, including in `stream-json` tool output (1.6.1); default max subagent nesting depth is halved from 10 to 5 (1.6.4).
- User/workspace `PreToolUse` hook errors now fail open: safety gates must exit `0` with an explicit `{"decision": "deny"}` (1.5.25). A saved `ask` rule now takes precedence over `allow` for the same target; check rules for headless runs that cannot answer a new approval prompt (1.6.2).
- Agent tools and sandboxes can no longer read Antigravity OAuth credential files (1.6.0); workspace rule `@[...]` includes are confined to the workspace (1.5.32); `CLI_GRAPHICS` was replaced by `AGY_CLI_GRAPHICS` (1.5.25).

### Worth knowing
- Headless `-p` and `agy usage` no longer open `/dev/tty` or spawn `tmux` (1.6.1), slash commands in `-p` honor `--print-timeout` (1.6.2), and atomic file-backed OAuth writes prevent 0-byte token corruption in containers/SSH (1.5.27).
- Added `agy login` (`--no-browser`, `--status`) and `agy logout` (1.5.28), standalone `agy usage` (1.5.22), and parallel execution of up to 16 tool calls per turn (1.6.2); fixed symlinked skills under `~/.gemini/config/skills` and `~/.gemini/antigravity-cli/skills` (1.6.1).

### Changed in our image
- `agy` (`google-antigravity/antigravity-cli`): `1.5.19` -> `1.6.4`.
- Publishes ordered `<version>-r<number>` tags alongside `<version>-latest` and `<version>-<sha>`, with a per-build GitHub Release (`agy-workbench-<version>-r<number>`).

### Links
- [Upstream changelog (1.5.20–1.6.4)](https://github.com/google-antigravity/antigravity-cli/blob/1.6.4/CHANGELOG.md)
- [Upstream 1.6.4 release](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.6.4)
