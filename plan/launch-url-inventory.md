# SC2 launch · URL inventory (Q2)

Compared production `origin/main` at `5838f94` with the local `staging` checkout (base `f7ec16e`
plus uncommitted launch work) on December 14, 2026. Verified locally with `wrangler pages dev`
serving an isolated build of this checkout. The route checks covered both trailing-slash forms. The image inventory below records
the migration decision for each group of files.

## Production pages

All eleven production pages still resolve with `200`. The slashed form of each returns one `308`
to the bare path, which is Cloudflare Pages' own behavior.

`/`, `/about`, `/calendar/frc`, `/calendar/sc2`, `/contact`, `/donate`, `/get-involved`,
`/programs/fll`, `/programs/frc`, `/programs/frc/robots`, `/sponsors`

New public pages: `/programs`, `/about/history`, `/resources`, `/resources/directions`,
`/resources/wishlist`, `/resources/sponsor-packet`, `/resources/onshape`.

## Redirects in `public/_redirects`

Permanent (`301`). Exact page aliases cover both slash forms and precede wildcards.
The image redirects cover the original filenames. In local preview the extra slash
on `/opengraph-image.png/` and `/image/meta.png/` returned 404, and `/og/default.jpg/`
returned 502. The original paths without that slash work.

| Legacy path                                              | Destination                 | Note                                   |
| -------------------------------------------------------- | --------------------------- | -------------------------------------- |
| `/join`                                                  | `/get-involved`             | Retained alias                         |
| `/biohazard`                                             | `/programs/frc`             | New exact rule above the splat         |
| `/biohazard/robots`                                      | `/programs/frc/robots`      | Exact rule above the splat             |
| `/biohazard/get-involved`                                | `/get-involved`             | Retained alias                         |
| `/biohazard/calendar`                                    | `/calendar/frc`             | Retained alias                         |
| `/biohazard/*`                                           | `/programs/frc/:splat`      | Retained splat                         |
| `/clubs`                                                 | `/programs`                 |                                        |
| `/clubs/frc`                                             | `/programs/frc`             |                                        |
| `/clubs/fll`                                             | `/programs/fll`             |                                        |
| `/calendar`                                              | `/calendar/sc2`             | Retained alias                         |
| `/wiki`, `/wiki/welcome`                                 | `/resources`                |                                        |
| `/wiki/donations`                                        | `/donate`                   |                                        |
| `/wiki/donations/wishlist`, `/wiki/wishlist`             | `/resources/wishlist`       |                                        |
| `/wiki/donations/packet`, `/wiki/sponsor-packet`         | `/resources/sponsor-packet` |                                        |
| `/wiki/workspace`, `/wiki/directions`                    | `/resources/directions`     |                                        |
| `/wiki/resources/software/free/onshape`, `/wiki/onshape` | `/resources/onshape`        | Kept although the directory is retired |
| `/wiki/*`                                                | `/resources`                | Catch-all, last of the `/wiki` rules   |
| `/opengraph-image.png`, `/image/meta.png`                | `/og/default.jpg`           | Old sharing images                     |
| `/image/svg/logo-color.svg`                              | `/icon.svg`                 | Current color mark                     |

**`/wiki/*` catch-all.** Production forwarded every `/wiki/…` path to the old wiki host. After
launch, any `/wiki` path without its own rule (retired software pages, room calendars, onboarding,
clearances) lands on the Resources index. It never forwards to the old host, so it cannot reach
internal volunteer material.

**Temporary redirects** stay generated at build time and are appended after the rules above:
`/openhouse` → `/` and `/programs/frc/kickoff` → `/programs/frc`, both `302`, both slash forms.

**Slashed subpaths.** `/biohazard/robots` has its own exact pair. Any other `/biohazard/<page>/`
(slashed) goes through the retained splat to `/programs/frc/<page>/` and then Pages' `308`, two hops
to a correct final status.

## Legacy images (90 paths under `/image/`)

The old site discouraged indexing of files under `/image/`. Other sites and old
messages may still point to them. Most replacement images have generated filenames
that change with the asset. Two of these 90 paths have stable redirect targets.
The remaining 88 currently return `404`, including the logos flagged below.

