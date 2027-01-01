// The text of one image build's GitHub release, taken from the image's
// CHANGELOG.md. The file is a changelog, newest first, with one
// `## <upstream version>` heading per update, such as `## 1.6.4 (from 1.5.19)`.
//
//   node release-notes.mjs <file> <version> <previous file> <rebuild note> [upstream url]
//
// It prints the newest section when it is new and belongs to <version>, and the
// rebuild note when that section was published before. A version without a
// section never fails a build: the release then says so and links upstream, if
// the image has an upstream. An image whose version is our own passes no URL.
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const HEADING = /^## +v?(\S+).*$/m;

/** The newest section: its version and its text without the heading. */
export const newestSection = (text) => {
  const start = text.match(HEADING);
  if (!start) return { version: undefined, body: text.trim() };
  const rest = text.slice(start.index + start[0].length);
  const next = rest.match(HEADING);
  return { version: start[1], body: (next ? rest.slice(0, next.index) : rest).trim() };
};

/** Whether the newest section describes `version` and holds text. */
export const hasNotes = (text, version) => {
  const newest = newestSection(text);
  return newest.version === version.replace(/^v/, '') && newest.body !== '';
};

export const releaseBody = ({ text, version, previous, rebuildNote, upstreamUrl }) => {
  if (!hasNotes(text, version)) {
    const missing = `No changelog was written for ${version}.`;
    return upstreamUrl ? `${missing} Upstream: ${upstreamUrl}` : missing;
  }
  const { body } = newestSection(text);
  return previous !== undefined && newestSection(previous).body === body ? rebuildNote : body;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, version, previousFile, rebuildNote, upstreamUrl] = process.argv.slice(2);
  if (!file || !version || !rebuildNote) {
    console.error('usage: release-notes.mjs <file> <version> <previous file> <rebuild note> [upstream url]');
    process.exit(2);
  }
  const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const previous = previousFile && existsSync(previousFile) ? readFileSync(previousFile, 'utf8') : undefined;
  if (!hasNotes(text, version)) console.error(`::notice file=${file}::No changelog for ${version} yet.`);
  process.stdout.write(`${releaseBody({ text, version, previous, rebuildNote, upstreamUrl })}\n`);
}
