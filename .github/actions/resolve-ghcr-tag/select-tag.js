function parseVersion(tag) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/.exec(tag);
  if (!match) return null;
  const suffix = match[4] || '';
  // A prerelease version such as v0.39.0-spigell.0 carries the build suffix after it.
  const revision = /(?:^|-)r(\d+)$/.exec(suffix);
  return {
    version: match.slice(1, 4).map(BigInt),
    rank: revision ? 2 : /(?:^|-)latest$/.test(suffix) ? 1 : 0,
    revision: revision ? BigInt(revision[1]) : 0n,
  };
}

function compareTags(a, b) {
  const left = parseVersion(a);
  const right = parseVersion(b);
  if (!left || !right) return left ? 1 : right ? -1 : a.localeCompare(b);
  for (let i = 0; i < 3; i++) {
    if (left.version[i] !== right.version[i]) {
      return left.version[i] > right.version[i] ? 1 : -1;
    }
  }
  if (left.rank !== right.rank) return left.rank - right.rank;
  if (left.revision !== right.revision) {
    return left.revision > right.revision ? 1 : -1;
  }
  return a.localeCompare(b);
}

function selectTag(tags) {
  if (!tags.length) throw new Error('No tags found');
  return [...new Set(tags)].sort(compareTags).at(-1);
}

module.exports = { selectTag };
