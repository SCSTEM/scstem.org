# SC2 launch · owner actions

This checklist covers work outside the local site changes. The owner controls staging,
production, infrastructure and manual delivery tests. The implementation handoff will
identify the tested revision, evidence and any remaining issues.

## In parallel · neither item blocks launch

- [ ] **Google Form.** Use the [editing guide](interest-form.md). Keep the existing
      public link. Capture the four sections and branching states before and after
      editing on desktop and mobile so the comparison report can include them.
- [ ] **Sponsor packet.** Align the PDF with static footer recognition for Silver and
      above. Review remaining benefits, fiscal-year wording, in-kind support, budget
      and the email printed throughout the packet. If its URL changes, flag the new
      link for both Sponsors and Resources. Keep a copy of each version for comparison.

## Staging · before release

- [ ] Deploy the reviewed revision to staging. Compare it with the handoff report,
      including the Resources routes, footer, mobile navigation and program guidance.
      Review any DESIGN.md changes with the rendered comparisons.
- [ ] **Preview indexing.** Check the staging hostname, project Pages hostname and a
      generated preview. Verify `X-Robots-Tag: noindex` on public HTML responses,
      including the sitemap-listed paths. After release check that production public
      pages remain indexable. Confirm that `www.scstem.org` redirects to the apex,
      since a site served on `www` would receive the preview rule. Leave intentionally
      excluded pages alone.
- [ ] **Forms.** Check the environment settings in [tooling](../docs/tooling.md#environment-variables).
      Confirm staging uses the intended Turnstile pairing and Slack destination.
      Confirm production has its real public site key, matching server secret and intended
      webhook. Keep secret values out of reports and screenshots.
- [ ] **Run both forms manually.** Use clearly labeled test data for Contact and the
      inquiry form on Donate. Confirm the expected form name reaches Slack once for
      each successful test. Check the cases below in the staging environment.

| Case                                  | Expected result                                                                           |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| Scripts blocked or widget unavailable | Clear fallback guidance. No submitted fields in the URL.                                  |
| Missing fields or malformed address   | Helpful validation and no Slack message.                                                  |
| Expired or rejected challenge         | Retry is available, typed text survives and no message is sent.                           |
| Network or delivery failure           | No false success. The visitor can retry with the original text.                           |
| Successful retry                      | Success appears after acceptance. Check for a single matching message and a cleared form. |

- [ ] **Calendar and events.** Check the combined and Biohazard agendas against Google
      Calendar. Check active event pages, expired redirects, sitemap and `llms.txt`
      for the actual release date. The 2027 kickoff has no dedicated page planned.
- [ ] **Redirects.** Test legacy paths with and without trailing slashes against the
      [URL inventory](launch-url-inventory.md). Confirm retained aliases and image
      destinations. If partners embed the three SC2 lockups or Biohazard logo directly,
      preserve those legacy logo URLs or send the partners replacement links.
      Keep any old-host rules ready until the replacement pages are live.

## Production and old wiki · owner-controlled release

- [ ] Record the previous working deployment and redirect settings for rollback.
      Choose the release time after reviewing staging results. Deploy the verified
      revision and check public pages, navigation, forms, calendar, sitemap, robots
      headers and the new Resources destinations.
- [ ] Apply the old wiki host or zone redirects once their destinations work. Point
      the old root and welcome page to `/resources` and each retained article directly
      to its matching page. Use the [working map](launch-review.md#working-url-map-for-q2)
      and the final URL inventory. Check the old host separately from the main site.
- [ ] Keep onboarding instructions and volunteer PDFs internal. Check direct document
      links and the old public repository as well as the live host. Removing navigation
      alone leaves direct URLs reachable. Retire the public wiki after checking links.
- [ ] **Analytics.** Confirm staging traffic stays out of production reporting. On the
      live site, check the [event names](../docs/analytics.md#event-taxonomy). Mark
      `contact_submit` and `sponsor_question_submit` as GA4 key events. Review any
      existing click-based key events. Verify Donate and PayPal are distinct and event
      labels contain no submitted values. Count external responses in Google Forms
      and gifts in PayPal.
- [ ] If a release issue affects inquiries, indexing or critical navigation, use the
      previous working deployment and matching redirect settings as needed. Retest the
      affected path before trying the release again.

## Old wiki host redirects

The [old site configuration](https://github.com/SCSTEM/wiki.scstem.org/blob/main/docusaurus.config.ts)
serves articles at the root of `wiki.scstem.org`. These paths differ from the main
site's `/wiki/…` aliases. Apply permanent redirects on the old host or at the zone level
after checking the destinations. Include both trailing-slash forms.

| Path on `wiki.scstem.org`          | Destination on `https://scstem.org` |
| ---------------------------------- | ----------------------------------- |
| `/`, `/welcome`                    | `/resources`                        |
| `/donations`                       | `/donate`                           |
| `/donations/wishlist`              | `/resources/wishlist`               |
| `/donations/packet`                | `/resources/sponsor-packet`         |
| `/workspace`                       | `/resources/directions`             |
| `/resources/software/free/onshape` | `/resources/onshape`                |

Keep the Onshape destination even though the software directory is retired. Remove
public access to retired content and private documents, including direct asset links.
Check that a request for an old volunteer document cannot still retrieve its contents.
