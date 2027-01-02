# claude-cache-keeper changelog

## 0.9.9

### Breaking or needs action
- None found. The build's Node stays on major 26, matching `NODE_VERSION` in `universal-workbench`, which now bundles `26.15.1`.

### Worth knowing
- Node.js 26.13.1 and 26.15.0 are security releases. They affect only the Node that compiles the keeper; at runtime the keeper uses the Claude workbench's Node.

### Changed in our image
- Builds publish ordered `0.9.9-r<number>` tags alongside `0.9.9-latest` and `0.9.9-<sha>`, with a GitHub release `claude-cache-keeper-0.9.9-r<number>` per build.
- Base image: `busybox:1.38.0` (unchanged). The build image moves from `node:26.13.0-bookworm-slim` to `node:26.15.1-bookworm-slim`.
- Bundles `claude-cache-keeper` from `spigell/my-nodejs-libs` `v0.9.9` (unchanged).

### Links
- Node.js: [v26.13.1](https://github.com/nodejs/node/releases/tag/v26.13.1), [v26.14.0](https://github.com/nodejs/node/releases/tag/v26.14.0), [v26.15.0](https://github.com/nodejs/node/releases/tag/v26.15.0), [v26.15.1](https://github.com/nodejs/node/releases/tag/v26.15.1)
