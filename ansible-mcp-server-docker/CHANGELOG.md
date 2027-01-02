# ansible-mcp-server changelog

## v26.12.0 (from v26.11.0)

### Breaking or needs action
- None found. Our analysis (`v26.11.0...v26.12.0` commits and `packages/ansible-mcp-server`): the server source is identical and its runtime dependency ranges are unchanged; only its test tooling (`vitest` 5.0.5 → 5.1.1) moved. The 10 MCP tools, their options and the environment variables they read are the same.

### Worth knowing
- The rest of the range changes the VS Code extension (an `ansible.completion.enabled` setting, Python interpreter resolution, a unified `ansible-creator` minimum version), CI and dev dependencies; none of it is bundled in this image.

### Changed in our image
- Ansible MCP server from `ansible/vscode-ansible` `v26.11.0` → `v26.12.0` (server reports version `1.30.0`). The local `workingDirectory` patch for `ansible_navigator` applies unchanged. Base image, entrypoint (`mcp-proxy`), port `8080` and start command are unchanged; upstream now pins pnpm `12.23.0`, which the build uses through corepack.

### Links
- [Upstream v26.12.0 release](https://github.com/ansible/vscode-ansible/releases/tag/v26.12.0); [v26.11.0...v26.12.0 comparison](https://github.com/ansible/vscode-ansible/compare/v26.11.0...v26.12.0)

## v26.11.0

### Changed in our image
- Builds publish ordered `v26.11.0-r<number>` tags alongside `v26.11.0-latest` and `v26.11.0-<sha>`, with a GitHub release `ansible-mcp-server-v26.11.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Ansible MCP server from `ansible/vscode-ansible` `v26.11.0`.
