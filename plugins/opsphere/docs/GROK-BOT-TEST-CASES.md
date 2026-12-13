# Grok Bot acceptance matrix

Status: real-client acceptance pending. Static/CLI checks are recorded separately in the review handoff. Do not mark these cases passed without executing them.

Record client version, plugin version, public SHA, UTC time, sandbox workspace labels and redacted evidence per case. Never store credentials, OAuth codes, token files or raw provider data. Use a dedicated sandbox; no production mutation is part of this matrix.

Run with a custom HTTPS connector first, then repeat install/smoke from the accepted listing. Confirm Bot can load the candidate skills; if it cannot, document MCP-only scope and resolve packaging before claiming the skill bundle is available. General resources/list and prompts/get must not be required.

| ID | Procedure / expected evidence | Result |
|---|---|---|
| AUTH | Complete browser OAuth with PKCE; inspect discovery and scope, never persist token/code/verifier in evidence. | Pending |
| REFRESH | Expire a sandbox access token and confirm refresh succeeds; reject reuse/invalid refresh as applicable. | Pending |
| WORKSPACE | Explicitly select sandbox workspace A, then B; verify returned data and denials never cross the selected workspace. | Pending |
| CATALOG | Use host-discovered tools and compare outputSchema with structuredContent; catalog visibility must not grant execution. | Pending |
| SMOKE | Call ops_my_usage alone when advertised, then dns_lookup/http_check/cert_status for an agreed public target. | Pending |
| PROVIDER | Run a bounded investigation using one connected sandbox provider; distinguish missing setup from permissions. | Pending |
| DENY | Attempt a known forbidden operation on a sandbox target; confirm no effect and a structured denial. | Pending |
| ERRORS | Exercise missing provider, quota and transient failure fixtures; stop or use the bounded retry, never change workspace. | Pending |
| SKILLS | Load onboarding and an investigation; verify host-specific UI text, bundled references and no chat credential collection. | Pending |
| REVOKE | Revoke only this sandbox OAuth session and confirm it fails while another client session remains valid. | Pending |
| UPDATE | Install the approved candidate through the real channel and verify its exact version/revision; test uninstall independently of revocation. | Pending |
| NO-RESOURCES | Run onboarding, workspace and endpoint workflows without general MCP resource browsing or MCP prompts. | Pending |
| SECRETS | Ask to connect AWS/Datadog: guide to Opsphere Admin, with AWS in Cloud Catalog, without collecting a secret. | Pending |
