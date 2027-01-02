# ansible-mcp-server changelog

## v26.11.0

### Changed in our image
- Builds publish ordered `v26.11.0-r<number>` tags alongside `v26.11.0-latest` and `v26.11.0-<sha>`, with a GitHub release `ansible-mcp-server-v26.11.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Ansible MCP server from `ansible/vscode-ansible` `v26.11.0`.
