# agy-docker

This image layers the Antigravity CLI (`agy`) on top of
`ghcr.io/spigell/universal-workbench`.

## What the upstream installer does

The published installer at `https://antigravity.google/cli/install.sh`:

1. Detects OS and architecture, including `musl` vs `glibc` on Linux.
2. Fetches a platform manifest from the Antigravity release service.
3. Downloads the referenced payload and verifies its SHA-512 checksum.
4. Extracts the `antigravity` binary and installs it as `agy`.
5. Runs `agy install` to append a PATH export to shell profile files.

For container builds, this image keeps the artifact download and checksum
verification but skips shell-profile mutation. The binary is installed directly
to `/usr/local/bin/agy`, which is already on the workbench PATH.

## Versioned builds and release notes

On `main`, `.github/workflows/agy-publish.yaml` passes `build-number: ${{ github.run_number }}`
to `docker-build-release.yaml`, publishing `<version>-r<number>` alongside
`<version>-latest` and `<version>-<sha>`. After the image push succeeds, the
`publish-release` job runs `.github/actions/publish-image-release` to create a
GitHub Release tagged `agy-workbench-<version>-r<number>` (`--latest=false`):

`RELEASE_NOTES.md` is a changelog, newest first, with one `## <agy version>`
heading per update, such as `## 1.6.4 (from 1.5.19)`. Each release gets:

- the newest section, when it is new and belongs to the version built;
- a one-line note with the `universal-workbench` and `agent-usage-proxy` tags,
  when that section was published before (a rebuild);
- "No changelog was written" with a link upstream, when the version has no
  section. This never fails a build: the changelog is part of the update task and
  its review.

Add a section whenever `AGY_VERSION` changes. For a change of ours without a new
agy version, edit the newest section: changed text is published again.
