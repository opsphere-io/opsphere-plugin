---
name: reconnect
description: Recover an Opsphere connector authentication failure in Grok Build or Grok Bot without copying credentials or switching workspace.
---

# Reconnect Opsphere

In Grok Build, open Customize and the installed Opsphere connector. In the terminal, open `/mcps` and select Opsphere. In Grok Bot, open the installed app and choose Authenticate or Reconnect. Complete browser OAuth in that destination client. If the installed client offers a different label, follow its authentication card rather than inventing commands.

Try authentication once; then, if advertised, call `ops_my_usage` alone. On persistent failure, report client/version, plugin version, selected workspace, time and the redacted error to contact@opsphere.io. Do not collect authorization codes, tokens, provider keys or credential files in conversation. Never copy token files, change callbacks or unlink workspaces to reconnect.

Removing a plugin does not revoke its server-side OAuth session. Revoke only the intended session through the supported account controls or support. Rate limits, unavailable integrations, plan denials and worker contention are not login failures.
