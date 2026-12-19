# SC2 Design System

Source of truth for the visual design of scstem.org and every other surface that wears the SC2 brand: the team wiki, and web apps built for the teams. Every UI decision an implementer makes should be answerable from this document; if it isn't, propose an addition here first (PR + owner review), then build.

The system is a **brand-faithful refresh** of the 2024–2026 site, grounded in the official **Brand Guidelines v1** (colors, fonts, logo, and naming rules below are normative from that document) and settled through owner design reviews in 2026-08 and 2026-09. The organizing metaphor is the **build document**, in three layers: the page is a machined metal sheet (pockets cut _into_ it), blueprint linework and spec labels are scribed _onto_ it, and an **engineer's marker** - highlighter swipes, circled words, underlines, arrows, revision clouds - marks it up. The machine provides structure; the hand provides warmth; data speaks in a monospaced spec-sheet voice. The official t-shirt art (wireframe gear-bulb with dimension callouts, the circled-word tagline, the PROJECT/ORGANIZATION/URL title block, the lockup's crossing construction lines) is a normative reference. The balance rule: the sheet stays technical, not themed - fewer competing treatments, stronger hierarchy, deliberate everything.

## 1. Brand essence, voice, and naming

South Central STEM Collective (SC2) is a 501(c)(3) based in downtown Chambersburg, Franklin County, Pennsylvania. Its regional identity is south-central Pennsylvania, and students are welcome from Franklin County and beyond. Its current robotics programs serve ages 9–18; its mission is to make STEM opportunities accessible to students of all ages and backgrounds. The site speaks to three audiences at once: **students** (I can learn and find a place here), **parents** (this is welcoming, organized, and worth our time), **sponsors** (my support creates opportunities for students).

Voice: **warm, energetic, concrete, community-proud.**

- This, not that: _workshop_, not _startup_. _Confident_, not _hype_. _Specific_ ("12+ years, 9 competition robots"), not _vague_ ("empowering the future"). _Warm_, not _corporate_.
- Sentence case everywhere - headings, buttons, nav. Title Case only for proper nouns. No ALL CAPS except SCP labels (§3).
- First person plural ("we build", "join us"); address the reader as "you".
- Numbers beat adjectives. Real names, real seasons, real awards (with permission).
- Lead with an invitation, describe what students do and learn, then give a clear next step. Connect activities to opportunities to practice skills, solve problems, and contribute to a team.
- Program pages carry the energy of building and competition. Joining copy welcomes beginners and explains participation. Sponsor and donation copy connects specific expenses to student opportunities and thanks supporters.
- Chambersburg is where we meet; south-central Pennsylvania is our regional identity. County and regional names never imply a residency requirement. Use "students from Franklin County and beyond" where eligibility needs clarification.
- Use ordinary verbs: build, learn, share, join, support. Explain technical terms when introducing them to families. Invitations are encouraging and direct, with practical details close by.
- Connect related ideas in complete sentences so readers understand how an activity, challenge, and outcome fit together. Vary sentence length; reserve fragments and punchy parallel phrases for display headlines, labels, and the brand tagline.
- Give each paragraph one subject and each section one purpose. Prefer the details of what students do to repeated lists of benefits or reassurance. Keep eligibility and next steps where they answer a visitor's question.
- Headings describe the content directly beneath them. An introduction adds context rather than announcing the cards, figures, or questions that follow; omit it when the heading is enough. Invitations to explore belong beside the link or content that delivers them.
- Describe current offerings as robotics teams and robot demonstrations. Identify workshops and makerspace plans as goals until they are available.
- Keep evidence qualified: tracked alumni are a sample, awards belong to a named team, and FIRST-wide outcomes are not local results. Safety policies, schedules, costs, and recognition benefits are factual information, not promotional promises.

**Name usage (from Brand Guidelines):** full name "South Central STEM Collective" with capitalized _STEM_; may break to two lines after "Central". Short name "SC2" (capitalized SC) - **never in headings**, and never on a page where the full name isn't present elsewhere. "SCSTEM" only for domains/handles, never in prose.

**_FIRST®_** is a word mark: italic, with its ®, wherever the font has an italic (Inter copy, card titles). In an Orbitron heading it stands upright, ® included - Orbitron has no italic (§3), so h1–h3 turn off synthesized italic rather than take a faux oblique.

## 2. Color

### Tokens and switches

