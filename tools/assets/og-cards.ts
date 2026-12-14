/** Generates the committed social card images; run by hand and commit the output. */
import { Resvg } from "@resvg/resvg-js";
import { readFile, writeFile } from "node:fs/promises";
import satori from "satori";
import sharp from "sharp";

import { nav, programs, site } from "../../src/data/site.ts";

const { width: WIDTH, height: HEIGHT } = site.ogImage;
const QUALITY = 82;

/** Mirrors the design tokens' palette and program accents. */
const color = {
  background: "#262626",
  foreground: "#fafafa",
  muted: "#d4d4d4",
  primary: "#facc15",
  frc: "#3ecf6e",
  fll: "#fb923c",
};

/** A static instance: Satori reads TTF/OTF/WOFF but no variable axis. */
const FONT_FILE = "tools/assets/fonts/Orbitron-Bold.ttf";
const FONT = "Orbitron";
const SYMBOL_FONT_FILE = "tools/assets/fonts/Inter-Registered.ttf";
const SYMBOL_FONT = "Inter";
const LOCKUP = "src/assets/brand/logo-white-full.svg";
const LOCKUP_WIDTH = 300;

/** Blends a height-fit photo's left edge into the card ground. */
const FEATHER = 160;
const PAD = 72;
const COLUMN = 760;

interface Card {
  out: string;
  photo: string;
  eyebrow: string;
  title: string;
  accent: string;
  /**
   * Scales the photo to the card's height against its right edge instead of cropping it to the
   * width, so a subject left of center still clears the scrim.
   */
  fitHeight?: boolean;
}

const cards: Card[] = [
  {
    out: `public${site.ogImage.path}`,
    photo: "src/assets/sc2/students.webp",
    eyebrow: site.location.areaServed,
    title: site.name.replace("Central ", "Central\n"),
    accent: color.primary,
  },
  {
    out: "src/assets/og/programs.jpg",
    photo: "src/assets/sc2/hands-on-1.webp",
    eyebrow: "Ages 9 to 18",
    title: "Our programs",
    accent: color.primary,
  },
  {
    out: "src/assets/og/frc.jpg",
    photo: "src/assets/frc/frc-driveteam.webp",
    eyebrow: `Team ${String(programs.frc.teamNumber)} ${programs.frc.teamName}`,
    title: programs.frc.name.replace("FIRST", "FIRST®"),
    accent: color.frc,
  },
  {
    out: "src/assets/og/fll.jpg",
    photo: "src/assets/fll/lego-robots.webp",
    eyebrow: `Ages ${programs.fll.ages.replace("–", " to ")}`,
    title: programs.fll.name.replace("FIRST", "FIRST®").replace("LEGO", "LEGO®"),
    accent: color.fll,
  },
  {
    out: "src/assets/og/sponsors.jpg",
    photo: "src/assets/sc2/parts-notes.webp",
    eyebrow: "Partners in hands-on learning",
    title: nav.sponsors.label,
    accent: color.primary,
  },
  {
    out: "src/assets/og/events.jpg",
    photo: "src/assets/events/morethanrobots.webp",
    eyebrow: "Meet the teams. Explore robotics.",
    title: "Events",
    accent: color.primary,
  },
  {
    out: "src/assets/og/get-involved.jpg",
    photo: "src/assets/sc2/hands-on-2.webp",
    eyebrow: "Join a team or volunteer",
    title: nav.cta.label,
    accent: color.primary,
    fitHeight: true,
  },
  {
    out: "src/assets/og/donate.jpg",
    photo: "src/assets/sc2/drill-bits.webp",
    eyebrow: "501(c)(3) nonprofit",
    title: nav.donate.label,
    accent: color.primary,
  },
];

/** Satori requires every container to declare `display: flex`. */
interface Style {
  position?: "absolute" | "relative";
  display?: "flex";
  flexDirection?: "column";
  justifyContent?: "center";
  top?: number;
  left?: number;
  bottom?: number;
  width?: number;
  height?: number;
  backgroundColor?: string;
  backgroundImage?: string;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: number;
  marginBottom?: number;
}

