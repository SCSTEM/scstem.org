# SC2 launch implementation plan

**Approved for local implementation and verification.** All 42 decisions are recorded
in the [launch review](launch-review.md). The owner controls infrastructure,
deployments, manual staging tests and release timing.

The deliverable is a locally verified checkout, a paired visual report, a completed decision
checklist and [owner action notes](launch-owner-notes.md). The Google Form and sponsor PDF
are parallel owner projects. Neither blocks launch.

## Direction for the whole site

A student should see what teammates actually build. A parent should find the age range,
schedule, cost and first visit instructions before committing to a long read. A sponsor
should see how a contribution supports those students and what recognition to expect.

- Keep the workshop identity in [DESIGN.md](../DESIGN.md). Use the existing type, palette,
  figure captions and program accents. Give the headline, photograph and next action
  priority. Remove decoration where it competes with them.
- Give each page one job. Home invites exploration. Programs helps families choose.
  Each team page explains the experience. Get involved helps someone take the next step.
  Use short, specific invitations. Keep qualifications close to claims about fees,
  availability, eligibility and attendance.
- Keep the static Astro architecture, plain scripts and content collections. Follow
  [AGENTS.md](../AGENTS.md). Use shared facts for page copy, FAQs, metadata and calendar
  guidance. Keep historical team names tied to their seasons.

## Sequence and ownership

1. **Direction.** The lead sets visual priorities, copy and acceptance criteria from
   the 42 decisions. Give each Opus subagent a focused brief and let it choose the
   simplest implementation that fits the existing site. Reuse established patterns.
   Skip speculative abstractions, unrelated refactors and new tooling for future needs.
2. **Implementation.** Use T3 Code to delegate all engineering to Claude Opus 5.5.
   Capture the baseline before any site edits. The four assignments below cover shared
   code, integration, local checks and fixes. Document any necessary new visual convention
   in DESIGN.md before building it and supply the rendered comparison for §11 review.
3. **Review and handoff.** The lead reviews the finished pages, paired images and check
   results against the decisions in one pass. Bundle concrete gaps for the responsible
   Opus agent and verify the affected results. Skip recurring review rounds. Deliver the
   evidence, remaining exceptions and owner notes.

| Opus assignment       | Scope                                                                                                                                              |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forms and measurement | Contact, both native forms, submission handling, analytics, simulated delivery checks and tracking documentation.                                  |
| Family recruitment    | Home, Programs, both team pages, Get involved, shared program facts, joining FAQs and responsive layout.                                           |
| Giving and Resources  | Sponsors, Donate, footer, Resources, navigation, legacy URL inventory, redirects and preview header rules.                                         |
| History and discovery | Season history, calendars, sharing image, metadata, structured data and llms.txt. Coordinate baseline capture, integration and final local checks. |

The owner handles deployments, infrastructure, external services and live testing.

## Acceptance checklist

For each row, record the checked page, screenshot pair or test result in the final report.
Mark owner work and deliberate deferrals explicitly. An agent's completion message alone
does not close a row.

### Launch blockers and scope

