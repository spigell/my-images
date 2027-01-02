# universal-workbench changelog

## 1.8.0 (from 1.7.1)

### Breaking or needs action
- None found. Delve 1.28.0 removes its macOS native backend, which these Linux images never used.

### Worth knowing
- Go 1.27.5 carries security fixes to `encoding/json`, `encoding/json/v2`, `mime`, `mime/multipart` and `net/http`. The `mcp-shell` builder moves from Go 1.26 to Go 1.27.
- Node.js 26.15.0 is a security release (HTTP/2, TLS, crypto and fs fixes, OpenSSL 3.5.10). 26.14.0 adds `subprocess.timedOut`, `fs.mkstemp()` and test runner mock helpers.
- Rust 1.101.0 stabilizes `#[optimize]`, `-Cembed-metadata` and Cargo's `profile.trim-paths`. Some code that used to compile is now rejected: `#[cfg]` on expressions that would leave invalid syntax, mutating the matched place in match guards, and ambiguous tool attributes.
- golangci-lint 2.16.0 updates `depguard`, `errchkjson`, `exhaustive`, `gosec` (2.30.0), `govet-modernize` and `predeclared`, so existing code can get new findings.
- Delve 1.28.0 adds a timeout for expression evaluation and attaching by executable path.
- yq 4.55.1 adds the jq-style `startswith` and `endswith` operators.

### Changed in our image
- Go `1.27.4` → `1.27.5`, and the `mcp-shell` builder image `golang:1.26.5-bookworm` → `golang:1.27.5-bookworm`.
- Node.js `26.13.1` → `26.15.1`.
- Rust `1.100.0` → `1.101.0`.
- golangci-lint `2.15.0` → `2.16.0`.
- Delve `1.27.2` → `1.28.0`.
- yq `v4.54.3` → `v4.55.1`.
- Python `3.13.18`, `mcp-proxy` `v0.12.0`, `mcp-shell` `v0.7.0`, the `ubuntu:24.04` base and `zmx-binary` are unchanged.

### Links
- Go: [release history (go1.27.5)](https://go.dev/doc/devel/release#go1.27.minor)
- Node.js: [v26.14.0](https://github.com/nodejs/node/releases/tag/v26.14.0), [v26.15.0](https://github.com/nodejs/node/releases/tag/v26.15.0), [v26.15.1](https://github.com/nodejs/node/releases/tag/v26.15.1)
- Rust: [1.101.0](https://github.com/rust-lang/rust/releases/tag/1.101.0)
- golangci-lint: [v2.16.0](https://golangci-lint.run/docs/product/changelog/#2160)
- Delve: [v1.28.0](https://github.com/go-delve/delve/releases/tag/v1.28.0), [v1.27.2...v1.28.0](https://github.com/go-delve/delve/compare/v1.27.2...v1.28.0)
- yq: [v4.55.1](https://github.com/mikefarah/yq/releases/tag/v4.55.1)

## 1.7.1

### Changed in our image
- Builds publish ordered `1.7.1-r<number>` tags alongside `1.7.1-latest` and `1.7.1-<sha>`, with a GitHub release `universal-workbench-1.7.1-r<number>` per build.
- Base image: `ubuntu:24.04`, with `zmx-binary`.
- Bundles Go `1.27.4`, Python `3.13.18`, Node.js `26.13.1`, Rust `1.100.0`, `mcp-proxy` `v0.12.0` and `mcp-shell` `v0.7.0`.
