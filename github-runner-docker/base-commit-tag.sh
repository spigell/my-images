#!/usr/bin/env bash
# Prints the commit tag (<version>-<short sha>) of a published base image build,
# taken from its org.opencontainers.image.revision label. The Gemini runner
# workflow names its legacy tags after it, as it did before ordered builds.
#
# Prints nothing when the build has no such label.
#
# Usage: base-commit-tag.sh <owner> <image> <tag> <version>
# GHCR_TOKEN (optional) authenticates the registry token request.
set -euo pipefail

if [[ $# -ne 4 ]]; then
  echo "usage: $0 <owner> <image> <tag> <version>" >&2
  exit 2
fi

owner="$1"
image="$2"
tag="$3"
version="$4"
registry="https://ghcr.io/v2/${owner}/${image}"
accept='application/vnd.oci.image.index.v1+json,application/vnd.docker.distribution.manifest.list.v2+json,application/vnd.oci.image.manifest.v1+json,application/vnd.docker.distribution.manifest.v2+json'

auth=()
if [[ -n "${GHCR_TOKEN:-}" ]]; then
  # GHCR authenticates the token as the workflow actor.
  auth=(-u "${GITHUB_ACTOR:-token}:${GHCR_TOKEN}")
fi
token="$(curl -fsS "${auth[@]}" "https://ghcr.io/token?service=ghcr.io&scope=repository:${owner}/${image}:pull" | jq -r '.token')"

fetch() {
  curl -fsSL -H "Authorization: Bearer ${token}" -H "Accept: ${accept}" "${registry}/$1"
}

# A commit tag names itself; no label lookup is needed.
if [[ "${tag%%@*}" =~ ^.+-[0-9a-f]{6}$ ]]; then
  echo "${tag%%@*}"
  exit 0
fi

# A pinned tag@sha256:... reference is read by its digest.
reference="${tag}"
if [[ "${tag}" == *@* ]]; then
  reference="${tag#*@}"
fi
manifest="$(fetch "manifests/${reference}")"
if jq -e '.manifests' >/dev/null <<<"${manifest}"; then
  digest="$(jq -r '[.manifests[] | select(.platform.os == "linux" and .platform.architecture == "amd64")][0].digest // empty' <<<"${manifest}")"
  if [[ -z "${digest}" ]]; then
    echo "::error::${image}:${tag} has no linux/amd64 image" >&2
    exit 1
  fi
  manifest="$(fetch "manifests/${digest}")"
fi

config_digest="$(jq -r '.config.digest' <<<"${manifest}")"
revision="$(fetch "blobs/${config_digest}" | jq -r '.config.Labels["org.opencontainers.image.revision"] // empty')"
# Builds made before the shared workflow set the label have no commit tag to
# name; print nothing so the caller skips those tags.
if [[ ! "${revision}" =~ ^[0-9a-f]{6,}$ ]]; then
  echo "::warning::${image}:${tag} has no commit revision label; skipping its commit tag" >&2
  exit 0
fi

echo "${version}-${revision:0:6}"
