# Redesign launch review

All eight rounds completed December 14, 2026. Reviewed `staging` at `f7ec16e` against
production `main` at `5838f94`. This is the decision record for the
[implementation plan](launch-implementation.md).

**The owner approved local implementation and verification.** Use T3 Code to
delegate all engineering, integration and fixes to Opus subagents. Keep implementation
as simple as the decisions allow. The lead sets design and editorial direction and
checks the finished work against the 42 decisions. Avoid repeated review cycles.

**Required deliverable across the entire project.** After approval and before editing the site,
capture desktop and mobile baselines against the production build using `pnpm preview` and
`agent-browser`. Keep the baseline revision and viewport sizes. Deliver paired before-and-after
images for **every visual or content change**, including copy, affected pages, shared components
and relevant interaction states. Capture the same views after implementation. Earlier exploratory
screenshots in temporary storage are insufficient for this report.

## Round 8 · Measurement and launch readiness

- **Q39. Analytics.** Retain GA4 and Cloudflare Web Analytics on production only.
  Distinguish Donate page clicks from clicks through to PayPal and identify whether
  a successful inquiry came from Contact or Donate. Preserve existing reporting where
  possible. Track access to the interest form and clicks to directions and Google Calendar.
  Use fixed labels only. Keep names, addresses, messages and form answers out of analytics.
  See [analytics](../docs/analytics.md) and the [current events](../src/components/Analytics.astro).
- **Q40. Outcomes.** Count successful native inquiries as key events.
  Treat form access, sponsor packet clicks and PayPal clicks as interest. Use Google
  Forms and PayPal records for actual responses and donations. Account-level reporting
  changes would be a separate task.
- **Q41. Delivery checks.** The owner will manually test form delivery and failure
  cases on staging. Keep implementation checks local and simulated. Leave real form
  submissions, Turnstile configuration and Slack delivery verification to the owner.
- **Q42. Release.** Deliver locally verified code, comparison images, outstanding
  findings and actionable owner notes. The owner handles all infrastructure, staging
  and production deployments, release decisions and retirement of the old wiki host.
  Include manual preview indexing, redirects, analytics and production configuration
  checks in the notes. Verify the new destinations before retiring the old host.
- **Q42A. Parallel work.** The owner will edit the Google Form and sponsor packet
  separately. Both can follow launch. Include any remaining discrepancies in the notes.
- **Q42B. Handoff.** Leave the checkout ready for the owner. Do not push a branch,
  deploy, change service settings or send external test messages.

## Round 7 · Calendar access, program facts and event updates

- **Q34. Calendar feeds.** Add the existing combined and Biohazard JSON links to
  [llms.txt](../src/pages/llms.txt.ts) alongside the calendar pages. Describe the
  90-day window, Eastern time, source overlap and incomplete responses. A calendar
  listing alone does not invite drop-ins. Keep the scheduling guidance from Q21.
- **Q35. Calendar pages.** For launch, retain the live agenda and add useful initial
  HTML with links to Google Calendar, typical meeting schedules and visit guidance.
  Hide loading placeholders when scripts are unavailable. Defer rendering live dates
  in the initial response to the backlog. Dates copied at build time can go stale
  between deployments.
- **Q36. Program facts.** Generate the visible comparison and concise machine-readable
  summaries from shared data. Include season-specific eligibility, location, joining
  windows, schedules, costs and first visits. Keep recommended attendance distinct
  from requirements and align with the footer-only email policy.
