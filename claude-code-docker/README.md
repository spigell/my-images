# Claude Code Container Images

This directory provides a Dockerfile for the Claude Code Workbench.
The image includes sandbox prerequisites for Claude Code:
- `bubblewrap` (`bwrap`)
- `socat`
- `@anthropic-ai/sandbox-runtime` (`srt`)

## Building the Claude Code image

```bash
docker build \
  -f Dockerfile \
  --build-arg CLAUDE_CODE_VERSION=2.1.358 \
  --build-arg SANDBOX_RUNTIME_VERSION=0.0.84 \
  -t ghcr.io/example/claude-code:2.1.358 \
  .
```

## Verify sandbox dependencies

```bash
bwrap --version
socat -V
srt --help
```

Sandbox runtime 0.0.84 adds network request allow/deny rules. This image does not
set them. The runtime's network proxy supports `--parent-proxy` for forwarding
requests through an upstream proxy; this image does not configure one.

## Docker Compose

The included `docker-compose.yaml` builds the primary Claude Code image.

## Versioned builds and release notes

Like `agy-workbench`, `main` builds publish ordered `<version>-r<number>` tags and a GitHub Release
`claude-code-workbench-<version>-r<number>` from the newest section of `CHANGELOG.md`; add a
`## <version> (from <previous version>)` section whenever `CLAUDE_CODE_VERSION` changes.