| Group                      | Paths                                                                                                                                                                                                                                     | Staging equivalent                                               | Disposition                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Sharing image              | `/image/meta.png`                                                                                                                                                                                                                         | `/og/default.jpg`                                                | **Redirected**                                                                                   |
| Color mark                 | `/image/svg/logo-color.svg`                                                                                                                                                                                                               | `/icon.svg` (same file as `src/assets/brand/logo-color.svg`)     | **Redirected**                                                                                   |
| Lockups                    | `/image/svg/logo-black-full.svg`, `logo-white-full.svg`, `logo-color-full.svg`                                                                                                                                                            | `src/assets/brand/` (bundled)                                    | **Owner decision.** Most likely to be hotlinked by partners. Retire, or publish under `/brand/`. |
| Site photos (16)           | `cheering`, `competition-1`, `dean`, `drill-bits`, `frc-driveteam`, `frc-driveteam2`, `get-involved`, `hands-on-1`, `hands-on-2`, `laptop`, `leadership-1`, `lego-robots`, `legos`, `morethanrobots`, `parts-notes`, `students` (`.webp`) | Same names in `src/assets/sc2`, `fll`, `frc`, `events` (bundled) | Retire. Used only by the old pages.                                                              |
| Team photos (14)           | `/image/team/fll/2024.webp`, `/image/team/frc/2013–2026.webp` (no 2021)                                                                                                                                                                   | `src/assets/team/` (bundled), shown on `/about/history`          | Retire.                                                                                          |
| Sponsor logos (11)         | `/image/sponsor/fives.svg`, `jlg.svg`, `journalytic.svg`, `manitowoc.png`, `orrstown.png`, `vfw.png`, `volvo.png`, `wellspan.png`, `workshope.png`, `yb-dark.png`, `yb-light.png`                                                         | `src/assets/sponsors/` (bundled; `yb-light.png` dropped)         | Retire. Sponsors' own marks.                                                                     |
| _FIRST_ logos (6)          | `/image/first/first-acronym-{dark,light}.png`, `first-horizontal-{dark,light}.png`, `first-horizontal-acro-{dark,light}.png`                                                                                                              | Two dark variants in `src/assets/first/` (bundled)               | Retire. _FIRST_ publishes the originals.                                                         |
| Biohazard marks (4)        | `/image/biohazard/logo.svg`, `header-logo.svg`, `trouble-logo.webp`, `viper-logo.webp`                                                                                                                                                    | `logo.svg` → `src/assets/frc/biohazard-logo.svg` (bundled)       | Retire. Flag `logo.svg` with the lockups if the team's mark is used elsewhere.                   |
| Biohazard field photos (9) | `/image/biohazard/home-image.webp`, `2019-robot-field`, `2021-robot-field`, `2021-robot-pits`, `2022-robot-field-2`, `-3`, `-4`, `2023-robot-field`, `2024-robot-field` (`.webp`)                                                         | Robot photos now in `src/assets/frc/robots/` under new names     | Retire.                                                                                          |
| Other photos (8)           | `award`, `cube`, `doc-thumb`, `electronics`, `map`, `metal-shavings`, `open-house-24-banner`, `openhouse-header` (`.webp`)                                                                                                                | None                                                             | Retire.                                                                                          |
| Patterns (3)               | `/image/pattern/circuit.svg`, `hexagons.svg`, `topography.svg`                                                                                                                                                                            | None (replaced by the design system's own linework)              | Retire.                                                                                          |
| Illustrations (14)         | `/image/svg/undraw/*.svg`                                                                                                                                                                                                                 | None                                                             | Retire.                                                                                          |

Counted: 1 + 1 + 3 + 16 + 14 + 11 + 6 + 4 + 9 + 8 + 3 + 14 = 90.

Also from production: `/video/biohazard/home-video.{mp4,webm}` are unchanged in `public/video/`.
`/favicon.ico` stays in `public/`. Next.js `/_next/…` build URLs end with the old site. They were
never stable, so they need no redirect.

## Documents

The only document link on the site is the sponsor packet,
`https://assets.scstem.org/documents/Sponsor-Packet-v1.pdf`, on Sponsors and
`/resources/sponsor-packet`. No page links to a volunteer document. The old wiki repository contains eight volunteer PDFs.
Check the old host, repository and any public copies on the assets host. The owner checks
that those direct URLs no longer serve their contents (see owner notes).

## For the owner

- **Old wiki host rules** stay in [owner notes](launch-owner-notes.md#old-wiki-host-redirects).
  They need configuration on `wiki.scstem.org` or at the zone. The main site's `_redirects`
  cannot see those requests.
- **Logo hotlinks.** Decide whether the three lockups (and the Biohazard `logo.svg`) need
  stable public URLs. Check Cloudflare analytics for `/image/*` requests after launch. A `404`
  with steady traffic shows something still links there.
- **Preview indexing (Q1).** The `_headers` host rules now use named placeholders, one splat
  each. Locally, `wrangler` parsed 6 valid rules instead of 4 valid and 2 invalid. With a forced
  `Host` header, `staging.scstem.org`, `scstem-org.pages.dev` and `abc123.scstem-org.pages.dev`
  received `X-Robots-Tag: noindex`, and `scstem.org` did not. Before the fix, `staging.scstem.org`
  received none. On each deployed host, check the response status and the
  `X-Robots-Tag` header for the homepage and Sponsors, then check sitemap-listed pages.
  Confirm that `www.scstem.org` redirects to the apex. If it serves the Pages project
  directly it will also receive `noindex` under the subdomain rule.
