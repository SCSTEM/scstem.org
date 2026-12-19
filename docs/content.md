# Editing content

Everything on this site that changes over time is a markdown file in `src/content/`.

Frontmatter is validated on build: a typo in a field name or a value that is not allowed fails
`pnpm build` with a message naming the file and the field. That is the safety net - if it builds,
the content is well-formed.

```sh
mise install && pnpm install   # once
pnpm dev                       # then edit files and watch the browser
```

## Add a sponsor

Two steps, about two minutes.

1. Put the logo in `src/assets/sponsors/`. SVG if you have it, otherwise PNG at roughly 400px
   wide. Prefer a version that reads on a dark background.
2. Create `src/content/sponsors/<name>.md`:

```md
---
name: Acme Manufacturing
level: Gold
url: https://www.acme.example/
logo: ../../assets/sponsors/acme.png
since: 2026
---
```

That is the whole file - no body text. Levels are `Platinum`, `Gold`, `Silver`, `Bronze`, and
`Friend`, and the sponsors page groups by them automatically. Active Silver, Gold, and Platinum
sponsors also appear in the footer of every page. The annual contribution for each level and the
fiscal year live in `src/data/sponsorship.ts`; change them there when the sponsor packet changes.

Optional fields: `sub` for a qualifier shown under the name ("Chambersburg VFW Post 1599"),
`notes` for a reminder to yourself (never displayed).

### Retire a sponsor

**Do not delete the file.** Add one line:

```md
active: false
```

They drop off the sponsors page, the homepage strip, and the footer, and the record stays in git - which is how
we can still say who supported us in 2022.

## Add or update an FAQ answer

Create `src/content/faq/<slug>.md`. The question is frontmatter; the answer is the body, so it can
use markdown - links, bold, lists:

```md
---
question: Do I need my own tools?
tags: [joining]
---

No. The workspace has everything you need, and we will show you how to use it safely.
```

Optional `program: frc | fll | sc2` if the answer only applies to one program.

Answers tagged `joining` appear on `/get-involved` and the matching program pages. Leave
`program` unset for answers shared across programs.

The `slug` - the filename without `.md` - is how events refer to an answer, so keep it
descriptive and stable. Renaming a file means updating any event that lists it.

## Update the open house for a new season

Edit `src/content/events/openhouse.md`. The dates live in frontmatter; the page copy is the body
below it. Nothing about `/openhouse` lives anywhere else.

```md
---
title: Open house
subtitle: One sentence under the title, in the hero.
program: sc2
start: 2026-08-01T13:00:00-04:00
end: 2026-08-01T16:00:00-04:00
description: Shown in search results and when the page is shared. 50-160 characters.
heroImage: ../../assets/events/morethanrobots.webp
heroImageAlt: What the photo shows, for someone who cannot see it.
ctaLabel: Get involved
ctaHref: /get-involved
faq:
  - when-is-the-open-house
  - what-age-to-join
---
```

`start` and `end` are full timestamps **with the timezone offset** - `-04:00` in summer,
`-05:00` in winter. That offset is what makes the date correct for someone reading in another
timezone, and it feeds the event's structured data.

`description` has a length budget: `tools/checks/verify-meta.ts` fails CI over 160 characters,
because that is roughly where Google stops printing one, and under 50 because a one-liner tells a
searcher nothing. It also has to be **unique across the site**. Write it for someone deciding
whether to click, not as a summary of the page.

**An event retires itself once its `end` has passed.** On the first deploy after the event ends,
the page temporarily redirects (302) to its parent and the URL leaves the sitemap and `/llms.txt`. Dating next
season's entry forward brings the page straight back.

**Give every event an `end`.** The page counts down to `start`, says "Happening now" from then
until `end`, and "This event has passed" after it. An entry with no `end` never reaches that last
state and never retires on its own: nothing in the file says when the event is over, and picking
a duration would invent one. `hidden: true` is for retiring an event _early_, or one with no `end`.

`heroImage` is optional: without one the page uses a photo of the event's program. With one,
`heroImageAlt` is required and the build fails without it.

**Never write the date in prose as well.** The displayed date is formatted from `start`/`end`, so
changing the season is one edit. A date typed into the body - or into an FAQ answer - is a second
copy that will go stale.