interface Element {
  type: "div" | "img";
  props: {
    style: Style;
    src?: string;
    width?: number;
    height?: number;
    children?: Element[] | string | undefined;
  };
}

const div = (style: Style, children?: Element[] | string): Element => ({
  type: "div",
  props: { style, children },
});

const img = (src: string, style: Style, width: number, height: number): Element => ({
  type: "img",
  props: { src, style, width, height },
});

const dataUri = (mime: string, data: Buffer): string =>
  `data:${mime};base64,${data.toString("base64")}`;

const rgba = (hex: string, alpha: number): string => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${String(r)}, ${String(g)}, ${String(b)}, ${String(alpha)})`;
};

const scrim = `linear-gradient(to right, ${rgba(color.background, 1)} 0%, ${rgba(color.background, 0.94)} 50%, ${rgba(color.background, 0.25)} 100%)`;

const [font, symbols] = await Promise.all([readFile(FONT_FILE), readFile(SYMBOL_FONT_FILE)]);

const lockupPng = await sharp(await readFile(LOCKUP))
  .resize({ width: LOCKUP_WIDTH })
  .png()
  .toBuffer({ resolveWithObject: true });
const lockup = img(
  dataUri("image/png", lockupPng.data),
  { position: "absolute", left: PAD, top: PAD - 10 },
  lockupPng.info.width,
  lockupPng.info.height,
);

const card = (spec: Card, photo: Buffer, photoWidth: number): Element => {
  const size = spec.title.length > 24 ? 58 : 72;
  return div(
    {
      position: "relative",
      display: "flex",
      width: WIDTH,
      height: HEIGHT,
      backgroundColor: color.background,
      fontFamily: `${FONT}, ${SYMBOL_FONT}`,
      fontWeight: 700,
    },
    [
      img(
        dataUri("image/jpeg", photo),
        { position: "absolute", left: WIDTH - photoWidth, top: 0 },
        photoWidth,
        HEIGHT,
      ),
      div({
        position: "absolute",
        display: "flex",
        left: WIDTH - photoWidth,
        top: 0,
        width: FEATHER,
        height: HEIGHT,
        backgroundImage: `linear-gradient(to right, ${rgba(color.background, 1)}, ${rgba(color.background, 0)})`,
      }),
      div({
        position: "absolute",
        display: "flex",
        left: 0,
        top: 0,
        width: WIDTH,
        height: HEIGHT,
        backgroundImage: scrim,
      }),
      div({
        position: "absolute",
        display: "flex",
        left: 0,
        top: 0,
        width: 10,
        height: HEIGHT,
        backgroundColor: spec.accent,
      }),
      lockup,
      div(
        {
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          left: PAD,
          top: 0,
          width: COLUMN,
          height: HEIGHT,
        },
        [
          div(
            {
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              color: spec.accent,
              marginBottom: 6,
            },
            spec.eyebrow.toUpperCase(),
          ),
          div(
            {
              display: "flex",
              flexDirection: "column",
              fontSize: size,
              lineHeight: 1.18,
              color: color.foreground,
            },
            spec.title.split("\n").map((line) => div({ display: "flex" }, line)),
          ),
        ],
      ),
      div(
        {
          position: "absolute",
          display: "flex",
          left: PAD,
          bottom: PAD - 12,
          fontSize: 20,
          color: color.muted,
        },
        new URL(site.url).host,
      ),
    ],
  );
};

for (const spec of cards) {
  const { width, height } = await sharp(spec.photo).metadata();
  const photoWidth = spec.fitHeight === true ? Math.round((HEIGHT * width) / height) : WIDTH;
  const photo = await sharp(spec.photo)
    .resize({ width: photoWidth, height: HEIGHT, fit: "cover", position: "attention" })
    .jpeg({ quality: 90 })
    .toBuffer();

  const svg = await satori(card(spec, photo, photoWidth), {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: FONT, data: font, weight: 700, style: "normal" },
      { name: SYMBOL_FONT, data: symbols, weight: 700, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: WIDTH } }).render().asPng();
  const image = await sharp(png).jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();

  await writeFile(spec.out, image);
  console.log(`${spec.out}  ${(image.length / 1024).toFixed(0)} kB`);
}
