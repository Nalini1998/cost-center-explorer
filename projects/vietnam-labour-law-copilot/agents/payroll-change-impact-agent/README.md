# Payroll Change Impact Agent — deployed prototype

## Product idea

An AI agent that converts a verified legal or policy change into an actionable payroll impact assessment. It should answer the question payroll teams repeatedly face:

**"What exactly must we change in payroll, for which employee groups, from which pay period, who needs to validate it, and what evidence should we retain?"**

This is more useful than a generic HR chatbot because it connects the legal rule to downstream payroll controls and operational tasks.

## Primary workflow

1. **Receive a change**
   - Official legal instrument, amendment, tax notice or approved company policy.
   - User selects country, employing entity and payroll period.
   - The agent records the source URL, issue date, effective date and retrieval date.

2. **Verify and compare**
   - Retrieve the current and preceding source records.
   - Compare the effective text, not just document titles.
   - Identify old rule, new rule, transition date and any exceptions.
   - Mark missing consolidated text or implementation guidance as a blocker.

3. **Map the payroll impact**
   - Candidate process areas: salary structure, minimum wage, taxable income, personal deductions, dependants, SI/HI/UI contributions, contribution ceilings, leave, overtime, termination and final pay.
   - Identify impacted employee populations by legal entity, location, contract type, resident status, pay group or other approved attributes.
   - Never infer an affected employee group from personal data that was not supplied or approved.

4. **Build an impact pack**
   - Change summary and official citations.
   - Applicability by payroll period.
   - Old vs new rule matrix.
   - Impacted data fields and system configuration.
   - Test scenarios and expected outcomes.
   - HR / Payroll / Finance / Legal actions, owners and due dates.
   - Evidence and audit trail requirements.

5. **Human approval gate**
   - Payroll specialist validates source and calculations.
   - Legal/Tax/Finance approver signs off where required.
   - The agent never writes to production payroll or employee records.
   - Only after approval may a separate, explicitly authorised integration create a change ticket or export a reviewed configuration pack.

## Initial tools

- `search_official_sources(query, asOfDate)`: retrieve curated official instruments.
- `compare_rule_versions(oldSourceId, newSourceId)`: produce a structured comparison; refuse where consolidated text is missing.
- `map_payroll_processes(changeType, jurisdiction)`: retrieve the controlled impact taxonomy.
- `build_test_scenarios(rule, employeeProfileTemplate)`: create synthetic scenarios, not actual employee records.
- `draft_implementation_checklist(change, payrollPeriod)`: generate owners, deadlines, evidence and validation steps.
- `create_review_pack(assessment)`: prepare a human-readable review pack; no production write.

## Example output

| Workstream | Suggested control | Human owner | Evidence |
|---|---|---|---|
| Payroll configuration | Review effective-dated rule and configuration | Payroll | Approved rule change log |
| Employee population | Identify relevant employee groups using approved criteria | HR Operations | Reviewed population summary |
| Calculation testing | Run normal, boundary and exception cases | Payroll / C&B | Signed UAT cases |
| Finance review | Reconcile employer cost and employee net impact | Finance | Cost impact reconciliation |
| Go-live | Confirm approval before production change | Payroll Lead | Approval record and go-live checklist |

## Current prototype status

The first deployed prototype is available at [Payroll Change Impact Agent](https://vietnam-labour-law-copilot.vercel.app/payroll-impact.html). It implements the 2026-to-2027 regional minimum-wage comparison, user-selected region, optional synthetic salary illustration, checklist, source links, optional AI draft note and downloadable review-pack JSON. Approval choice is recorded only in the locally downloaded JSON; there is no server-side approval log and no payroll write-back. This is not yet a full legal change-diff engine or a population-level payroll impact calculator.

## MVP scope

Start with Vietnam minimum-wage and PIT/SI change events. Support one as-of date, old/new comparison, impact checklist, synthetic test cases and citations. Do not claim automatic legal monitoring until official portal ingestion and update detection have been implemented and tested.

## Non-negotiable safeguards

- Source-first: no answer without retrievable official evidence.
- Effective-date aware: a future rule must not be used for an earlier payroll.
- No invented statute articles, rates, deductions or thresholds.
- No employee PII in public model prompts; use synthetic or approved, minimised data.
- Human approval before any production change.
- Full audit record of source, prompt, model result, reviewer, approval and final action.
