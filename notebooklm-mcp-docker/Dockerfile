# syntax=docker/dockerfile:1.29

ARG UNIVERSAL_WORKBENCH_IMAGE_TAG=sha-dev
ARG NOTEBOOKLM_MCP_CLI_VERSION=0.21.3 # renovate: datasource=pypi depName=notebooklm-mcp-cli
ARG PLAYWRIGHT_VERSION=1.66.1 # renovate: datasource=npm depName=playwright
ARG NOVNC_VERSION=v1.7.0 # renovate: datasource=github-releases depName=novnc/noVNC
ARG WEBSOCKIFY_VERSION=0.13.0 # renovate: datasource=pypi depName=websockify

FROM ghcr.io/spigell/universal-workbench:${UNIVERSAL_WORKBENCH_IMAGE_TAG}
SHELL ["/bin/bash", "-euxo", "pipefail", "-c"]

USER root
ENV HOME=/root

ARG UNIVERSAL_WORKBENCH_IMAGE_TAG
ARG NOTEBOOKLM_MCP_CLI_VERSION
ARG PLAYWRIGHT_VERSION
ARG NOVNC_VERSION
ARG WEBSOCKIFY_VERSION

WORKDIR /opt/notebooklm-mcp

RUN XDG_BIN_HOME=/usr/local/bin \
    UV_PYTHON_INSTALL_DIR=/usr/local/share/uv-python \
    XDG_DATA_HOME=/usr/local/share/uv-data \
    uv tool install "notebooklm-mcp-cli==${NOTEBOOKLM_MCP_CLI_VERSION}"

