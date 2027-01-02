# zmx-binary changelog

## 1.0.2 (from 1.0.1)

### Breaking or needs action
- None found.

### Worth knowing
- An empty `TERM` now defaults to `xterm-256color` when a session starts; Ctrl C, SIGTERM and SIGHUP stop the client while `zmx attach` switches sessions.
- A switching client no longer applies its original `--labels` and command to the target session ([#319](https://github.com/neurosnap/zmx/issues/319)); OSC `133;A` prompt marks are no longer rewritten, so a resize no longer duplicates multi-line prompts ([#326](https://github.com/neurosnap/zmx/issues/326)).
- Fixes a daemon shutdown crash, a `zmx write` race that cut off output in canonical mode, and clients missing output because they subscribed after it was broadcast.

### Changed in our image
- zmx (`neurosnap/zmx`): `v1.0.1` -> `v1.0.2`; Zig `0.17.1` and `ubuntu:24.04` unchanged.

### Links
- [Upstream changelog (v1.0.2)](https://github.com/neurosnap/zmx/blob/v1.0.2/CHANGELOG.md)

## 1.0.1

### Changed in our image
- Builds publish ordered `1.0.1-r<number>` tags alongside `1.0.1-latest` and `1.0.1-<sha>`, with a GitHub release `zmx-binary-1.0.1-r<number>` per build.
- Base image: `scratch` (built with Zig `0.17.1` on `ubuntu:24.04`).
- Bundles zmx (`neurosnap/zmx`) `v1.0.1`.