Every visual value lives in **`src/styles/tokens.css`**: plain CSS custom properties named `--sc2-*`, with no build step and no Tailwind, so this site, the wiki and any web app import the same file. This site maps it onto Tailwind in `global.css` (`@theme inline`). Components read tokens and nothing else: raw hex values and Tailwind palette classes are banned in components (the logo mark's fixed colors are brand-asset colors, exempt like any other image).

Three independent switches set the look. Each is an attribute on `<html>` or on any element below it, and they nest:

| Switch          | Values                                                           | Default  | Changes                                                            |
| --------------- | ---------------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| `data-mode`     | `dark` - black-anodized steel; `light` - clear-anodized aluminum | `dark`   | Every neutral, text, shadow and grain value                        |
| `data-accent`   | `green` (Biohazard / FRC), `orange` (FLL)                        | yellow   | The accent set only (below)                                        |
| `data-register` | `blueprint` - the drawing of the part                            | the shop | Neutrals and grid lines, to cyanotype (dark) or whiteprint (light) |

Any combination is valid, and `/styleguide` gates every one. Colors are written once as `light-dark(light, dark)`, so the finish follows `color-scheme` and a nested switch needs no restated tokens; the few values `light-dark()` cannot carry (the grain image, the underline images) switch in the `[data-mode]` blocks. A new accent is one `[data-accent]` block.

### Brand palette (normative, Brand Guidelines v1)

Safety Yellow `#FACC15` · Science Blue `#3B82F6` · Foundation Gray `#4B5563` · Black `#171717` · White `#FAFAFA` · Hazard Green `#16A34A` · Danger Orange `#F97316` · Background Black `#262626`.

### Surfaces - cut into metal, laid on the table

The page is the raised material; cards are **pockets machined into it**. (This is the _opposite_ of the default elevated-lighter-card dark UI - deliberately.) Page-scale contrast comes from alternation: the grained ground is the _sheet_, and full-width **ink bands** are the _drafting table_ it lies on. The physics invert on the table: a card on a band is a **raised plate** laid on it. One rule, two contexts - **recessed on the ground, raised on the band** - in both finishes.

| Token          | Dark      | Light     | Use                                                                  |
| -------------- | --------- | --------- | -------------------------------------------------------------------- |
| `background`   | `#262626` | `#E4E6E9` | Page ground - the sheet                                              |
| `card`         | `#171717` | `#D8DBDF` | Pockets on the ground: cards, panels, form fields                    |
| `card-hover`   | `#1F1F1F` | `#DFE2E5` | A pocket floor lifting a step                                        |
| `band`         | `#121212` | `#D1D5DA` | Ink bands - the drafting table - and the footer                      |
| `plate`        | `#232323` | `#EEF0F2` | Pockets inside a band: raised plates (`plate-border`, `plate-hover`) |
| `sheet`        | `#2E2E2E` | `#EFF1F3` | The secondary button's face (§8)                                     |
| `border`       | `#3A3A3A` | `#C2C6CC` | Hairlines, card borders, dividers (`pocket-border` for pocket walls) |
| `control-edge` | `#737373` | `#6B7178` | Control boundaries: ≥ 3:1 on ground, card, band and plate            |
| `ink`          | `#0C0C0C` | `#8E949B` | Drafted shadow ink (§4) - never a fill                               |

The light finish is **clear-anodized aluminum**: the bare-metal twin of the dark sheet, cool grey with a faint blue bias. It is not an inverted palette: pockets still cut down, plates still rise, and edges are still drafted.

**Ground grain**: the page ground carries a fine monochrome grain - even, per-pixel film grain from a 600px seamless SVG noise tile (`--sc2-texture-grain`), near-white specks on the dark finish and near-black on the light - visible as texture at arm's length, never as a different ground. The grain should read the same on a desktop monitor and a phone: the noise renders per device pixel, so on 2x and denser screens the tile draws at 1.5x (`--sc2-texture-grain-size`) to keep specks near one CSS pixel. It must never show a cell structure or a visible repeat. It is material, not illustration: no brushed streaks, no bevels. Pockets never take it - their floors stay smooth, so the recess reads against the grain around it - and neither do bands. Every contrast pair is measured on the plain hex.

**Pocket anatomy ("machined pocket")** - the standard card: `card` fill, 1px `pocket-border`, `radius-lg`, and inset edge physics (`--sc2-shadow-pocket`): a dark upper wall and a lit lower lip. **The floor is lit**: a soft top-to-bottom gradient over the fill - shadowed under the top wall, a step brighter toward the lip (`--sc2-pocket-shade` → transparent → `--sc2-pocket-lit`), a few levels either side of the floor color. It is the one gradient a surface takes, and it reads as a recess, never as gloss. Pocket floors stay plain — no graph-paper grid inside cards.
**Plate anatomy (a pocket inside a band)**: the same element, laid on the table - `plate` fill, 1px `plate-border`, `radius-lg`, a hairline top highlight and a contact shadow (`--sc2-shadow-plate`). Plates are flat: light falls on them, not into them. Components never choose: a pocket becomes a plate by being inside a band.
**Hover (interactive pockets)**: pockets don't float - the border warms to 60%-alpha `primary`, the floor lifts to `card-hover` (`plate-hover` on a plate), and a card's footer arrow nudges 2px (reduced motion: no nudge). No translate of the card, no glow, no shadow change.

### Text

| Token        | Dark      | Light     | Use                                             |
| ------------ | --------- | --------- | ----------------------------------------------- |
| `foreground` | `#FAFAFA` | `#16181B` | Headings, nav, emphasis, links in light (§2.14) |
| `body`       | `#D4D4D4` | `#2B2F34` | **All reading copy**                            |
| `muted`      | `#A3A3A3` | `#4B5057` | Captions, meta, labels only - never paragraphs  |

Rule: **AAA (≥ 7:1) for anything longer than a caption; AA (4.5:1) for everything else that carries text, including the worst point inside a band, where a major and a minor drafting-grid line cross.** `muted` is the floor; nothing text-bearing goes dimmer. `/styleguide` gates every text token on every surface in every finish, register and accent; the build fails if one drops below its floor.

### Accents - the fill-vs-text law

Every accent is a **set**, swapped whole by `data-accent`: the brand hex for _fills_ (buttons, rules, chips' borders, large graphics - with a near-black label; a primary button rests a step deeper and reaches the brand hex on hover, §8), a deep same-hue **lip** the keycap stands on (§8; a brown-gold under yellow, never an olive), the primary button's **resting** face and lip a step below fill and lip (as deep as the label's AA contrast allows: the green steps least), a text color for _text, icons and focus_ on the ground, the **marker** color for hand strokes (§2.12–2.20), and a solid highlighter for swipes. The brand hexes other than yellow fail as text on dark, and none of them pass as text on light, so the text value differs by finish. No exceptions, no fourth variant.

| Accent        | Fill / label          | Lip       | Button at rest: face / lip | Text: dark / light    | Marker: dark / light  | Role                                                             |
| ------------- | --------------------- | --------- | -------------------------- | --------------------- | --------------------- | ---------------------------------------------------------------- |
| Safety Yellow | `#FACC15` / `#171717` | `#A16207` | `#E9B305` / `#6C4003`      | `#FACC15` / `#713F12` | `#FACC15` / `#D1A107` | **Action** (default): CTAs, links, focus ring, key-word emphasis |
| Hazard Green  | `#16A34A` / `#08240F` | `#14532D` | `#159C48` / `#0A361B`      | `#3ECF6E` / `#14532D` | `#16A34A` / `#1EB256` | `data-accent="green"`: Biohazard, FRC                            |
| Danger Orange | `#F97316` / `#241102` | `#9A3412` | `#E46418` / `#672008`      | `#FB923C` / `#7C2D12` | `#F97316` / `#E08437` | `data-accent="orange"`: FLL                                      |

Two fixed pairs sit outside the accent set: **Science Blue** (`#3B82F6` fill / `#171717` label; text `#60A5FA` dark, `#1E40AF` light, `#93C5FD` on cyanotype) for informational callouts, calendar chips and data UI; and **Destructive** (`#DB262F` / `#FAFAFA`; text `#FCA5A5` dark, `#991B1B` light) for errors only - form validation and destructive confirmations. Destructive is not a brand accent and never decorative. Sponsor-tier chips (§8) have their own text colors per finish.

**Yellow on the light finish** is 1.5:1 against the ground, so it is never text there. It stays a fill, a highlighter and a marker: links are **ink with a yellow underline**, emphasis is a highlighter swipe, and the deep text value (`#713F12`) covers small labels, chips, stat numerals and icons only.

Rules:

- **One action accent per view** (the page's `primary`). Blue may appear alongside it only in its informational role.
- Long body text is never accent-colored - `body` token only.
- Foundation Gray `#4B5563` lives in the logo and imagery; it is not a UI token.
- Program pages set their accent from `programs[key].accent` in `src/data/site.ts`; the org-wide `sc2` look is yellow.

### The blueprint register

`data-register="blueprint"` turns the sheet into the drawing of the part: linework comes forward and material recedes. It is for pages that are _about_ the drawing - 404 and under-construction pages, special pages, and the team wiki - never for a page whose job is persuasion (home, programs, sponsors, donate).

| Token        | Cyanotype (dark) | Whiteprint (light) |
| ------------ | ---------------- | ------------------ |
| `background` | `#0F2B52`        | `#F3F6FA`          |
| `card`       | `#0B2242`        | `#E4EAF3`          |
| `band`       | `#0A1F3D`        | `#DCE4F0`          |
| `plate`      | `#133566`        | `#FFFFFF`          |
| `border`     | `#2F4C75`        | `#B7C6DE`          |
| `foreground` | `#FAFAFA`        | `#0B1F3A`          |
| `body`       | `#D6E1F0`        | `#26405F`          |
| `muted`      | `#A9BDD8`        | `#3E5270`          |

The rest of the set (`card-hover`, `pocket-border`, `plate-border`, `plate-hover`, `sheet`, `control-edge`, `ink`) is in `tokens.css`. Accents are unchanged: yellow, green and orange all read on both prints.

**The drawing frame**: on a blueprint page the drafting grid (both weights) lives in the page margins only. The content column sits inside a single 1px frame line at the container edge, like the border of a drawing sheet, with zone numbers (1, 2, 3 …) along the top edge and zone letters (A, B, C …) down the left, set in SCP `label` at `muted`. Inside the frame the ground is plain: **no grid line ever crosses text on a blueprint page**. With the frame drawn, the content column steps in 64px from it on each side, so copy never sits against the zone letters. Below `xl`, where the margins are too narrow to hold a grid, the frame, the grid and the inset go with them. Photos and screenshots on a blueprint page keep their natural color; duotone (grayscale, multiplied with the print's blue) is an opt-in treatment for a photo that should recede into the drawing, never the default. Whether other special pages take the frame or soft margins without one is open (`plan/todo.md`); the frame is the default.

### Signature motifs

1. **Key-word emphasis**: display headings may emphasize exactly one phrase - either `primary-bright` text or a highlighter swipe (§2.13), never both, never more than one phrase. Link-style underlines never appear in headings.
2. **Accent hairline**: heroes end with a 2px `primary` rule, full-bleed. Card titles may carry a 32px × 2px `primary` rule beneath.
3. **Engineering grid**: fine graph-paper grid (26px cell, 1px `foreground` strokes) at 4–7% opacity, on heroes and section breaks - never inside recessed pockets, never behind body copy on the ground, and **never on the bare page ground of the shop register**. **The drafting grid** is the same grid at blueprint strength, in two weights - a 26px minor cell and a 130px (5 × minor) major cell, the line-weight hierarchy of a real drawing - in the register's line colors (`--sc2-grid-minor`, `--sc2-grid-major`; fainter on the light finish, where ink lines read stronger). It is feathered with a mask so it never ends on a hard edge, and its homes are: **inside a band** (radial feather), **over the copy side of a photo hero** from `md` up (feathered out by 70% of the width, before the photo's subject), and **the margins of a blueprint page** (outside the drawing frame, above). The line colors are the ceiling: `/styleguide` gates every text token at the worst crossing. Optional **dimension-line ticks** (`primary` at ≤ 50%, SCP annotation) as rare garnish.
4. **Framed media**: photo collages/feature media get a 2px `primary` border + `radius-lg` - the "team picture frame" - mounted on the sheet with a 6px **drafted edge** (`--sc2-shadow-drafted-2`, §4). On a band, where ink on ink would not show, the print takes the plate's contact shadow instead.

### Atmosphere layer

Large unmodulated `background` fields read sterile. Between the hero and the footer, every major section boundary carries **exactly one** of these devices (never stacked, never behind photos):

**Ink bands** (`Section atmosphere="band"`): the drafting table - a full-width `band` surface with a 1px `primary`/30% top edge, a 1px bottom edge, the accent **edge vignette** (`primary` at 9%, gone 12% in from each side - part of the band's anatomy, never a free device), and the drafting grid (§2.3). A band is the one device for its boundary: it carries no pool, bubble, or ruler. **Two bands never touch** - two tables side by side read as one slab with a seam - and the footer is a band, so a page never ends on one. The build enforces both: every `Section`, the `Hero` and the footer declare their surface, and a page where two bands are consecutive fails.

5. **Ambient pools**: one radial gradient centred on a section's heading - `primary` at 8–10% alpha (or `foreground` at 4–6% for neutral sections), fading to transparent by ~70% and well inside the section on every side. Never anchored to the section's top edge: an ellipse cut in half by the boundary leaves a hard line. Max one per section.
6. **Grid bubbles** (`Section atmosphere="bubble"`): the column-grid marker from architectural plans - a 30px circle (1.25px `foreground` at 55%) holding the section number in SCP 600 (`01`, `02`, …), at the start of a thin dash-dot center line (`foreground` at ≤ 24%) that runs the width of the container above the section's heading. It numbers top-level page sections only, in order, 2–5 per page (bands and rulers take their own boundaries and no number), and is decorative (`aria-hidden`).
7. **Ruler dividers**: a full-container tick-mark strip (baseline + graduated ticks, `foreground` at ≤ 18%) as the _strong_ section divider; plain 1px hairlines remain the quiet default. Two standing uses: above the footer's title block (the sheet's bottom edge) and above a page's closing CTA band, unless the section before it already carries one.
8. _(Retired)_ Crop / registration marks around pockets are not used; every pocket keeps its standard `radius-lg` corners.

### Scribed register (from the t-shirt art)

The blueprint devices printed _onto_ the sheet. Each appears at most once per page unless noted:

9. **Title block**: the engineering-drawing identity strip - bordered compartments, each an SCP uppercase label (`PROJECT:` / `ORGANIZATION:` / `URL:` …) over an Inter (or SCP for URLs/codes) value, 1px `border` dividers. Its home is the footer bottom (the drawing sheet's corner), horizontal strip ≥ md, stacked on mobile; contact/event pages may use the boxed stack as an info card, and a wiki article uses it for its metadata (section, updated, revision).
10. **Scribed lineart**: the wireframe gear-bulb (and sibling blueprint drawings) as large, faint decorative art - stroke-only, `foreground` or `primary`, 4–6% opacity, on the footer and feature panels, never behind body copy. Obtain the real vector from the merch/brand source files into `src/assets/brand/`.
11. **Labeled callouts and figure notes**: leader line (1px, dot or arrow terminus) + SCP label, `muted` color; captions may double as the image's visible credit. **Standalone editorial and hero photos are numbered figures.** Figures count up from 1 on each page in document order ("FIG. 1 - BIOHAZARD, 2023"), numbered by a CSS counter on `main`, never by hand, so a figure added or removed renumbers the page. A figure note takes one of two forms: **below** the image, a callout caption, for framed media and photos set in a section (figure rows, carousels); or **overlaid** in the image's bottom-right corner, for heroes: the same SCP label in `foreground` at 75% on a soft local scrim from `background`, so it holds contrast over any part of the photo, beside the hero video's control rather than under it. Clickable cards (`FeatureCard`, `ProgramCard`) keep their photos clean without overlaid figure tags. An overlaid note is hidden from assistive tech: the alt already describes the photo. Captions are short: ≤ 5 words overlaid. Logos and reference images are not figures: the _FIRST_ logo keeps its `REF - firstinspires.org` callout. **In long-form prose** (§8) a figure sits at the column's width with the callout caption below, in `radius-lg` with no frame, edge or shadow of its own: framed media is for feature moments, and a run of screenshots in it would shout. Markdown writes one as an image alone in its paragraph with a title, `![alt](path "Caption")`; the title becomes the caption. An image without a title stays an unnumbered inline image.

### Hand markup register (the human layer)

The engineer's marker drawn _over_ the sheet - this is what keeps the machined language from feeling sterile. **The machined and scribed layers stay perfectly geometric everywhere; hand markup is small and functional - a few strokes that mean something, not a style.** The one device that appears everywhere is the link underline (§2.14), and it is not a hand device: it is a plain straight line, and it earns its place by carrying meaning.

**The stroke is a felt marker**: 4.5px, round caps and joins, 90% opacity, in the accent's **marker** color (`--sc2-mark`; on photography, chalk white `foreground`). Paths are smooth with a single gentle curve, open ends and small rotation - never a ruled line, never a repeating wave, never pen jitter or displacement filters: the hand shows in the curve, not in noise. **Pill-shaped UI is banned**: a circled word is a marker oval, never a `border-radius: 999px` box.

**Variation rule**: every markup device ships as a set of **at least 3 distinct path variants** (primitives take `variant={1|2|3}`), further varied per instance by small rotation/flip. Two adjacent instances never share a variant - identical "hand-drawn" marks read as a stamp and break the illusion.

12. **Marker ovals**: key words circled with a hand-drawn open ellipse - the "Real ⬭Skills⬭. Real ⬭Robots⬭. Real ⬭Fun⬭." treatment; the tagline itself is sanctioned brand copy for heroes/CTAs. Tagline/display contexts only, one run per view; the one other oval is a section action's circled link (§8).
13. **Highlighter swipes**: a skewed highlighter bar (±0.5–2° rotation, 2px radius) behind key words - the marker alternative to accent-colored text. On the dark finish it is translucent `primary` (`--sc2-swipe`, 25% at body sizes; `--sc2-swipe-display`, 35% inside an h1 or h2) behind white words; on the light finish it is a solid highlighter tint behind ink words. Body sizes hold AAA, display sizes AA-large, in every finish and accent. A heading uses accent text _or_ a swipe, never both. A swiped phrase stays on one line; only when it is wider than its column (a display phrase on a 320px phone) does it wrap inside its own box, the bar then covering the whole box, rather than overflow the page. The homepage closing tagline highlights “Skills”, “Robots”, and “Fun” with three distinct broad marker shapes behind the text. Each stroke sweeps left to right once when it enters view, using the display swipe color; reduced motion and no JavaScript show the complete highlight. This tagline is the exception to the one-phrase emphasis limit.
14. **Underlines - the link grammar**: **an underline means a link, always.** Every text link carries one: a plain straight line, `max(1px, 0.07em)` thick, flush under the text, drawn once per line when the link wraps. It is never a hand stroke; hand strokes are emphasis. The one exception is handwriting: a handwritten link (§8 section actions) is underlined by hand with the `ChalkUnderline` stroke, because a machined line under marker lettering reads as a default left in place; a circled handwritten link takes no underline at all, the oval already says "press here". Either hand mark shades with the text on hover. On the dark finish the link text is `primary-bright`, the line follows it, and hover shades both to `foreground`; on the light finish the text is ink (`foreground`), the line is the marker color, and hover shades the text to `primary-bright`. The line never moves. Nothing that is not a link is ever underlined in copy. The grammar, in full: _underline_ = link; _swipe alone_ or _oval alone_ = emphasis; _swipe + underline_ = a **featured link**, the one link in a view the page wants noticed. Ovals never appear in body copy. The `ChalkUnderline` primitive remains for display emphasis beneath a heading or tagline phrase - headings never contain links, so it cannot be mistaken for one. Distinct from the machined 32px card rule, which stays perfectly straight.
15. **Leader notes**: a short handwritten note (§3, ≤ 5 words) with a sketched arrow from the note to what it is about - a handwritten link, a button, or a field ("start here!" → Get involved). One per view. **The arrow always touches handwriting**: it starts at a handwritten note, or bridges a short typeset question to the handwritten link that answers it ("Rather just talk it through? → _Become a sponsor_"). A sketched arrow never floats free, and never runs from typeset text to typeset text. Section actions (§8) are the standing use of the bridge form, one per section, outside the one-per-view count.
16. **Revision clouds**: the drafting mark for "this changed" - a scalloped marker cloud around an element, with a **delta tag** (a small marker triangle holding the revision number in SCP) at its top right, and optionally a leader note saying what changed ("moved up a week"). Only for something that really is new or changed - a moved date, a new season, an updated wiki section - and removed once it is no longer news. One per view.
17. **Strike and correct**: a word struck through with a single marker stroke, with the handwritten correction above it and a caret below. Display headings only, once per site section; the corrected sentence must read correctly to a screen reader (the struck word is hidden from assistive tech, the correction is read in its place).
18. **Circled controls**: a marker oval around the one control a view most wants pressed. Primary buttons only (a section action's circled link is its own device, §8), once per page, never alongside a leader note on the same control. Control and section-link ovals extend 2.5rem horizontally and 1.25rem vertically beyond their content, with matching inline margins reserving space for the stroke.
19. **Tick marks**: hand ticks in place of bullets for checklists and completed steps. Lists only; mostly the wiki.
20. **Margin brackets**: a tall marker brace beside a paragraph with a short leader note ("read this first"). Long-form prose only, once per page.

Devices 19 and 20 are specified here for the wiki; they are built as primitives when the first page that uses them is.

Motion note (§6 applies): hand-markup strokes _draw on_ as their entrance (stroke-dashoffset, once, ~1100ms, reduced-motion disables) - the one sanctioned decorative animation, because it enacts the metaphor. The entrance starts when the mark scrolls into view (an IntersectionObserver in `BaseLayout`, the one script motion is allowed), not on page load; without JavaScript the stroke is simply present. An oval reveals one continuous stroke from its fixed starting point to its endpoint, leaving the completed ink in place. The finished oval has a clear opening between its endpoints, shaped into the path itself. Its reveal mask scales with the path while the visible ink keeps a constant stroke width.

**Register budget**: across all machined, scribed, and hand-markup devices (grid, ticks, ruler, bubbles, pools, marks, title block, lineart, callouts, ovals, swipes, arrows, clouds, strikes), a viewport shows **at most 4 distinct devices**. If a new one enters a view, another leaves. Link underlines are affordance, not atmosphere, and do not count; nor does the drawing frame of a blueprint page, which is the page itself.

Restraint rule: these are atmosphere, not decoration - if a device is noticeable before the content is, it's too loud. A band counts as the one device for its boundary.

## 3. Typography

Per Brand Guidelines: Orbitron for page headings/titles (avoid very long or small lines), Inter for body/subheadings, Source Code Pro for monospaced/stylistic elements.

| Role             | Font                    | Weights     | Where                                                                                                                                                                                     |
| ---------------- | ----------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display/headings | **Orbitron** (variable) | 600–700     | `display` and h1–h3 only. Never below h3 size, never italic, never long lines (≤ ~40 chars/line).                                                                                         |
| UI & body        | **Inter** (variable)    | 400/500/600 | Everything else: body, h4–h6, nav, buttons, forms, captions                                                                                                                               |
| Data voice       | **Source Code Pro**     | 400/600     | Every small-caps label (eyebrows, chips, spec labels, the desktop header's nav items), stat numerals, countdowns, dates, codes; a year inside a sentence stays in the sentence's font     |
| Annotation hand  | **Architects Daughter** | 400         | Hand-markup annotations only (≤ 5 words): leader notes, corrections, the handwritten link a note points at, and a section action's link. Never UI chrome, body copy, headings, or labels. |

**Nine text roles, three line heights.** Pick the role the text plays; its size, leading and font follow. Sizes are fluid between 360px and 1440px viewports.

| Role      | Size (min → max)      | Line height   | Font                                                     |
| --------- | --------------------- | ------------- | -------------------------------------------------------- |
| `display` | 2.5rem → 4.25rem      | tight (1.1)   | Orbitron 700 - the hero heading only                     |
| `h1`      | 2rem → 3rem           | tight (1.1)   | Orbitron 700                                             |
| `h2`      | 1.5rem → 2.25rem      | tight (1.1)   | Orbitron 600                                             |
| `h3`      | 1.25rem → 1.5rem      | snug (1.3)    | Orbitron 600                                             |
| `h4`      | 1.125rem → 1.25rem    | snug (1.3)    | Inter 600 - card titles, subheads                        |
| `lead`    | 1.0625rem → 1.1875rem | relaxed (1.6) | Inter 400 - a section's intro paragraph                  |
| `copy`    | 1rem → 1.0625rem      | relaxed (1.6) | Inter 400 - all reading text; the default                |
| `small`   | 0.875rem              | relaxed (1.6) | Inter 400/500 - captions, meta, card body in dense grids |
| `label`   | 0.6875rem → 0.75rem   | snug (1.3)    | Source Code Pro 600, uppercase, +0.05em tracking         |

- **Eyebrows are labels**: `label` in `primary-bright` (or `muted`) above a heading. There is no second caps style.
- **Stats are data at `h1` size**: Source Code Pro 600, tight, tabular figures, `primary-bright` (the `stat` utility).
- The size role for reading text is `copy` rather than `body`, which is the color (§2): `text-copy` is the size, `text-body` the color.
- **Each face is declared at the weights above** (Inter at 400–700, so markdown bold renders a real 700) and clamps anything outside them. A heavier weight means widening the face's weight range in `astro.config.ts`'s `fonts`, not just a utility class.
- Prose measure: 65–75ch (`measure`).
- Headings: sentence case; one `h1` per page; no skipped levels; never "SC2" in a heading (§1).

## 4. Spacing, radius, elevation

**Spacing - nine steps.** Use these, by context. Other values are allowed when a layout genuinely needs one, but they are the exception a reviewer asks about, not a choice to make.

| Step (Tailwind) | 1   | 2   | 3   | 4   | 6   | 8   | 12  | 16  | 24  |
| --------------- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px              | 4   | 8   | 12  | 16  | 24  | 32  | 48  | 64  | 96  |

- **Inside a component** (padding, the gap between a label and its value): 8 · 12 · 16 · 24. Cards are 24 inside; chips 4 × 8.
- **Between components** (grid gaps, stacked blocks): 24 · 32 · 48.
- **Section rhythm**: 64 on mobile, 96 from `md` (`section-y`), consistent on every section, and never doubled: two sections on the same ground share one padding at their boundary, and no component margin (the footer included) adds to a section's padding. A band keeps its padding on both sides of its edge. A compact hero is a sheet section too: 48px below its last line is the whole boundary, and the section after it drops its top padding, so a page head and its body read as one sheet.
- `tokens.css` carries the same steps as `--sc2-space-1` … `--sc2-space-24` (the Tailwind numbers), so a surface without Tailwind uses the same names.

**Radius - three kinds of object.** Ask what kind of thing it is; the radius follows.

| Token       | Value | Kind of object                                                |
| ----------- | ----- | ------------------------------------------------------------- |
| `radius-sm` | 4px   | **Stamped**: chips, spec labels, badges, the icon plate       |
| `radius-md` | 6px   | **Control**: buttons, inputs, toggles                         |
| `radius-lg` | 12px  | **Cut**: pockets, plates, panels, framed media - one end-mill |

Nothing else; pill radii are banned. **Nested corners**: an inner radius is the outer radius minus the inset between them, never below 4px (a photo inset 8px in a pocket takes 4px).

**Elevation - drafted, not rendered**: depth is drawn the way a draftsman draws it, or cut. Pockets on the ground go _down_ (§2 pocket anatomy). What rises is drawn with **zero-blur offsets**: framed media cast a 6px edge in `ink`, down-right (`--sc2-shadow-drafted-2`), and a keycap stands on a 3px lip straight down in its own color (§8). The plate's contact shadow is the one soft shadow, and only a plate, a print laid on a band, or the header's Programs panel (§5) takes it. Blurred drop shadows and glows stay banned everywhere else; a pocket on the ground never rises.

## 5. Layout & navigation

- Container: `max-w-5xl` (64rem) + `px-4` (`16px`) / `md:px-8` (`32px`), giving `960px` of content (75% fill, `160px` side margins on a 1280px laptop). Heroes and accent rules full-bleed; content aligned to container. The accent rule edges a hero's media, so a compact hero without media takes none.
- Grids: 1-col → 2-col (≥ md) → 3-col (≥ lg). **No orphan rows**: plan the math (5 cards = intentional 2+3).
- Three-card feature groups stay in one column below `lg`, then share one row. This keeps explanatory paragraphs readable and avoids a half-empty second row at tablet widths.
- Where the item count is data rather than a design choice (a sponsor tier), the column count follows the count: a lone item takes a **full-width feature row** (feature pocket, logo and text side by side ≥ md), two and four sit in pairs, three share one row, five and up use the 3-col grid. A row is never mostly empty.
- **Photos never pad a layout**: a photo sits beside content only when the two are about the same height. A list or a sequence runs full width in its own columns, and a page's supporting photos gather in a figure row (three across from `md`, each captioned) rather than being paired off against text they outrun or fall short of.
- Content aligns left. The exceptions are centered closers: the CTA banner, and a page's closing section around a single form, which centers its heading and the form together rather than leaving a narrow form against the left edge.
- Breakpoints: Tailwind defaults + `3xl` = 120rem. Design mobile-first at 360px.
- The header uses the mobile menu below `lg` (64rem), leaving room for the full lockup and desktop navigation from `lg` upward.
- **Anchor targets** clear the sticky header by a page-wide 80px scroll offset (`scroll-padding-top` on the root), so no section sets its own.
- **Header (sticky)**: 64px, sticky on all viewports, condensing slightly after scroll (pure CSS); `background`/95 with blur fallback, bottom hairline. Every viewport leads with the **full-width lockup** - the Light lockup (`logo-white-full.svg`) on the dark finish, the Dark lockup (`logo-black-full.svg`) on the light finish, 40px tall - so the organization's name is at the top of every page. Desktop follows it with About / Programs ▾ / Sponsors / Donate / More ▾, a 24px hairline divider, and the primary "Get involved" button; mobile, with a ghost "Menu" button: SCP `label` beside the menu icon.
- **Header nav items** are spec labels (§3 `label`): `body` at rest, `foreground` on hover, no underline in any state. Each item runs the full height of the bar, and the current section is marked by a straight 2px `primary` rule laid on the header's bottom hairline beneath it - a tab marker on the sheet's edge, not a text underline.
- **Finish**: scstem.org shows the dark finish only and offers no toggle. The light finish remains a system finish for the wiki, apps, and `/design-language`, and `/styleguide` keeps gating it.
- **Programs**: the nav item is a real link to the **`/programs` hub page** - zero-JS fallback and the touch path - with a chevron button beside it that opens a disclosure panel (a native popover: Esc and light-dismiss close it; the chevron turns over while it is open). A mouse opens it on hover intent (80ms in, 200ms out across the gap); a click on the chevron pins it. The panel is a `card` surface, 1px `border`, `radius-lg`, lifted on the plate's soft contact shadow (`--sc2-shadow-plate`: it floats over photography, where a drafted edge reads as a hard slab), centered beneath its item: one tile per program - its photo with a 2px rule in the program's accent, the short name and ages as labels, the full name, and its one-line tagline, each tile wearing its program's `data-accent` - then a hairline and a row of secondary links (Robots, Calendar) with "All programs →" at the end. Never hover-only.
- **More**: the pages that are neither a program nor a pitch - Resources and Contact - sit behind a "More ▾" item: the label is the trigger, since there is no page to go to, and it opens the same kind of panel (surface, shadow, hover intent, Esc) holding a short vertical list of plain text links, each with a `muted` Carbon glyph. The links are unfilled and unboxed: a filled row reads as a control. The item takes the current-section rule when one of its pages is open.
- **Mobile menu**: full-height sheet; ≥ 48px rows (About, Programs, Sponsors, Calendar, Resources, Contact) in Inter `h4`, text only - no arrows or icons; under Programs, a nested link per program - unfilled, indented on a 1px `border` guide line, the short name as a label in its accent, and the full name - so a program page is two taps away and nothing in the list reads as a control that expands; "Get involved" and "Donate" as large buttons pinned at the bottom; Esc closes; `aria-expanded` wired. Nothing is more than two taps away.
- **Resources articles** (`/resources/<slug>`): the blueprint register, drawing frame included, laid out as a drawing sheet. A compact hero (eyebrow `Resources`, the title as the `h1`), then the article in one prose column at measure (§8) with a 256px rail on its right, sticky from `lg`, carrying the sheet's metadata the way a drawing keeps it in the right-hand column: an "On this page" outline of the article's `h2`s (chrome links on a hairline guide, only when there are two or more) over the title block as a boxed stack - Section, linking to its group on the index; Updated, an ISO date; Rev - with values in SCP. Below `lg` the rail becomes a compact head above the prose, so the article starts within a phone's first screen: the title block as a single strip, then the outline folded into a native disclosure (`details`), closed by default, its summary the same spec label with a chevron. The article body starts at `h2`. No bands and no closing CTA: an article is reference, not persuasion.
- **The Resources index** (`/resources`): the same compact hero, then a drawing set's sheet index: one bordered schedule the width of the sheet, with a column header (Page / Rev / Updated) and one group per section in a fixed order, each a spec label over its rows. A row is the page's title as a chrome link, its description in `small`, and its revision and date in SCP in hairline-divided columns. Below `md` the rows stack, each column carrying its own label. Never a card grid. Resources holds public reference only; volunteer onboarding stays internal.
- **Sponsorship levels** (Sponsors): the same bordered schedule, one row per level from Platinum down, the level as its tier chip (§8) and the annual contribution in SCP, right-aligned. A short summary beside it from `lg`, below it on mobile, states only recognition the site itself gives, then links to the packet for the rest. Two columns, so it reads at 320px without scrolling sideways. Never a pricing-card grid.
- **Footer sponsor thanks**: above the footer's ruler divider, a spec label ("Thank you to our sponsors") over one static row of the active Silver, Gold and Platinum logos, highest level first, each linked to the sponsor. The row spans the footer's full inner width, its edges on the title block's, and sits on one `print` ground (§7) inset like a title-block field, so it is invisible on the dark finish and a single dark strip on the light one - never a chip or border per logo. Logos keep their native aspect ratios and are sized to **equal area**, so a wide wordmark and a square badge carry the same weight: about 56px square on desktop, never wider than 12rem, and shrunk together so the row always fits its width. The marks spread evenly, the outer two on the row's inner edges. When the footer is narrower than 20rem the row folds into two rows of aligned columns (2 × 2 for four marks) rather than leaving one stranded. No motion, no tier labels: the Sponsors page carries the levels and the homepage the larger thanks, whose pocketed logos stay the bigger ones.
- **The about page** introduces the current nonprofit, its location, and the relationship between Biohazard and FIRST LEGO League before its history. Two program summaries sit side by side from `md`, with an age label, a captioned photograph, and a program link; they stack on mobile. Photos keep their natural aspect ratios and sit above the copy. Shared row tracks align the program age labels, headings, descriptions, and links across the two columns. A short shared paragraph explains mentorship and supervision. The origin story follows in one compact section: an early team photograph beside prose from `md`, stacked on mobile, with a link to the full history. Recent outreach and a closing invitation complete the page. The page uses the existing hero, framed photos, numbered captions, and section boundaries.
- Supporting identity marks sit at the opening of the story they identify: a 10rem-wide logo above the prose on mobile and a 12rem-wide logo to its left from `md`, separated by 2rem. The prose remains one continuous column beside the logo.
- **The history archive** (`/about/history`) preserves the nonprofit's founding context and both programs' team photographs. A compact text hero identifies it as an archive and links back to About. Photos appear in one continuous ordered list, newest first, flowing down two balanced columns from `md` and one on mobile. Each figure stays together, with a consistent gap to the next photograph in its column; mixed aspect ratios determine each figure’s height. Each photo has a numbered caption identifying the team and year. Images keep their natural aspect ratios, with plain `radius-lg` corners for the repeated collection. A link to Biohazard's season history carries competition results and awards.
- **The season history** (`/programs/frc/robots`) runs every Biohazard season in one continuous list, newest first, with a robot that spans two seasons kept as one entry under its combined label. Each season is an anchor named by its sort year, `#season-YYYY` (2020–21 is `#season-2021`), clearing the sticky header, so a season can be shared and the Biohazard page's awards can link to it. Each robot stands as a cutout, unframed and uncropped on a transparent ground, bottom-aligned on a hairline floor rule in a 16:10 stage with its callout caption below; A season with only a photograph keeps the framed figure. The lightbox ground is solid black so nothing shows through a cutout. Each season leads with its year in SCP at `h1` size, the stat treatment, over the robot name as an Orbitron `h3`, so the year is the one loud mark and the name reads as its heading rather than a second headline. A compact "Jump to season" index sits above the list: from `lg` one line, its spec label at the left edge and the year links in SCP spread to end flush with the season column; at `md` the same links in two balanced rows under the label; below `md` the same links folded into a native disclosure (`details`), closed by default, its summary the spec label with a chevron, so the first season still starts within a phone's first screen.
- **The calendar pages** (`/calendar/sc2`, `/calendar/frc`) keep the hero's Google Calendar link and the live agenda of the next 90 days, whose loading placeholders appear only once the script runs; without scripts the agenda's place holds one line pointing to Google Calendar. A "Plan a visit" section follows on every page load: the typical schedule of each program the calendar covers as a pocket beside the visit steps, then one primary action to arrange a visit. A listing is never presented as an open invitation.
- **The homepage** opens on the claw-testing photograph, placed at the hero's end so the students and the claw sit right of the copy from `md`; at 390 × 844 both hero actions show without scrolling, "Explore our programs" primary and "Get involved" secondary. Its evidence is **one impact section**: four ruled items (the season-sequence anatomy: 2px `primary` top rule, spec-label attribution, `h4` claim, one sentence), two across from `md` and stacked on mobile - Biohazard's record first, then alumni back as mentors, a FIRST LEGO League award, and the year's outreach - with no stat numerals, and one section action to the season history. "Questions about joining" sits on an ink band like "What is FIRST?", its FAQ rows and "Ask a question" action unchanged; the impact section and the sponsor thanks stay on the sheet, and the closing CTA stays inset.
- **Program facts** come from one shared source. A program page opens, directly under its hero, with a compact **summary** - eligibility, season, schedule and location as spec labels over `small` values in one pocket, four across from `lg`, two from `md`, stacked with hairlines on mobile - and keeps its fuller logistics further down. The programs hub **compares** both programs in one pocket: a row per fact with the label in an 8rem column and one column per program under a 2px accent-ruled header from `md`; below `md` each row puts its label above two columns, each value led by the program's short name as a label in its accent. Facts shared by both programs (location, cost) span both columns. Guidance for students around age 14 follows the comparison.
- **Get involved** follows its ways to take part with "Visit a team meeting" (the visit steps as ruled items, two across from `md`) and a mentors and volunteers section (example roles as a two-column bullet list, then a section action to the form). Recruitment invitations elsewhere name their purpose ("Ask about joining", "Arrange a visit", "Become a mentor") and land on the form.
- Handwritten arrowheads straddle the shaft's terminal direction, with both arms clear of the shaft. Their square viewBox includes room for the fixed stroke weight at small sizes and when rotated.
- A season's explanatory sequence uses one column on mobile and two from `md`, giving paragraphs room to read. Four-column layouts are for short summaries or figures. On program and history pages, competition records and alumni outcomes have their own sections, with each action immediately following the content it refers to.
- Alumni figures on a band use spacing to separate fields, without per-figure rules crossing the drafting grid.

## 6. Motion

CSS handles decorative transitions; small scripts manage the hand-markup entrance observer, the header menus, and user-controlled hero playback. Motion confirms - it never decorates.

- Durations: 150ms (hover/focus), 250ms (menus, accordions), 500ms (scroll-in entrances). `ease-out` entrances, `ease-in-out` toggles.
- **Keycaps** (§8): hover never moves a keycap; only its colors change, over 150ms `ease-in-out`. `:active` seats it flush at once - the lip collapses and the face drops 3px with no tween, so the label never renders between pixels - and the hit area reaches 4px past the travel, so a press at the key's edge stays on it. A card's footer arrow nudges 2px on hover, 150ms `ease-in-out`.
- Switching finish does not animate: colors change at once.
- Menus (the Programs panel, the mobile sheet) enter at 250ms: a fade and an 8px drop from the header, `ease-out`; reduced motion keeps the fade.
- Decorative entrances animate `opacity` and `transform`.
- Scroll entrances: single fade-up (8px), once; CSS scroll-driven animations with content-visible-by-default fallback.
- Hero video: `preload="none"`, poster-first, plays in-view; a quiet 44px icon control in the footage's bottom-right corner (a ghost button over a translucent ground, its accessible name "Pause/Play background video") pauses or plays it; it never sits in the hero's action row, where it would read as a call to action. A visitor's pause persists through scrolling out of and back into view. `prefers-reduced-motion` and save-data disable autoplay; playback remains opt-in. No parallax anywhere.
- Carousels: CSS scroll-snap, user-driven; an edge with more to scroll toward feathers out (a scroll-driven mask, 1.5rem, 3rem from `md`) rather than cutting a slide off hard, and slides snap clear of the feather; sponsor strip may slow-marquee - pausable, reduced-motion-off.

## 7. Imagery & art direction

- **Real photos of real students and robots** are the brand. Stock and unDraw illustrations retire wherever a photo can serve.
- Overlaid figure labels and their local scrims stay inside photo bounds.
- Text over photos requires a scrim built from `background`. On the dark finish: 100% at the text edge → ~20% opposite. On the light finish the scrim holds **solid ground across the copy column** (100% to 30% of the width), eases to 86% by the middle and ~28% at the far edge, and the photo is pulled back slightly (saturate 85%, contrast 92%, brightness 104%) so it sits in the aluminum rather than punching through it; the hero's drafting grid draws in ink. **On mobile, heroes put text on solid ground below the photo** (photo fades into `background` via bottom gradient) - never gamble on scrims at small sizes.
- On a blueprint page, photos and screenshots keep their natural color. Duotone - grayscale, multiplied with the print's blue - is opt-in, for a photo that should recede into the drawing (§2).
- **Logos drawn for a dark ground** - every sponsor and _FIRST_ logo the site holds - keep that ground on the light finish: they sit on a **print** (`print`, brand Background Black, `radius-md`), which is transparent on the dark finish. Never recolor a partner's logo to fit the finish.
- **Logos drawn for a light ground** - the _FIRST_ game logos whose wordmark or ink disappears on the dark finish - keep that ground on the dark finish: they sit on a **paper** (`paper`, brand White, `radius-md`), which is transparent on the light finish. A logo that already reads on the dark finish takes none. The artwork, its size and its game-name alt text stay as published.
- Photo treatment: `radius-lg` framed in sections; full-bleed only in heroes. Consistent warm/neutral grading.
- **Every content photo and screenshot opens in the lightbox**: near-full-screen on a dark backdrop, dismissed by Esc, the close button, or a click anywhere, the image included. Excluded: hero images, logos and decorative art, and any image inside a link or a linked card, where the click already navigates.
- Every image: honest `alt`; decorative pattern/grid SVGs `aria-hidden` with `alt=""`.
- OG images (1200×630): photo + scrim + Orbitron title + lockup; one template, per-section variants. Always the dark finish. A photo whose subject sits left of center is scaled to the card's height against its right edge, so the subject clears the scrim.
- **Logo usage** (Brand Guidelines p.4–5): the **Light full-width lockup** (`logo-white-full.svg`) on dark chrome and the **Dark lockup** (`logo-black-full.svg`) on light chrome - the header and the footer; the color lockup's Foundation Gray wordmark is too faint for the organization's own name on either. The color lockup is for large sizes. The **color square mark** is for the favicon and app icons in both finishes - its gear carries no text. Never recolor, never set the name in another font as a substitute for the lockup where the lockup fits.

## 8. Components tone

- **Buttons are keycaps** (§4, §6): labels in Inter 600, three variants and no fourth. `primary` - a solid accent face with a transparent 1px border, standing on a 3px **lip** straight down in the accent's lip color (§2), both a step deeper at rest: one depth cue, no gradient, highlight or rim. `secondary` - the same build in neutral: an opaque `sheet` face (so it reads the same over photography), a 1px `control-edge` border and a `control-edge` lip; the second action in a view, and the chrome over content (carousel arrows). `ghost` - text, a `card` face on hover. Hover never moves a key, and each changes as one part: the primary rests a step deeper than its brand fill (`primary-rest` on `primary-lip-rest`) and rises to the brand fill and lip on hover, face and lip together, since the brand yellow has no room left to brighten; the fill never dims below its resting shade; the secondary's border warms to `primary` and its lip to the accent's lip color with it. A press seats either flush (§7). **Disabled** is a grey cap seated flush - `sheet` face, `border` edge, `muted` label, no lip and no travel - never a faded accent. One primary per view region. Min touch target 44×44px (nav CTA included): `sm` 44px, `md` 46px, `lg` 52px tall. `radius-md`. A hero's or banner's actions stack full-width below `sm`, so a wrapped pair never shows two widths.
- **Links**: four forms and no fifth. _In copy_: the straight underline (§2.14); a featured link adds the swipe. _In chrome_ (footer, card footers): `ui-link` - `foreground`, no underline at rest, a straight 1px machined hairline on hover/focus. The header's nav items are their own chrome form (§5) and never take a hairline. Chrome is a different layer from copy and never takes the copy underline. _As a section's next step_: the handwritten section action (below). _As a reference_: a linked logo or figure with a `Callout` beneath naming the destination (`REF - firstinspires.org`). A link that is an action is a button, not a link. External links: icon at 0.8em + `rel="noopener"`.
- **Section actions**: a section's own next step (more of what it shows, or the place to ask about it) sits at the **end** of the section, after its content, in the `Section` action slot: never in the heading row, where on mobile it would land before the evidence it points to. It is a **handwritten link** (annotation hand, `h3` size, accent text), marked one of two ways: with a short typeset question before it, a sketched arrow bridges the question to the link, and the link carries a hand-drawn underline ("Something else? → _Ask us directly_", §2.15); standing alone, the link is circled with a marker oval (§2.12) and carries no underline. It never takes the straight copy underline (§2.14). One per section; adjacent instances use different variants, and each counts as one device toward the register budget. Keycap buttons stay for conversion: hero actions, the closing CTA banner, and forms. Card footers keep their chrome link. When a section's content ends in a photo-and-content row, its action aligns to the end (right) edge from `lg` up (`align="end"`), closing that row; everywhere else it starts left. On mobile it always follows the content.
- **Cards**: pocket anatomy per §2. FeatureCard carries **one identity mark**: a photo when it has one, otherwise an icon on a **stamped plate** (36px square, 1px 40%-alpha `primary` border, `radius-sm`, transparent fill, `primary-bright` 20px icon) - never both, and never a filled tile. Then an `h4` title with its spec chip on the same line, the 32px accent rule, `body` copy, optional footer link.
- **Chips/spec labels**: `label` style - uppercase, tracked, 1px 40%-alpha border in the chip's color, transparent bg, `radius-sm`. Ages ("AGES 9–14"), sponsor tiers, event dates. Tier colors, dark / light: platinum `#CBD5E1` / `#475569`, gold `#FACC15` / `#854D0E`, silver `#A3A3A3` / `#52525B`, bronze `#D08954` / `#9A3412`.
- **Stat band**: SCP stat numeral (§3) + Inter caption in `body`, on a plain recessed pocket (a plate when it sits in a band).
- **Forms**: visible `Label` above every field; `card` bg inputs, 1px `border`, focus = `ring` 2px; errors in the destructive text token with icon + `aria-describedby`.
- **Embedded forms**: reserve their height and load when the frame enters the viewport. Keep a direct external form link and a no-JavaScript embed. Third-party scripts begin with the form, rather than with the page's initial view.
- **Icons**: **IBM Carbon** (`@carbon/icons`), the 32px masters, filled in `currentColor`, rendered at 16 / 20 / 24 / 32px - engineering glyphs drawn on a square grid, including the brand logos the footer needs. One set, never mixed with another. Always with text or an `aria-label`. No emoji as UI.
- **Long-form prose** (pages carrying an argument rather than a grid - about, news, an event body, a wiki page): one flowing column at prose measure. List markers are linework, not accent, in both registers: a drafted en dash for bullets and SCP numerals for steps, in `muted`; tick marks (§2.19) replace them for checklists. Lists take `body` text and one level of nesting at most. Blockquotes take a 2px `primary` rule on the leading edge and `lead` `foreground` text, with the attribution beneath in `muted` `small` - no quote glyphs, no italics. Paragraph rhythm 16px, with 32px above a heading that follows copy. Figures take 32px above and below (§2.11).
- **Embedded documents** (a PDF in a wiki article): a primary download button, always visible, directly after the copy that introduces the document, since most mobile browsers cannot render an embedded PDF. From `md` the document also shows inline beneath the button, in a frame at the content column's width: 1px `border`, `radius-lg`, a `card` floor, 80% of the viewport tall, with the download link as its fallback content. Below `md` the frame is omitted.

## 9. Accessibility

- WCAG 2.2 AA minimum everywhere; **body text AAA (≥ 7:1)** per §2, in both finishes and both registers. Contrast pairs verified at build time on `/styleguide` (computed ratios rendered); token changes must re-verify.
- The light finish's yellow link underline is below 3:1 against the ground; the link is still identified by its shape, and hover and focus both change the text color.
- Focus: 2px `ring` (accent text color) + 2px offset on every interactive element, never removed.
- Keyboard: everything operable; skip link first in DOM; `aria-current="page"` in nav; menus close on Esc.
- Landmarks: one `header`/`main`/`footer`; labeled `nav`s; headings form an outline.
- Buttons, icon controls, and primary navigation targets are ≥ 44×44 CSS px. This is the site's usability target, matching WCAG 2.2's enhanced (AAA) target-size criterion; AA's minimum is 24×24px, with spacing and inline exceptions. Inline prose links follow the surrounding line height. Dense secondary link lists meet the 24px minimum or its spacing exception; a compact button's visible face may be smaller only inside a 44px hit area. Glyph size and hit area are independent. Hover-only affordances are forbidden (dropdowns have focus + tap paths per §5).
- `prefers-reduced-motion` honored globally; `color-scheme` set by the finish.

## 10. Do / Don't

| Don't                                                                               | Do                                                                                                 |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Elevated lighter-than-page cards on the ground (the stock AI dark-UI look)          | Pockets on the ground; a lighter plate only where it lies on a band (§2)                           |
| A light mode that inverts the dark one                                              | The same part in a second finish: pockets still cut, plates still rise                             |
| Bare, unmodulated `background` voids between sections                               | One atmosphere device per boundary: ambient pool, grid bubble, ruler divider, or ink band (§2)     |
| Circuit-board wallpaper; a grid behind body copy on the ground                      | Engineering grid + dimension ticks, ≤ 7%; the drafting grid in bands, heroes and blueprint margins |
| Yellow text on the light finish                                                     | Ink text with a yellow marker; deep amber only for small labels and icons                          |
| Yellow words, yellow underlines, and blue links competing in one viewport           | One action accent per view; blue only in its informational role                                    |
| Orange button on the green FRC page                                                 | The page's accent set                                                                              |
| Hero copy on a busy photo behind a thin scrim on mobile                             | Text on solid ground below the photo (§7)                                                          |
| Body copy in `muted` or dimmer                                                      | `body` minimum; muted is captions-only                                                             |
| Orbitron paragraphs, tiny Orbitron labels, Orbitron stats                           | Orbitron = display and h1–h3; **SCP owns numbers and every label**                                 |
| A size, space or radius picked by eye                                               | The role (§3), step (§4), or kind of object (§4) it is                                             |
| "SC2" in a heading; "Scstem" in prose                                               | Full name (capitalized STEM); SC2 only in prose with the full name present                         |
| Faking the logo: gear SVG + name in Inter                                           | Real lockup assets: the full-width lockup in the header and footer                                 |
| Pill-shaped UI (`border-radius: 999px` capsules)                                    | Radius tokens only; circled words are marker ovals (§2.12)                                         |
| 5 cards centered as 3+2 with a floating orphan                                      | Grid math planned: intentional 2+3                                                                 |
| Blurred shadows and glows; lifting a _pocket_                                       | Drafted zero-blur offsets on controls and framed media; plates only on a band                      |
| Two bands touching; a band carrying a second device                                 | A sheet section between bands; the band is its boundary's one device                               |
| A sketched arrow between two pieces of typeset text; a revision cloud as decoration | Arrows touch handwriting (§2.15); clouds mark real changes (§2.16)                                 |
| A button that dims on hover                                                         | A keycap that brightens, then seats flush                                                          |
| Icons from two sets on one page                                                     | Carbon only (§8)                                                                                   |
| `alt="image"` / missing alt                                                         | Descriptive alt or explicit `alt=""`                                                               |
| Generic hero copy ("Empowering the future…")                                        | Specific, local, human                                                                             |

## 11. Change process

DESIGN.md changes ship as PRs with a rendered before/after (screenshot or `/styleguide` diff) and owner review. Implementation follows the doc - when code and doc disagree, the doc wins; when the doc is silent, add to it before building. A token change is an edit to `src/styles/tokens.css`, and `/styleguide` re-gates it in every finish, register and accent on the next build.
