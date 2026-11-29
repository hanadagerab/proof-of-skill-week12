# WEEK 14 — BUSINESS BENDING
## Pricing — The Number That Tells the Truth
**Proof-of-Skill | Employer Pilot & Pricing Lab | Hana Dager Abascal | MONEY | 13 November 2026**

**Status: PRE-CODE PACKET — Gate A closed pending approval.** No application code, migration, payment or release is authorized. All financial figures are hypotheses. Sources: final MONEY Brief (12 Nov library version), BLUEPRINT_team2_FINAL.pdf (authoritative final Team Blueprint), master execution prompt and approved follow-up. The separate Crystal Ball Brief and original official assignment page have not been independently recovered.

## 1. Problem in my own words
I initially preferred MXN 1,500 because it was easier to ask for; avoiding rejection can hide weak demand and starve quality. Halving screening time frees capacity, not necessarily payroll; a hypothetical MXN 30,000 university contract needs demonstrable renewal value; three extra interviews can cost the employer MXN 900 while helping candidates. I will test MXN 2,500 for one bounded hiring process, not pretend a higher price creates buyer value. Target Mexican manufacturing SMEs with recurrent difficult-to-fill practical roles where screening may overlook relevant informal experience; exclude cases driven primarily by low wages, schedules, or genuine skill shortage. The free structured CV baseline must be a real comparator. Candidate time is not free simply because the employer pays.

## 2. Exact user
Laura Méndez, synthetic, 38, hiring/administrative operations manager in a Mexican manufacturing SME. Assumed workflow: CVs, Excel, WhatsApp and supervisor interviews; limited time/budget, skeptical of AI claims. These are design assumptions consistent with the Brief, not interviews. Secondary stakeholder: adult candidate with relevant formal or informal experience who may prefer ordinary or non-digital screening. No candidate names, resumes or records enter this simulator.

## 3. Success and acceptance criteria
Before the module closes, an employer can access /employer-pilot from the existing site, explain the fixed proposed MXN 2,500 offer and exclusions, model a valid scenario anonymously, distinguish contribution/margin from buyer ratio/ROI, compare two independent scenarios and a structured CV baseline, understand unknown outcomes and candidate effort, sign in with Google to save a named scenario, reopen/edit/duplicate/delete it in a later session, and identify evidence required to proceed. English and Mexican Spanish must support equivalent tasks; keyboard and mobile at 360px must work. All default calculations match section 11; no fabricated recommendations. Unauthorized CRUD must fail; candidate routes remain free and unchanged in behavior. These are acceptance gates, not completed tests.

## 4. Interface and generated mockup
![Generated pre-code design concept](assets/week14-pricing-mockup.png)

*Figure 1. Independently generated pre-code concept, not implemented functionality or measured results.* GitHub confirms the asset at this path (blob f0e07dba0090445f039e7e38c4de0e784d26aedd). Design specification: navy #132A47 header, teal #197A84 accents, peach #EABDA1, pale #f4f7fb canvas; existing navigation plus Employer Pilot / Piloto para empresas. Fixed offer hero: MXN 2,500 per process, up to 20 voluntary submissions, human review of reported relevant experience, explanatory second-look report, limits and free corrections; no purchase button. Then economics, baseline comparison, saved scenarios, evidence gates. Progressive disclosure for cost categories; distinct seller/buyer outputs. Persistent candidate safeguards; show historical MXN 1,500 only in simulator, never as a purchasable offer. Unknowns displayed as unknown.

## 5. Mermaid feature flow
```mermaid
flowchart TD
 A[Existing website] --> B[Fixed proposed employer offer]
 B --> C[Enter hypothetical inputs and CV baseline]
 C --> D{Valid inputs?}
 D -- No --> E[Explain errors] --> C
 D -- Yes --> F[Compute seller and buyer metrics and effort]
 F --> G[Interpret thresholds and unknowns]
 G --> H[Compare independent scenarios]
 H --> I{Save or reopen?}
 I -- No --> C
 I -- Yes --> J{Authenticated?}
 J -- No --> K[Google sign-in with temporary draft]
 K --> L{Auth succeeded?}
 L -- No --> E
 L -- Yes --> M[Validate scenario payload]
 J -- Yes --> M
 M --> N[Owner-only database CRUD]
 N --> O{Operation successful?}
 O -- No --> P[Show error and preserve draft] --> C
 O -- Yes --> Q[Reopen or compare saved scenarios] --> H
```

## 6. Mermaid swimlane
```mermaid
flowchart LR
 subgraph Employer
 A[Review offer] --> B[Enter assumptions]
 C[Request save or reopen]
 J[Review results and decide next evidence]
 end
 subgraph Application
 D[Validate and calculate] --> E[Explain comparison and safeguards]
 F[Validate persistence payload]
 G[Show success or safe error]
 end
 subgraph Supabase_Auth[Supabase Auth]
 H[Google OAuth and user session]
 end
 subgraph Database[Supabase database]
 I[Owner restricted CRUD and constraints]
 end
 subgraph Reviewer[Human reviewer - proposed offline service]
 K[Review voluntary evidence]
 L[Explain second look and correct errors]
 K --> L
 end
 B --> D
 E --> J
 J --> C
 C --> H
 H --> F
 F --> I
 I --> G
 G --> J
 J -. Future separately agreed pilot .-> K
 L -. Employer retains hiring judgment .-> J
```

## 7. Global to local
The best existing solution on Earth for this is Greenhouse, as a benchmark for structured hiring workflows, not a claim of universal superiority.
Mine differs or localizes by offering a narrow human-reviewed pilot for existing practical experience in Mexican manufacturing SMEs rather than selling a complete ATS.
- Greenhouse integrates hiring stages and scorecard-based feedback; adapt to Excel and supervisor interviews without another ATS. https://www.greenhouse.com/ats
- TestGorilla offers free basic assessments and qualifying questions plus paid capacity; role-specific informal experience may need a different approach. https://www.testgorilla.com/pricing/
- Handshake provides free basic job posting and paid coordination/outreach; early-talent networks do not establish demand in this segment. https://joinhandshake.com/employers/pricing/
Official pages fetched 13 Nov 2026. None validates local price or ROI. Cheapest credible substitute: three job-relevant structured questions in current CV/spreadsheet workflow, same criteria and supervisor review.

## 8. Three-year charter
If the pilot demonstrates paid repeat demand and defensible candidate benefit, Proof-of-Skill could become a candidate-controlled bridge between practical experience and human-reviewed hiring consideration. Repeatable Mexican employer workflows would disclose costs, evidence provenance and corrections while measuring actual incremental value over free alternatives. Expansion would remain conditional on sustainable delivery and candidate protection rather than automated judgment or geographic growth for its own sake.

## 9. Scope cut
No payments or fake checkout, automated hiring decisions, ranking, rejection, claim certification, guarantee, full ATS, candidate personal data collection, payroll integration, paid AI or infrastructure, or candidate redesign. Operational reviewer service and actual paid evidence are external to software; validation panel is informational only.

