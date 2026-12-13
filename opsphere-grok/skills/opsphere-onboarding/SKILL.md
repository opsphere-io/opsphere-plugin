---
name: opsphere-onboarding
description: Start Opsphere in Grok Build or Grok Bot, verify the account and workspace, and route operational questions using available MCP tools.
---

# Start Opsphere

Opsphere is a remote operational gateway. The host supplies the available tool catalog. Do not invent a `tools/list` tool or require general MCP resources or prompts. Complete OAuth in this client; do not copy tokens from another application.

1. If the connector needs authentication, use its Connect or Authenticate action. Never ask for tokens or run a shell login script.
2. When advertised, call `ops_my_usage` once and wait for the result before another call. Otherwise continue with the tools the session exposes; its absence alone is not an authentication failure.
3. Keep the selected workspace. Inspect `ops_accounts_list` or `ops_context_status` only if advertised and relevant. Use the open-work-context skill for an explicit workspace change. Never switch to Personal automatically.
4. For one host, use endpoint-health. For an outage, incident-investigation. For failed pipelines, ci-investigation. For QA, use qa-test-investigation or qa-release-readiness. Use live evidence and report gaps.
5. Check `ops_list_integrations` for provider availability. Configure credentials in Opsphere Admin; AWS uses Cloud Catalog. Never ask for keys, passwords or tokens in chat.

Catalog visibility is not authorization. Every call is subject to workspace, plan, enabled tools, permissions, configured providers and limits. When the gateway reports stable catalog mode, changing workspace does not require reconnecting. If this host cannot refresh a future schema update, reload once. Do not retry quota or authorization denials.

On `BROKER_SUBPROCESS_BUSY`, serialize calls, wait the supplied retry interval and retry once. On authentication failure, use reconnect. An explicit user opt-out stops every Opsphere call, including indirect skill calls.
