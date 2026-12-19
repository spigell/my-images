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
COPY --chmod=0644 lib/nlm_viewer_auth.py /usr/local/lib/nlm-login-viewer/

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
    PYTHONPATH=/usr/local/lib/nlm-login-viewer NLM_VIEWER_PASSWORD=build-check \
      /opt/websockify/bin/python -W ignore -c 'import nlm_viewer_auth; nlm_viewer_auth.EnvBasicHTTPAuth()'; \
    nlm-login-viewer --help; \
    rm -rf "${smoke_home}"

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
