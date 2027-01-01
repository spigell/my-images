# Image Creator

## Purpose
Use these instructions when adding a brand-new image directory or wiring a new publish workflow. They focus on build flows, remote reusable workflows, and dispatch wiring.

## Instructions

### Build/publish model (context)
- Universal workbench (`universal-workbench-docker/`) is the base; downstream images layer on top.
- Event-driven via `repository_dispatch`:
  - `universal-workbench-publish` → `universal-workbench-updated`.
  - Downstreams (e.g., `google-gemini-publish`, `openai-codex-publish`) listen, rebuild, then emit their own updates (e.g., `gemini-workbench-updated`, `openai-codex-workbench-updated`).
  - Runner workflows (e.g., `github-runner-publish-gemini`, `github-runner-publish-codex`) listen for those downstream update events.
- Every image builds on pull requests and pushes to `main` for the same image and workflow paths. Pull requests and manual runs on other branches pass `dry-run: true`; only main publishes and dispatches downstream updates. Cancel older runs for the same pull request without canceling main runs.
- Some images have no upstream image dependency chain or downstream consumers, so they omit `repository_dispatch`.
- Keep downstream dispatch jobs named `trigger-downstreams`.
- Include the `shared/` build context when the Dockerfile copies repo helper scripts from `shared/` or the workflow already uses `build-contexts: shared=./shared`.

### Remote reusable workflow (shared)
- Most builds call `spigell/my-shared-workflows/.github/workflows/docker-build-release.yaml@main`.
- Pass `gh-token: ${{ github.ref == 'refs/heads/main' && secrets.IMAGES_PUBLISH_TOKEN || '' }}` so only main builds receive the publish token; dry-run builds use the read-only GitHub token.
- Key inputs:
  - `image-name`: registry/image name suffix (e.g., `codex-binary`).
  - `context`: path to the image directory.
  - `version`: tag to push (often `vX.Y.Z` or the upstream version).
  - `build-args`: newline list of `KEY=VALUE`.
- Pass `dry-run: ${{ github.ref != 'refs/heads/main' }}` on every build call. The shared workflow builds without pushing in dry-run mode.
- Outputs: `version`, `sha-tag`, `digest` (commonly reused by dependent builds and dispatch payloads).

### Creating a new image
1. **Scaffold directory**: Create `<image-name>-docker/` (or similar). Add a `Dockerfile`, supporting files, and `README.md`. Base off an existing sibling if similar. Only copy from `shared/` when the image needs repo helper scripts such as `setup-git-workbench` or `start-shell-mcp`.
2. **Update root README**: Add the image to the table with base and description.
3. **Add publish workflow** in `.github/workflows/<image>-publish.yaml`:
   - Triggers: always include `pull_request` and `push` to `main` with the same image and workflow paths, plus `workflow_dispatch`. Add `repository_dispatch` only when the image depends on another published image event.
   - If it depends on an upstream GHCR image such as `universal-workbench` or `debug-sre-workbench`, add a resolve job using `.github/actions/resolve-ghcr-tag` (payload > manual input > latest GHCR).
   - Add a build job that `uses: spigell/my-shared-workflows/.github/workflows/docker-build-release.yaml@main` with `image-name`, `context`, `version`, `build-args`, and the main-only `dry-run` expression (include upstream tags/digests as needed).
   - Add `build-contexts: shared=./shared` only when the Dockerfile consumes files from `shared/`.
   - If another image depends on this one, add `trigger-downstreams` with `if: github.ref == 'refs/heads/main'` using `peter-evans/repository-dispatch@v4` to emit an update event (keep the job name `trigger-downstreams`).
4. **Secrets and permissions**: The workflow expects `IMAGES_PUBLISH_TOKEN` for GHCR pushes and any dispatch jobs. Give pull request runs read-only token permissions; fork pull requests do not receive this secret and may fail or skip.
5. **Dispatch wiring**: Choose an event name that downstream workflows will watch (pattern: `<image>-updated`) only when this image has downstream consumers. If this image depends on another, add a `repository_dispatch` trigger to listen to that upstream event.
6. **Renovate & Versioning**:
   - **External Dependencies**: (e.g., `debian`, `kubectl`, `linuxserver/*`).
     - **Truth**: Managed exclusively in the Dockerfile via `ARG` with `# renovate:` annotations.
     - **Workflow**: No dynamic resolution. Workflows use the Dockerfile value.
   - **Internal Dependencies**: (e.g., `spigell/*` images).
     - **Truth**: Managed dynamically in Workflows via `resolve-ghcr-tag` (to support event-driven dispatches).
     - **Dockerfile**: The `ARG` (e.g., `UNIVERSAL_WORKBENCH_IMAGE_TAG`) is a local fallback only. Do not annotate for Renovate.
   - **Naming**: Use `_IMAGE_TAG` for images and `_GIT_REF` for Git.

### Git remote and approvals
- Keep PR summaries noting new workflows, dispatch events, and any version bump rationale.