## 10. Architecture and security boundaries
Read-only findings: repository hanadagerab/proof-of-skill-week12; recorded READY production main SHA 0837fb29cce33cb0028c25cb8839b00d8a15d605, Vercel deployment dpl_E6LtpYZu5tympu3dQwMvd1jm5kK7; hana-builds project verified association with proofofskill.app. Direct public fetch failed; browser runtime not verified. Source package declares Next ^15.3, React ^19, TypeScript ^5.8, Tailwind ^4, Zod ^3.24; resolved lockfile version not checked. app/layout.tsx, app/page.tsx, app/globals.css, app/experience/page.tsx (partial), lib/supabase.ts, package.json and prior docs inspected; full tree unavailable through file-only endpoint; auth callback guessed path returned 404, follow actual existing sign-in flow before code. Supabase public.submissions RLS enabled with authenticated owner INSERT/SELECT confirmed via catalog metadata only; no private rows retrieved. Existing client reads public URL and anon key from environment. Existing experience is local copy/download, bilingual route with optional Google sign-in. Existing finance records separate.
| Layer | Proposed role |
|---|---|
| Next/React/TS | Isolated /employer-pilot route and minimal nav change |
| Tailwind/CSS | Reuse brand and responsive controls |
| Zod + pure TS | Shared strict validation and deterministic calculations |
| Supabase Auth | Existing Google OAuth, no login to calculate |
| PostgreSQL | Separate owner-only pricing_scenarios table |
| GitHub/Vercel | Branch, preview, approved production only |
| Node tests / ESLint / tsc / build | Existing npm scripts; full checks after code |

Proposed schema: pricing_scenarios(id UUID PK default gen_random_uuid(), user_id UUID NOT NULL references auth.users(id) on delete cascade, name text NOT NULL length 1–80 trimmed, model_version integer NOT NULL fixed 1, inputs JSONB NOT NULL, created_at and updated_at timestamptz NOT NULL). Index user_id,updated_at; strictly typed JSON fields validated by server and DB checks or typed columns; no result cache required. Reject unknown fields, malformed values and ownership override. Database constraints enforce numeric bounds, count integers, optional nulls, version and payload size <=16KB. Owner set from authenticated identity; RLS SELECT/DELETE USING auth.uid()=user_id, INSERT WITH CHECK same, UPDATE both. Grant CRUD only authenticated; no anon grants; no service-role browser key. Update timestamp server-side. Save new vs update explicit; duplicate creates new UUID; delete confirmation. Preserve non-sensitive draft for up to ten minutes in tab session storage with consent, clear on restore/logout; storage failure explicit. Verify safe OAuth redirect allowlist and existing callback before coding.

## 11. Financial specification
All assumptions in MXN per process; cents precision, integer cent arithmetic for currency; round ratios only for display (2 decimals), avoid division by zero. All money 0–10,000,000, up to 2 decimals; minutes 0–1,440 per person; integer counts 0–20 for matched cohort and participating candidates, participation <= cohort. Unknown optional outcomes represented null, not zero; inputs reject NaN, Infinity, negatives, scientific notation if not supported, excess precision, blank required values. Fixed offer constant 2500 independent of scenario state.
| Default seller category (illustrative allocation) | MXN |
|---|---:|
| Acquisition | 300 |
| Onboarding | 150 |
| Review labor | 650 |
| Delivery | 250 |
| Support | 150 |
| Corrections | 100 |
| Exceptions/other | 100 |
| Total | 1700 |
No double counting; review labor cost can be derived from hours x rate OR direct cost, never both. Excluded shared overhead and taxes separately disclosed. S=sum categories; contribution=P-S; margin=100(P-S)/P if P>0 else N/A. Employer additional interviews I=count x per interview cost (default 3 x 300=900) or direct amount, not both. Other incremental costs O=0 default. E=P+I+O; required benefit 3E and 10E. Benefit B optional attributable incremental monetary benefit; ratio B/E and net ROI 100(B-E)/E only when B known and E>0. Default 2500-1700=800, 32%; E=3400, thresholds 10200/34000, B unknown. Historical 1500 yields -200 and -13.33%, not a current offer. Higher cost preset 2800 yields -300, -12%. Zero price or buyer cost ratios N/A, not infinite.

Baseline comparison: same cohort N (default 20). Structured CV screening minutes per candidate t0=10 and pilot employer screening minutes t1=7 illustrative; total H0=N*t0/60, H1=N*t1/60; capacity freed H0-H1 (negative allowed). Optional employer labor rate r (default unknown) yields capacity equivalent (H0-H1)*r, never automatically cash savings or added B. Baseline and pilot consideration counts c0,c1 optional integers 0..N; delta c1-c0 if both supplied, otherwise unknown; no automatic monetary value. Extra interviews tracked separately from reconsideration; candidate effort baseline N*b0/60, pilot participating n*b1/60 plus ordinary screening effort for nonparticipants (N-n)*b0/60; b0/b1 total per format, unknown allowed. Separately report incremental evidence burden n*extra_minutes/60 (default 20*15/60=5h); do not double count into total if b1 already includes it. User may enter actual attributable additional cost in O, not capacity equivalent. B must be incremental vs structured baseline and supported by evidence, not guessed. Side-by-side scenarios store independent raw inputs; reset to defaults; compare saved versions; show deltas only for known values. Unknown counts/outcomes show missing evidence.
Decision rules: seller contribution >0 positive, =0 break-even, <0 deficit. B null means unknown; E=0 ratio undefined; ratio <1 under cost, 1–<3 covers cost but below target, 3–<10 promising modeled hypothesis, >=10 meets modeled threshold only. At 10200/3400 ratio 3x, net ROI 200%. Sensitivity: vary P, S, I, O and B one at a time +/-10% within bounds; rank absolute impact on contribution or benefit gap 3E-B, not causal rankings. If B unknown, show threshold sensitivity only. Candidate safeguards take priority; failure triggers pause regardless of margins. No scenario is commercially validated by math.

## 12. Blueprint traceability
Authoritative source: BLUEPRINT_team2_FINAL.pdf. Collision 2 was confirmed 4/4: test, not validate, MXN 2,500; compare against structured CV screening and measure contribution, employer benefit, additional interviews and candidate effort separately. Hana's declaration (conditions 2–5) commits to a capped hiring-process pilot, paid commitments, costs, interviews and candidate effort; MXN 1,700 cost and MXN 800 contribution are assumptions, not measured ROI. Three genuine paid commitments are a test threshold, not proof. Candidate evidence remains voluntary, correctable and nonexclusive; absence of a flag cannot cause automatic rejection. Independently examine additional hiring consideration. The 90-day and spending caps are individual precommitments, not numerical requirements in the team Blueprint.
| Condition | Product / acceptance | Test | Required real evidence / limitation |
|---|---|---|---|
| Transparent exchange | Fixed price, term, inclusion, limits, substitute; scenario independent | T18,T23 | Actual buyer understanding |
| Observed demand | Baseline comparator and evidence checklist | T24,T27 | >=3 genuine paid qualified commitments, refusals, time-on-task and repeat behavior; no simulated payment |
| Fully costed delivery | Itemized full acquisition/onboarding/review/delivery/support/correction/exception costs | T01,T02,T25 | Actual labor and positive fully measured contribution, feasible delivery |
| Outcome verification | Unknown outcomes remain unknown; ratio distinct from ROI | T03–T06,T24 | Pre-record shortlist; independent review of incremental reconsideration, no guaranteed hiring |
| Shadow Clause | Voluntary, no candidate fee, non-digital route, free correction, same criteria, provenance, human decisions, notification on material error | T10,T17,T26 | Actual compliance and candidate benefit; checkbox is not proof |
| Precommitted stopping | Explicit pause/narrow rules | T27 | Within 90 days, validation spend <=10000 and total personal exposure <=30000; meaningful repeat demand and defensible candidate benefit; stop on failed safeguard or economics; no unmeasured discount |

