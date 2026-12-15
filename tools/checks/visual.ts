/**
 * Full-page screenshots of chosen routes against a running `pnpm preview`, with a few layout
 * checks that need a real browser: horizontal overflow, the resource page's rail beside its
 * article on desktop, a fragment target clearing the sticky header, and embedded PDFs painted.
 */
import { execFile } from "node:child_process";
import { copyFile, mkdir, realpath, rename, rm, stat } from "node:fs/promises";
import { basename, join, relative, resolve } from "node:path";
import { parseArgs, promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile);

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    base: { default: "http://localhost:4321", type: "string" },
    out: { default: ".visual", type: "string" },
    "refresh-report": { type: "string" },
    theme: { default: "dark", type: "string" },
    widths: { default: "1440,390", type: "string" },
  },
});

const usage = () => {
  console.error(
    "usage: pnpm check:visual <route>... [--widths 1440,390,320] [--theme dark|light|both] [--out .visual] [--base url] [--refresh-report <after-dir>]",
  );
  process.exit(2);
};

const routes = positionals;
const widths = values.widths.split(",").map(Number);
const themes = values.theme === "both" ? ["dark", "light"] : [values.theme];
if (
  routes.length === 0 ||
  routes.some((route) => !route.startsWith("/")) ||
  widths.some((width) => !Number.isInteger(width) || width < 200) ||
  themes.some((theme) => theme !== "dark" && theme !== "light")
) {
  usage();
}

const REPORT_VIEWPORTS = new Map([
  [1440, "desktop"],
  [390, "mobile"],
]);
const DESKTOP_MIN = 1024;
const PDF_ATTEMPTS = 3;
/** Near-white share of the PDF viewer's page area; an unpainted pane shows only the viewer's grey. */
const PDF_PAPER_MIN = 0.5;
const session = `scstem-visual-${String(process.pid)}`;

const ab = async (...args: string[]): Promise<string> =>
  (await run("agent-browser", ["--session", session, ...args], { maxBuffer: 1 << 24 })).stdout;

interface Box {
  bottom: number;
  left: number;
  right: number;
  top: number;
}

interface Measured {
  anchor: { header: number; target: Box | null } | null;
  broken: number;
  clientWidth: number;
  innerHeight: number;
  innerWidth: number;
  offenders: string[];
  path: string;
  pdf: Box | null;
  rail: { aside: Box; article: Box } | null;
  scrollWidth: number;
  status: number;
}

const evaluate = async (source: string): Promise<Measured> => {
  // SAFETY: agent-browser's --json envelope; `result` is the object the settle script returns.
  const output = JSON.parse(
    await ab("--json", "eval", "-b", Buffer.from(source).toString("base64")),
  ) as { data?: { result: Measured }; error: string | null; success: boolean };
  if (!output.success || output.data === undefined) {
    throw new Error(`eval failed: ${output.error ?? "no result"}`);
  }
  return output.data.result;
};

/** Paints the theme, loads every lazy image and font, finishes marker strokes, then measures. */
const settle = (theme: string, hash: string) => `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const de = document.documentElement;
  const box = (e) => { const r = e.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right }; };
  de.dataset.mode = ${JSON.stringify(theme)};
  for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = "eager";
  for (let y = 0; y < de.scrollHeight; y += 600) { scrollTo(0, y); await wait(40); }
  await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 10000); })));
  await document.fonts.ready;
  for (const m of document.querySelectorAll(".is-pending")) m.classList.replace("is-pending", "is-drawing");
  scrollTo(0, 0);
  const hash = ${JSON.stringify(hash)};
  if (hash) { location.hash = ""; location.hash = hash; }
  await wait(400);

  const w = de.clientWidth;
  const offenders = de.scrollWidth > w + 1
    ? [...document.querySelectorAll("body *")]
        .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > w + 1 && getComputedStyle(e).position !== "fixed"; })
        .slice(0, 5)
        .map((e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (e.classList.length ? "." + [...e.classList].slice(0, 2).join(".") : ""))
    : [];
  const aside = document.querySelector("main aside");
  const grid = aside?.parentElement;
  const article = grid && getComputedStyle(grid).display === "grid" ? [...grid.children].find((c) => c !== aside) : undefined;
  const pdf = document.querySelector('main object[type="application/pdf"]');
  const header = [...document.querySelectorAll("header")].find((e) => ["sticky", "fixed"].includes(getComputedStyle(e).position));
  const target = hash ? document.getElementById(decodeURIComponent(hash)) : null;
  return {
    path: location.pathname,
    status: performance.getEntriesByType("navigation")[0]?.responseStatus ?? 0,
    innerWidth, innerHeight, clientWidth: w, scrollWidth: de.scrollWidth, offenders,
    broken: [...document.images].filter((i) => i.naturalWidth === 0 && i.getBoundingClientRect().width > 0).length,
    rail: article ? { aside: box(aside), article: box(article) } : null,
    pdf: pdf && pdf.getBoundingClientRect().width > 0 ? box(pdf) : null,
    anchor: hash ? { header: header ? header.getBoundingClientRect().bottom : 0, target: target ? (() => { const r = target.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right }; })() : null } : null,
  };
})()`;

