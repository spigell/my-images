# NotebookLM MCP Image

This image runs the pinned [`notebooklm-mcp-cli`](https://pypi.org/project/notebooklm-mcp-cli/)
MCP server over streamable HTTP. It is built on the universal workbench.

```bash
docker run --rm -p 8000:8000 \
  -v notebooklm-state:/root/.notebooklm-mcp-cli \
  ghcr.io/spigell/notebooklm-mcp:v0.21.3-latest
```

The entrypoint and command are `notebooklm-mcp --transport http --host 0.0.0.0 --port 8000`.

## Why the image ships a browser

A login built from copied cookies expires within a few hours. The upstream fix
for unattended use is a real Chromium in the same container. `nlm login` saves a
browser profile under `~/.notebooklm-mcp-cli/`. When the session goes stale, the
server relaunches that profile with `--headless=new` and refreshes the Google
session cookies itself. A browser sidecar reached over CDP is not supported for
this refresh, so the browser lives in this image.

### Chromium choice

Ubuntu's `chromium-browser` package only installs the snap, and snaps do not run
in containers. The image uses Playwright's managed Chromium (Chrome for Testing)
instead:

- It is pinned through the `playwright` npm version (`PLAYWRIGHT_VERSION` in the
  Dockerfile, which Renovate updates).
- `playwright install --with-deps` installs exactly the Ubuntu 24.04 libraries
  and fonts Chromium needs. Those fonts include Japanese and Chinese coverage
  (IPA Gothic and WenQuanYi), so Noto CJK is not added on top.
- Only the full browser is installed (`--no-shell`). The separate headless shell
  is not needed because nlm uses `--headless=new`.

## Contents

| Path | Purpose |
| --- | --- |
| `/usr/local/bin/notebooklm-mcp`, `/usr/local/bin/nlm` | MCP server and CLI from `notebooklm-mcp-cli` |
| `/usr/local/bin/nlm-chromium` | Chromium wrapper that nlm launches |
| `/usr/local/bin/nlm-login-viewer` | One-shot sign-in through noVNC |
| `/opt/ms-playwright` | Playwright-managed Chromium |
| `Xvfb`, `x11vnc` | Virtual display and VNC server for the viewer (Ubuntu packages) |
| `/usr/local/share/novnc` | noVNC web client (`NOVNC_VERSION`) |
| `/usr/local/bin/websockify` | websockify (`WEBSOCKIFY_VERSION`, installed without its optional deps) |

The image build runs smoke tests for `nlm-chromium --version`, `nlm --version`,
headless `--dump-dom` rendering, and an unprivileged (`uid 1000`, read-only
`HOME=/home/ubuntu`, stale cross-pod `SingletonLock`) test of both
`nlm-login-viewer --force` (real `nlm login` + noVNC Basic auth + Chromium
DevTools `/json/version`) and direct headless `nlm-chromium` launch.

## Environment

Set in the image:

| Variable | Value | Effect |
| --- | --- | --- |
| `NLM_BROWSER_PATH` | `/usr/local/bin/nlm-chromium` | nlm launches this browser for login and headless refresh |
| `NLM_AUTH_STORAGE` | `file` | credentials are stored as files in the state directory; pods have no OS keystore |

Not set in the image:

| Variable | Effect |
| --- | --- |
| `NOTEBOOKLM_ALLOWED_FILE_DIRS` | colon-separated directories MCP `source_add(source_type="file")` may read from; when unset, the HTTP server logs a startup warning and any path outside the upstream sensitive-path denylist (`.ssh`, `.aws`, `.config`, `.notebooklm-mcp-cli`, `/etc`, `.env*`, ...) can be uploaded |

Since `notebooklm-mcp-cli` 0.21.2, local file uploads, public sharing, invites,
Studio batch/pipeline runs and pipeline overwrites need `confirm=True` from the
MCP client; unconfirmed calls return a `confirmation_required` preview.

`nlm-chromium` reads:

| Variable | Default | Effect |
| --- | --- | --- |
| `NLM_CHROMIUM_BINARY` | `/opt/nlm-chromium/chrome` | browser binary to exec |
| `NLM_CHROMIUM_WINDOW_SIZE` | unset | `W,H` window size; the login viewer sets it |

The wrapper always adds `--disable-dev-shm-usage`. It adds `--no-sandbox` only
when Chromium's sandbox cannot work: when the process runs as root (the image
default) or when unprivileged user namespaces are blocked. When `XDG_CONFIG_HOME`,
`XDG_CACHE_HOME`, `XDG_DATA_HOME`, `XDG_STATE_HOME` (or a set `CHROME_CONFIG_HOME`)
are unset or not writable—such as in pods with `readOnlyRootFilesystem` and
`HOME=/home/ubuntu`—it redirects them to private subdirectories under
`${TMPDIR:-/tmp}/nlm-chromium-<uid>` so Chromium's Crashpad handler and helper
libraries do not fail on a read-only home directory. When `--user-data-dir` is
passed, it also removes stale `SingletonLock`, `SingletonSocket`, and
`SingletonCookie` entries left by a dead process or another pod's hostname
without touching any other profile files. All other arguments pass through
unchanged, and the wrapper `exec`s the browser so nlm tracks the real browser
PID.

