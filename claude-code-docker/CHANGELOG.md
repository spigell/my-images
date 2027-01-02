# claude-code-workbench changelog

## 2.1.358 (sandbox-runtime 0.0.84 from 0.0.83)

### Breaking or needs action
- None found. Existing sandbox network settings need no migration; review any new default allow/deny network rules before enabling them.

### Worth knowing
- `srt` adds network request allow/deny rules and a `networkOnly` profile for macOS. Its network proxy adds `--parent-proxy` to forward requests through another proxy; configure it only when your network requires one.

### Changed in our image
- `@anthropic-ai/sandbox-runtime` 0.0.83 → 0.0.84; Claude Code stays at 2.1.358. The image still supplies Linux `bwrap` and `socat`; it does not set network rules or a parent proxy.

### Links
- [Sandbox runtime 0.0.84 release](https://github.com/anthropics/sandbox-runtime/releases/tag/v0.0.84); [0.0.83…0.0.84 comparison](https://github.com/anthropics/sandbox-runtime/compare/v0.0.83...v0.0.84)

## 2.1.358 (from 2.1.332)

### Breaking or needs action
- Headless permissions: allow rules like `Bash(rm *)` no longer cover commands run through `xargs`, which are refused in `-p` (2.1.347). Accept edits mode asks before every `mv`, so headless runs need `Bash(mv *)` (2.1.340). `--allowedTools`/`--tools` split over several values can stop the launch, so pass one value like `"Read,Edit,Write"` (2.1.333). Agent SDK apps and Claude Code GitHub Actions now need the app's permission or a `Bash` allow rule for read-only Bash commands with shell syntax such as `$` or brackets (2.1.347).
- `-p` exits `1` when a skill or command can't build its prompt (2.1.346), or when auto mode could not check an action (`CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` opts out, 2.1.337). It also stops before it continues a session of another account or API key (`--allow-account-switch` or `CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1`, 2.1.341/2.1.348).
- Hooks: an `mcp_tool` hook retries and may run twice when its server restarts or drops; `"onFailure"` (`block` or `continue`) decides what happens when that fails (2.1.353/2.1.354). `PostToolUse` sees little or no output for commands moved to the background (`CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`, 2.1.349/2.1.352). Auto mode ignores approvals from skill, command and agent hooks (2.1.345). `SubagentStop` hooks can't block structured output or read it from `last_assistant_message` (added in 2.1.353, removed in 2.1.354), so run that check in a `PreToolUse` hook on `StructuredOutput`.
- Sandbox: commands no longer read saved SSH or cloud logins (`sandbox.filesystem.allowRead` or `sandbox.credentials.preset: "none"`, 2.1.341). Shell startup files run in an empty folder, so project aliases don't load (2.1.349). Unallowed sites fail at once (2.1.349). In auto mode `autoAllowBashIfSandboxed` no longer approves commands (2.1.345). Invalid values in managed `sandbox` settings are no longer ignored and can restrict commands or stop startup; `claude doctor` lists most of them (2.1.345).
- Login, settings and env: with `CLAUDE_CONFIG_DIR` set, `~/.claude` instructions stop loading (2.1.347). `ANTHROPIC_AUTH_TOKEN` with a custom `ANTHROPIC_BASE_URL` no longer sends `x-api-key` (2.1.353). Use `claude auth login|logout` (2.1.345). With `forceLoginOrgUUID` and `forceRemoteSettingsRefresh`, a session signed in to another organization may not start; run `claude auth logout`, then `claude auth login` (2.1.354). Signing out in a container with a mounted `.credentials.json` signs out the host too (2.1.348). TLS refuses certificates not marked as a CA (2.1.347).
- Proxies and MCP sign-in: some model requests now use paths under `/v1/messages/`, so proxy rules have to match that prefix (Pro, Max and Ultra with custom certificate or TLS settings now, all paid subscriptions behind a proxy or custom CA from January 5, 2027 or later; 2.1.352). HTTP hooks behind a proxy with the Bash sandbox on need their hosts in `sandbox.network.allowedDomains` (2.1.339). The experimental XAA sign-in for MCP servers is gone (`CLAUDE_CODE_ENABLE_XAA`, `claude mcp xaa`, `--xaa`); sign in again with normal OAuth in `/mcp` (2.1.352).
- Models: Opus 5.6 and Sonnet 5.6 become the defaults on most plans, with effort reset to medium. Sonnet 5.6 errors if `CLAUDE_CODE_EXTRA_BODY` sets thinking to `disabled` or `between_tools`. Pin models with `ANTHROPIC_DEFAULT_OPUS_MODEL`/`ANTHROPIC_DEFAULT_SONNET_MODEL` (2.1.354).

### Worth knowing
- `-p` fixes: exits no longer come early or late around background subagents, a usage update no longer causes a false exit `1`, and `--json-schema` is fixed (2.1.354). `--output-format json` adds `earlier_results` (2.1.353), and stream-json SDK runs add `keep_alive` lines (2.1.333).
- Long sessions and MCP: fixes for memory growth from chatty hooks and MCP servers, reconnect loops and transcripts that grew at each compaction (2.1.333–2.1.352). HTTP MCP servers reconnect after a restart (2.1.353). Background MCP results over 50,000 characters go to a file (2.1.346). `claude mcp get` shows secrets as `[REDACTED]` (2.1.346).
- New: an `Interrupt` hook event (2.1.335), `model` in hook input (2.1.345), per-parameter MCP deny/ask rules (2.1.352) and `sandbox.filesystem.ask` (2.1.354). Up to 64 subagents can run at once, up from 20 (`CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS`, 2.1.349).

### Changed in our image
- Claude Code `2.1.332` -> `2.1.358`; `@anthropic-ai/sandbox-runtime` stays `0.0.83`. The Linux sandbox now starts the system `bwrap`/`socat` (2.1.346) and finds `srt` on `PATH` (2.1.345), which match what this image installs.
- Our analysis: the new `claude accept-program [path]`, which is not in the upstream changelog, lets Claude Code run a program that was moved or newly installed, such as `git` or `bwrap`. With no path it lists what changed. Its messages say that commands run without the sandbox until you accept.
- Publishes ordered `<version>-r<number>` tags alongside `<version>-latest` and `<version>-<sha>`, with a GitHub Release (`claude-code-workbench-<version>-r<number>`) per build.

### Links
- [Upstream changelog (2.1.333–2.1.358)](https://github.com/anthropics/claude-code/blob/v2.1.358/CHANGELOG.md); its `Self-hosted runner:` breaking entries apply only if you run that runner, which this image does not set up
- [Upstream 2.1.358 release](https://github.com/anthropics/claude-code/releases/tag/v2.1.358)