const problems = (m: Measured, width: number, hash: string): string[] => {
  const found: string[] = [];
  if (m.status >= 400 || m.status === 0) {
    found.push(`HTTP ${String(m.status)} at ${m.path}`);
  }
  if (m.innerWidth !== width) {
    found.push(`viewport is ${String(m.innerWidth)}px wide, expected ${String(width)}px`);
  }
  if (m.scrollWidth > m.clientWidth + 1) {
    found.push(
      `horizontal overflow: ${String(m.scrollWidth)}px content in ${String(m.clientWidth)}px (${m.offenders.join(" ") || "no single offender"})`,
    );
  }
  if (m.broken > 0) {
    found.push(`${String(m.broken)} visible image(s) without pixels`);
  }
  if (
    !hash &&
    width >= DESKTOP_MIN &&
    /^\/resources\/[^/]+\/?$/u.test(m.path) &&
    m.status === 200
  ) {
    if (m.rail === null) {
      found.push("resource article or rail missing from the desktop grid");
    } else {
      const { article, aside } = m.rail;
      if (aside.left < article.right - 1 || aside.top > article.top + 48) {
        found.push(
          `resource rail is not beside the article (rail at ${String(Math.round(aside.left))},${String(Math.round(aside.top))}; article ends at x=${String(Math.round(article.right))})`,
        );
      }
    }
  }
  if (m.anchor !== null) {
    const { header, target } = m.anchor;
    if (target === null) {
      found.push(`no element with id "${hash}"`);
    } else if (target.top < header - 1) {
      found.push(
        `#${hash} is under the sticky header (top ${String(Math.round(target.top))}px, header ends at ${String(Math.round(header))}px)`,
      );
    } else if (target.top >= m.innerHeight) {
      found.push(`#${hash} is below the fold (top ${String(Math.round(target.top))}px)`);
    }
  }
  return found;
};

/**
 * Fraction of near-white pixels where the PDF viewer draws its first page: right of the thumbnail
 * sidebar, below the toolbar.
 */
const paper = async (file: string, pane: Box, clientWidth: number): Promise<number> => {
  const image = sharp(file);
  const { height, width } = await image.metadata();
  const scale = width / clientWidth;
  const paneWidth = pane.right - pane.left;
  const paneHeight = pane.bottom - pane.top;
  const left = Math.round((pane.left + paneWidth * 0.6) * scale);
  const top = Math.round((pane.top + paneHeight * 0.15) * scale);
  const region = {
    height: Math.min(Math.round(paneHeight * 0.35 * scale), height - top),
    left,
    top,
    width: Math.min(Math.round(paneWidth * 0.35 * scale), width - left),
  };
  if (region.width <= 0 || region.height <= 0) {
    return 0;
  }
  const { data } = await image
    .extract(region)
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return data.filter((value) => value >= 245).length / data.length;
};