## One-shot login with the noVNC viewer

The first sign-in must happen in a visible browser. Run it from a separate,
one-shot pod that uses this same image and mounts the same state volume at
`/root/.notebooklm-mcp-cli`. Stop the server pod first, or make sure it is not
running, so the two never write the profile at the same time. Then:

```text
Usage: NLM_VIEWER_PASSWORD=<secret> nlm-login-viewer [nlm login options...]
```

1. Start the login pod with `command: ["nlm-login-viewer"]` (override the image
   entrypoint) and `NLM_VIEWER_PASSWORD` from a Secret.
2. `kubectl port-forward pod/<login-pod> 6080:6080`
3. Open `http://127.0.0.1:6080/vnc.html?autoconnect=1&resize=scale` and log in
   to the page as `nlm` / `NLM_VIEWER_PASSWORD`.
4. Sign in to Google in the Chromium window within 5 minutes (nlm's login
   timeout).

The script starts Xvfb, then x11vnc on `127.0.0.1` only, then websockify/noVNC.
websockify requires HTTP Basic auth for both the web page and the WebSocket.
Right before launch, it removes any stale `SingletonLock`, `SingletonSocket`,
and `SingletonCookie` entries from the Chromium profile `nlm login` will use
(leaving all other state files untouched). It then runs `nlm login --storage file`
against the visible browser, with stdin closed so nlm asks no interactive
questions. When nlm finishes, the script stops the helpers and exits with nlm's
status. Extra arguments go to `nlm login`. For example, `--force` signs in again
even when the saved session still works, and `--clear` switches Google accounts.

| Variable | Default | Effect |
| --- | --- | --- |
| `NLM_VIEWER_PASSWORD` | required | Basic auth password for the viewer; read from the environment, never put on a command line |
| `NLM_VIEWER_USER` | `nlm` | Basic auth user |
| `NLM_VIEWER_LISTEN` | `127.0.0.1` | websockify bind address; `kubectl port-forward` reaches the pod's loopback |
| `NLM_VIEWER_PORT` | `6080` | websockify/noVNC port |
| `NLM_VIEWER_GEOMETRY` | `1280x800` | virtual screen and browser window size |
| `NLM_VIEWER_DISPLAY` | `:99` | X display |
| `NLM_VIEWER_VNC_PORT` | `5900` | x11vnc port on loopback |

After the login pod exits, start the server again on the same volume. From then
on, the server refreshes the session headlessly from the saved profile.

## Versions

`NOTEBOOKLM_MCP_CLI_VERSION` in the Dockerfile and the workflow `version`
(`v<version>`) move together. `PLAYWRIGHT_VERSION`, `NOVNC_VERSION`, and
`WEBSOCKIFY_VERSION` are Dockerfile `ARG`s with Renovate annotations.
