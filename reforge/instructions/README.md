# Agent instructions

Procedures for maintaining container images, MCP tooling, and agent workbenches in this repository. The toolchain area's step notes name these files, and agents read them directly from the checkout.

| File | When to read |
| --- | --- |
| [image-creator.md](image-creator.md) | Create new container images in the my-images repo and wire them into the shared publish/dispatch workflows and reusable remote workflows. |
| [mcp-tooling-maintainer.md](mcp-tooling-maintainer.md) | Maintain shell MCP tooling, dedicated MCP server images, and related MCP-facing docs/configuration in the my-images repo. |
| [agent-workbench-updater.md](agent-workbench-updater.md) | Maintain agent-facing CLI workbench images, their shipped defaults, and downstream publish wiring in the my-images repo. |

These files are agent instructions, not documentation: change them by the same rules as the toolchain area's step details in `spigell/my-renovate` (`reforge/areas/toolchain.yaml`), with the operator's approval and a reviewed PR. Keep each rule in one place only: here, in the step details, or in a component's README.