const slug = (route: string): string => {
  const [path = "", hash] = route.split("#");
  const name = path.replace(/^\//u, "").replaceAll("/", "_") || "home";
  return hash === undefined ? name : `${name}--${hash.replaceAll("/", "_")}`;
};

const seconds = (start: number) => `${((performance.now() - start) / 1000).toFixed(1)}s`;

const prepare = async (width: number, theme: string) => {
  await ab("set", "viewport", String(width), String(width >= DESKTOP_MIN ? 900 : 844));
  await ab("set", "media", theme, "reduced-motion");
};

interface View {
  file: string;
  hash: string;
  route: string;
  theme: string;
  width: number;
}

const capture = async (view: View): Promise<string[]> => {
  await rm(view.file, { force: true });
  for (let attempt = 1; ; attempt += 1) {
    if (attempt === 2) {
      await ab("close");
      await prepare(view.width, view.theme);
    }
    await ab("open", `${values.base}${view.route}`);
    const measured = await evaluate(settle(view.theme, view.hash));
    await (view.hash ? ab("screenshot", view.file) : ab("screenshot", "--full", view.file));
    const found = problems(measured, view.width, view.hash);
    if (measured.path !== view.route.split("#")[0]) {
      console.log(`  ${view.route} → ${measured.path}`);
    }
    if (measured.pdf === null || view.hash) {
      return found;
    }
    const share = await paper(view.file, measured.pdf, measured.clientWidth);
    if (share >= PDF_PAPER_MIN) {
      return found;
    }
    const message = `PDF pane unpainted (${share.toFixed(2)} paper) after ${String(attempt)} attempt(s)`;
    if (attempt === PDF_ATTEMPTS) {
      return [...found, message];
    }
    console.log(`  retry: ${message}`);
  }
};

const exists = async (path: string) =>
  stat(path).then(
    () => true,
    () => false,
  );

const report = values["refresh-report"];
if (
  report !== undefined &&
  (!(await exists(join(report, "pages"))) || basename(await realpath(report)) !== "after")
) {
  console.error(`Expected the report's after/ directory containing pages/, received ${report}`);
  process.exit(2);
}

try {
  await fetch(values.base);
} catch {
  console.error(`Nothing answers at ${values.base}. Run \`pnpm build && pnpm preview\` first.`);
  process.exit(2);
}

const started = performance.now();
const results: (View & { failures: string[] })[] = [];
try {
  for (const width of widths) {
    for (const theme of themes) {
      await prepare(width, theme);
      for (const route of routes) {
        const begun = performance.now();
        const dir = resolve(values.out, `${String(width)}-${theme}`);
        await mkdir(dir, { recursive: true });
        const view = {
          file: join(dir, `${slug(route)}.png`),
          hash: route.split("#")[1] ?? "",
          route,
          theme,
          width,
        };
        const failures = await capture(view);
        results.push({ ...view, failures });
        console.log(
          `${failures.length === 0 ? "PASS" : "FAIL"} ${String(width)} ${theme} ${route}  ${seconds(begun)}  ${relative(".", view.file)}`,
        );
        for (const failure of failures) {
          console.log(`  - ${failure}`);
        }
      }
    }
  }
} finally {
  await ab("close").catch(() => "");
}

const failed = results.filter((result) => result.failures.length > 0);
console.log(
  `${String(results.length)} view(s), ${String(failed.length)} failed, ${seconds(started)} total`,
);

if (report !== undefined) {
  for (const result of results) {
    const viewport = REPORT_VIEWPORTS.get(result.width);
    if (viewport === undefined || result.hash) {
      console.log(`report: skipped ${result.route} at ${String(result.width)} (not a report view)`);
      continue;
    }
    const target = join(
      report,
      "pages",
      `${viewport}-${result.theme}`,
      `${slug(result.route)}.png`,
    );
    if (result.failures.length > 0) {
      console.log(`report: kept ${target} (view failed)`);
    } else if (await exists(target)) {
      await copyFile(result.file, `${target}.tmp`);
      await rename(`${target}.tmp`, target);
      console.log(`report: updated ${target}`);
    } else {
      console.log(`report: skipped ${target} (no existing After image)`);
    }
  }
}

process.exitCode = failed.length > 0 ? 1 : 0;