Location is **omitted** for anything at the workspace: it defaults to the address in
`src/data/site.ts`. Set `locationName` / `locationAddress` / `directionsUrl` only for an off-site
event, which also makes "off-site" visible at a glance.

`faq` lists FAQ slugs to show on the page, in the order given. A slug that does not match a file
fails the build: Astro names the entry and field, and the page that lists it stops rendering.

### Hide an event early

```md
hidden: true
```

The page stops rendering and sends anyone who lands on it to its parent - `/` for the open house,
`/programs/frc` for kickoff. Flip it back and the page returns unchanged.

### Create a new event

Two steps. First copy an existing file in `src/content/events/` and edit it. Then add the route
that renders it - a thin page under `src/pages/` at the URL you want:

```astro
---
import EventLayout from "@/layouts/EventLayout.astro";
import { getVisibleEvent } from "@/lib/events";

const event = await getVisibleEvent("my-event");
if (event === undefined) {
  return Astro.redirect("/", 302);
}
---

<EventLayout {event} />
```

The id passed to `getVisibleEvent` is the filename without `.md`, and the path you redirect to is
where a reader should land once the event is hidden. Everything else - the hero, the countdown,
the location, the questions, the page copy - comes from the markdown file.

Two events do not yet justify a dynamic `[event].astro` route; when there are several, that is
worth revisiting.

## Add a season

Every Biohazard season gets one file, robot or not: `src/content/frc/robots/<year>-<name>.md`, or
`<year>.md` when the robot has no name. Photos go in `src/assets/frc/robots/`, named
`<year>.webp` for the season's main photo, `<year>-cutout.webp` for the robot cut out on a
transparent ground, and
`<year>-<short-slug>.webp` for any extra (`2021-pits.webp`). Encoding is in "Add a photograph".

```md
---
year: 2026
name: Example
game: Example Game
image: ../../../assets/frc/robots/2026.webp
imageAlt: Example on the competition field
cutout: ../../../assets/frc/robots/2026-cutout.webp
cutoutAlt: Example, a black frame on red 4050 bumpers
events:
  - Greater Pittsburgh Regional
  - Battle O' Baltimore (off-season)
result: Third place at the Greater Pittsburgh Regional
awards:
  - Industrial Design Award, Greater Pittsburgh Regional
---

A paragraph or two about the robot: what it does, what makes it unusual, how the season went.
```

Only `year` is required. A season without a photo shows as a compact row on the season-history
page; supplying `image` without `imageAlt`, or `cutout` without `cutoutAlt`, fails the build. A
`cutout` shows in place of `image`; its alt describes the robot alone, since it has no setting.

`awards` is one line per award per event, as _FIRST_ names it - the same award at two events is two
lines. Regional winner and finalist titles count; the participation award and individual student
honors such as Dean's List never go in, since the count is the team's. The
award and season counts on the home and FRC pages are read from these files, so adding a season
updates them. Never put a student's name in an award line.

`gameLogo` is the season logo _FIRST_ published, and `game` its alt text. Set `gameLogoOnLight: true`
when the logo's wordmark or ink disappears on the site's dark finish; it then sits on a white
ground there. Each season's entry is linkable as `/programs/frc/robots#season-<year>`.

