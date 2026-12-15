# Tooling

## Setup

```sh
mise install      # the pinned node, pnpm, and hk from mise.toml / mise.lock, and the pre-commit hook
pnpm install
pnpm check        # every hk.pkl step: typecheck, lint, format, knip
pnpm dev
```

`mise.toml` pins node, pnpm, hk, and actionlint exactly and commits checksums to `mise.lock`, so
every clone, CI run, and Cloudflare Pages build gets the same tools. `package.json` scripts are the
single source of truth for commands.

Corepack's `pnpm` shim can shadow the mise-pinned pnpm and rewrite the lockfile with a different
resolver. `which pnpm` must resolve inside mise's shims directory; if not, `corepack disable pnpm`.

## Toolchain

| Concern     | Tool                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| Lint        | ESLint: `recommended`, `strictTypeChecked` + `stylisticTypeChecked`, `astro/jsx-a11y-strict`, anti-slop |
| Format      | Prettier, with the Astro and Tailwind plugins                                                           |
| Types       | `astro check` for `src/` and config files; `tsc -p functions`, `tsc -p tools`                           |
| Dead code   | knip                                                                                                    |
| Hygiene     | hk's built-in trailing-whitespace, final-newline, and merge-conflict-marker steps                       |
| Config      | actionlint on the workflows, `mise fmt --check` on `mise.toml`, `hk validate` in CI                     |
| Repo checks | `tools/checks/*.ts`                                                                                     |
| Runner      | hk: every check above is a step in `hk.pkl`                                                             |

TypeScript is the 6.x line everywhere, one compiler for `astro check`, `tsc`, and
`typescript-eslint`. `astro check` (Volar) needs the JavaScript compiler's API, which TypeScript 7
does not expose yet; when it does and `@astrojs/check` widens its peer range, bump the pin.

### `tools/`

TypeScript scripts run directly by Node (type stripping, no build step), each behind a
`package.json` script:

| Script              | Does                                                           | Runs in         |
| ------------------- | -------------------------------------------------------------- | --------------- |
| `check:meta`        | Every built page's head: unique title/description, og:image    | CI, after build |
| `check:calendar`    | Recurrence, daylight saving, exceptions, and feed merging      | hk / CI         |
| `check:events`      | Isolated future-event build, metadata, and Lighthouse fixtures | CI, after build |
| `check:visual`      | Screenshots and layout checks of chosen routes in a browser    | by hand         |
| `assets:og`         | Render the OG cards in `src/assets/og/`                        | by hand         |
| `assets:underlines` | Write the hand underline strokes into `src/styles/tokens.css`  | by hand         |

Two more under `tools/ci/` have no script because Lighthouse CI runs them: `serve.ts` serves
`dist/` over HTTP/2 and TLS for the audit, and `lighthouse-summary.ts` writes the job summary.

Only erasable TypeScript syntax (no enums, namespaces, or parameter properties);
`tools/tsconfig.json` enforces it.

### Hand-made assets

Committed binaries that no script regenerates.

**Fonts** in `src/styles/fonts/` are the files the Google Fonts CSS API serves for DESIGN.md §3's
weights. Request the CSS with a full browser user agent, or it answers with TTF:

```sh
curl -A "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36" \
  "https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Orbitron:wght@600..700&family=Source+Code+Pro:wght@400..600&family=Architects+Daughter&display=swap"
```

