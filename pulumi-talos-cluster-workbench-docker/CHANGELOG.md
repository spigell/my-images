# pulumi-talos-cluster-workbench changelog

## 3.267.0 (from 3.252.0)

### Breaking or needs action
- Inherited Pulumi CLI now fails affected DIY backend commands on deprecation warnings. If you used `PULUMI_DIY_BACKEND_IGNORE_DEPRECATION_WARNING`, rename it to `PULUMI_DIY_BACKEND_IGNORE_DEPRECATION_ERROR` to keep the override.
- Inherited Pulumi CLI removes `pulumi new --ai` and its `--language` option; use `pulumi neo`. Failed remote `pulumi up` and `pulumi deployment run` operations now exit nonzero.
- `--target-dependents` and `--exclude-dependents` now propagate through `.get()` resources; review targeted previews before applying updates. `pulumi deployment settings get --output=json` now returns `environmentVariables` as objects rather than names.
- `pulumi preview --import-file` no longer emits unknown values, and `pulumi import` rejects files that contain them; regenerate older import files if needed.
- `PULUMI_CREDENTIAL_STORE` enables optional encryption and `PULUMI_DEFAULT_ORGANIZATION` sets a default org; Go integrations must read logins from `credentials.json`'s `accounts` object. Interactive login no longer prompts to create a first project.
- Packer `1.16.3` no longer supports DSA (`ssh-dss`) SSH keys in the `null` builder: `temporary_key_pair_type = "dsa"` or a DSA `ssh_private_key_file` now fails validation; use `ed25519`, `ecdsa` or `rsa`.
- K9s `0.60.0` validates the `table`, `xray`, `yaml` and `logs` skin sections, which were previously unchecked. `xray` uses `cursorColor`/`cursorTextColor`, and `table.header`/`logs.indicator` are single colour objects. Check custom skins.
- Once rebuilt on `debug-sre-workbench` `v0.8.0`, the image inherits talosctl `1.15.0`. `talosctl upgrade` then defaults `--talos-version` to `1.15.0` (pass it explicitly to stay on your nodes' version), configs generated for 1.15+ use ECDSA P-384 keys, and `talosctl gen ca|crt|csr|key|keypair` are gone. talosctl `1.15.0` targets Kubernetes `1.33`–`1.38`, and the inherited kubectl `1.37.2` supports kube-apiserver `1.36`–`1.38`. See the `debug-sre-workbench` `v0.8.0` changelog.
- Inherited `@pulumi/mcp-server` 0.3.0 (Our analysis of the npm packages; upstream publishes no release notes): `neo-task-launcher` is now `neo-bridge`; `http` mode requires a bearer token (`MCP_HTTP_AUTH_TOKEN`) and listens on `127.0.0.1` unless `MCP_HTTP_HOST` is set; CLI tools run only in `MCP_ALLOWED_WORKDIRS` (default: the server's working directory); and remote providers need `MCP_ALLOW_REMOTE_PROVIDERS=true`.

### Worth knowing
- Neo preview/up tool results now include console URLs and update IDs, and `pulumi_up` skips a redundant preview. `up` and `preview` accept `--override-env`; `up`, `preview`, and `destroy` accept `--ignore-protect` for explicit protected-resource deletion.
- `pulumi stack migrate` re-encrypts secrets when moving stacks between backends. Component state migration fixes cover aliases, remote components, and ordering; `pulumi state promote` protects retained resources until generated code is added.
- Required plugins install automatically, including local plugin dependencies; `pulumi plugin` help explains this. Parallel installs, Python uv plugin installation, and concurrent `pulumi new` template cloning received fixes.
- K9s `0.60.0` accepts `-l` in the command prompt, keeps `-f` and the case of label selectors, rejects selectors with a blank key or value, skips namespace validation when `-n` is given, no longer binds the CronJob trigger/suspend keys in read-only mode, shows `SchedulingGated` pods, parses exec commands shell-aware, and adds a configurable context logo. The only valid `noIcons` key is `k9s.ui.noIcons`.

### Changed in our image
- Inherits Pulumi CLI `3.252.0` → `3.267.0` from `ghcr.io/spigell/pulumi-workbench` (same-run build on `main`) with `@pulumi/mcp-server` `0.2.0` → `0.3.0`; Packer `1.16.1` → `1.16.3`; K9s `0.51.0` → `0.60.0`.
- Ordered `3.267.0-r<number>` tags and per-build GitHub releases follow the existing publish workflow.

### Links
- [Pulumi releases](https://github.com/pulumi/pulumi/releases) · [Compare v3.252.0...v3.267.0](https://github.com/pulumi/pulumi/compare/v3.252.0...v3.267.0) · [Packer 1.16.3 changelog](https://github.com/hashicorp/packer/blob/v1.16.3/CHANGELOG.md) · [`@pulumi/mcp-server` on npm](https://www.npmjs.com/package/@pulumi/mcp-server) · [K9s v0.60.0](https://github.com/derailed/k9s/releases/tag/v0.60.0) · [Talos v1.15.0 release](https://github.com/siderolabs/talos/releases/tag/v1.15.0)

## 3.252.0

### Changed in our image
- Builds publish ordered `3.252.0-r<number>` tags alongside `3.252.0-latest` and `3.252.0-<sha>`, with a GitHub release `pulumi-talos-cluster-workbench-3.252.0-r<number>` per build.
- Base image: `ghcr.io/spigell/pulumi-workbench` (the build of the same run on `main`).
- Bundles Pulumi `3.252.0` from the base, K9s `0.51.0` and Packer `1.16.1`.
