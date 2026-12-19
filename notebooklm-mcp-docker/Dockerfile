# syntax=docker/dockerfile:1.29

ARG UNIVERSAL_WORKBENCH_IMAGE_TAG=sha-dev
ARG NOTEBOOKLM_MCP_CLI_VERSION=0.20.3 # renovate: datasource=pypi depName=notebooklm-mcp-cli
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
# A throwaway HOME keeps nlm/Chromium state out of the image.
RUN smoke_home="$(mktemp -d)"; \
    export HOME="${smoke_home}"; \
    nlm-chromium --version; \
    nlm --version; \
    dom="$(timeout 120 nlm-chromium --headless=new --disable-gpu \
      --user-data-dir="${smoke_home}/chrome" --dump-dom 'data:text/html,<p id="nlm-smoke">ok</p>')"; \
    grep -F 'nlm-smoke' <<<"${dom}"; \
    command -v Xvfb x11vnc; \
    websockify --help >/dev/null; \
    nlm-login-viewer --help; \
    rm -rf "${smoke_home}"

# Build-time smoke test of the login viewer as the pod's runtime user (uid 1000,
# HOME=/home/ubuntu). A stub `nlm` stands in for `nlm login`: it checks that
# noVNC answers behind Basic auth, then exits so the viewer stops its helpers.
# The pod's root filesystem is read-only, so fail on any file uid 1000 creates
# outside /tmp and /dev/shm.
RUN smoke_dir="$(mktemp -d)"; \
    chmod 0755 "${smoke_dir}"; \
    printf '%s\n' '#!/usr/bin/env bash' 'set -euo pipefail' \
      '[[ "$1" == login ]]' \
      'url="http://127.0.0.1:${NLM_VIEWER_PORT}/vnc.html"' \
      'test "$(curl -s -o /dev/null -w "%{http_code}" "${url}")" = 401' \
      'test "$(curl -s -o /dev/null -w "%{http_code}" -u "${NLM_VIEWER_USER}:${NLM_VIEWER_PASSWORD}" "${url}")" = 200' \
      'test "$(curl -s -o /dev/null -w "%{http_code}" -u "${NLM_VIEWER_USER}:wrong" "${url}")" = 401' \
      'echo "nlm stub: noVNC auth ok"' \
      > "${smoke_dir}/nlm"; \
    chmod 0755 "${smoke_dir}/nlm"; \
    touch "${smoke_dir}/marker"; \
    setpriv --reuid=1000 --regid=1000 --init-groups \
      env -i PATH="/usr/bin:/bin" HOME=/home/ubuntu \
      /opt/websockify/bin/python -I -W ignore -c 'import nlm_viewer_auth, websockify; print(nlm_viewer_auth.__file__)'; \
    setpriv --reuid=1000 --regid=1000 --init-groups \
      env -i PATH="${smoke_dir}:/usr/local/bin:/usr/bin:/bin" HOME=/home/ubuntu \
      NLM_VIEWER_PASSWORD=build-check NLM_VIEWER_PORT=16080 NLM_VIEWER_VNC_PORT=15900 \
      timeout 120 nlm-login-viewer; \
    stray="$(find / -xdev \( -path /tmp -o -path /dev/shm -o -path /proc -o -path /sys \) -prune \
      -o -user 1000 -newer "${smoke_dir}/marker" -print)"; \
    if [[ -n "${stray}" ]]; then echo "viewer wrote outside /tmp: ${stray}" >&2; exit 1; fi; \
    rm -rf "${smoke_dir}" /tmp/.X11-unix /tmp/.X*-lock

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
