---
name: configure-integration
description: Inspect which Opsphere integrations can be connected and guide secure setup in Opsphere Admin, without receiving credentials in Grok chat.
---

# Connect an integration

Use only the current host catalog. Call `ops_list_integrations` when available, for the active workspace. Only guide setup for an eligible provider; explain upgrade_required, beta or enterprise_only without collecting credentials.

Open Opsphere Admin from https://opsphere.io and select the intended workspace and integration. Enter credentials there. AWS accounts and SSO belong in Admin → Cloud Catalog. Do not ask the user to paste keys, passwords, authorization codes or tokens into chat, memory, context, plugin files or a shell command. Do not receive a secret just to forward it through a tool.

After the user finishes setup, use `ops_test_integration` only when advertised and appropriate to verify that workspace. Report provider name and masked status, never credential values. If setup is unavailable, report the gap. Removing an integration is a separate destructive request and requires explicit confirmation; never remove it as a troubleshooting shortcut.