# Chromium for `nlm login` and the server's headless auth self-heal.
# Ubuntu's chromium-browser is a snap stub, so use Playwright's managed build
# (pinned through the npm package) plus the Ubuntu libraries and fonts it needs.
# Xvfb and x11vnc back the one-shot noVNC login viewer.
RUN apt-get update; \
    apt-get install -y --no-install-recommends xvfb x11vnc; \
    PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright \
      npx --yes "playwright@${PLAYWRIGHT_VERSION}" install --with-deps --no-shell chromium; \
    mapfile -t chrome_bins < <(find /opt/ms-playwright -type f -name chrome -path '*/chromium-*' -perm -u+x); \
    test "${#chrome_bins[@]}" -eq 1; \
    install -d /opt/nlm-chromium; \
    ln -s "${chrome_bins[0]}" /opt/nlm-chromium/chrome; \
    npm cache clean --force; \
    rm -rf /root/.npm/_npx /var/lib/apt/lists/*

# noVNC web client and a dependency-free websockify (numpy, requests, redis and
# jwcrypto are optional imports that the login viewer does not use).
RUN install -d /usr/local/share/novnc; \
    curl -fsSL "https://github.com/novnc/noVNC/archive/refs/tags/${NOVNC_VERSION}.tar.gz" \
      | tar -xz --strip-components=1 -C /usr/local/share/novnc; \
    rm -rf /usr/local/share/novnc/{docs,snap,tests,utils}; \
    test -f /usr/local/share/novnc/vnc.html; \
    uv venv --no-cache --python /usr/bin/python3 /opt/websockify; \
    uv pip install --no-cache --python /opt/websockify/bin/python --no-deps "websockify==${WEBSOCKIFY_VERSION}"; \
    ln -s /opt/websockify/bin/websockify /usr/local/bin/websockify

COPY --chmod=0755 bin/nlm-chromium bin/nlm-login-viewer /usr/local/bin/

# The websockify auth plugin lives in the venv's site-packages so websockify
# imports it however it is started, without PYTHONPATH.
RUN --mount=type=bind,source=lib/nlm_viewer_auth.py,target=/tmp/nlm-viewer-lib/nlm_viewer_auth.py \
    site_packages="$(/opt/websockify/bin/python -c 'import sysconfig; print(sysconfig.get_path("purelib"))')"; \
    install -m 0644 /tmp/nlm-viewer-lib/nlm_viewer_auth.py "${site_packages}/nlm_viewer_auth.py"

ENV NLM_BROWSER_PATH=/usr/local/bin/nlm-chromium \
    NLM_AUTH_STORAGE=file

# Build-time smoke test: the wrapped browser, nlm and the viewer pieces run.
# A throwaway HOME/TMPDIR keeps nlm/Chromium state out of the image.
RUN smoke_home="$(mktemp -d)"; \
    export HOME="${smoke_home}" TMPDIR="${smoke_home}"; \
    nlm-chromium --version; \
    nlm --version; \
    dom="$(timeout 120 nlm-chromium --headless=new --disable-gpu \
      --user-data-dir="${smoke_home}/chrome" --dump-dom 'data:text/html,<p id="nlm-smoke">ok</p>')"; \
    grep -F 'nlm-smoke' <<<"${dom}"; \
    command -v Xvfb x11vnc; \
    websockify --help >/dev/null; \
    nlm-login-viewer --help; \
    rm -rf "${smoke_home}"

# Build-time smoke test under the pod's runtime constraints (uid 1000,
# HOME=/home/ubuntu read-only apart from /tmp, /dev/shm and a temp dir standing
# in for the mounted state volume, with stale cross-pod Singleton* locks):
# 1. websockify imports nlm_viewer_auth without PYTHONPATH;
# 2. nlm-login-viewer --force exposes Basic-auth noVNC and runs the real
#    `nlm login --storage file --force`, launching visible Chromium through
#    nlm-chromium until DevTools /json/version answers and nlm waits for sign-in;
# 3. direct nlm-chromium launch (as in headless refresh) also clears stale
#    Singleton* locks and answers on DevTools /json/version;
# 4. non-lock files in the state/profile dir stay untouched and uid 1000 writes
#    nothing outside /tmp, /dev/shm and the state volume.
RUN smoke_dir="$(mktemp -d)"; \
    chmod 0755 "${smoke_dir}"; \
    state_dir="${smoke_dir}/state"; \
    profile_dir="${state_dir}/chrome-profiles/default"; \
    mkdir -p "${profile_dir}"; \
    ln -s "other-pod-hostname-99999" "${profile_dir}/SingletonLock"; \
    ln -s "/tmp/.org.chromium.Chromium.stale/SingletonSocket" "${profile_dir}/SingletonSocket"; \
    ln -s "1234567890123456789" "${profile_dir}/SingletonCookie"; \
    printf 'keep-profile\n' > "${profile_dir}/sentinel"; \
    printf 'keep-state\n' > "${state_dir}/sentinel"; \
    chown -R 1000:1000 "${state_dir}"; \
    test ! -e /home/ubuntu/.notebooklm-mcp-cli && test ! -L /home/ubuntu/.notebooklm-mcp-cli; \
    ln -s "${state_dir}" /home/ubuntu/.notebooklm-mcp-cli; \
    ro_dirs=(); ro_modes=(); \
    viewer_pid=""; chrome_pid=""; \
    stop_group() { \
      local pgid="$1" p found; \
      kill -TERM -- "-${pgid}" 2>/dev/null || true; \
      for _ in $(seq 1 20); do \
        kill -0 -- "-${pgid}" 2>/dev/null || break; \
        sleep 0.25; \
      done; \
      kill -KILL -- "-${pgid}" 2>/dev/null || true; \
      wait "${pgid}" 2>/dev/null || true; \
      for _ in $(seq 1 10); do \
        found=0; \
        for p in /proc/[0-9]*; do \
          if grep -q '^Uid:[[:space:]]*1000[[:space:]]' "${p}/status" 2>/dev/null \
            && ! grep -q '^State:[[:space:]]*Z' "${p}/status" 2>/dev/null; then \
            kill -KILL "${p#/proc/}" 2>/dev/null || true; \
            found=1; \
          fi; \
        done; \
        [[ "${found}" -eq 0 ]] && break; \
        sleep 0.2; \
      done; \
    }; \
    cleanup_smoke() { \
      [[ -z "${viewer_pid}" ]] || stop_group "${viewer_pid}"; \
      [[ -z "${chrome_pid}" ]] || stop_group "${chrome_pid}"; \
      local i; \
      for (( i=${#ro_dirs[@]}-1; i>=0; i-- )); do \
        chmod "${ro_modes[$i]}" "${ro_dirs[$i]}" 2>/dev/null || true; \
      done; \
      rm -rf /home/ubuntu/.notebooklm-mcp-cli "${smoke_dir}" /tmp/nlm-chromium-1000 /tmp/.X11-unix /tmp/.X*-lock; \
    }; \
    trap cleanup_smoke EXIT; \
    for d in /home/ubuntu /home/ubuntu/.cache /home/ubuntu/.config /home/ubuntu/.local /home/ubuntu/.pki; do \
      if [[ -d "${d}" ]]; then \
        ro_dirs+=("${d}"); \
        ro_modes+=("$(stat -c '%a' "${d}")"); \
        chmod 0555 "${d}"; \
      fi; \
    done; \
    ! setpriv --reuid=1000 --regid=1000 --init-groups mkdir /home/ubuntu/.config 2>/dev/null; \
    sleep 0.05; \
    touch "${smoke_dir}/marker"; \
    setpriv --reuid=1000 --regid=1000 --init-groups \
      env -i PATH="/usr/bin:/bin" HOME=/home/ubuntu \
      /opt/websockify/bin/python -I -W ignore -c 'import nlm_viewer_auth, websockify; print(nlm_viewer_auth.__file__)'; \
    setsid setpriv --reuid=1000 --regid=1000 --init-groups \
      env -i PATH="/usr/local/bin:/usr/bin:/bin" HOME=/home/ubuntu LANG=C.UTF-8 PYTHONUNBUFFERED=1 \
      NLM_BROWSER_PATH=/usr/local/bin/nlm-chromium NLM_AUTH_STORAGE=file \
      NLM_VIEWER_PASSWORD=build-check NLM_VIEWER_PORT=16080 NLM_VIEWER_VNC_PORT=15900 \
      nlm-login-viewer --force >"${smoke_dir}/viewer.log" 2>&1 & \
    viewer_pid=$!; \
    url="http://127.0.0.1:16080/vnc.html"; \
    novnc_ready=0; \
    for _ in $(seq 1 60); do \
      if [[ "$(curl -s -o /dev/null -w '%{http_code}' "${url}" || true)" == "401" ]]; then \
        novnc_ready=1; break; \
      fi; \
      if ! kill -0 "${viewer_pid}" 2>/dev/null; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
      sleep 0.5; \
    done; \
    if [[ "${novnc_ready}" -ne 1 ]]; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
    test "$(curl -s -o /dev/null -w '%{http_code}' -u "nlm:build-check" "${url}")" = 200; \
    test "$(curl -s -o /dev/null -w '%{http_code}' -u "nlm:wrong" "${url}")" = 401; \
    cdp_ready=0; \
    for _ in $(seq 1 120); do \
      ver="$(curl -fsS http://127.0.0.1:9222/json/version 2>/dev/null || true)"; \
      if grep -qF '"webSocketDebuggerUrl"' <<<"${ver}"; then \
        cdp_ready=1; break; \
      fi; \
      if ! kill -0 "${viewer_pid}" 2>/dev/null; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
      sleep 0.5; \
    done; \
    if [[ "${cdp_ready}" -ne 1 ]]; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
    nlm_ready=0; \
    for _ in $(seq 1 40); do \
      if grep -qF 'Waiting for sign-in' "${smoke_dir}/viewer.log"; then \
        nlm_ready=1; break; \
      fi; \
      if ! kill -0 "${viewer_pid}" 2>/dev/null; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
      sleep 0.5; \
    done; \
    if [[ "${nlm_ready}" -ne 1 ]]; then cat "${smoke_dir}/viewer.log" >&2; exit 1; fi; \
    stop_group "${viewer_pid}"; \
    viewer_pid=""; \
    test "$(cat "${profile_dir}/sentinel")" = "keep-profile"; \
    test "$(cat "${state_dir}/sentinel")" = "keep-state"; \
    ln -sf "another-stale-pod-4242" "${profile_dir}/SingletonLock"; \
    ln -sf "/tmp/.org.chromium.Chromium.stale2/SingletonSocket" "${profile_dir}/SingletonSocket"; \
    ln -sf "9876543210987654321" "${profile_dir}/SingletonCookie"; \
    chown -h 1000:1000 "${profile_dir}/SingletonLock" "${profile_dir}/SingletonSocket" "${profile_dir}/SingletonCookie"; \
    setsid setpriv --reuid=1000 --regid=1000 --init-groups \
      env -i PATH="/usr/local/bin:/usr/bin:/bin" HOME=/home/ubuntu LANG=C.UTF-8 \
      nlm-chromium --remote-debugging-port=19223 --no-first-run --no-default-browser-check \
      --disable-extensions --user-data-dir=/home/ubuntu/.notebooklm-mcp-cli/chrome-profiles/default \
      --remote-allow-origins=http://127.0.0.1:19223 --headless=new \
      >"${smoke_dir}/headless.log" 2>&1 & \
    chrome_pid=$!; \
    headless_ready=0; \
    for _ in $(seq 1 60); do \
      ver="$(curl -fsS http://127.0.0.1:19223/json/version 2>/dev/null || true)"; \
      if grep -qF '"webSocketDebuggerUrl"' <<<"${ver}"; then \
        headless_ready=1; break; \
      fi; \
      if ! kill -0 "${chrome_pid}" 2>/dev/null; then cat "${smoke_dir}/headless.log" >&2; exit 1; fi; \
      sleep 0.5; \
    done; \
    if [[ "${headless_ready}" -ne 1 ]]; then cat "${smoke_dir}/headless.log" >&2; exit 1; fi; \
    stop_group "${chrome_pid}"; \
    chrome_pid=""; \
    test "$(cat "${profile_dir}/sentinel")" = "keep-profile"; \
    test "$(cat "${state_dir}/sentinel")" = "keep-state"; \
    stray="$(find / -xdev \( -path /tmp -o -path /dev/shm -o -path /proc -o -path /sys \) -prune \
      -o -user 1000 -newer "${smoke_dir}/marker" -print)"; \
    if [[ -n "${stray}" ]]; then echo "smoke test wrote outside /tmp: ${stray}" >&2; exit 1; fi

EXPOSE 8000

LABEL org.opencontainers.image.title="NotebookLM MCP Server" \
      org.opencontainers.image.description="NotebookLM MCP server image built on the universal workbench base image" \
      org.opencontainers.image.version="${NOTEBOOKLM_MCP_CLI_VERSION}" \
      org.opencontainers.image.source="https://github.com/spigell/my-images/notebooklm-mcp-docker" \
      com.spigell.workbench.base-image="universal-workbench" \
      com.spigell.workbench.base-image-tag="${UNIVERSAL_WORKBENCH_IMAGE_TAG}" \
      com.spigell.workbench.notebooklm-mcp-cli.version="${NOTEBOOKLM_MCP_CLI_VERSION}" \
      com.spigell.workbench.playwright.version="${PLAYWRIGHT_VERSION}" \
      com.spigell.workbench.novnc.version="${NOVNC_VERSION}" \
      com.spigell.workbench.websockify.version="${WEBSOCKIFY_VERSION}"

ENTRYPOINT ["notebooklm-mcp"]
CMD ["--transport", "http", "--host", "0.0.0.0", "--port", "8000"]