| ID  | Acceptance                                                                                                                                                                                                                                                                                                                                                      |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | Correct the repository preview header rules. Document manual checks for staging, Pages hosts and the indexable apex. Keep this manual as agreed.                                                                                                                                                                                                                |
| Q2  | Refresh the [URL map](launch-review.md#working-url-map-for-q2), including 90 legacy image paths. Check both slash forms, exact rules before wildcards, retained aliases and temporary event redirects. List unresolved assets and old-host rules for the owner.                                                                                                 |
| Q3  | Contact and Donate require JavaScript and explicit POST. Submission stays disabled until ready. Preserve input on recoverable errors. Validate fields, lengths, form identity and Turnstile server-side. Bound upstream waits, return minimal responses, and report success only after Slack accepts delivery. Keep retries user-controlled. Email follows Q24. |
| Q4  | No horizontal overflow down to 320px. Anchors clear the sticky header. Check Get involved, Donate, FLL highlights, sponsor actions and new season links.                                                                                                                                                                                                        |
| Q5  | Resolve blockers first, include the high-impact changes below and keep deferred work out of the launch changes.                                                                                                                                                                                                                                                 |

### Homepage and family decisions

| ID  | Acceptance                                                                                                                                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q6  | Keep “Build a robot. Find your team.” Shorten the introduction while retaining FIRST, location, eligibility, regional welcome and beginner access. Check both actions at 390 × 844.                                                                                                                       |
| Q7  | Try [students testing a claw](../src/assets/sc2/hands-on-2.webp) in both crops. The owner confirmed permission for both placements. Keep the current photo if unsuitable and specify the missing shot for the owner.                                                                                      |
| Q8  | Explore our programs is primary on Home. Get involved remains secondary there and prominent in navigation.                                                                                                                                                                                                |
| Q9  | Consolidate history, alumni and outreach into one impact section. Preserve program choice, FIRST context, joining answers, sponsor thanks and closing action.                                                                                                                                             |
| Q10 | Lead with the strongest evidence, include both programs and attribute competition results, alumni and student projects accurately.                                                                                                                                                                        |
| Q11 | Inspect visual hierarchy, spacing and decoration in both themes. Preserve the established identity.                                                                                                                                                                                                       |
| Q12 | Compare both programs on mobile and desktop by eligibility, team size, season, commitment, robot, joining, cost and equipment. Help families near age 14 choose.                                                                                                                                          |
| Q13 | Show a concise eligibility, season, schedule and location summary near the top of both program pages. Retain details below.                                                                                                                                                                               |
| Q14 | Publish evergreen joining guidance. Include the August FLL deadline and waitlist practice without promising open seats.                                                                                                                                                                                   |
| Q15 | Explain that neither program currently charges a participation fee. Families cover transportation and may have occasional extra expenses.                                                                                                                                                                 |
| Q16 | Biohazard welcomes visits and year-round entry, ideally spring or summer. A roster of 10–20 is typical. Recommend one or two build-season meetings weekly and encourage more, with no attendance requirement. Equipment is provided. Personal laptops for CAD or programming are encouraged if available. |
| Q17 | Distinguish 2026–27 FLL ages 9–14 from SC2's planned 2027–28 FIRST program for grades 3–8. Recheck official naming before use. Avoid inferring a new sitewide age cutoff.                                                                                                                                 |
| Q18 | Use contextual invitations to the shared interest form and retain Get involved in navigation.                                                                                                                                                                                                             |

### Visits, giving and Resources

| ID  | Acceptance                                                                                                                                                                                                        |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q19 | Retain the Google Form embed and direct link. Route general inquiries and demonstration requests to Contact.                                                                                                      |
| Q20 | Provide the [form editing guide](interest-form.md). Check the embedded and standalone paths. Record the external version seen during verification. Owner edits can follow launch.                                 |
| Q21 | Both teams welcome scheduled visits. Explain directions after scheduling, lobby pickup, parent or guardian at the first visit and closed-toe shoes for Biohazard.                                                 |
| Q22 | Add a volunteer section on Get involved with examples and a clear next step. Avoid unconfirmed commitments or published onboarding paperwork.                                                                     |
| Q23 | Demonstrations are free, subject to volunteer availability, with priority for Franklin County and south-central PA. Request date, location and audience. Retain the confirmed JLG description.                    |
| Q24 | The organization email appears only in the website footer. Inspect Contact, errors, no-script text, social links, JSON-LD, llms.txt and migrated content. Preserve visitor email inputs.                          |
| Q25 | Every footer has static recognition for active Silver, Gold and Platinum sponsors. Keep the homepage recognition and Sponsors page.                                                                               |
| Q26 | Show the five [confirmed contribution ranges](launch-review.md#round-5--sponsorship-donations-and-public-resources), July–June fiscal year, in-kind eligibility, concise confirmed benefits and packet link.      |
| Q27 | Keep PayPal Giving Fund primary and retain other giving methods. Explain present-day access using concrete examples without invented dollar equivalents.                                                          |
| Q28 | Publish Resources with directions, wishlist, sponsor packet and Onshape. Update navigation and bookmarks. Exclude internal volunteer materials and dropped directories. Deliver old-host instructions separately. |

### Discovery and calendars

| ID  | Acceptance                                                                                                                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q29 | Preserve continuous newest-first history and combined 2020–21 entry. Add shareable season links, a compact mobile index and working links from the awards list.                |
| Q30 | Check every game logo in both themes. Add a contrasting surface only where needed, preserving artwork and accessible game names.                                               |
| Q31 | Apply the [title guidance](launch-review.md#round-6--season-navigation-search-and-sharing), short navigation labels, consistent descriptions and a single organization suffix. |
| Q32 | Make Biohazard and FRC Team 4050 visible in the team and history introductions using the shared team number.                                                                   |
| Q33 | Generate one dedicated Get involved sharing image using the existing template and owner-approved claw-testing photo. Verify preview crop, URL and alt text.                    |
| Q34 | Link both calendar JSON feeds from llms.txt with scope, overlap, Eastern time, the 90-day window and partial response guidance.                                                |
| Q35 | Keep the live agenda. With scripts unavailable, show useful schedule guidance, advance visit instructions and Google Calendar links without endless loading placeholders.      |
| Q36 | Cross-check visible program facts, FAQs, structured data and llms.txt for matching qualifications, season dates and costs.                                                     |
| Q37 | Keep the expired kickoff redirect. Leave the 2027 event on the calendar without a dedicated page or homepage promotion.                                                        |
| Q38 | Preserve the two publishing workflows. Verify event URLs, sitemap and llms.txt at the build date. Defer automation.                                                            |

### Measurement and handoff

| ID  | Acceptance                                                                                                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q39 | Retain production-only collectors and existing useful events. Distinguish Donate from PayPal, Contact from Donate inquiries, and add interest-form access, directions and Google Calendar actions. Use fixed labels and exclude submitted data. |
| Q40 | Count successful native inquiries as key events. Distinguish clicks from actual Google Form responses and donations. Document owner reporting steps.                                                                                            |
| Q41 | Verify locally with simulated responses. Give the owner staging cases for both forms, including rejection, retry and confirmed delivery. No live submissions by agents.                                                                         |
| Q42 | Deliver local results, visual evidence, exceptions and owner notes. Leave deployment, infrastructure, live verification and wiki retirement to the owner. External edits may follow.                                                            |

## Local verification and evidence

- **Before any site edit**, use `pnpm build`, `pnpm preview` and `agent-browser` on the
  current staging checkout. Record revision, route, viewport, theme and interaction
  state. Use 1440 × 900 and 390 × 844 for matched pairs, plus 320px overflow checks.
  Save captures outside generated build output so the next build preserves them.
- **After integration**, repeat the same views. Index every changed page and section,
  including copy-only edits, shared navigation and footer, old and new Resources paths,
  open menus, anchors, expanded FAQs, form states, calendar fallbacks and sharing cards.
  Pair new or removed sections with their prior or replacement context. Link each affected
  route to its shared-component comparison. Include both themes for contrast-sensitive
  changes. Show metadata and redirect differences in text alongside the relevant pairs.
- Exercise keyboard navigation, focus, small screens, failure and recovery locally.
  Simulate delivery and analytics with outgoing requests isolated. Distinguish an
  interest-form link click from a confirmed response. Check the site against a fixed
  calendar example for visual comparisons and record live-data differences separately.
- Run `pnpm check`, `pnpm build`, `pnpm check:meta`, `pnpm check:calendar`,
  `pnpm check:events` and the repository's offline link check. Verify production-build
  pages with `pnpm preview`. Record results, unresolved links, configuration dependencies
  and any unverified owner actions. Include a list of any remaining decisions affected.

## Prioritized backlog

1. **Next seasonal review.** Confirm FIRST naming and local eligibility as details settle.
   Revisit manually maintained enrollment status, wishlist priorities and any replacement
   photography. Refresh event content only when there is a confirmed need.
2. **Publishing improvements.** Consider initial HTML calendar dates, scheduled event
   retirement and coordination between the calendar and event pages.
3. **Future CRM.** Revisit inquiry routing, Google Form replacement, reliable persistence
   and outcome reporting when the organization is ready for that project.