## 13. Five security checks
1. No secrets: inspect diffs/history and gitignore, never log env values, no service role in client.
2. Auth: current Google OAuth preserved; anonymous calculator, signed-in save/read only; verify session and safe return.
3. RLS: new table enabled, private owner CRUD, test anonymous and two-account access including forged owner and updates.
4. Validation: strict shared schema plus DB constraints, size/range limits, malformed payload rejection, safe denominator handling.
5. Synthetic demo: invented named scenarios only; no real applicant records, contact information or private financial exercise data. Existing submissions untouched. Run advisors and review existing prior-doc warning re public security-definer function before release; current status unverified.

## 14. Mechanical test plan
Every case NOT RUN. Pass only if actual output matches and evidence recorded (input, expected, observed, status, commit/deploy).
| ID | Input/action | Expected/pass criterion |
|---|---|---|
| T01 | 2500,1700 | 800; 32% |
| T02 | 1500,1700 | -200; -13.33% |
| T03 | 2500+900+0 | 3400 |
| T04 | E=3400 | 10200 at 3:1 |
| T05 | E=3400 | 34000 at 10:1 |
| T06 | B=10200,E=3400 | 3x and 200% |
| T07 | P=0,E=0 | N/A ratios, no Infinity |
| T08 | negative, NaN, oversized, fractional count, malformed JSON | rejected client/server/DB |
| T09 | edit scenario A with B unchanged | independent accurate deltas/reset |
| T10 | n=20, extra=15 | 5h |
| T11 | anonymous visit | calculate without auth |
| T12 | anonymous save | sign-in prompt; DB denied |
| T13 | Google save then new session | exact inputs restored |
| T14 | edit, duplicate, delete owned scenario | correct CRUD and confirmation |
| T15 | accounts A/B, forged owner | no cross-user SELECT/INSERT/UPDATE/DELETE |
| T16 | direct malformed or unauthorized DB write | denied |
| T17 | inspect candidate safeguards | all visible; no ranking/rejection |
| T18 | inspect offer copy and results | proposed only, no fake payment/ROI |
| T19 | toggle EN/ES | equivalent fields and MXN formatting |
| T20 | 360px and keyboard-only | core tasks, no clipping, visible focus |
| T21 | /experience, /product, /about, saved finance | original flows unchanged |
| T22 | compare SHA/deploy/domain | intended version only |
| T23 | edit scenario price to 1500 | fixed offer still 2500 |
| T24 | N=20,t0=10,t1=7, unknown consideration | capacity freed 1h, no cash benefit, outcome unknown |
| T25 | direct vs derived review/interview costs | no double counting; cost categories total |
| T26 | failed safeguard with 10x ratio | pause, never greenlight |
| T27 | 0 paid commitments, expired 90 days or cap breached | no validation claim; pause |
| T28 | OAuth canceled/storage blocked | clear error; no phantom save |
| T29 | B blank vs zero | unknown vs 0x and -100% when E>0 |
| T30 | compare two saved versions across sessions | same results; no data leak |

## 15. Execution, persona and evidence plan
Gate A requires actual generated mockup, complete packet committed before application code and explicit approval. Then docs/IMPLEMENTATION_PROMPT.md; meaningful commits for offer/calculator, comparison, persistence, tests, genuine fixes and final evidence (at least five total). Run npm test, typecheck, lint, build. Preview with production untouched; record IDs/SHA/URL/status. Find genuine defect via boundary/accessibility/security tests; reproduce, fix, regress and deploy second preview (no manufactured bug). Fresh chat synthetic Laura persona attempts find offer, scope/exclusions, compare 1500/2500, explain seller economics and employer thresholds, modify assumptions, save/reopen, identify safeguards, decide next step. Capture actual quotes/screenshots where possible; synthetic is not payment evidence. Gate B requires user to run fresh chat; fix highest consequential observed issue and retest. Before Gate C verify security, regression, migrations, rollback to prior READY deployment, request production authorization. No database migration before approval; use backward-compatible additive schema after approval. Production domain unchanged until Gate C. Final PDF packet/persona/build transcript, demo script, rubric audit with actual evidence only. Session Close: append DECISIONS.md, commit/push each meaningful session, disclose limitations and actual hashes. Next move: verify PDF and diagram rendering, then request Gate A. No application code written in this packet.

## 16. Evidence checklist
Completed: authoritative MONEY Brief and Blueprint read; official benchmark pages fetched; repo/project/domain/deployment and RLS metadata inspected; dedicated branch created; financial specification, baseline comparison, six-condition matrix, Mermaid source, security and test plans drafted. Outstanding: PDF visual inspection, Mermaid render verification, complete source-tree/auth/runtime inspection, separate Crystal Ball document, explicit Gate A approval. No executed Week 14 product tests, paid commitments, migrations, deployment or candidate outcomes claimed.


---

# WEEK 15 ADDENDUM — DISTRIBUTION / HUMAN EVIDENCE
**21 November 2026 | USER — Hana Dager Abascal | Status: implementation candidate, NOT yet human-approved or commercially validated.**
Previous Week 14 packet retained above as historical evidence; Week 15 changes the initial distribution audience without retroactively changing the Week 14 experiment.

## Problem, first audience and decision moment
First audience: Mexican SMEs evaluating entry-level analytical or operational analysts. Primary user: hiring manager or authorized human evaluator; candidate is affected participant; proposed payer is employer. Specific moment: after the initial CV screen and before another exercise or supervisor review. Hypothesized workaround: an additional Excel task, case, interview or supervisor consultation; **not established as universal**.

**Positioning:** See the evidence. Know what to ask next. / **Mira la evidencia. Identifica qué preguntar después.**
**Bounded promise:** organize voluntary candidate-provided work examples against predefined criteria; distinguish observed information from inferences and unanswered questions; human evaluator decides. **Non-promise:** no competence certification, verified authorship, guaranteed hiring, proven shorter screening or savings. Weak copy “Find the best candidates with AI” rejected.

The prior maintenance recruitment idea was dropped from the first audience because the existing work-evidence workflow better supports review of analytical artifacts than physical maintenance competence. Market fit is **unvalidated**. Exclude high-volume/executive/fully automated hiring and buyers unwilling to preserve candidate safeguards.

