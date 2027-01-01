# openssh-server changelog

## 10.3.1

### Breaking or needs action
- The image version is now taken from `OPENSSH_SERVER_IMAGE_TAG` (`version-10.3_p1-r2` gives `10.3.1`) instead of the commit sha. Tags `<sha>-latest` and `<sha>-<short sha>` get no more updates: move a pin once to `10.3.1-r<number>` (or `10.3.1-latest`).

### Changed in our image
- Builds publish ordered `10.3.1-r<number>` tags alongside `10.3.1-latest` and `10.3.1-<sha>`, with a GitHub release `openssh-server-10.3.1-r<number>` per build.
- Base image: `linuxserver/openssh-server:version-10.3_p1-r2`, with `zmx-binary` and `debug-sre-workbench` tools.
- Bundles OpenSSH `10.3_p1`.
