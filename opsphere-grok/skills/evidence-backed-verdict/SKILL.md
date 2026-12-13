---
name: evidence-backed-verdict
description: After macro_* or investigation_close, read the Veredicto section from tool text; do not re-parse JSON sections or raise confidence without explicit rejects/supports.
---


## Grok host boundary

Use only tools exposed by this session. `tools/list` means the host-provided catalog, not a tool to invent. Do not require general MCP resources or MCP prompts. Read bundled reference files directly when needed. Run investigations in this conversation; named workflows are skills, not permission to spawn an agent. Do not ask for credentials in chat. Configure providers in Opsphere Admin, with AWS in Cloud Catalog. Do not change infrastructure or store memory without the user authorization required by the workflow. An explicit instruction not to use Opsphere stops all Opsphere calls.

Read [the investigation workflow](references/workflow.md) before executing this skill.