## Brand
Voice: precise (supported / proposed / unknown), human (voluntary, no blame), evidence-led (show one criterion and one bounded observation rather than sweeping claims). Start with existing navy #132A47 and teal #197A84 UI components, ivory #F3F1EB for warmer visuals, white #FFFFFF; retain accessible contrast, bold readable hierarchy, mobile stacking, repeatable series eyebrow + plain headline + observed/unknown/next-question card + safeguard footer. Mexican Spanish first: practical terminology, no credential promises. Channel: one-to-one voluntary outreach to authorized SME evaluators, not bulk contact or a required public account.

## Six concepts / three recurring series
| Series | Finished asset in /week15 | Second purposeful sketch |
|---|---|---|
| Beyond the CV | A1 “Lo que un CV no te dice” — educational multi-panel carousel | A2 “Cuando la experiencia cuesta más explicarla que mostrarla” |
| Evidence in Action | B1 “De una muestra de trabajo a la siguiente pregunta” — interactive fictional review | B2 “Qué incluye realmente una revisión de evidencia” |
| The Human Standard | C1 “Evidencia opcional. Consideración equivalente.” — shareable principle cards | C2 “Lo que Proof-of-Skill nunca afirmará saber” |

Two formats: multi-panel educational graphic layout and interactive worked example; third is reusable safeguards infographic on page. Real input: fictional junior analyst's spreadsheet table with 12 orders, two delivery delays and a formula for on-time rate. Criterion: detect and communicate delivery exceptions. **Supported:** the shown calculation flags two delays under the example assumptions. **Unsupported:** applicant authorship, genuine experience, competence and performance. **Unknown:** provenance, reproducibility, reasoning behind exclusions. Human follow-up: “¿Cómo verificaste que las fechas y el denominador fueran correctos?” Candidate may correct or decline without automatic rejection.

## Repeatable six-stage creative method
| Stage | Responsible role | Input → output | Pass/revise gate | Evidence |
|---|---|---|---|---|
| 1 Research | Human researcher + AI assistance | Audience, task, existing artifacts → source and evidence ledger | Source and product boundary checked | This packet / synthetic sample |
| 2 Write | Writer + human editor | Ledger → draft explaining one useful mechanism | No invented results; clear next action | Draft copy |
| 3 Visual | Designer + AI assistance | Draft → reusable panel layout | Mobile legibility and distinct function | /week15 rendered route |
| 4 Claim audit | Human reviewer | Copy + source → supported/unknown classification | No certification or mandatory participation | Claim labels on B1 |
| 5 Style | Human brand reviewer | Approved claims + brand rules → final visual candidate | Spanish clarity, accessible hierarchy | Visual system above |
| 6 Revision | Human decision owner | Feedback → logged revision or stop | **Human sign-off required before external publication** | docs/DECISIONS.md |

Worked content chain: fictional 12-order sheet → narrow criterion (detect delays) → draft (2 of 12 flagged) → multi-column visual → remove competence inference → final demonstrative card labeled synthetic. Editorial draft is **not Hana-approved**.

## Blueprint conditions and two proposed gates
Week 15 Advisory Blueprint (final): name may imply certification; evidence validity unverified; avoid duplicate candidate tasks; voluntary evidence; operational equivalent-consideration alternative and auditable exclusion controls **not yet validated**. Shadow Clause: “Do not present bounded evidence as verified competence or make optional participation a hidden condition of fair consideration.”
Proposed distribution gate: reject inflated claims, candidate fear appeals or mandatory-language content; require human sign-off and candidate interpretation checks.
Proposed employer gate: require predefined criteria, equivalent alternative, privacy-conscious process record, feasible review and suspension on violations. **Proposals, not deployed controls.** Written records cannot prove equitable hiring.

## Test and release plan / actual distribution status
Public route: /week15 with A1/B1/C1, synthetic example and outbound CTA to existing employer-pilot route. No new database fields, no payments, no AI automated decision.
Two real employer content tests to run **after human approval**: A1 and B1; voluntary direct outreach to relevant Mexican SME hiring evaluators. Ask what product does, intended user, what technology verifies, current screening workaround, next action, candidate burden. Log actual number reached, replies, views and clicks if instrumented, objections, revisions; zeros are valid. **Current actual outreach 0; responses 0; visits/clicks unmeasured; no validated willingness to pay.** Synthetic persona and mechanical checks separate.
Criteria: compile, existing tests, TypeScript, lint, preview URL and route smoke checks; candidate/employer regression and Supabase RLS preserved. No production promotion until checks plus human approval. Three-year direction: explore adoption only if repeat demand and candidate value are measured while protections hold.
Benchmarks to independently re-check before external claims: TestGorilla, Applied, LinkedIn skills-first; HBS/Burning Glass findings; INEGI ENDUTIH 2025, ENOE, Economic Census. No international success claim is local validation.

## Architecture and scope
Existing Next.js 15 / React 19 / Tailwind 4 on Vercel, connected Supabase Auth and RLS. This release adds static server-rendered public /week15, navigational links and isolated original sample. No migrations, auth changes, personal candidate data, surveillance, ranking, payment processing or new agent orchestration. Historical Week 14 pricing MXN 2,500 and estimated MXN 800 contribution remain unvalidated hypotheses.


## Week 15 — Gate B/C continuation (21 Nov 2026; branch under review)
**Status:** Three independent creative candidate assets implemented; no human content sign-off, no production release, no external employer testing. Week 14 content above remains historical, not retroactively rewritten.

### Actual branch / implementation
Initial audit at `78a695b2...`: PR #3 OPEN DRAFT, mergeable true, 8 commits ahead of main / 0 behind; static A/B/C sections only. Follow-up implementation on same `week15/distribution-evidence` branch:
- **Asset A** `/week15/carousel`: 4 original 1080×1080 SVG cards at `public/week15/carousel/{01-cv,02-contexto,03-limites,04-pregunta}.svg`. Standalone share/download and horizontal scroll-snap on small screens. Purpose: educational; no unsupported claims of screening outcomes.
- **Asset B** `/week15/evidence`: six distinct interactive steps showing input 12 orders/10 on time/2 late, criterion, 83.3% bounded observation, unproven authorship/competence/performance, unresolved provenance, human follow-up and equivalent alternative. No sign-in, no candidate record, no automatic decision. Purpose: product mechanism demonstration, not real candidate evaluation.
- **Asset C** `/week15/rights`: original 1080×1350 shareable SVG infographic `public/week15/human-standard.svg`, separately downloadable. Covers voluntary evidence, no candidate fees, equivalent consideration, correction, human judgment. Employer enforcement and audit remain unimplemented. Purpose: trust and rights.
- The three links are integrated into the existing public `/week15` landing page. Three remaining sketches A2/B2/C2 stay in concept notes and are not shipped as extra routes.

### Creative transformation
See `docs/WEEK15_CREATIVE_AUDIT.md`: actual research constraints → static first working copy at commit 7dc1915 → visual six-stage walkthrough at fb31a905 → explicit claims and labels → source-level style review → isolated corrected route. Human approval is pending. The creative record does not pretend synthetic review is feedback from real employers.