Download the `latin` file of each face (and Inter's `latin-ext`) over the existing one, and copy
its `font-weight` and `unicode-range` into the face's entry in `astro.config.ts`'s `fonts`. Astro
declares the faces from that config, under generated family names, and computes each text face's
metric-matched Arial fallback from the file; `src/styles/fonts.css` points the shared `--sc2-font-*`
tokens at the variables it emits.

Social cards use static TTF fonts in `tools/assets/fonts/`: Orbitron Bold for headings and an
Inter Bold subset for the registered-trademark symbol. Orbitron has no glyph for that symbol.
Request `https://fonts.googleapis.com/css?family=Inter:700&text=%C2%AE` without a browser user
agent to obtain the subset's TTF URL. Keep the font's license alongside it, then run
`pnpm assets:og` to regenerate the cards.

**The FRC hero video** in `public/video/biohazard/` is the full 44 s master (git history has the
1080p original), looped whole. 720p because the footage is soft and 1080p looks identical at more
than twice the size:

```sh
ffmpeg -i master.mp4 -an -vf "scale=1280:720:flags=lanczos" \
  -c:v libx264 -profile:v high -preset slower -crf 26 -pix_fmt yuv420p \
  -g 60 -movflags +faststart home-video.mp4

ffmpeg -i master.mp4 -an -vf "scale=1280:720:flags=lanczos" \
  -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 -deadline good -cpu-used 1 \
  -g 60 -pix_fmt yuv420p home-video.webm
```

The poster, `src/assets/frc/hero-video-poster.webp`, is the master's first frame at 1080p
(`cwebp -q 60`).

## hk

`hk.pkl` defines every check once, and each entry point runs a slice of it:

| Entry point                     | Runs                                                               |
| ------------------------------- | ------------------------------------------------------------------ |
| git pre-commit hook             | `hk run pre-commit`: fixes and restages the staged files           |
| `pnpm check`, CI's Check job    | `hk check --all --slow`: every step over every file                |
| `pnpm fix`                      | `hk fix --all`: every step but the slow ones, fixing what they can |
| Claude Code, after `Edit/Write` | `hk fix` on the edited file                                        |
| Claude Code, at the end of turn | `hk agent stop-hook`: the check hook, slow steps included          |

`astro check`, `tsc`, and knip read the whole program, so they carry the `slow` profile and run
only where `--slow` is passed; each runs once when a selected file matches its glob. ESLint
waits for `astro check`, whose type generation into `.astro/` its typed rules read.

mise's `postinstall` hook runs `hk install --mise`, so every `mise install` outside CI installs
the pre-commit hook; it runs hk through `mise x`, so Git needs mise on its `PATH`.
`HK=0 git commit` skips it.

The Claude Code hooks are inline in `.claude/settings.json` and call hk through `mise x`, because
hooks run in a plain `sh` where mise may not be activated. The edit hook exits 2 with hk's output
when a step fails, which hands the findings back to the agent, and ignores files outside the repo.
The end-of-turn hook is hk's own: it runs `hk check --safe` with the `slow` profile and blocks the
stop with the failures. `--safe` refuses any step whose command has no declared effect, so a
custom step's command in `hk.pkl` is a `CommandSpec` with its `effect`. It does not run again on
the stop it forced (`stop_hook_active`), so a problem the agent cannot fix reaches the user instead
of looping.

In Claude Code cloud sessions (`CLAUDE_CODE_REMOTE`), a `SessionStart` hook runs
`mise install --locked` and `pnpm install`, then adds mise's environment to `CLAUDE_ENV_FILE` so
later shell commands get the pinned tools. `--locked` installs from `mise.lock` alone and never
writes to it, so it needs no network access beyond the locked download URLs.

## Browser automation

Agents drive a real browser through [agent-browser](https://agent-browser.dev/), a CLI pinned in
`mise.toml`. The vendored skill stub at `.claude/skills/agent-browser/SKILL.md` points agents at
`agent-browser skills get core`, which prints the usage guide for the installed version;
`.claude/settings.json` allows the command.

```sh
mise install              # the pinned agent-browser
mise run install:browser  # Chrome for Testing into ~/.agent-browser/browsers
agent-browser doctor      # confirms Chrome launches
```

On Linux, WSL included, `install:browser` runs `agent-browser install --with-deps`, which
apt-installs the libraries Chrome for Testing links against (`libasound2` is the one a bare WSL
Ubuntu lacks) and asks for `sudo`. macOS needs nothing beyond the download.

Verify against the production build: `pnpm build && pnpm preview`, then
`agent-browser open http://localhost:4321`. The preview is `wrangler pages dev`, the Cloudflare
Pages runtime, so the Pages Functions (calendar, contact form), `_redirects`, and Cloudflare's
trailing-slash redirects behave as they do in production. Stop `pnpm dev` first: both want port 4321.

### Visual checks

`pnpm check:visual` screenshots the routes you name in agent-browser against a running
`pnpm preview` and checks what a screenshot alone hides. It is for targeted checks after a change
and is not part of `pnpm check` or CI.

```sh
pnpm build && pnpm preview   # in another terminal; the check exits early when nothing answers
pnpm check:visual /wiki/sponsor-packet /resources/sponsor-packet
pnpm check:visual / /programs#compare --widths 1440,390,320 --theme both
```

| Option             | Default                  | Notes                                                           |
| ------------------ | ------------------------ | --------------------------------------------------------------- |
| `--widths`         | `1440,390`               | Any comma-separated widths; 900px tall from 1024 up, else 844px |
| `--theme`          | `dark`                   | `dark`, `light`, or `both`                                      |
| `--out`            | `.visual/` (git-ignored) | Writes `<width>-<theme>/<route>.png`                            |
| `--base`           | `http://localhost:4321`  |                                                                 |
| `--refresh-report` | none                     | A launch report's `after/` directory; see below                 |

Each view loads with reduced motion, both the browser's color-scheme media and `data-mode` set to
the theme, lazy images forced to load, fonts awaited, and marker strokes finished, then takes a
full-page screenshot. A route with a fragment (`/programs#compare`) takes a viewport screenshot
after navigating to the fragment instead. Filenames come from the requested route, so
`/wiki/sponsor-packet` lands at `wiki_sponsor-packet.png` while the output prints where it
redirected. Each view prints `PASS` or `FAIL`, its time, and its file; the run ends with the
total time and exits 1 if any view failed. A view fails on:

- a 4xx or 5xx final response, so `/does-not-exist` always fails;
- horizontal overflow, naming up to five elements past the right edge;
- a visible image with no pixels;
- on full-page views of Resources articles at 1024px and wider, a missing or misplaced sidebar;
- a fragment with no matching `id`, or one that lands under the sticky header or below the fold;
- an embedded PDF whose viewer has not painted its first page: Chrome's viewer sometimes leaves
  the page pane empty in a full-page capture. The check reads that pane from the screenshot,
  restarts the browser, then reloads, before failing on the third attempt.

There are no pixel baselines. Look at the screenshots for anything the checks do not cover. The
PDF check expects a light first page, so a dark cover would fail it. A crash in agent-browser
itself ends the run with a stack trace and no report refresh.

On an M-series Mac, a view takes about 1 s (1.5 s for a long page), browser start included:
both sponsor-packet URLs at the two default widths take about 5 s, and both themes double that.
A PDF retry adds about 1 s per attempt.

`--refresh-report <dir>/after` requires an existing directory named `after` to protect the
baseline. It copies each passing 1440 (`desktop`) and 390 (`mobile`) full-page
view over the launch report's existing `pages/<viewport>-<theme>/<route>.png`. Nothing else in the
report changes: failed views, fragment views, other widths, and routes the report has no image for
are listed and skipped, and `states/`, `previews/`, the baseline, and `manifest.json` stay as they are.

`pnpm dev` (`tools/dev.ts`) runs `astro dev` with wrangler beside it on port 8788, serving the
Pages Functions; the dev server proxies `/api` there, so the calendar and contact form work in
dev too.

## Environment variables

| Variable                    | Where                 | Purpose                               |
| --------------------------- | --------------------- | ------------------------------------- |
| `PUBLIC_TURNSTILE_SITE_KEY` | build (public)        | Turnstile widget on the contact form  |
| `TS_SECRET_KEY`             | Pages Function secret | Turnstile server-side verification    |
| `SLACK_FORM_POST_GENERIC`   | Pages Function secret | Slack webhook for contact submissions |

The public ones are declared in `astro.config.ts`'s `env.schema` and imported from
`astro:env/client`. `PUBLIC_TURNSTILE_SITE_KEY` defaults to Cloudflare's always-passes test key,
so a fresh clone and every preview deploy work with no setup; production sets both in the Pages dashboard.

The Function secrets have no defaults: `functions/api/form/submit.ts` answers an error when either
is unset, so a deploy missing one never tells a visitor their message arrived. To run the Function
locally (`pnpm preview`), put them in a git-ignored `.dev.vars` at the repo root, with
Turnstile's always-passes test secret matching the test site key:

```sh
TS_SECRET_KEY=1x0000000000000000000000000000000AA
SLACK_FORM_POST_GENERIC=https://hooks.slack.com/triggers/…
```

## CI

Cloudflare Pages builds and deploys from git. `.github/workflows/ci.yml` runs on pull requests
and pushes to `main` and `staging`, in two parallel jobs; draft pull requests run nothing until
they are marked ready:

- **Check**: `pnpm check`, every `hk.pkl` step over every file, each running even when another
  fails. ESLint (through `eslint-formatter-gha`), knip (its `github-actions` reporter under
  `GITHUB_ACTIONS`), and `tsc` and `astro check` (`.github/typescript-matchers.json`) report
  findings as inline annotations on the PR; Prettier and the hygiene steps list the files in the
  log.
- **Build**: `pnpm build`, then `check:meta`, `check:events`, and an offline link check over
  `dist/` (lychee, which writes its own job summary). A pull request that touches only `docs/`,
  `plan/`, `.claude/`, or root markdown skips it; pushes always build.

`.github/workflows/lighthouse.yml` runs Lighthouse on pushes to `main` and `staging`, on demand,
and on pull requests labelled `lighthouse`, where it is not a required check. It runs `@lhci/cli`
via `pnpm dlx` against `tools/ci/serve.ts`, which serves the build over HTTP/2 and TLS the way
Cloudflare does, one run each on the home page, a program page, joining, and an event page.
`check:events` builds a temporary copy with future dates, validates its metadata and discovery,
and stores it in `.lighthouseci/events/`. The audit server exposes those pages under
`/__event-fixture/`; production `dist/` and source dates stay unchanged. The job summary and the
log carry the scores per URL, every failed assertion, and for each URL the LCP element, its
phases, and the request waterfall; full reports upload as an artifact. A `dist/` byte-identical
to one that already passed skips Lighthouse. SVG definition IDs use a counter scoped to each
page render so repeated builds preserve the same output bytes; random IDs invalidate this cache.
The cache also includes Chrome’s version, the runner OS/architecture, and the workflow. The
audit uses the installed Chrome on `ubuntu-latest`, with that exact binary passed to Lighthouse.

### Performance budgets

`lighthouserc.json`:

| Assertion                | Budget    | Level |
| ------------------------ | --------- | ----- |
| Performance              | ≥ 0.95    | warn  |
| Accessibility            | = 1.00    | error |
| SEO                      | = 1.00    | error |
| Best Practices           | ≥ 0.95    | error |
| Largest Contentful Paint | < 2000 ms | error |
| Cumulative Layout Shift  | < 0.05    | error |
| Total Blocking Time      | < 100 ms  | warn  |
| Script transfer size     | < 35 KB   | error |
| Total page transfer size | < 1 MB    | error |

Total Blocking Time and the Performance score, which weights it heavily, only warn: with one run
per URL on a shared runner, an identical build swings across the budget, and the site runs too
little script for the number to track the code. A warning lists in the job summary without
failing the run.

Mobile emulation with simulated throttling, so transfer size and request count dominate, and the
simulation follows the protocol it observes: HTTP/2 with gzip, as served. Locally (`openssl` on
the path for the self-signed certificate):

The Google Forms embed on `/get-involved` starts loading when it enters the viewport; the
initial-load audit excludes that later third-party transfer. Check the embedded form and its
direct-link fallback during the staging soak. The FRC hero video (about 3 MB) starts only after
`load`, so the audit blocks `/video/` and the 1 MB budget covers the initial page alone.

```sh
pnpm build
pnpm check:events
pnpm dlx @lhci/cli@0.15.1 autorun --config=tools/ci/lighthouserc.json
node tools/ci/lighthouse-summary.ts
```
