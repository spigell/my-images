# tavily-mcp changelog

## 0.2.22 (from 0.2.20)

### Breaking or needs action
- None found. Tool names (`tavily_search`, `tavily_extract`, `tavily_crawl`, `tavily_map`, `tavily_research`), CLI options, environment variables (`TAVILY_API_KEY`, `TAVILY_HUMAN_ID`, `DEFAULT_PARAMETERS`), and stdio start behavior are unchanged.

### Worth knowing
- `tavily_research` falls back transparently to SSE streaming (`stream: true`) when the Tavily API returns HTTP 400 with `research_stream_required`, assembling the full report in memory with header, idle, and overall timeouts (0.2.21).
- `tavily_search` formatted text output now includes an `ID: <id>` line between `Title:` and `URL:` when a result provides an `id` field (0.2.22).

### Changed in our image
- Bundled `tavily-mcp` `0.2.20` → `0.2.22`; `mcp-proxy` entrypoint, port `8080`, and `universal-workbench` base resolution are unchanged.
- Ordered `0.2.22-r<number>` tags and per-build GitHub releases follow the existing publish workflow.

### Links
- [tavily-mcp 0.2.22 on npm](https://www.npmjs.com/package/tavily-mcp/v/0.2.22) · [tavily-ai/tavily-mcp](https://github.com/tavily-ai/tavily-mcp)

## 0.2.20

### Changed in our image
- Builds publish ordered `0.2.20-r<number>` tags alongside `0.2.20-latest` and `0.2.20-<sha>`, with a GitHub release `tavily-mcp-0.2.20-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles `tavily-mcp` `0.2.20`.