### Mockup and brand
Original generated Week 15 pre-code visual concept was supplied during BuildChat as `a_clean_professional_website_landing_page_mockup.png`; **this visual has not been falsely claimed to be implemented or committed as a binary GitHub file**. Existing site maintains navy #132A47, teal #197A84 and warm ivory #F3F1EB; cards use source-visible responsive styles. Proposed type: bold readable H1 4xl–6xl, H2 2xl–3xl, short concise body; explicit labels for fictional/supported/unsupported/unverified. Actual rendered mobile screenshot and contrast analysis require verification.

### Feature diagram
```mermaid
flowchart TD
 A[SME evaluator after CV screen] --> B[Week 15 public landing]
 B --> C[Asset A: educational carousel]
 B --> D[Asset B: fictional evidence walkthrough]
 B --> E[Asset C: candidate rights infographic]
 D --> F[Human question + unresolved claims]
 C --> G[Human determines whether useful]
 E --> G
 F --> G
 G --> H{Explore proposed pilot?}
 H -- No --> I[Leave freely; no account required]
 H -- Yes --> J[Existing employer-pilot scenario model]
 J --> K[Human review; no payment or hiring decision]
```

### Safe next action and security
Existing `/employer-pilot` contains an anonymous financial scenario explorer and optional authenticated saving, **not a verified new-lead or contact capture service**. Keep CTA exploratory, avoid implying a successful inquiry or real buyer commitment. No Supabase migration, credential changes, auth override, private candidate data, automated ranking, or new lead database. Browser OAuth and two-owner RLS regressions remain separate acceptance requirements.

### Research and Mexican application
International examples (TestGorilla, Applied, LinkedIn skills-first) and HBS/Burning Glass work motivate careful comparison but do not verify Proof-of-Skill's benefits. INEGI ENDUTIH, labor informality and Economic Census are local-context topics; no national statistic is copied into creative claims without verified date and source. Spanish language, low-friction anonymous exploration, recognizable spreadsheet examples and clear human judgment fit hypothesized SME workflows; fit remains unvalidated. Three-year direction: scale only after repeated employer demand and defensible candidate benefit, with functioning equivalent-consideration controls.

### Synthetic / real testing distinction
`docs/WEEK15_SYNTHETIC_PERSONA.md` records an explicitly fictional, source-grounded cognitive walkthrough, **not** real-browser sessions nor a new independent ChatGPT persona conversation. `docs/WEEK15_AUDIENCE_TEST.md` contains outreach wording, five questions, anonymous response ledger; outreach 0 and real responses 0. Publishing requires Hana's explicit asset approval. Actual preview HTML, build-layer regressions and protected deployment access will be logged separately in mechanical register.

### Release
GitHub PR #3 remains DRAFT; no merge into main or promotion to production authorized. Preview links using Vercel authentication can be shared temporarily but must not be represented as unrestricted public access. Current Stage C acceptance incomplete until actual browser interaction, mobile visual verification, candidate and employer regression, and any necessary corrections are observed and recorded.

### Gate C actual browser and reference update
- Background source register: `docs/WEEK15_RESEARCH.md`. INEGI Censos Económicos 2024 definitive results https://www.inegi.org.mx/programas/ce/2024/default.html ; ENDUTIH 2025 https://www.inegi.org.mx/programas/endutih/2025/default.html ; HBS/Burning Glass https://pw.hks.harvard.edu/post/skills-based-hiring-the-long-road-from-pronouncements-to-practice ; TestGorilla https://www.testgorilla.com/skills-tests/ ; Applied https://www.beapplied.com/ ; LinkedIn https://pulse.linkedin.com/research-and-trends/publications/skills-first-report . These contextual mechanisms are not venture effectiveness evidence.
- Vercel sandbox local production-mode `next start` browser tests: 14 route-level HTTP 200 checks (7 routes x desktop/mobile), interactive A/B/C media and B controls checked; direct launch links and employer CTA navigation passed; zero observed page exceptions/horizontal overflow. See `docs/MECHANICAL_TESTS.md` for exact limitations.
- Actual first-viewport visual evidence from local production-mode Chromium: ![Week15 desktop](assets/week15-landing-final-desktop.jpg) and ![Week15 mobile](assets/week15-landing-final-mobile.jpg). Source previews before last visual revision preserved separately. These are screenshots, unlike the generated concept mockup.
- Distinguish: Vercel READY and authenticated HTML HTTP 200 are not equivalent to remote browser clicks; current browser interaction tests were carried out against a production build in isolated sandbox. Candidate signed-in workflow and Supabase ordinary-role tests not repeated.
- Outreach is not authorized; no real feedback yet. Human content sign-off, external distribution, and main-branch release remain pending.

### Final acceptance addendum — post-caption screenshots (2026-11-22)
- Tested application: `0eaee2f9811c4a75251d589fd29db9fc9be615b9`, including supplemental mobile-readable text on Assets A and C. Screenshot-only evidence commit: `70078ff9e28d7d9170b81de28fb1be4f8683aa32`.
- Final Chromium first-viewport captures: ![Desktop](assets/week15-final-acceptance-desktop-0eaee2f.jpg) and ![Mobile](assets/week15-final-acceptance-mobile-0eaee2f.jpg). These are captures of the local Next.js **production-mode** build, not conceptual mockups nor a remote Vercel browser session.
- 16/16 route checks and 8/8 navigation checks passed at 1366×900 and 375×812. A 4 original images + downloads; B forward/back step; C SVG + mobile text passed. The existing product, candidate and employer routes continued to render anonymously. Authenticating Google users, testing Supabase RLS between two ordinary users, and collecting real employer responses remain blocked or pending.
- Time-limited Vercel evaluator access root uses `?_vercel_share=...` session setup; keep secure link expiration and full URL in submission communications, not in repository source. No production merge. Human editorial approval pending.

## Week 15 — Additional bilingual implementation correction (November 22, 2026)
**Status:** UI implemented and technically verified; approval, real audience response and production release NOT implied. Original Spanish designs preserved.

### Language-system inspection and design decision
The existing `/experience` page uses a local English/Spanish control, initially English, and keeps its choice when recovering an opt-in OAuth draft. It is not a shared app-wide language store. Week 15 now reuses its `en/es` convention and selection language, with a scoped `Week15LanguageProvider` for its four routes, a labelled English/Español switch, and a storage preference to preserve the choice between Week 15 routes and reloads. The global navigation entry is bilingual without changing the existing candidate/employer language controls. No Supabase or authentication configuration changed.

### Actual bilingual routes and visual originals
| Experience | English visual/source | Spanish visual/source |
|---|---|---|
| Launch | `app/week15/english-landing.tsx` | Original `app/week15/page.tsx` |
| A: Beyond the CV | `/week15/carousel`, four 1080px `*-en.svg` slides | Same route, original four Spanish 1080px SVGs |
| B: Evidence in Action | `/week15/evidence`, six English interaction stages | Original six Spanish stages, unchanged |
| C: Human Standard | `/week15/rights`, `public/week15/human-standard-en.svg` | `public/week15/human-standard.svg` original |

