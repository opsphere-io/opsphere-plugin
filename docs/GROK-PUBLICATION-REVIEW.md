# Grok publication review candidate

Prepared on 2026-12-13. Nothing submitted or published by this change.

## Deliverables

- Editor: existing `.cursor-plugin/marketplace.json` selects `plugins/opsphere/`, candidate 1.0.32. The generated bundle contains 18 skills, 9 commands, 2 rules, 6 agents and one MCP.
- Terminal: `.grok-plugin/marketplace.json` selects `opsphere-grok/`, candidate 1.0.0 with 13 skills and one MCP, no hooks or agents.
- Bot: remote HTTP connector plus the Grok candidate skills. Native terminal validation does not establish Bot package acceptance.
- [Connection guide](GROK-CONNECTION-GUIDE.md), [Build acceptance](GROK-BUILD-TEST-CASES.md), [Bot acceptance](GROK-BOT-TEST-CASES.md).
- [Submission draft](grok/submission-draft.json) contains the publisher, supplied logo URL, description, exact component contents/references and xAI catalog entry template. It is review data, not an API payload to send blindly.

## Directory editing evidence

The authenticated editor of the existing Opsphere listing was inspected on 2026-12-13 without changing fields or saving. The Repository URL is locked to `impactotecnologico/mcp-ops-plugin` because the listing was imported from GitHub. Components are editable individually; the visible editor and menu expose no reimport/refresh action. The menu shows Verification requested. A maintainer-assisted source migration is needed to switch this listing to `opsphere-io/opsphere-plugin`; do not delete, unpublish or create a duplicate to bypass the lock.

The editor accepts a logo upload, not a Logo URL field. The owner-supplied https://opsphere.io/logo.png returned HTTP 200 and image/png, with dimensions 232×256. The selected submission logo is the existing `assets/logo-icon.svg`: 180×180 with a background plate, unchanged. The official form accepts a square SVG or PNG URL. The pinned release snapshot must use the selected asset's exact commit URL; the supplied PNG is preserved and no image is uploaded by these changes.

## Publication sequence after approval

1. Complete the real-client matrices, recording client versions and redacted results. If Bot presents an unrecognized OAuth identity/callback, resolve it through a narrow gateway change before release; no guessed callback is allowed.
2. Review/merge the gateway changes and deploy only if a runtime compatibility fix was required, through the normal separately authorized process. This change only adds guides/config aliases and contract tests.
3. Review the plugin revision and publish its source only when authorized. Prepare the 1.0.32 release notes from CHANGELOG; do not automatically promote another channel's version.
4. Regenerate submission-draft.json from that source. Record the exact public SHA in the external xAI catalog entry; null deliberately blocks submission today. Verify the remote source path exists at the SHA.
5. Ask directory maintainers to migrate the locked source. Update components from the approved package, preserving reference files; the draft lists references separately so a flat copy cannot silently omit provider instructions. If directory component delivery cannot carry references, use the full repository installation and explicitly disclose the limitation.
6. Submit the official web form for Cursor/Grok Build and Grok Bot only after actual local/app tests. Do not tick its test confirmation based on CI alone. Grok chat is still labeled Coming soon.
7. For the terminal catalog PR, add the pinned source entry to xai-org/plugin-marketplace `.grok-plugin/marketplace.json`, run its official index generator and validator, then request review. Keep the generated index tied to the same pin. No external PR is created by this change.
8. Verify discovery, installed version and read-only smoke from each accepted listing before enabling installation CTAs on the website. Each subsequent marketplace update requires its own review.

## Release boundary and recovery

Official review and source publication remain pending. Current local contract tests do not prove production OAuth/refresh, cross-workspace isolation or revocation for Grok Bot. Roll back a package through the supported client install flow to a known public revision, and a gateway change through its independent deployment workflow. Do not copy caches/tokens or revoke other apps to roll back.

Official references: https://grok.com/marketplace/submit-a-plugin · https://docs.grok.com/build/agents-window/reference/plugins · https://docs.grok.com/grok-bot/mcp · https://github.com/xai-org/plugin-marketplace
