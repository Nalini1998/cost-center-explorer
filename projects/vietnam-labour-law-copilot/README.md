# Vietnam Labour Law Copilot

A source-first research workspace for Vietnam HR, Payroll and C&B.

**Live MVP:** https://vietnam-labour-law-copilot.vercel.app

## MVP
- Searches a curated register of official legal instruments.
- Evaluates applicability by an as-of date.
- Uses Vercel AI Gateway to draft answers grounded in retrieved source records.
- Distinguishes in-force, upcoming and superseded instruments.
- Flags when full statutory text is not yet imported.

## Starter source set
- Labour Code 45/2019/QH14 — effective 1 January 2021; MOJ database flags partial invalidation.
- Social Insurance Law 41/2024/QH15 — effective 1 July 2025.
- PIT Law 109/2025/QH15 — effective 1 July 2026; salary/wage provisions apply from the 2026 tax period.
- Law 09/2026/QH16 — amendment recorded in consolidated PIT text 112/VBHN-VPQH.
- Decree 293/2025/NĐ-CP — effective 1 January 2026; replaced from 1 January 2027.
- Decree 399/2026/NĐ-CP — Government News states effective 1 January 2027.

## AI configuration
Set `AI_GATEWAY_MODEL` to a live Vercel AI Gateway model ID. On Vercel deployments, use OIDC authentication; for local development, set `AI_GATEWAY_API_KEY`. Never commit credentials.

## Next agent concept
See [Payroll Change Impact Agent](agents/payroll-change-impact-agent/README.md) for the initial product blueprint.

## Limitations
This is an independent portfolio project, not legal advice or a complete legal corpus. Source records contain metadata and selected verified facts, not full statutory text. Check official instruments, amendment chains and implementing guidance before any payroll decision. Do not upload confidential employee data.