`result` is the season's best finish in one plain sentence. Check results against
[The Blue Alliance](https://www.thebluealliance.com/team/4050) before publishing.

## Add an alumni highlight

`src/content/alumni/<program>-<number>.md`, one file per alumnus, no body:

```md
---
field: Engineering
program: frc
---
```

The field is all the site publishes: no name, role, or employer. `field` is one of the fixed
list in `src/content.config.ts`; the home and sponsors pages count alumni per field.

## Add an outreach appearance

`src/content/outreach/<year>-<name>.md`, no body - one file per community event the teams appear
at:

```md
---
name: Old Market Day
kind: festival
description: "Robot demos on the street at downtown Chambersburg's summer festival."
year: 2026
month: 7
place: Chambersburg
---
```

`kind` is `school`, `sponsor`, or `festival`. `description` is one line on what the teams did
there. The home page lists the newest year's appearances
in calendar order; `month` sets that order and is not printed. `place` is optional; leave it off
when the name already says where.

## Add a team photo

`src/content/frc/team-photos/<year>.md` (or `fll/`), photo in `src/assets/team/frc/`:

```md
---
year: 2026
photo: ../../../assets/team/frc/2026.webp
alt: The Biohazard team in 2026
caption: '"Biohazard" - 2026'
---
```

`alt` describes the photo for someone who cannot see it; `caption` is the visible label. They are
different jobs, so they are different fields.

The history archive at `/about/history` combines both programs' photographs, newest first.
Include the team name and year in each caption. The About page uses a selected early Biohazard
photo and a LEGO League photo; its remaining pictures show students in the workspace.

## Add a photograph

Every photo in `src/assets/` is a WebP master, at most 2560px on its long edge, at quality 80.
Convert a camera file once, before committing it:

```sh
pnpm dlx sharp-cli@6.0.0 -i camera.jpg -o src/assets/<domain>/<name>.webp \
  --autoOrient -f webp -q 80 resize 2560 2560 --fit inside --withoutEnlargement
```

Nothing enforces this; an unconverted master shows up as a slow build and a large diff.
Logos stay SVG or PNG (see "Add a sponsor").

## Add a Resources page

`src/content/wiki/<slug>.md` becomes `/resources/<slug>`, listed on `/resources` under its section.
Resources is public reference for students, families, and supporters; volunteer onboarding,
clearances, and paperwork stay internal and never go here.

```md
---
title: Directions to the workspace
description: Shown in search results and on the Resources index. 50-160 characters.
section: Workspace
updated: 2026-10-19
revision: A
---

The article, in markdown. Start headings at `##`: the page supplies the title.

![What the photo shows](../../assets/wiki/main-entrance.webp "Main entrance")
```

`section` is `Workspace`, `Software`, or `Donations`. Bump `updated` and the `revision` letter
when the substance changes.

An image alone in its paragraph, with a title in quotes, becomes a numbered figure captioned
with that title; an image without a title stays a plain inline image. Indent an image under a
list item to keep it inside that step. Images follow "Add a photograph".

`document` takes the URL of a PDF to show below the article, with a download button. The
sponsor packet's URL also lives in `src/data/site.ts`, where analytics counts its downloads;
change both together.

## Calendar events

`/calendar/sc2` combines the SC2 and Biohazard public Google Calendar feeds through the Pages
Function. `/calendar/frc` shows only Biohazard. Publish general STEM and community events to SC2,
and team meetings and competitions to Biohazard; no Google-side aggregation is needed. Calendar
IDs live in `src/data/site.ts` and are mirrored in `functions/api/calendar/[name].ts` because the
Function bundles separately.

The combined agenda labels each event's source and deduplicates shared occurrences by Google
Calendar UID and start time. Independently created copies have different UIDs, so publish each
event to one source when possible. Event descriptions appear under **Event details**. If one feed
fails, the other still renders with an incomplete-schedule warning; the Google Calendar fallback
includes both sources.

The agenda looks 90 days ahead and caches complete responses for 15 minutes. Google Calendar
events and the seasonal landing pages in `src/content/events/` are separate publishing workflows;
updating one does not update the other.

## Where things live

| What                                                          | Where                           |
| ------------------------------------------------------------- | ------------------------------- |
| Sponsors, events, FAQ, seasons, alumni, outreach, team photos | `src/content/`                  |
| Resources articles                                            | `src/content/wiki/`             |
| Images those files point at                                   | `src/assets/`                   |
| Org facts, external URLs, calendar and analytics IDs          | `src/data/site.ts`              |
| Page structure and copy that is not content                   | `src/pages/`, `src/components/` |

## Sharp edges

- **Image paths are relative to the markdown file**, which is why they start with `../../`. If the
  path is wrong the build fails and names the file - it will not ship a broken image.
- **A mistyped FAQ slug in an event fails `pnpm check`, not `pnpm build`** - Astro logs it and
  builds anyway, dropping that answer from the page, so run `pnpm check` after editing a `faq` list.
- **Do not add fields the schema does not define** - the build rejects them. If you need a new
  field, that is a schema change in `src/content.config.ts`; keep it flat (strings, enums,
  booleans, dates, numbers, images) so a git-backed CMS can be added later.
