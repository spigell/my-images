ARG KASMVNC_IMAGE_TAG=ubuntujammy # renovate: datasource=docker depName=lsiobase/kasmvnc
FROM lsiobase/kasmvnc:${KASMVNC_IMAGE_TAG}

ARG ANKI_VERSION=26.11 # renovate: datasource=github-releases depName=ankitects/anki
# Seed profile; init-anki-config copies it to /config/Anki2 on first start
ARG ANKI_DEFAULT_HOME=/defaults/Anki2
ARG ANKI_CONNECT_VERSION=25.2.25.0 # renovate: datasource=git-tags depName=https://git.sr.ht/~foosoft/anki-connect

COPY anki-home ${ANKI_DEFAULT_HOME}

# The base image's NodeSource node_18.x repo is gone (404) and breaks apt-get update; Anki does not need it
# The Anki archive's top folder name changes between releases, so it is extracted into a fixed one
RUN \
  rm -f /etc/apt/sources.list.d/nodesource.list && \
  apt-get update && \
  apt-get install -y anki jq wget zstd xdg-utils libxcb-xinerama0 libxcb-cursor0 && \
  dpkg --remove anki && \
  wget https://github.com/ankitects/anki/releases/download/${ANKI_VERSION}/anki-${ANKI_VERSION}-linux-x86_64.tar.zst && \
  mkdir anki-install && \
  tar --use-compress-program=unzstd --strip-components=1 -C anki-install -xf anki-${ANKI_VERSION}-linux-x86_64.tar.zst && \
  cd anki-install && ./install.sh && cd .. && \
  rm -rf anki-install anki-${ANKI_VERSION}-linux-x86_64.tar.zst && \
  apt-get clean && \
  anki -b ${ANKI_DEFAULT_HOME} -v && \
  mkdir -p ${ANKI_DEFAULT_HOME}/addons21/2055492159 && mkdir -p /tmp/anki-connect-extracted && \
  wget -O /tmp/anki-connect.tar.gz https://git.sr.ht/~foosoft/anki-connect/archive/${ANKI_CONNECT_VERSION}.tar.gz && \
  tar -xzf /tmp/anki-connect.tar.gz -C /tmp/anki-connect-extracted --strip-components=1 && \
  cp -v -r /tmp/anki-connect-extracted/plugin/* ${ANKI_DEFAULT_HOME}/addons21/2055492159/ && \
  rm /tmp/anki-connect.tar.gz

COPY ankiconnect-config.json ${ANKI_DEFAULT_HOME}/addons21/2055492159/config.json

VOLUME /config

COPY ./root /
