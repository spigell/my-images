# openssh-server changelog

## 10.6.2 (from 10.3.1)

### Breaking or needs action
- The image version is now taken from `OPENSSH_SERVER_IMAGE_TAG` (`version-10.6_p2-r0` gives `10.6.2`) instead of the commit sha. Tags `<sha>-latest` and `<sha>-<short sha>` get no more updates: move a pin once to `10.6.2-r<number>` (or `10.6.2-latest`).
- On Linux, sshd now stops when it cannot turn on its seccomp sandbox or `NO_NEW_PRIVS`; before, it logged the error and went on (10.4). Check this when the container runs with a custom seccomp profile.
- Clients that send other messages during a key re-exchange are disconnected (10.4); this can affect old or unusual SSH clients.
- The `ssh` client refuses user names with a backslash or a dollar sign on the command line; the `User` option in its config still takes them (10.6).

### Worth knowing
- 10.4, 10.5 and 10.6 each contain security fixes. Compression is less effective because of one of them (10.6).
- `sshd -G` prints directive names in mixed case, such as `PubkeyAuthentication`; scripts that match lower case need a change (10.4).

### Changed in our image
- Builds publish ordered `10.6.2-r<number>` tags alongside `10.6.2-latest` and `10.6.2-<sha>`, with a GitHub release `openssh-server-10.6.2-r<number>` per build.
- Base image: `linuxserver/openssh-server` `version-10.3_p1-r2` -> `version-10.6_p2-r0`, with `zmx-binary` and `debug-sre-workbench` tools.

### Links
- OpenSSH release notes: [10.4](https://www.openssh.com/txt/release-10.4), [10.5](https://www.openssh.com/txt/release-10.5), [10.6](https://www.openssh.com/txt/release-10.6)
