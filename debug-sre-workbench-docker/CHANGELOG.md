# debug-sre-workbench changelog

## v0.8.0 (from v0.7.0)

### Breaking or needs action
- talosctl `1.15.0`: `talosctl upgrade` now defaults `--talos-version` to talosctl's own version (`1.15.0`). Pass `--talos-version` explicitly to keep nodes on their current Talos version. Nodes on Talos 1.14+ get their upgrade image auto-detected; nodes before 1.14 need `--image`, which can't be combined with the other image flags.
- talosctl `1.15.0`: configs generated with `--talos-version` 1.15+ (the new default) use ECDSA P-384 PKI keys instead of Ed25519/P-256. Existing clusters keep their CAs unless you run `talosctl rotate-ca`.
- talosctl `1.15.0` removes `talosctl gen ca`, `gen crt`, `gen csr`, `gen key` and `gen keypair`. Only `gen config`, `gen secrets` and `gen secureboot` remain. `gen config --skip-k8s-etcd` is deprecated in favour of `--with-kubernetes=false`. `image list`, `image pull` and `debug` no longer fall back to the legacy API and need Talos 1.13+ nodes.
- Version support: the Talos 1.15 support matrix lists Kubernetes `1.33`–`1.38` and bundles Kubernetes `1.38.0`. kubectl stays at `1.37.2`, and under the Kubernetes version-skew policy (kubectl within one minor of kube-apiserver) it supports kube-apiserver `1.36`, `1.37` and `1.38`. Use a matching kubectl for clusters on `1.33`–`1.35`.
- Argo CD `3.6.6` (server side, not the bundled `argocd` CLI): its repo-server's bundled Helm `4.3.3` refuses every external (`http://`, `https://`, `file://`) `$ref` in a chart's `values.schema.json`, subcharts included. Applications then fail with `external schema $ref resolution is not supported`. Inline the definitions into the chart, or set `spec.source.helm.skipSchemaValidation: true` on the Application, which turns off all values schema validation. Argo CD `3.6.4` also makes the application controller exclude target resources that `resource.selectors` filters out.
- k9s `0.60.0` validates the `table`, `xray`, `yaml` and `logs` skin sections, which were previously unchecked. `xray` uses `cursorColor`/`cursorTextColor`, and `table.header`/`logs.indicator` are single colour objects. Check custom skins.

### Worth knowing
- `talosctl diskfree` (alias `df`) is new, along with `talosctl hypervisor`, `get smart`, `get bootdisk`/`systemdisk`, `logs --kind`, `gen config`/`gen secrets` `--with-kubernetes`/`--with-etcd`/`--with-pqc`, `rotate-ca --etcd`/`--with-pqc`, and Containers/VMs dashboard tabs. talosctl writes files that may hold secrets with mode `0600`.
- k9s `0.60.0` accepts `-l` in the command prompt, keeps `-f` and the case of label selectors, rejects selectors with a blank key or value, skips namespace validation when `-n` is given, no longer binds the CronJob trigger/suspend keys in read-only mode, shows `SchedulingGated` pods, parses exec commands shell-aware, and adds a configurable context logo. The only valid `noIcons` key is `k9s.ui.noIcons`.
- HolmesGPT `0.47.0`–`0.50.0`: mcp `1.30.0` and litellm `1.103.10`, and the internet toolset fetch handling was updated. The `0.49.0` breaking change (API key required for the Holmes HTTP API) applies only to Helm installs of the server, not to the `holmes` CLI in this image.
- hcloud `1.71.0`–`1.72.1` adds `hcloud server screenshot`, local VNC port forwarding, storage-box subaccount label commands and experimental Inference API support.
- helm-unittest `1.3.0` adds assertions on JSON/YAML embedded in strings, `isSome`/`isNotSome`, code coverage and opt-in `--parallel-level test`. `--failfast` no longer deletes snapshots of tests that did not run.
- etcdctl `3.7.4`/`3.7.5`: server and dependency fixes, including an RBAC range bypass fix. No etcdctl changes.
- Argo CD `3.6.2`–`3.6.7`: security and bug fixes, including the 3.6.3 advisories. `3.6.5` was never published.

### Changed in our image
- talosctl `1.14.6` → `1.15.0`, k9s `0.51.0` → `0.60.0`, HolmesGPT `0.46.0` → `0.50.0`, Argo CD CLI `3.6.1` → `3.6.7`, hcloud `1.70.2` → `1.72.1`, etcdctl `3.7.3` → `3.7.5`, helm-unittest `1.2.1` → `1.3.0`.
- Unchanged: kubectl `1.37.2`, Helm `3.19.5`, werf `2.31.1`, awxkit `24.6.1`, gcloud `581.0.0`.

### Links
- [Talos v1.15.0 release](https://github.com/siderolabs/talos/releases/tag/v1.15.0) · [Talos 1.15 support matrix](https://docs.siderolabs.com/talos/v1.15/getting-started/support-matrix) · [Kubernetes version-skew policy](https://kubernetes.io/releases/version-skew-policy/#kubectl)
- [k9s v0.60.0](https://github.com/derailed/k9s/releases/tag/v0.60.0) · [HolmesGPT 0.46.0...0.50.0](https://github.com/HolmesGPT/holmesgpt/compare/0.46.0...0.50.0) · [Argo CD v3.6.6](https://github.com/argoproj/argo-cd/releases/tag/v3.6.6) · [Argo CD upgrade guide](https://argo-cd.readthedocs.io/en/stable/operator-manual/upgrading/overview/)
- [hcloud releases](https://github.com/hetznercloud/cli/releases) · [helm-unittest v1.3.0](https://github.com/helm-unittest/helm-unittest/releases/tag/v1.3.0) · [etcd 3.7 changelog](https://github.com/etcd-io/etcd/blob/main/CHANGELOG/CHANGELOG-3.7.md)

## v0.7.0

### Changed in our image
- Builds publish ordered `v0.7.0-r<number>` tags alongside `v0.7.0-latest` and `v0.7.0-<sha>`, with a GitHub release `debug-sre-workbench-v0.7.0-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles kubectl `1.37.2`, Helm `3.19.5`, talosctl `1.14.6`, Argo CD `3.6.1` and HolmesGPT `0.46.0`.