- **Q37. BIOCORE kickoff.** Defer a dedicated 2027 page and homepage promotion.
  The site may launch after kickoff. Keep the calendar listing and the existing redirect
  to Biohazard. On December 14 both staging feeds
  ([combined](https://staging.scstem.org/api/calendar/sc2) and
  [Biohazard](https://staging.scstem.org/api/calendar/frc)) listed January 9, 2027
  as an all-day entry without local hours or location. [FIRST](https://www.firstinspires.org/programs/frc/game-and-season)
  lists the broadcast at noon Eastern. Local attendance and meeting hours are unconfirmed.
- **Q38. Event maintenance.** Keep Google Calendar and the separate
  [event pages](../src/content/events/) as they operate today. Defer workflow changes,
  synchronization and automated rebuilds. At launch check the calendar, event redirects,
  sitemap and llms.txt against the actual deployment date.

## Round 6 · Season navigation, search and sharing

- **Q29. Season navigation.** Keep the continuous, newest-first
  [season history](../src/pages/programs/frc/robots.astro). Add a compact “Jump to season”
  index with shareable links, collapsed on mobile. Keep 2020–21 together. Link award
  years on the Biohazard page to the corresponding entries and check sticky header clearance.
- **Q30. Game logos.** Keep the artwork and existing sizing. Check each logo in light
  and dark themes. Add a contrasting background only where needed, preserve the game name
  as alternative text and avoid duplicating readable wordmarks.
- **Q31. Page titles.** Use descriptive browser and search titles. Review descriptions
  for local relevance and consistency. Keep navigation labels short and retain the
  organization suffix. The approved direction uses these working titles before the suffix.

  | Page           | Working title                           |
  | -------------- | --------------------------------------- |
  | Home           | Youth Robotics in Chambersburg, PA      |
  | Programs       | Compare Our Robotics Programs           |
  | FLL            | FIRST LEGO League in Chambersburg, PA   |
  | FRC            | Biohazard FRC Team 4050                 |
  | Season history | Team 4050 Robot and Competition History |
  | Get involved   | Join a Robotics Team or Volunteer       |
  | Sponsors       | Robotics Sponsorship Opportunities      |
  | Donate         | Support Youth Robotics                  |
  | Wiki           | Resources                               |

- **Q32. Team identity.** Introduce “Biohazard, FRC Team 4050” in visible text on the
  team page and season history, using the existing team number in site data. Keep the
  team name prominent and the current hero headline.
- **Q33. Sharing image.** Give Get involved a dedicated social preview using the
  owner-approved [claw-testing photo](../src/assets/sc2/hands-on-2.webp). Use the
  existing card template, check the crop independently from the homepage and include
  before-and-after previews in the visual report.

## Round 5 · Sponsorship, donations and public resources

- **Q25. Sponsor recognition.** Use a static row of active Silver, Gold and Platinum
  sponsors in every footer. Retain the larger homepage recognition section and the
  Sponsors page. Coordinate with the owner on the scrolling benefit still listed on
  page 6 of the [sponsor packet](https://assets.scstem.org/documents/Sponsor-Packet-v1.pdf).
- **Q26. Sponsorship levels.** Publish the confirmed ranges and a short recognition
  summary on Sponsors. Keep the full packet available. Levels are annual, following
  SC2’s July 1–June 30 fiscal year. In-kind contributions count. The owner believes
  the other benefits are current. Keep the summary to confirmed benefits and flag
  any discrepancies for the owner's separate packet update.

  | Level    | Annual contribution |
  | -------- | ------------------: |
  | Friend   |           $100–$499 |
  | Bronze   |           $500–$999 |
  | Silver   |       $1,000–$4,999 |
  | Gold     |       $5,000–$9,999 |
  | Platinum |            $10,000+ |

- **Q27. Donations.** Keep PayPal Giving Fund primary alongside the other giving methods.
  Explain how support helps SC2 offer both programs without a participation fee today.
  Use concrete examples such as registration, tools and workspace costs without assigning
  specific dollar amounts. Current [wishlist](../src/content/wiki/wishlist.md) priorities
  remain unconfirmed.
- **Q28 and Q28A. Migration scope.** Apply the decisions below to the
  [old wiki](https://github.com/SCSTEM/wiki.scstem.org/tree/main/wiki). Keep the public
  invitation to volunteer from Q22 separate from internal onboarding. Dropped items are
  excluded from migration.

  | Destination      | Material                                                                                                               |
  | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
  | Public Resources | Workspace directions, wishlist, sponsor packet, Onshape setup guide                                                    |
  | Internal only    | Volunteer onboarding overview, clearance instructions and paperwork, including the eight volunteer PDFs                |
  | Drop             | Free software directory, room calendars, computer imaging and setup, Google Workspace administration, empty categories |

- **Q28B. Resources.** Rename Wiki to Resources, with a central index and organized
  articles on the main site. Use the proposed paths below for migration planning.
  Update navigation, article labels, internal links, metadata and the design documentation.
- **Q28C. Packet.** The owner will refresh the PDF separately. Flag the static footer
  benefit, the email policy in Q24, the budget and current recognition details for that
  update. Keep PDF editing outside the site implementation.

## Round 4 · Inquiries, visits and volunteering

- **Q19. Interest form.** Keep the embedded Google Form and direct link through launch.
  Use it for recruitment. General inquiries and demonstration requests go through Contact.
  Revisit the intake process with the future CRM.
- **Q20. Editing guide.** The owner will make the Google Form edits separately. See the
  [form checklist](interest-form.md) for suggested wording, parent and student routing,
  optional referral question, outdated FLL ages and preview checks. Capture both versions
  for the visual report. The live form remains unchanged.
- **Q21. First visits.** Both programs welcome visitors. Schedule every visit in advance.
  A parent or guardian should accompany a student on their first visit. Send directions
  after scheduling and meet visitors in the lobby. Biohazard visitors should wear closed-toe
  shoes. Align the program pages, Get involved, Contact, FAQs and [directions](../src/content/wiki/directions.md).
- **Q22. Mentors and volunteers.** Add a dedicated section on Get involved with examples
  and a link to the shared form. Invite people to share interests and availability.
  Specific openings, occasional roles and time commitments remain unconfirmed.
- **Q23. Demonstrations.** Demonstrations are always free. SC2 welcomes requests and
  prioritizes Franklin County and south-central Pennsylvania. Availability depends on
  volunteer schedules. Ask for date, location and audience via Contact. The owner confirmed
  the [JLG Next Gen STEM description](../src/content/outreach/2026-jlg-next-gen-stem.md).
- **Q24 (Q3D). Email.** Keep the public organization email address in the footer only.
  Remove other instances from Contact, form fallback text, social links outside the footer,
  organization JSON-LD, llms.txt and migrated pages. Direct visitors to the footer for an
  alternative if the form fails. Preserve the email field for replies and the underlying
  contact configuration. The external sponsor PDF also publishes the address and needs a
  separate update to follow this policy.

## Round 3 · Program discovery and recruitment

- **Q12. Programs comparison.** Help families compare eligibility, team size, season,
  commitment, robot, joining dates, equipment and costs. Keep photos and links to the two
  program pages. Make the comparison usable on mobile and help students around age 14 choose.
- **Q13. Practical information.** Add a compact summary of eligibility, season, meeting
  schedule and location near the top of each program page. Retain fuller logistics below.
- **Q14. Evergreen guidance for launch.** Describe when to join and how to inquire. FLL
  students join by the end of August, with a waitlist when full. Avoid claims about current
  openings. Add per-program enrollment status to the future backlog.
- **Q15. Costs.** Both programs currently have no participation fee. Families cover
  transportation and may pay for extras. Keep the wording concise and avoid a permanent
  commitment. Suggested FAQ copy follows.

  > We currently charge no participation fee for either program. Families cover transportation
  > and may have occasional expenses, such as a team shirt or food for a potluck.

- **Q16. Biohazard.** Students can join year-round. Spring and summer are ideal, and visits
  before committing are encouraged. A typical roster is 10–20 students. There is no attendance
  requirement. Encourage students to attend as often as possible and aim for at least one or
  two meetings a week during build season. Distinguish that guidance from the full schedule
  of available sessions. SC2 provides all required equipment. Students interested in CAD or
  programming are encouraged to bring their own laptop if they have one.
- **Q17. Eligibility and transition.** Show both seasons explicitly. Emphasize the upcoming
  season in recruitment. SC2 confirmed plans to follow FIRST for grades 3–8 in 2027–28.
  Keep program data, pages, FAQs, metadata and agent-facing content consistent. Keep current
  and historical FIRST LEGO League references accurate. Suggested copy follows.

  > For 2026–27, our FIRST® LEGO® League teams welcome students ages 9–14. For 2027–28,
  > we plan to offer FIRST’s new robotics program for students in grades 3–8.

  [FIRST LEGO League](https://www.firstinspires.org/programs/fll/) ends after 2026–27.
  [FIRST’s 2027–28 announcement](https://www.firstinspires.org/programs/k-8) describes
  grades 3–8 (ages 8–14), including robot competition and an innovation project.
  [LEGO League](https://education.lego.com/en-us/lego-league/program-update/) is a separate
  offering from LEGO Education. Recheck FIRST’s formal program name and final eligibility
  rules before publishing. The national age range describes the intended audience. Confirm
  SC2’s age policy before changing the sitewide minimum age.

- **Q18. Invitations.** Keep Get involved in navigation. Use contextual invitations such as
  “Arrange a visit” for Biohazard, “Ask about joining” for FLL and “Become a mentor” for
  volunteers. Point them to the shared interest form.

## Round 1 · Launch decisions

- **Q1. Preview indexing.** Fix the preview rules, verify manually and add no regression tests.
  All 18 sitemap pages on the custom staging host lacked the intended header during review.
  [Cloudflare headers](https://developers.cloudflare.com/pages/configuration/headers/) allow one
  wildcard per rule and named hostname placeholders. Use the project host, a named preview label
  under it and a named subdomain under scstem.org. Keep the production apex indexable.
  [Generated previews](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
  normally receive noindex automatically. Check deployed responses on the relevant hosts.
- **Q2 and Q2A. Migration.** Inventory production URLs against staging and add permanent redirects
  for broken paths in [public/_redirects](../public/_redirects). Retire the separate public wiki.
  Move public information to the main site. The old wiki may later serve internal documentation.
  Use the public scope in Q28. See the working map below.
- **Q3A. Form.** Require JavaScript for Contact and Donate. Start disabled, set explicit POST,
  show a clear unavailable or retry state, and preserve typed input on recoverable errors.
  The current default GET can put submitted fields in the URL if the script fails.
- **Q3B. Pages Function.** Keep Turnstile and server verification. Validate email, lengths and
  known form identifiers. Return minimal responses and conventional statuses. Keep submitted
  fields, tokens and internal diagnostics out of responses. Bound upstream requests and improve
  retry behavior. Review [ContactForm](../src/components/ui/ContactForm.astro) and the
  [submission handler](../functions/api/form/submit.ts) together.
- **Q3C. Delivery.** Keep direct Slack delivery for launch. Confirm success only after webhook
  acceptance. Defer queues and persistence. A fuller CRM is planned later.
- **Q3D. Public email.** Resolved in Round 4 as Q24. Keep the address in the footer only.
- **Q4. Layout.** Fix sticky header overlap at anchor destinations and horizontal overflow
  down to 320px. An 80px scroll offset worked in a local experiment. Check Get involved and
  Donate anchors, FLL and Donate highlights, and Sponsors buttons.
- **Q5. Scope B.** Launch blockers and high-impact improvements first. Maintain a prioritized
  backlog for the remainder.

## Round 2 · Homepage decisions

- **Q6.** Keep “Build a robot. Find your team.” Shorten hero copy here and elsewhere as useful.
  Retain FIRST, Chambersburg, ages, regional welcome and beginner accessibility. The shorter
  experiment moved both home actions up about 180px at 390 × 844. Final wording remains open.
- **Q7.** The owner confirmed permission to use [students testing a claw](../src/assets/sc2/hands-on-2.webp)
  in both the homepage hero and a public sharing image. Check that the students and claw
  remain visible in the desktop and mobile crops. If the composition fails, keep the
  current image and specify the photograph needed.
- **Q8.** Make “Explore our programs” the primary homepage hero action and “Get involved”
  secondary. Keep the navigation invitation.
- **Q9.** Consolidate the homepage. Suggested order is hero, program choice, FIRST explanation,
  combined impact, joining questions, sponsors and closing invitation. Preserve depth on detail
  pages. The paired screenshot requirement above applies to the whole project.
- **Q10.** Represent both programs. Let the strongest marketing evidence lead. Biohazard's
  competition record and a concrete FLL innovation project are promising examples. Attribute
  achievements and alumni outcomes to the correct teams.
- **Q11.** Refine hierarchy and reduce competing decoration selectively. Preserve the visual
  identity, typography and palette. Follow [DESIGN.md](../DESIGN.md).

## Working URL map for Q2

Refresh the comparison at implementation time. Eleven production page paths remain live at
`/`, `/about`, `/calendar/frc`, `/calendar/sc2`, `/contact`, `/donate`, `/get-involved`,
`/programs/fll`, `/programs/frc`, `/programs/frc/robots` and `/sponsors`. Preserve the generated
temporary redirects for expired `/openhouse` and `/programs/frc/kickoff` events. Retain existing
join, calendar and Biohazard aliases. Check both slash variants and put exact rules before splats.

| Proposed legacy path                                     | Destination                 |
| -------------------------------------------------------- | --------------------------- |
| `/biohazard`, `/clubs/frc`                               | `/programs/frc`             |
| `/clubs`                                                 | `/programs`                 |
| `/clubs/fll`                                             | `/programs/fll`             |
| `/wiki`, `/wiki/welcome`                                 | `/resources`                |
| `/wiki/donations`                                        | `/donate`                   |
| `/wiki/donations/wishlist`, `/wiki/wishlist`             | `/resources/wishlist`       |
| `/wiki/donations/packet`, `/wiki/sponsor-packet`         | `/resources/sponsor-packet` |
| `/wiki/workspace`, `/wiki/directions`                    | `/resources/directions`     |
| `/wiki/resources/software/free/onshape`, `/wiki/onshape` | `/resources/onshape`        |
| `/opengraph-image.png`, `/image/meta.png`                | `/og/default.jpg`           |

Inventory the 90 legacy image paths for equivalents. Check old document URLs against Q28.
Keep the Onshape redirect even though the broader free software directory is retired.
Check that public redirects and old asset URLs do not expose internal volunteer documents.
Plan direct redirects from the old host for its root, welcome page and retained articles.
This needs configuration on the old host or at the zone level. The main site's
[Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/) alone cannot
intercept those requests.
