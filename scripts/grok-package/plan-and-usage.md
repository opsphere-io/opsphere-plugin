---
name: plan-and-usage
description: Show the current Opsphere plan, usage and provider availability from the live gateway rather than plugin metadata.
---

# Plan and usage

Call `ops_my_usage` once when advertised, without parameters, and wait. Report the returned plan, usage, reset time and gaps. Use `ops_list_integrations` for current provider setup eligibility. Do not infer authorization from a tool appearing in the catalog or promise a fixed tool count. If these tools are absent in a direct corporate session, explain that the account controls are unavailable in this session.

Explain quota and plan denials without retries or workspace switching. Use links returned by the gateway for account actions. Do not collect payment details or credentials. Plugin installation and marketplace listing do not grant additional gateway permissions.