The language selector changes copy, contextual navigation, accessibility text, mobile summaries, button labels, alt text, download hrefs and the underlying SVG artwork. The supported observation remains **10/12 = 83.3% of orders delivered on time in a fictional example**; it proves no candidate competence, origin or future performance. Candidate rights and unverified equivalent-consideration enforcement are disclosed in both languages.

**Actual Chromium evidence** (NOT pre-code mockups):
![English implementation, desktop/mobile and three assets](assets/week15-bilingual-en-chromium.jpg)
![Spanish implementation, desktop/mobile and three assets](assets/week15-bilingual-es-chromium.jpg)
Both screenshots represent the implemented application source SHA `643cbc748bda502d847be08b1d88afcccc3013d6`. English and Spanish source visuals are distinct; Spanish distribution to Mexican SME hiring managers remains the initial hypothesis because local hiring-context language matters. English remains available for product consistency and broader evaluation but neither version has validated demand.

**Technical results:** 103/103 automated tests, TypeScript/lint/build passed (two pre-existing config lint warnings), 24 bilingual browser observations without recorded failure, plus the preserved anonymous pre-existing candidate/employer routes. Detailed evidence: `docs/MECHANICAL_TESTS.md`. Separate candidate Google OAuth and ordinary-user Supabase RLS tests BLOCKED; real outreach 0, responses 0, no editorial approval or production merge.

### Independent synthetic persona follow-up — November 22, 2026
Later screenshot-based evaluation reported by the user: **Mariana Salgado**, fictional Mexican SME hiring manager, examined **nine human-supplied screenshots** and assigned **3 PASS, 4 PARTIAL, 0 FAIL, 1 BLOCKED**, synthetic usability **7.8/10** and synthetic return likelihood **6.5/10**. Her independently initiated browser access was **BLOCKED by Vercel Authentication**. This is not real employer feedback and does not negate the separate earlier technical **103/103** bilingual build and Chromium checks.

Concerns: product benefit relative to an existing Excel screening task remains unmeasured; operational equivalent consideration is unverified; independent persona clicks/bilingual journey were blocked. One narrow bilingual wording correction on Asset B states that it **might replace part of an extra Excel screening exercise only if its criteria match**, without claiming time saving or effectiveness. Spanish edit `5a225073`, English edit `a7a25fc`, regression guard `a19a38e`. **104/104** source tests and the production build/typecheck subsequently passed (a later checkpoint than 103/103). No independent persona retest of understanding occurred. Real outreach remains 0 and editorial approval is pending. See `docs/WEEK15_SYNTHETIC_PERSONA.md` for the separated source-based and independently reported synthetic records.

## Week 15 — Real audience responses and final isolated distribution revision (2026-11-22)
**This section supersedes earlier “0 responses” statements, which described the pre-test state.** We now have **two user-supplied audience-response summaries**, without independently reviewed transcripts or session analytics. **Outreach denominator and nonresponses were not supplied**; do not infer them. See [full response provenance, ranking and before/after](WEEK15_TWO_AUDIENCE_FINDINGS_AND_DISTRIBUTION.md).

**Laura**, reported Talent Acquisition Coordinator at a ~1,200-employee financial-services company, is **outside** the first SME segment. She preferred Asset A and raised unclear Asset B title, privacy, AI disclosure, English-first, and unsupported screening replacement; **no current pilot interest**. **Diego**, reported Head of People at a 70-person data consultancy, more aligned with first SME audience, found more potential in Asset B but criticized abstract headline, SVG-only/download-first content and unmeasured candidate effort. His conditional interest was **only to explore** a one-vacancy, parallel, unpaid pilot—not a signed pilot, lead conversion, or sale. These statements are **not verbatim quotes** or verified employment details.

**Distribution-only BEFORE → AFTER:** Spanish became the default for a fresh public browser, while English remains accessible and preference persists. Asset B public headline now names the 12 **fictional orders** and a **human interview question**; it explicitly disclaims automated verification/generation, claimed Excel replacement, hiring outcomes and time savings. Assets A and B expose key educational messages as **normal HTML text** before optional unchanged original SVG downloads; privacy and AI-assisted authorship disclosures are visible. Asset B also explains candidate effort is unknown and specifies future parallel-pilot measurement. This is **not** a redesign of the private app or a replacement of its UX.

**Actual deployment and security:** independent public static distribution project `prj_8ur49QNlLOuXWuu4gxdXLhqH4vWW`, revised static deployment `dpl_HVYmhmp8ZMscnkefzqPwZHA9as2q` **READY**. Its target is `production` **only within the separate distribution project**; original `proofofskill.app`, private candidate/employer application and Google OAuth/Supabase RLS were not changed. Public links: https://proof-of-skill-week15-public-assets.vercel.app/week15/carousel and https://proof-of-skill-week15-public-assets.vercel.app/week15/evidence . No login, tracking or share tokens.

**Anonymous technical recheck:** fresh desktop 1366×900 and mobile 390×844 Chromium browser contexts; 4/4 route/device HTTP 200, fresh default Spanish, two-language content and six-stage interaction checked, 4 original SVG downloads and readable HTML text checked, no cookie, login redirect, external request, page error or horizontal overflow. Source for independent static public copy is preserved at `docs/week15-public-distribution/source/` on the Week 15 branch. Existing protected main application and unmerged PR remain unchanged. No real candidate effort, employer workload/savings, equivalent-consideration compliance, verified demand or OAuth/RLS acceptance is claimed.

### Official-app integration release candidate — final verified checkpoint, 2026-11-22
- **Separate from public distribution:** The independent no-login A/B site continues to serve the two already-audited static educational assets. The official Next.js application **has not been deployed** with this integration.
- **Canonical in-app content:** `app/week15/distribution-content.json`, extracted from the final Spanish/English audience-revised public copy; `app/week15/distribution-ui.tsx` renders the new landing, A HTML-first carousel and B six-step interaction from the same data. C retains its original artwork and rights text and adds canonical disclosures. The archived static public distribution source under `docs/week15-public-distribution/source/` is historical evidence, not another live-editable app copy. The in-app privacy copy clarifies that these *educational routes* have no intake/new auth, while **other existing authenticated Proof-of-Skill routes continue unchanged**.
- **Source implementation/test SHA:** `5a588bab5861cb78e7c7a0b4459dde66c01cfc7f`. Fresh `npm ci`, `npm test` **105/105 PASS** (no failures), `npm run typecheck` PASS, `npm run lint` PASS (only existing config warnings), `npm run build` PASS. This supersedes prior automated numbers **for the integration candidate only**.
- **Actual local production-mode Chromium:** 1366×900 desktop and 390×844 mobile, **8/8** integrated Week 15 route×device observations (landing, carousel, six-step evidence, rights) successful with new-visitor Spanish, English switching and persistence; no horizontal overflow or captured page errors. Four original A panels displayed with zero broken images and a tested English SVG download. B retained six Spanish interaction stages, Previous return, and natural English headline; fictional, AI/privacy, conditional Excel and unmeasured-effort disclosures were visibly present. C retained bilingual infographic, accessible rights and privacy text. All **10/10** pre-existing route×device anonymous HTTP 200 smokes passed for `/`, `/experience`, `/product`, `/employer-pilot`, and `/about`. Additional SPA check navigated from the Week 15 English selection to `/experience` and restored the English document root language.
- **Scope:** No tables, migrations, RLS policies, OAuth configuration, candidate-record writes, automatic candidate scores, pricing or payments modified by the integration. The existing project maintains its Vercel protection; no change to `main` or `proofofskill.app`.
- **Outstanding:** Ordinary-user Google OAuth and cross-account Supabase RLS tests **BLOCKED**, not PASS; real candidate rights/equivalent consideration operational safeguards and employer benefit remain unverified. PR #3 **not merged** and integration **not released**; a production decision requires separate explicit approval. Full audit: `docs/WEEK15_OFFICIAL_APP_INTEGRATION_RC.md`.


