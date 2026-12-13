# Connect Opsphere to Grok

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

## Grok Build editor

1. Review candidate: import https://github.com/opsphere-io/opsphere-plugin as a marketplace in Customize, then select opsphere from plugins/opsphere/. Verify the approved revision is public first; this is not proof of an official listing.
2. Enable the remote MCP server and complete browser OAuth with the same account. Select the intended workspace explicitly. The existing cursor-mcp client ID and documented callbacks are retained.

## Grok Build Terminal

1. Review candidate: validate and install the obtained opsphere-grok/ directory with grok plugin validate and grok plugin install. Review the trust prompt. Do not install a manual Opsphere MCP entry at the same time.
2. Open /mcps, choose Opsphere and complete browser OAuth. The candidate uses discovery/DCR; do not set client_id, callback, bearer tokens or secrets yourself.
3. Use the package onboarding and investigation skills. End-to-end OAuth, refresh and workspace acceptance remain pending until recorded for this client version.

## Grok Bot

1. Review candidate: open Connect apps and Add a custom connector; choose Remote HTTPS and enter https://mcp-cursor.opsphere.io/mcp. Do not claim an official marketplace listing before it is accepted.
2. Complete the connector OAuth flow with the same Opsphere account and explicitly select the workspace. If the callback/client metadata is rejected, report the redacted shape; never weaken allowlists or copy credentials.
3. Use the available host tool catalog and the candidate opsphere-grok/ skills if this host loads them. General MCP resource browsing and MCP prompts are not required. Bot packaging and end-to-end OAuth acceptance are pending.
4. Configure provider credentials in Opsphere Admin; AWS uses Cloud Catalog. Never paste provider keys, passwords or tokens in chat.

## Verify

- After login, call ops_my_usage once and wait before any other tools/call; then ops_accounts_list if needed. Serialize Hub MCP calls on first connect; on BROKER_SUBPROCESS_BUSY wait retryAfterMs and retry once (not an auth failure).
- Use live MCP discovery; do not promise a fixed count of tools or change workspace to test connectivity.

## Acceptance boundary

Candidate packages and static validation do not establish a marketplace listing or end-to-end client support. Record the real-client matrix before submission. Uninstalling does not revoke the gateway OAuth session.
