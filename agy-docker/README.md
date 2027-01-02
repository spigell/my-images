# agy-docker

This image layers the Antigravity CLI (`agy`) on top of
`ghcr.io/spigell/universal-workbench`.

## How agy is installed

The Dockerfile downloads the GitHub release archive for `AGY_VERSION` from
`https://github.com/google-antigravity/antigravity-cli/releases`, choosing
`agy_cli_linux_x64.tar.gz` for `amd64` and `agy_cli_linux_arm64.tar.gz` for
`arm64`. It extracts the `antigravity` binary, installs it as
`/usr/local/bin/agy` (already on the workbench PATH), and adds an
`antigravity` symlink. It verifies no checksum and changes no shell
profile.

The upstream installer (`https://antigravity.google/cli/install.sh`), which
fetches a platform manifest, verifies a SHA-512 checksum, and runs
`agy install` to edit shell profiles, is not used.

## Versioned builds and release notes

On `main`, `.github/workflows/agy-publish.yaml` passes `build-number: ${{ github.run_number }}`
to `docker-build-release.yaml`, publishing `<version>-r<number>` alongside
`<version>-latest` and `<version>-<sha>`. After the image push succeeds, the
`publish-release` job runs `.github/actions/publish-image-release` to create a
GitHub Release tagged `agy-workbench-<version>-r<number>` (`--latest=false`):

`CHANGELOG.md` is a changelog, newest first, with one `## <agy version>`
heading per update, such as `## 1.6.4 (from 1.5.19)`. Each release gets:

- the newest section, when it is new and belongs to the version built;
- a one-line note with the `universal-workbench` and `agent-usage-proxy` tags,
  when that section was published before (a rebuild);
- "No changelog was written" with a link upstream, when the version has no
  section. This never fails a build: the changelog is part of the update task and
  its review.

Add a section whenever `AGY_VERSION` changes. For a change of ours without a new
agy version, edit the newest section: changed text is published again.
