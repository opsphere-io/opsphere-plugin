---
name: open-work-context
description: Inspect and explicitly select an Opsphere workspace in Grok without inheriting or changing another client's selection.
---

# Select the work context

Inspect the active workspace with the advertised context/status tools. List authorized accounts or workspaces only through tools exposed in this session. Ask the user to disambiguate before opening a context if more than one matches. Use `ops_context_open` only when available and the user has selected the target; never guess an identifier, force Personal or switch workspaces to fix discovery.

Use the host catalog. Stable discovery remains visible across workspace changes, but execution checks the selected workspace, permissions, providers and limits on every call. Do not depend on general MCP resources or MCP prompts. Refresh the host catalog only if supported and requested by the gateway; do not invent a discovery tool.

Work context contains operational descriptions, never credentials. OAuth preferences may be shared by sessions with the same effective client ID; do not promise a separate Grok identity unless the gateway verifies one.
