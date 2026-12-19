# Vietnam Labour Law Copilot & HR Payroll Toolkit

A source-first Vietnam HR/Payroll toolkit by Võ Thị Minh Thương.

## Production links
- [Vietnam Labour Law Copilot](https://vietnam-labour-law-copilot.vercel.app/)
- [Payroll Change Impact Agent](https://vietnam-labour-law-copilot.vercel.app/payroll-impact.html)
- [2026 PIT Calculator](https://vietnam-labour-law-copilot.vercel.app/pit-calculator.html)
- [Social Insurance Calculator](https://vietnam-labour-law-copilot.vercel.app/si-calculator.html)

## Pages
- `/` — Legal source register, as-of-date status, amendment chain, AI research and verification checklist.
- `/payroll-impact.html` — Payroll Change Impact Agent for the 2027 regional minimum-wage change.
- `/pit-calculator.html` — 2026 resident employee PIT estimate.
- `/si-calculator.html` — standard SI/HI/UI estimate for Vietnamese employees.

## Legal scope
The index contains 35 HR/payroll-related instruments issued between 20 December 2021 and 20 December 2026: 16 Laws, 13 Decrees, 1 Circular, 1 Resolution and 4 consolidated texts. It keeps the 2019 Labour Code as a separate foundational reference outside the five-year window and the Ministry of Justice codification portal as a discovery reference. Government and Thu Vien Phap Luat links are included where verified.

Source records contain metadata and selected facts, not a complete legal corpus or complete article-level amendment history. The assistant must flag missing full text and may not invent article-level answers.

## Agent and safety
The first Payroll Change Impact Agent use case is the transition from Decree 293/2025/NĐ-CP to 399/2026/NĐ-CP. It produces comparison figures, checks, source links and an exportable review pack. Worksite region is user-supplied and must be checked against the official appendix. It has no HRIS/payroll write-back and does not approve changes.

Use synthetic/demo data only. Do not submit employee personal information or employer confidential payroll details. All legal and calculation outputs require independent validation before use.

## Calculator assumptions
- PIT: 2026 resident employment income; monthly progressive rates under Law 109/2025/QH15; taxpayer deduction VND 15.5m; dependant deduction VND 6.2m; employee insurance 10.5% of the base entered. Non-resident tax, tax treaty, ceilings, irregular income, exempt benefits and annual reconciliation are excluded.
- Social Insurance: standard Vietnamese employee rates: employee 10.5%; employer 21.5%. Eligibility, wage ceilings, reduced rates and foreign-worker cases are not determined. The user must enter a verified contribution base.

AI model: `anthropic/claude-sonnet-5.5` (verified in the live Vercel AI Gateway catalog). Use Vercel OIDC or a local `AI_GATEWAY_API_KEY`; never commit credentials.

Footer attribution: © 2026 Võ Thị Minh Thương. All rights reserved.
