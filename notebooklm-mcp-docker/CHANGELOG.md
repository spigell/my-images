# notebooklm-mcp changelog

## v0.21.3 (from v0.20.3)

### Breaking or needs action
- MCP calls now need `confirm=True`: `source_add(source_type="file")`, `notebook_share_public(is_public=True)`, `notebook_share_invite`, `pipeline(action="run")` with Studio steps and `batch(action="studio")`. Without it they return a `confirmation_required` preview. `pipeline(action="create")` needs `overwrite=True` to replace a pipeline, and pipelines can no longer delete notebooks (0.21.2).
- Local file uploads reject sensitive paths such as `.ssh`, `.aws`, `.gnupg`, `.config`, `.notebooklm-mcp-cli`, `/etc` and `.env*` (0.21.2).
- Gemini CLI support is gone from `nlm setup`, `nlm skill` and `nlm doctor`; `nlm setup add gemini` now prints Gemini desktop app steps (0.21.3).
- Our analysis (0.20.3 and 0.21.3 sources and a local `nlm login` run): `nlm login` stops when `NLM_AUTH_STORAGE` disagrees with an existing profile's saved mode. The image sets `file`, which matches profiles saved in this image.

### Worth knowing
- The credential helper no longer runs Python from an untrusted project directory ([GHSA-q56g-hvqw-f948](https://github.com/jacob-bd/gemini-notebook-mcp-cli/security/advisories/GHSA-q56g-hvqw-f948), 0.21.1).
- HTTP startup warns when `NOTEBOOKLM_ALLOWED_FILE_DIRS` is unset; set it to limit file uploads to chosen directories (0.21.2).
- Sites Studio artifacts no longer need a prompt (0.21.0); browser login waits for streamed account details before saving (0.21.3).

### Changed in our image
- Bundled `notebooklm-mcp-cli` `0.20.3` → `0.21.3`. Playwright `1.66.1`, entrypoint, port `8000`, `NLM_BROWSER_PATH` and `NLM_AUTH_STORAGE=file` are unchanged. Our analysis: the 55 MCP tool names and the Chromium launch arguments of `nlm login` are the same in both versions.

### Links
- [Upstream releases](https://github.com/jacob-bd/gemini-notebook-mcp-cli/releases) · [CHANGELOG](https://github.com/jacob-bd/gemini-notebook-mcp-cli/blob/v0.21.3/CHANGELOG.md)

## v0.20.3

### Changed in our image
- Builds publish ordered `v0.20.3-r<number>` tags alongside `v0.20.3-latest` and `v0.20.3-<sha>`, with a GitHub release `notebooklm-mcp-v0.20.3-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `notebooklm-mcp-cli` `0.20.3` with Playwright `1.66.1`.
