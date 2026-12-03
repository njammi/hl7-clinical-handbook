# Content Improvement Plan — HL7 Clinical Analyst Handbook

Source: an external "independent agent" audit of the live site (Dec 3, 2026), pasted in by the user, plus my own verification of its specific technical/regulatory claims via web search before accepting them.

## How this plan treats the audit

The audit is useful but not authoritative — it says so itself ("no changes have been made... not every XML element, JSON field, clinical code or regulatory assertion was independently validated"). It's also written in a consulting-report style that defaults to "add more of everything" (a proposed 63-chapter restructure, a 10-patient synthetic cast, a downloadable validated dataset, chapter quizzes, a capstone exam, full tool walkthroughs for SQL/Postman/Git/Jira).

This plan:
1. **Verifies** every claim presented as a factual/technical error before accepting it as one.
2. **Accepts** findings that are correct and proportionate to a focused analyst handbook.
3. **Declines or defers**, with stated reasoning, anything that would turn this from a maintainable handbook into an open-ended curriculum/product — a single-maintainer, AI-assisted project has a real cost to carrying 60+ chapters and a validated fixture library indefinitely.

---

## Verified corrections (checked via web search, not just trusted)

| # | Claim | Verification result |
|---|---|---|
| RA-04 | Condition category system URI is wrong | **Confirmed bug.** `encounter-diagnosis` belongs to `http://terminology.hl7.org/CodeSystem/condition-category`, not the `us-core-condition-category` URI currently on the Module 7 Applied page. |
| INT-01 | Da Vinci IGs (PDex/CRD/DTR/PAS) described as more mandatory than CMS-0057-F actually makes them | **Confirmed.** CMS's own materials list these as *recommended* IGs; the rule requires a FHIR-based API capability, not compliance with a specific named IG. Current Module 8 wording overstates this. |
| INT-06 | CMS-0057-F dates should be a precise 2026/2027 split, not vague prose | **Confirmed and improvable.** Verified: operational/reporting/decision-timeframe rules take effect Jan 1, 2026; the API build-out (Prior Auth, Provider Access, Payer-to-Payer, enhanced Patient Access) takes effect Jan 1, 2027 (varies slightly by payer type). |

These three are real, specific, low-risk-to-fix errors on a live public page. They go first.

## Not independently verified — plausible, low-risk, worth doing anyway

- INT-03's list of additional Da Vinci/related IGs (CARIN Blue Button already covered in Appendix A; Plan-Net, PDex Drug Formulary, ATR, CDex, HRex, Gravity SDOH, SMART App Launch) — standard, well-known names; safe to add as brief reference mentions without a deep verification pass.
- RA-03's CMS-HCC vs. HHS-HCC comparison framing (prospective vs. concurrent, administering agency) — consistent with my own knowledge; worth a short comparison table in Module 7.
- RA-06's provider-role distinctions (document author vs. custodian vs. asserting provider vs. rendering/billing provider vs. assigned PCP) — accurate and a genuinely useful distinction Module 7 currently skips.

## Declined or deferred, with reasoning

| Audit suggestion | Decision | Why |
|---|---|---|
| Full 63-chapter / 10-part restructure | **Declined as proposed** | Would fragment a coherent six-Part book into something much harder to keep consistent and correct. Keep expanding within the existing structure. |
| 10-patient synthetic cast (Robert, Emma, Liam, etc.) | **Deferred** | Maya stays the primary teaching patient. I'll add a second or third scenario only where a clinical domain genuinely needs one (e.g., pregnancy, pediatric) — not a full roster speculatively. |
| Downloadable, XSD/Schematron-validated synthetic dataset (CCDs, FHIR fixtures, defect sets, answer keys) | **Deferred** | This is a substantial, open-ended engineering project in its own right, with its own ongoing maintenance burden. Worth considering as a *separate* initiative later, not folded into "improve the website content." |
| Chapter quizzes / scenario assessments / capstone exam | **Deferred** | This is a reference-and-narrative handbook, not a graded course platform. Revisit only if the project's purpose shifts toward formal training delivery. |
| Full tool walkthroughs (SQL, Postman, Git, Jira/Azure DevOps, FHIR Validator) | **Deferred** | Appendix C already names these as tools analysts use; building dedicated walkthroughs for third-party tools this handbook doesn't control is scope creep. |
| Rename the handbook ("Clinical Data Interoperability and Healthcare Analytics Handbook") | **Declined** | Current title still accurately describes the scope after Release 2 below. Revisit only if scope grows well past that. |
| Per-chapter content-governance metadata table (handbook version, chapter version, review status, validation status, per field) | **Partially accepted, lighter-weight** | Will add one "last substantively reviewed" note per Part on the About page instead of a full versioning system — proportionate to a single-maintainer project. |

---

## Release 1 — Accuracy corrections (small, contained edits to already-live content)

**Status: done, pushed to main (commit `9169d61`).**

