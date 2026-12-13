# Opsphere for Grok

Review candidate, not an official marketplace listing. End-to-end OAuth and hosted Bot acceptance are pending; see [Build tests](../docs/GROK-BUILD-TEST-CASES.md) and [Bot tests](../docs/GROK-BOT-TEST-CASES.md).

The package ships 13 skills and one remote MCP server, with no hooks, executable runtime, agents or local credential files. Its native terminal manifest is `.grok-plugin/plugin.json`. `.mcp.json` is the terminal configuration; `mcp.json` carries the same HTTP server for host/import review. Grok Bot packaging must be accepted by its marketplace reviewer; do not claim the terminal manifest alone makes it installable in Bot.

## Try the local candidate in Grok Build Terminal

Run `grok plugin validate /absolute/path/to/opsphere-grok`, then install that local path using `grok plugin install`. Review the trust prompt. Open `/mcps`, select Opsphere and follow OAuth. Use the same account and explicitly choose the workspace. Do not copy another client's tokens or install a manual Opsphere MCP entry alongside this plugin.

After this revision is published, the terminal supports `grok plugin install https://github.com/opsphere-io/opsphere-plugin.git@<approved-ref>#opsphere-grok`. Replace the reference with the approved revision; the candidate is not on public main yet. Editor users should use the repository's `.cursor-plugin/marketplace.json`, which selects `plugins/opsphere/`.

## Grok Bot

For pre-publication acceptance, add a custom Remote HTTPS connector pointing at `https://mcp-cursor.opsphere.io/mcp` and complete its OAuth flow. The connector uses discovery/DCR; no static bearer token or client secret is shipped. If authentication fails, collect the redacted callback/client metadata and report it; do not change callback allowlists yourself. The package skills are candidate bundled instructions, not proof of Bot installation support.

Start with “Show my Opsphere usage” or “Check DNS, HTTP and TLS for example.com”. Use only tools the session exposes. General MCP resource browsing and MCP prompts are not required. Follow `opsphere-onboarding`; providers are configured in Opsphere Admin, with AWS in Cloud Catalog. Never paste credentials in chat.

## Data and account boundaries

Operational tool arguments and provider responses pass through the Opsphere gateway and this Grok host. Provider credentials stay in the tenant-scoped gateway; the host manages its own OAuth credentials. The selected workspace, subscription and permissions apply to every call. Memory writes need user approval and contain no secrets. Uninstalling does not revoke the gateway session; revoke only the intended session through account controls or support.

Maintainers generate `skills/` with `node scripts/sync-grok-package.mjs`; use `--check` in CI. Support: contact@opsphere.io. [Privacy](https://opsphere.io/en/privacy) · [Terms](https://opsphere.io/en/terms).
