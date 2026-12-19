# Vietnam Labour Law Copilot & HR Payroll Toolkit

A source-first Vietnam HR/Payroll toolkit by Võ Thị Minh Thương.

## Production links
- [Vietnam Labour Law Copilot](https://vietnam-labour-law-copilot.vercel.app/)
- [Payroll Change Impact Agent](https://vietnam-labour-law-copilot.vercel.app/payroll-impact.html)
- [2026 PIT Calculator](https://vietnam-labour-law-copilot.vercel.app/pit-calculator.html)
- [Social Insurance Calculator](https://vietnam-labour-law-copilot.vercel.app/si-calculator.html)
- [Team Building Expense Planner](https://vietnam-labour-law-copilot.vercel.app/team-expense.html)

## Pages
- `/` — Legal source register, as-of-date status, amendment chain, AI research and verification checklist.
- `/payroll-impact.html` — Payroll Change Impact Agent for the 2027 regional minimum-wage change.
- `/pit-calculator.html` — 2026 resident employee PIT estimate.
- `/si-calculator.html` — standard SI/HI/UI estimate for Vietnamese employees.
- `/team-expense.html` — team budget planner with local CSV export.

## Legal scope
The source index covers Labour Code 45/2019/QH14 and 18/VBHN-VPQH; Law 52/2026/QH16 (effective 1 March 2027); Social Insurance Law 41/2024/QH15 and Law 53/2026/QH16 (effective 1 March 2027); Decree 399/2026/NĐ-CP (regional minimum wages effective 1 January 2027); PIT Law 109/2025/QH15, Law 09/2026/QH16, Consolidated Text 112/VBHN-VPQH, Decree 253/2026/NĐ-CP and Circular 87/2026/TT-BTC.

Source records contain metadata and selected facts, not a complete legal corpus or complete article-level amendment history. The assistant must flag missing full text and may not invent article-level answers.

## Agent and safety
The first Payroll Change Impact Agent use case is the transition from Decree 293/2025/NĐ-CP to 399/2026/NĐ-CP. It produces comparison figures, checks, source links and an exportable review pack. Worksite region is user-supplied and must be checked against the official appendix. It has no HRIS/payroll write-back and does not approve changes.

Use synthetic/demo data only. Do not submit employee personal information or employer confidential payroll details. All legal and calculation outputs require independent validation before use.

## Calculator assumptions
- PIT: 2026 resident employment income; monthly progressive rates under Law 109/2025/QH15; taxpayer deduction VND 15.5m; dependant deduction VND 6.2m; employee insurance 10.5% of the base entered. Non-resident tax, tax treaty, ceilings, irregular income, exempt benefits and annual reconciliation are excluded.
- SI: standard Vietnamese employee rates: employee 10.5%; employer 21.5%. Eligibility, wage ceilings, reduced rates and foreign-worker cases are not determined. The user must enter a verified contribution base.
- Team expense: calculations stay in the browser and export locally as CSV; no server storage.

AI model: `anthropic/claude-sonnet-5.5` (verified in the live Vercel AI Gateway catalog). Use Vercel OIDC or a local `AI_GATEWAY_API_KEY`; never commit credentials.

Footer attribution: © 2026 Võ Thị Minh Thương. All rights reserved.
