# anki-desktop-docker changelog

## 26.11 (from 25.02.5)

### Breaking or needs action
- `anki.importing` and `anki.exporting` were removed (26.09). Only `AnkiPackageImporter` and `AnkiPackageExporter` remain, as deprecated compatibility wrappers that upstream tested only with AnkiConnect and plans to remove. Other add-ons in a persisted `/config/Anki2/addons21` that use these modules stop loading.
- Base image: no change, stays `lsiobase/kasmvnc:ubuntujammy`. The 25.07 launcher needed glibc 2.36, but 26.05 replaced it, and the 26.11 Linux x86_64 build needs only glibc 2.35+, which jammy ships.
- AnkiConnect: no change, stays `25.2.25.0`. Its imports of `anki.exporting.AnkiPackageExporter` and `anki.importing.AnkiPackageImporter` resolve to the 26.09 compatibility wrappers, which log deprecation warnings.

### Worth knowing
- Security fixes across the range: sound file references could write files to arbitrary locations on Linux (25.02.6); a malicious website could read local files through Anki's local media server (25.09.3); importing an untrusted `.apkg` could read local files (25.09.4); notes could read local files in the editor and "Open image" ran unchecked files (26.09); external links in deck descriptions could manipulate the overview page (26.09.2); shared decks could run arbitrary code through iframes in the editor ([GHSA-j9v5-m549-cg6c](https://github.com/ankitects/anki/security/advisories/GHSA-j9v5-m549-cg6c), 26.09.4; [GHSA-gfvm-4968-jp9m](https://github.com/ankitects/anki/security/advisories/GHSA-gfvm-4968-jp9m) in the same release is macOS-only); popups could embed links with dangerous URL schemes without warnings ([GHSA-3rcg-pf7w-gcx9](https://github.com/ankitects/anki/security/advisories/GHSA-3rcg-pf7w-gcx9), 26.09.5).
- Packaging: 25.07 moved to a terminal-based uv launcher. 26.05 replaced that with a self-contained archive that installs without network access and bundles Python 3.13 and Qt 6.11 (6.11.2 since 26.09). The remaining Qt5 compatibility code was removed in 25.07.
- The Linux release file is now `anki-<version>-linux-x86_64.tar.zst` (formerly `-linux-qt6`), and since 26.09.3 its top folder carries the version name.
- 26.11 adds a `{{type:ci:}}` template filter for case-insensitive answer checking, search syntax for numeric fields and ranges, faster browser selections, and lower memory use in full syncs. FSRS is at 6.6.2 since 26.09.

### Changed in our image
- Anki (`ankitects/anki`): `25.02.5` -> `26.11`. The build downloads `anki-26.11-linux-x86_64.tar.zst` and extracts it into a fixed folder before running its `install.sh`.
- Base image `lsiobase/kasmvnc:ubuntujammy` and AnkiConnect `25.2.25.0` are unchanged.

### Links
- [Upstream 26.11 release](https://github.com/ankitects/anki/releases/tag/26.11)
- [Upstream 26.09 release (legacy module removal)](https://github.com/ankitects/anki/releases/tag/26.09)
- [Upstream 26.05 release (new installer)](https://github.com/ankitects/anki/releases/tag/26.05)
- [Upstream releases 25.02.6 to 26.11](https://github.com/ankitects/anki/releases)

## 25.02.5

### Changed in our image
- Builds publish ordered `25.02.5-r<number>` tags alongside `25.02.5-latest` and `25.02.5-<sha>`, with a GitHub release `anki-desktop-docker-25.02.5-r<number>` per build.
- Base image: `lsiobase/kasmvnc:ubuntujammy`.
- Bundles Anki `25.02.5` with AnkiConnect `25.2.25.0`.
