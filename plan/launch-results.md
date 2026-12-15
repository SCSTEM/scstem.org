# SC2 launch review · decision results

Local implementation on `staging`, compared with `f7ec16e`. See the
[decisions](launch-review.md), [URL inventory](launch-url-inventory.md) and
[owner checklist](launch-owner-notes.md). The owner handles deployment and live checks.

## Visual review and verification

Open `plan/launch-visuals/index.html` locally in a browser. Keep the folder together
if you move it. The local report and images are excluded from version control.
Select a route, choose desktop or mobile, and use **First screen** to compare the
opening view. **Flip** alternates between the same views at full width.

- The report covers 26 routes, including legacy URLs. There are 187 matched pairs and
  10 new views shown alongside the original page for context. All 367 referenced images
  are present. Light captures are contrast checks. The published site uses the dark finish.
- At 390 × 844 the homepage went from 9,842 to 8,041 pixels tall. Both actions now fit
  on the first screen. At 320px there was no horizontal overflow across 26 default views
  and 52 open-menu or expanded-content checks. All nine anchor targets cleared the header.
- The Google Form appears in the mobile form-anchor view. Some full-page captures have
  an empty frame while it loads. The native form comparisons use a simulated spam check.
  Calendar comparisons use saved data so schedule changes do not affect the comparison.
- The integrated checkout passed `pnpm check`, `pnpm build`, `pnpm check:meta`,
  `pnpm check:calendar`, `pnpm check:events` and `git diff --check`. An offline
  substitute for Lychee checked 782 local links including fragments with zero failures.
  The two JSON calendar endpoints are served by Pages Functions and were checked
  separately on staging during the review.

## How to read the results

**Local** identifies work checked in this checkout. **Owner** identifies a remaining
external action. **Deferred** records an intentional scope decision. Google Forms and
the sponsor PDF can be updated separately without delaying release.

### Launch readiness

