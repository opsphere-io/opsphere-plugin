---
name: qa-test-investigation
description: Design focused QA cases and investigate suspected product defects with Opsphere evidence. Use for feature validation, reproduction, regression checks, and deciding whether a reported behavior is a bug.
---


## Grok host boundary

Use only tools exposed by this session. `tools/list` means the host-provided catalog, not a tool to invent. Do not require general MCP resources or MCP prompts. Read bundled reference files directly when needed. Run investigations in this conversation; named workflows are skills, not permission to spawn an agent. Do not ask for credentials in chat. Configure providers in Opsphere Admin, with AWS in Cloud Catalog. Do not change infrastructure or store memory without the user authorization required by the workflow. An explicit instruction not to use Opsphere stops all Opsphere calls.

Read [the investigation workflow](references/workflow.md) before executing this skill.
