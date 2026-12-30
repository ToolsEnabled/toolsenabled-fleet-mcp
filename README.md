> **Historical — retired.** This repository is a frozen October 2026 snapshot and is no longer maintained. The current product is [TEHarness](https://github.com/ToolsEnabled/teharness) (v0.4.2), which bundles Fleet, ToolsEngine and Knowledge. Please use TEHarness instead of this repository.

# ToolsEnabled Fleet MCP

Vendor distribution boundaries and current review status: [docs/PLUGIN-POLICY.md](docs/PLUGIN-POLICY.md).

This repository contains the standalone Fleet MCP source and its coordination-only
Codex package. The source now includes published Fleet 1.9.1 from
[toolsenabled-engine](https://github.com/ToolsEnabled/toolsenabled-engine/tree/fleet-mcp-1.9.1-source),
plus the [maintenance candidate](docs/MAINTENANCE-20261019.md).
The Claude Code plugin is a separate product with separate versions.

Use [CODEX.md](CODEX.md) for the Codex package, the [host guide](docs/HOST-MODE.md)
for Linux/WSL, or the [OpenShell installer guide](installer/openshell/README.md).
The existing published 1.9.1 archives are on [toolsenabled.ai](https://toolsenabled.ai).
This candidate is not a newly qualified runtime archive or a directory approval.

Fleet is [MIT licensed](LICENSE); see [NOTICE](NOTICE),
[third-party notices](THIRD-PARTY-LICENSES.md) and [security reporting](SECURITY.md).

Native Windows host setup and release checks: [NATIVE-WINDOWS.md](docs/NATIVE-WINDOWS.md).