- [x] Fix Condition category system URI in Module 7 Applied (RA-04, verified bug)
- [x] Soften "CMS-0057-F requires CRD/DTR/PAS" language in Module 8 to "recommends" + add the verified 2026/2027 date split as a table (INT-01, INT-06)
- [x] Label the RAF formula explicitly as a conceptual teaching illustration, not the operational CMS payment calculation (RA-01)
- [x] Reframe MEAT as "a commonly used documentation-review framework," not a mandated universal four-part test (RA-02)
- [x] Add a short CMS-HCC vs. HHS-HCC comparison table; note Medicaid risk adjustment uses separate state-specific models (RA-03)
- [x] Distinguish FHIR Condition / Provenance / source CCD / original clinical documentation / audit-acceptable evidence as related-but-not-interchangeable (RA-05) — currently the RADV section could read as "keeping the CCD is sufficient," which it isn't
- [x] Add the provider-role distinction table (author / custodian / asserter / encounter participant / rendering / billing / assigned PCP) (RA-06)
- [x] Expand the Bulk FHIR manifest example with `requiresAccessToken` and `error`, and note that required/optional manifest fields are version-specific (INT-04)
- [x] Clarify that `_since` incremental exports don't universally guarantee deletion/correction reporting — depends on server capability and IG version (INT-05)
- [x] Clarify the payer-to-payer case study: receiving and validating a result is not the same as the care gap being closed — downstream measure-eligibility checks are still a separate step (INT-07)
- [x] Split Appendix A's RAPS/EDPS/HHS-EDGE discussion so Medicare Advantage and HHS marketplace submission mechanisms aren't blended together (CLM-01)
- [x] Reframe ECDS in Appendix A as "an electronic reporting method using eligible electronic data sources, which can include administrative data" rather than implying it's inherently clinical-data-first and claims-subordinate (CLM-02)

## Release 2 — Foundational depth (new content, scoped tightly, same first-principles depth as Modules 5/7/8)

**Status: done, all five items shipped (commits `e4f2017`, `0959094`, `21ef840`, `5ffb189`, `1490c13`).**

Only the audit's additions I think genuinely close a real gap for this handbook's stated audience, each sized as a contained module/page rather than an open-ended expansion:

- [x] **Expand Module 1** into real health-plan-operations content. Done — split into Module 1a (original content, unchanged) and new `part1/module-1b-health-plan-operations.html`: Medicare Parts A–D, Medicare Advantage vs. Medicaid managed care vs. commercial, member-month/continuous-enrollment concept, PCP attribution (cross-linked to Module 9), capitation vs. fee-for-service, and the UM/CM/QI health-plan departments (cross-linked to Modules 2, 7, 8). Commit `0959094`.
- [x] **New standalone module: Patient & Provider Identity.** Done — live as Module 9 (Part VII): `part7/module-9-concepts.html` (9.1–9.7) and `part7/module-9-applied.html` (9.8–9.14). Covers MRN/MPI/EMPI/Member ID/Subscriber ID/NPI/TIN, deterministic vs. probabilistic matching, false-positive vs. false-negative, newborn/twins/name-change case studies, and provider attribution (cross-linked to Module 7's 7.6 table). Placed as a trailing Part to avoid renumbering Modules 5–8, with cross-reference pointers added from Module 4 and Field Guide: Foundations directing readers to it earlier. Commit `e4f2017`.
- [x] **HEDIS measure deep-dive in Module 2**. Done — split into Module 2a (original content, unchanged) and new `part1/module-2b-hedis-measurement-deep-dive.html`: the full population-funnel worked example (with identity/duplicate/date defects cross-linked to Module 9), intake period / lookback period / anchor date, administrative vs. hybrid vs. ECDS comparison, HEDIS vs. CMS Star Ratings, and the care-gap creation/closure/reopening lifecycle (cross-linked to Module 8's 8.10). Commit `21ef840`.
- [x] **Complete CCD anatomy + CDA datatype reference**. Done — new `part1/module-3d-ccd-anatomy-datatypes.html`: ClinicalDocument header roles, id/setId/versionNumber and replacement/addendum, classCode/moodCode/typeCode, entryRelationship/inversionInd, the CD/CE/PQ/TS/IVL_TS/IVL_PQ/ST/BL datatype table, nullFlavor, negationInd (cross-linked to Module 6's vaccine-refusal case study), and the `statusCode="completed"` ambiguity worked through directly. Commit `5ffb189`.
- [x] **FHIR practical additions to Module 3c**. Done — added in place: Bundle types (document/collection/transaction/batch/searchset), `Coding` vs. `CodeableConcept`, choice elements (`value[x]`), `dataAbsentReason` (cross-linked to Module 3d's `nullFlavor`), and a `$validate`/`OperationOutcome` walkthrough. Commit `1490c13`.

## Suggested sequencing

1. **Release 1 now** — these are corrections to content that's already live and public; low risk, direct integrity payoff, and I've already verified the ones that needed it.
2. **Release 2 next**, drafted and reviewed the same way Modules 5, 7, and 8 were — full draft in chat first, then the same fork-build-verify-push workflow.
3. Anything in "declined or deferred" only gets revisited if the project's goals actually change — this file is where that conversation should happen, not a silent re-litigation each session.