| Decision | Result        | Evidence                                                                                                                                                                                                                    |
| -------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1       | Local + owner | Local Pages tests accepted six header rules. Staging, project and branch hostnames received noindex. The apex stayed indexable. Verify the deployed hosts, including www.                                                   |
| Q2       | Local + owner | The [inventory](launch-url-inventory.md) records 11 retained pages and 90 old image paths. Two image paths redirect, 88 lack stable replacements. The owner controls wiki-host redirects.                                   |
| Q3       | Local + owner | Contact and Donate use POST, start disabled and preserve input on recoverable errors. Fifteen simulated function requests and 11 form scenarios covered validation, delivery, errors and retries. See Q41 for live testing. |
| Q4       | Local         | One 80px offset clears the sticky header. Checks covered the form and season anchors, narrow highlights, wrapping buttons and design controls.                                                                              |
| Q5       | Local         | The [backlog](launch-implementation.md#prioritized-backlog) separates later enrollment, calendar and CRM changes.                                                                                                           |

### Homepage

| Decision | Result | Evidence                                                                                                                                                       |
| -------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q6       | Local  | The shorter homepage introduction retains location, ages, FIRST, regional welcome and beginner access. Both buttons fit at 390 × 844.                          |
| Q7       | Local  | The approved claw-testing photo shows all three students on mobile. The desktop crop places the claw and two teammates clear of the copy.                      |
| Q8       | Local  | Explore our programs is the yellow primary action. Get involved remains visible in the hero and navigation.                                                    |
| Q9       | Local  | One home section now covers competition, alumni, innovation and outreach. Program choice, FIRST, FAQs and sponsor recognition remain.                          |
| Q10      | Local  | Biohazard's record and returning alumni are attributed to the team. The wastewater turbine award is attributed to FIRST LEGO League.                           |
| Q11      | Local  | The shorter hero and consolidated impact section retain the workshop surfaces, program colors, type and figure treatment. See [design guidance](../DESIGN.md). |

### Programs and enrollment

| Decision | Result           | Evidence                                                                                                                                                                                              |
| -------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q12      | Local            | Programs compares the teams across nine attributes, with shared location and cost. Repeated mobile column labels distinguish FLL and FRC. A separate note helps 14-year-olds choose.                  |
| Q13      | Local            | Each team page places eligibility, season, schedule and location under the hero. Full meeting details remain below.                                                                                   |
| Q14      | Local + deferred | Joining guidance gives the FLL August cutoff, waitlist practice and Biohazard year-round entry. Live enrollment status remains deferred.                                                              |
| Q15      | Local            | The [cost FAQ](../src/content/faq/does-it-cost-anything.md) qualifies the current fee policy, transportation and possible extras.                                                                     |
| Q16      | Local            | Biohazard guidance covers spring and summer recruitment, typical roster, optional laptops and one or two suggested build meetings per week. The attendance FAQ explicitly states there is no minimum. |
| Q17      | Local            | The [eligibility FAQ](../src/content/faq/what-age-to-join.md) and FLL page distinguish 2026–27 ages 9–14 from the planned 2027–28 FIRST program for grades 3–8. Current-age badges remain compact.    |
| Q18      | Local            | Program invitations take families to the shared interest form. Navigation retains Get involved.                                                                                                       |

### Inquiries and volunteering

| Decision | Result        | Evidence                                                                                                                                                        |
| -------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q19      | Local         | Get involved retains the Google Form embed and direct link. General questions and demonstration requests use Contact.                                           |
| Q20      | Owner         | [Form editing guide](interest-form.md) covers all four sections. Capture any separate Google Form edits before and after.                                       |
| Q21      | Local         | [Visit guidance](../src/content/faq/can-we-visit-first.md) covers advance arrangements, directions, lobby pickup, a parent or guardian and Biohazard footwear.  |
| Q22      | Local         | Get involved lists mentoring, coaching and other ways to help with a direct form action. Internal onboarding is excluded.                                       |
| Q23      | Local         | Contact explains free demonstrations, volunteer availability, regional priority and what to send. The owner confirmed the JLG entry.                            |
| Q24      | Local + owner | The general address stays in the footer. Forms point there for help. The owner will update the separately hosted sponsor PDF, which still includes the address. |

### Giving and Resources

| Decision | Result        | Evidence                                                                                                                                                                                                                |
| -------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q25      | Local         | The footer shows JLG, The WorkShope, Volvo and Y.B. Welding. The logos fit in one row at 390px and wrap at 320px. The homepage and sponsor directory retain their own recognition.                                      |
| Q26      | Local + owner | Sponsors lists five annual ranges, the July–June fiscal year, in-kind support and confirmed website recognition. The older packet still describes scrolling logos.                                                      |
| Q27      | Local         | Donate keeps PayPal first and explains the costs behind current participation. Specific gift amounts are omitted. Wishlist priorities are unconfirmed.                                                                  |
| Q28      | Local + owner | Resources contains directions, Onshape, the wishlist and the packet. The [old-host map](launch-owner-notes.md#old-wiki-host-redirects) covers retained articles. Check direct access to old volunteer files separately. |

### Season history, search and sharing

| Decision | Result | Evidence                                                                                                                                                               |
| -------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q29      | Local  | Nine award links resolve to season anchors. The compact year index keeps the combined 2020–21 season under `#season-2021`.                                             |
| Q30      | Local  | Reviewed all 14 game marks. Ten receive light backing on dark pages and four retain their original presentation.                                                       |
| Q31      | Local  | The page titles distinguish programs, recruitment, giving, history and Resources. The organization suffix comes from the shared template.                              |
| Q32      | Local  | Team 4050 appears in the visible Biohazard and history introductions.                                                                                                  |
| Q33      | Local  | The [Get involved card](../src/assets/og/get-involved.jpg) uses the approved photograph. The right-aligned crop keeps the central student and claw clear of the title. |

### Calendars and program facts

| Decision | Result   | Evidence                                                                                                                                                      |
| -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q34      | Local    | [llms.txt source](../src/pages/llms.txt.ts) links both feeds and describes Eastern time, overlap, the 90-day window, partial results and scheduling visits.   |
| Q35      | Local    | Both calendars include typical schedules, visit arrangements and Google Calendar links in the initial HTML. The live agenda still uses JavaScript.            |
| Q36      | Local    | [Shared facts](../src/lib/programFacts.ts) supply the comparison, team summaries and machine-readable text. The joining FAQs also supply FAQ structured data. |
| Q37      | Deferred | The 2027 kickoff has no dedicated page or homepage promotion. The expired page redirects to Biohazard.                                                        |
| Q38      | Deferred | Google Calendar and promotional pages retain separate publishing workflows. The owner should recheck event dates at release.                                  |

### Analytics and release

| Decision | Result        | Evidence                                                                                                                                                                |
| -------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q39      | Local         | Offline checks covered 24 link cases, both successful inquiry events and the staging exclusion. See the [event list](../docs/analytics.md#event-taxonomy).              |
| Q40      | Local + owner | GA4 key events are `contact_submit` and `sponsor_question_submit`. The owner configures the account. Forms and PayPal remain authoritative for responses and donations. |
| Q41      | Owner         | Local simulations used stubbed services. The [manual checks](launch-owner-notes.md#staging--before-release) cover both forms on staging.                                |
| Q42      | Owner         | The release decision, infrastructure, deployment, production checks and legacy-host retirement stay with the owner. No changes to external services are included.       |
