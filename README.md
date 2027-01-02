# my-images

> This repository is maintained for personal use. Contributions are welcome, but no official support is provided.

Renovate is now run centrally from `my-renovate`; this repository no longer owns
the scheduled Renovate workflow or the shared Renovate configuration file.

Pull requests that change an image or its publish workflow build that image without
publishing it. Pushes to `main` publish and trigger downstream image builds.
Manual runs on other branches build without publishing. New commits cancel older
runs for the same pull request; main runs continue. The Codex and Pulumi two-image
pull request checks build the second image from the newest published first image,
so they do not verify both changed images together. Fork pull requests may fail
if they cannot access an upstream image. Merging a change to every publish
workflow file triggers one direct build and publish per image on `main`;
downstream dispatches can trigger additional builds.

Every image publishes ordered `<version>-r<number>` build tags alongside
`<version>-latest` and `<version>-<sha>`; the number is the run number of its
publish workflow. Each build on `main` also creates a GitHub Release tagged
`<image>-<version>-r<number>`, with the newest section of the image's
`CHANGELOG.md` when that section is new, a one-line note naming the base image
tags on a rebuild, or a note that no changelog was written. Renovate shows these
releases in downstream pull requests. Downstream builds receive the ordered tag
of the base build that triggered them.

## Available images

| Image directory | Base image | Extends with | Browse |
| --- | --- | --- | --- |
| `universal-workbench-docker/` | Ubuntu 24.04 | Go, Python, Node.js runtimes, shared tooling, and shell MCP server tooling (`mcp-proxy` + `mcp-shell`) | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/universal-workbench) |
| `openai-codex-docker/codex-binary/` | Scratch | Slim Codex binary artifact image | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/codex-binary) |
| `openai-codex-docker/` | Universal workbench | Codex CLI/binary and related tooling | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/codex-workbench) |
| `google-gemini-docker/google/` | Universal workbench | Gemini CLI stack | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/google-gemini-workbench) |
| `google-gemini-docker/spigell/` | Universal workbench | Custom Gemini CLI workbench (built from source) | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/spigell-gemini-workbench) |
| `agy-docker/` | Universal workbench | Antigravity CLI (`agy`) with upstream artifact checksum verification | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/agy-workbench) |
| `qwen-code-docker/` | Universal workbench | Qwen Code CLI and supporting tooling | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/qwen-workbench) |
| `github-runner-docker/` | Google Gemini workbench | GitHub Actions runner dependencies; built via a dedicated workflow | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/google-gemini-github-runner) |
| `github-runner-docker/` | Spigell Gemini workbench | GitHub Actions runner dependencies for forked Gemini; built via a dedicated workflow | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/spigell-gemini-github-runner) |
| `github-runner-docker/` | Codex workbench | GitHub Actions runner dependencies for Codex | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/codex-github-runner) |
| `pulumi-workbench-docker/` | Debug SRE workbench | Pulumi CLI with fail-fast Node diagnostics, pulumictl, kubectl, `@pulumi/mcp-server` | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/pulumi-workbench) |
| `pulumi-talos-cluster-workbench-docker/` | Pulumi workbench | Talosctl, K9s, and Talos tooling | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/pulumi-talos-cluster-workbench) |
| `debug-sre-workbench-docker/` | Universal workbench | Docker CLI, psql, kubectl, Helm, werf, hcloud, kube-lineage, Talosctl, K9s, ArgoCD, AWX CLI, etcdctl, HolmesGPT runtime, Poetry, uv | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/debug-sre-workbench) |
| `tenv-docker/` | Universal workbench | tenv with build-pinned Terraform and Terragrunt, plus cached AWS/Vault providers, AWS CLI v2, and on-demand OpenTofu | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/tenv-workbench) |
| `sshd-docker/` | linuxserver/openssh-server | OpenSSH server runtime with zmx binary | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/openssh-server) |
| `anki-desktop-docker/` | Universal workbench | Anki desktop tooling and defaults | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/anki-desktop-docker) |
| `zmx-binary/` | - | zmx binary image used by workbench builds | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/zmx-binary) |
| `github-mcp-server-docker/` | Universal workbench | GitHub MCP server | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/github-mcp-server) |
| `ansible-mcp-server-docker/` | MCP proxy base | Ansible MCP server exposed over HTTP | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/ansible-mcp-server) |
| `aws-mcp-server-docker/` | Universal workbench | Shared, preinstalled AWS EKS and Pricing MCP servers exposed over HTTP | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/aws-mcp-server) |
| `tavily-mcp-docker/` | Universal workbench | Tavily MCP server exposed over HTTP via mcp-proxy | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/tavily-mcp) |
| `mcp-google-service-docker/` | Universal workbench | Unmodified upstream Google Cloud MCP aggregation service exposed over HTTP | [explore.ggcr.dev](https://explore.ggcr.dev/?repo=ghcr.io/spigell/mcp-google-service) |

## Git setup helper

Every workbench image includes the `setup-git-workbench` helper under `/usr/local/bin` and preinstalls `vim` (including its configured plugins). Run the helper
once inside a container to configure your preferred Git identity and editor:

```bash
setup-git-workbench --name "Ada Lovelace" --email ada@example.com
```

Omit any flags to be prompted interactively for missing values. The script defaults to `vim` when no editor is supplied,
matching the editor bundled with each image.

The canonical script source lives at `shared/setup-git-workbench.sh` and is copied into each workbench image during the build.