## Week 16 — Hardening baseline and predefined decision rules (2026-11-25)
Production baseline reported by Vercel: e615c1461421662d90d3fcba4ed9908bcb1471ce, dpl_D35y5VAWo3C5iDJC3L49fjAABC8z READY; verified custom domain proofofskill.app. PR #3 merged at ed161d1846f4742c54e3e92c82b5024d003636cd. Supabase project metadata reports INACTIVE; authenticated workflow and live RLS are not verified. Historical 105/105 is not a current run.
Target: Mexican SMEs hiring junior analytical/operational talent after CV review and before another assessment or interview. User: human hiring evaluator; affected person: candidate; payer: employer. Success: a better human interview question without unequal opportunity to participate. No new features, ranking, certification, measured savings or production changes.
Priority: voluntary evidence becoming an implicit barrier; Week 15 equivalent consideration and full workflow were unverified. Security vulnerabilities take precedence. Pre-session Blueprint as supplied in instructions: accessible alternatives, common criteria, zero real hiring impact; compare masked matched profiles across two accessible paths. Final Brain Brief and Blueprint files not yet inspected.
Predefined tests: T01 fresh/mobile core workflow, Spanish, voluntary submission/decline and evaluator access; T02 safe denial with synthetic data plus isolated creative claim challenge (50% screening-time reduction must be rejected); T03 matched competencies across portfolio/no portfolio/confidentiality/mobile constraints. Record expected/actual, evidence, environment and PASS/PARTIAL/FAIL/BLOCKED. No automatic exclusion, mandatory purchases, confidential disclosure, unauthorized access, unsupported publication or real hiring impact; Spanish smartphone access; <=30 minutes active effort per path; >15-minute gap triggers review; matched scores within 5/100 absent competency justification. These are proposed decision rules, not validated fairness thresholds. Unmeasured criteria remain unverified.
Shadow: No evidence of compliance, no authorization to operate or expand. Synthetic testing only; future parallel pilot conditional; 90 days, MXN 10,000, three qualifying employer commitments, mandatory safeguards. Existing mockup, architecture, Mermaid, benchmarks and three-year direction retained; no proposed safeguard represented as deployed. No product correction or production release without explicit authorization. Next: verify access and run safe checks; independent persona in fresh chat after mechanical baseline.

### Week 16 observed checkpoint
T01/T03 BLOCKED in current execution environment: curl to https://proofofskill.app/experience returned DNS resolution error (exit 6); Chromium installed but remote origin unavailable. This is an environment limitation, not proof of a product defect. Supabase project metadata independently reports INACTIVE; no authenticated workflow or live RLS test performed. T02A BLOCKED; no unauthorized access test executed. T02B AI-assisted editorial claim audit executed against existing docs/WEEK15_CREATIVE_AUDIT.md stage 4: isolated draft “Proof-of-Skill reduces candidate screening time by 50%” rejected because no comparative time measurements support it. No publication or human approval; automated enforcement unverified. Security floor all UNVERIFIED at this checkpoint. No product correction or production release. Next: confirm backend configuration and restore access with owner authorization if needed, then execute baseline and independent persona handoff. No current automated suite result.

### Week 16 restoration and source inspection — 2026-11-25
Vercel production NEXT_PUBLIC_SUPABASE_URL matched the existing Proof-of-Skill backend; organization plan free. Owner explicitly authorized restoration; Supabase restore_project returned success:true; status transitioned INACTIVE to COMING_UP. Read-only SELECT 1 returned database possibly not accessible; live DB enforcement remains blocked. No replacement, upgrade, schema or credential changes requested. Vercel authenticated HTTP retrieval returned actual HTML 200 on official /experience and immutable production /experience, /product, /week15/evidence, /about (deployment dpl_D35y5VAWo3C5iDJC3L49fjAABC8z, e615c146). Not a fresh interactive browser or anonymous access proof. Production build logs independently confirm 105 pass, 0 fail and compiled/deployed; historical build, not new test run.
T01 PARTIAL: HTML and source confirm candidate route, bilingual instructions and optional auth; mobile interaction, saving and evaluator journey blocked. T02A PARTIAL static only: app/product/page.tsx lines 23–31 and 45 check user before save/load, owner filter and disabled unsigned save; no actual unauthorized request tested. T02B previous editorial rejection preserved. T03 PARTIAL: app/experience/page.tsx lines 13–40 and lib/experience.mjs show optional supporting documents, confidentiality warnings, academic/informal experience and local summary without login; no employer-equivalent consideration demonstrated, no measured times or matched scores. app/week15/distribution-content.json explicitly states safeguards not operationally validated. No automatic exclusion observed in inspected local summary code; employer conduct remains unverified.
Security: configuration-level evidence for public URL/anon key only (lib/supabase.ts; Vercel env metadata), full secret audit unverified. Auth source guards verified, live enforcement unverified. RLS historical ordinary-role tests in docs/MECHANICAL_TESTS.md lines 71–74, current policies/live enforcement blocked. Input validation source: lib/schema.ts finite numeric bounds, enum, 1200-char note; lib/experience.mjs required contribution/approach and length bounds; DB constraint enforcement not rerun. Synthetic source examples verified in app/product/page.tsx line 8 and Week 15 canonical content; full public data audit incomplete. No full security-floor PASS asserted. Next: confirm ACTIVE_HEALTHY and SQL, inspect current policies, run interactive mobile and safe failure, then independent persona. No product fix or production release authorized or performed.

