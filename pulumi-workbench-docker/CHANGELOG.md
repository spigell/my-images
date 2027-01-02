# pulumi-workbench changelog

## 3.267.0 (from 3.252.0)

### Breaking or needs action
- DIY backend deprecation warnings now fail affected backend commands. If you used `PULUMI_DIY_BACKEND_IGNORE_DEPRECATION_WARNING`, rename it to `PULUMI_DIY_BACKEND_IGNORE_DEPRECATION_ERROR` to keep the override.
- `pulumi new --ai` and its `--language` option were removed; use `pulumi neo`. Remote `pulumi up` and `pulumi deployment run` now exit nonzero when deployment fails.
- `--target-dependents` and `--exclude-dependents` now propagate through resources read with `.get()`; review targeted previews before applying updates. `pulumi deployment settings get --output=json` now returns `environmentVariables` as objects rather than names.
- `pulumi preview --import-file` no longer emits unknown values, and `pulumi import` rejects files that contain them; regenerate older import files if needed.
- Login and credentials: `PULUMI_CREDENTIAL_STORE` enables optional encryption and `PULUMI_DEFAULT_ORGANIZATION` sets a default org; Go integrations must read logins from `credentials.json`'s `accounts` object. Interactive login no longer prompts to create a first project.

### Worth knowing
- `pulumi neo` preview/up tool results now include console URLs and update IDs, and `pulumi_up` no longer runs a redundant preview. `up` and `preview` accept `--override-env`; `up`, `preview`, and `destroy` accept `--ignore-protect` for explicit protected-resource deletion.
- `pulumi stack migrate` moves a stack between backends and re-encrypts secrets. Component state migrations now run for aliased and remote components and report diagnostics; `pulumi state promote` protects retained resources until generated code is added.
- Plugin installation is automatic for required packages, including local plugin dependencies; `pulumi plugin` help now explains this. Parallel installs, Python uv plugin installation, and concurrent `pulumi new` template cloning received fixes.

### Changed in our image
- Pulumi CLI `3.252.0` → `3.267.0`; `@pulumi/mcp-server` stays at `0.2.0`. Base: `ghcr.io/spigell/debug-sre-workbench` (resolved published tag or dispatch tag).
- Ordered `3.267.0-r<number>` tags and per-build GitHub releases follow the existing publish workflow.

### Links
- [Pulumi releases](https://github.com/pulumi/pulumi/releases) · [Compare v3.252.0...v3.267.0](https://github.com/pulumi/pulumi/compare/v3.252.0...v3.267.0)

## 3.252.0

### Changed in our image
- Builds publish ordered `3.252.0-r<number>` tags alongside `3.252.0-latest` and `3.252.0-<sha>`, with a GitHub release `pulumi-workbench-3.252.0-r<number>` per build.
- Base image: `ghcr.io/spigell/debug-sre-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles Pulumi `3.252.0` with `@pulumi/mcp-server` `0.2.0`.
