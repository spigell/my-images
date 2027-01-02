# sshd-docker

Container image based on `linuxserver/openssh-server` with the `zmx` binary added from `ghcr.io/spigell/zmx-binary`.

## Version

The publish workflow takes the image version from `OPENSSH_SERVER_IMAGE_TAG` in the
Dockerfile: `version-10.3_p1-r2` gives `10.3.1`, published as `10.3.1-r<number>`,
`10.3.1-latest` and `10.3.1-<sha>`. The job fails when the value does not have the
form `version-<major>.<minor>_p<patch>-r<revision>`. A new OpenSSH version needs a
section in `CHANGELOG.md`.