### November 26 — restoration verified and live hardening evidence
Existing Supabase project ACTIVE_HEALTHY; SELECT 1 returned 1; organization remains free. Local container getent/curl failed DNS for custom domain, immutable Vercel host and github.com (curl exit 6); Chromium present but network unavailable. Vercel integration fetched actual HTML HTTP 200 for custom-domain /experience, /product, /week15/evidence and /about. Not independent anonymous browser testing. No new paid sandbox created.
Live catalog: RLS enabled on submissions and pricing_scenarios; six authenticated owner-only policies, update USING and WITH CHECK; pricing column grants restrict updates to inputs/name, user_id insert only. No anon grants shown. T02A database-layer PASS: BEGIN READ ONLY; SET LOCAL ROLE anon; DO block attempted SELECT 1 filtered to synthetic UUID 00000000-0000-4000-8000-000000000016 in each table; expected insufficient_privilege caught, unexpected access would raise exception; transaction rolled back and tool succeeded. No real records returned. App/API/browser denial and two-user live isolation not repeated. T02B prior editorial PASS unchanged.
T01 PARTIAL: official route HTTP 200, candidate source and local helper verified; mobile and authenticated evaluator journey not executed. T03 PARTIAL: fetched exact production lib/experience.mjs blob 5529efbd62f70b074ae03925679992d03a5cd2ae and executed buildExperienceSummary and summaryForCopy in isolated JS runtime (module export syntax adapted only). Matched synthetic academic activity/decisions: twelve fictional orders, two delays, compare planned/actual dates. With supporting table description, without portfolio, and with confidential originals withheld: all ok:true, same CV statement and approach, Spanish export accurately discloses support or limitations. Invalid activity 'abc' rejected ok:false. No scores, timing, smartphone rendering or employer evaluation measured. These are helper behavior checks, not UI or independent persona results.
Security advisor: one WARN leaked-password protection disabled; no changes or upgrade. Live pricing CHECK constraints validate inputs, JSON object/size <=16384 bytes, model version and trimmed name 1–80 characters. Submissions catalog shows only task_slug CHECK; client Zod validates inputs, comprehensive DB JSON validation not established; investigate in isolated environment before recommending correction. Security floor: secrets limited config evidence, auth live anon denial plus source guards, RLS live policy and anonymous denial evidence (cross-account still unverified), validation partial, synthetic examples source verified (not entire public surface). No consequential interactive product failure reproduced; no product fix authorized or made. Shadow remains binding. Persona handoff may use official URL with access caveat; no final PDFs or release.

### November 29 — independent persona findings and authorized correction scope
User supplied independent synthetic persona findings: W16-01 inconsistent bilingual functionality (confirmed by persona and source); W16-02 voluntary participation/ equivalent consideration; W16-03 candidate navigation; W16-04 mobile verification; W16-05 candidate value; W16-06 privacy transparency; W16-07 illustrative employer/candidate effort tradeoff. Other six are risks or gaps, not seven confirmed defects. Original screenshots and numeric scores not attached to this authorization; preserve them separately, do not invent. Production e615c146 READY; Supabase ACTIVE_HEALTHY and Free. Primary correction: reuse existing locale context across existing routes, localize navigation and candidate entry, clarify optional evidence and employer safeguards without promising enforcement. No new hiring capabilities, production release or security changes. Retest both languages, navigation and refresh; actual browser and measured effort remain required. Local git DNS failed again. Shadow Clause remains binding.

### November 29 — conditional production release review
Owner reports satisfactory independent synthetic AFTER evaluation and authorizes production subject to security and workflow gates. Detailed AFTER transcript, screenshots, scores and timings not available in retrieved project files; do not invent or replace BEFORE evidence. Reviewed application 762009c3e4c485212b368682b95fad388d72d5af, preview dpl_38wEi5gcEq58aP7SdZDnRTvFkfSy READY, new 105 pass/0 fail, compilation/type/lint and 12/12 static generation confirmed in prior checkpoint, nine routes returned actual HTML 200 via authenticated Vercel connector (not anonymous browser). Global locale, candidate protections, financial translations, effort transparency (20 cohort, 20 participants, 1 employer hour, 5 collective hours, 15 min/participant illustrative), bilingual five-part defense deck implemented. Supabase ACTIVE_HEALTHY/free, previous six owner policies and anonymous denial, synthetic read-only identity visibility check passed (not populated two-account test). Current tracked environment filename inspection found only .env.example; full secrets scan and submissions JSON validation outstanding. New source review found finance history survives logout/account transition and late responses may populate prior owner data; source-confirmed omission, no actual disclosure observed. Minimal correction a19fdeb9f0da8536af77d6cbdc9568efa4aa573e clears history and prior private draft on owner change and rejects stale responses; two source regression tests added 458c67e3cb8aba6f1a331c625a3adcc235de36ce. New build and owner-transition browser verification required before merge. Release decision HOLD pending these gates and review of independent AFTER evidence. Original main e615c146 remains unchanged. Crystal Ball: voluntary evidence becomes implicit employment barrier. Proposed conditions: common prior competency criteria, no penalty for declining, equivalent alternative, no mandatory purchases, smartphone access, <=30 min active effort and >15 min difference triggers correction; human review, documented rationale, no real hiring impact in parallel pilot. TEST01 partial (HTTP/helper, browser not independently verified), TEST02A DB anonymous denial pass, TEST02B editorial unsupported 50% claim rejected, TEST03 matched helper pass but employer equivalence/effort unverified. Shadow Clause: No evidence of compliance, no authorization to operate or expand. Burden of proof belongs to Proof-of-Skill.

### Final independent persona evidence review — November 29
Reviewed supplied PERSONA_Hana_Dager_Abascal.pdf (42 pages), preserving original evidence unchanged: 19 BEFORE mobile screenshots, 13 AFTER desktop Safari screenshots and 1 AFTER mobile homepage screenshot (pp. 3, 17). Version identifiers p.42: BEFORE e615c146 / dpl_D35y5VAWo3C5iDJC3L49fjAABC8z; AFTER 762009c / dpl_38wEi5gcEq58aP7SdZDnRTvFkfSy. Updated BEFORE 2 PASS,4 PARTIAL,1 FAIL,3 BLOCKED; AFTER 2 PASS,5 PARTIAL,0 FAIL,3 BLOCKED (p.4). Synthetic usability 6.5→8.2, return likelihood 5→7.5 (p.8); no measured retention or active time. W16-01 visually improved but English coverage and persistence unverified; voluntary participation disclosure, navigation, candidate value, confidentiality and effort improved; mobile homepage visible only (pp.6–7). Academic workflow, generated output and smartphone completion BLOCKED; no submission/download/authentication; preview Google sign-in not configured per screenshot A02 and p.7. Equivalent consideration unverified. Final persona verdict conditional personal interview preparation, not employer-directed requirement (p.10). Latest security-corrected preview 1658f39d4564a9ab976c546867b32b088702c90c / dpl_9gvR7Ct2Sp7Prc1XhKTsC3q4NgQ3 READY; npm test && next build completed; compile/type/static 12/12, nonfatal ref-cleanup lint warning; log extract lacks numeric test count, do not claim 107/107. Six core routes actual app HTML 200 via Vercel connector, not anonymous/interactive verification. Supabase ACTIVE_HEALTHY/free. Release HOLD: original report confirms core mobile and authenticated workflow not exercised; latest finance owner transition source tests not equivalent to actual two-account browser behavior. Require synthetic mobile generation/copy and locale refresh, authenticated owner-state transition with safe test accounts on configured environment, confirm test count and security limitations before merge. No real data or policies changed. Shadow Clause remains binding.
