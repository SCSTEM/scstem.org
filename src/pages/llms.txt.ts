import type { APIRoute } from "astro";

import { getCollection } from "astro:content";

import { eventRoutes } from "@/data/events";
import { nav, type PagePath, programs, site } from "@/data/site";
import { getVisibleEvents } from "@/lib/events";
import { absoluteUrl } from "@/lib/links";
import { eligibility, FACT_KEYS, FACT_LABELS, nextSeason, programFacts } from "@/lib/programFacts";
import { wikiPath } from "@/lib/wiki";

interface Entry {
  readonly description: string;
  readonly href: PagePath;
  readonly title: string;
}

const section = (heading: string, entries: readonly Entry[]): string | undefined =>
  entries.length === 0
    ? undefined
    : [
        `## ${heading}`,
        "",
        ...entries.map(
          ({ title, href, description }) => `- [${title}](${absoluteUrl(href)}): ${description}`,
        ),
        "",
      ].join("\n");

/** Drops the word joiners and no-break spaces that keep times together on the page. */
const plain = (text: string): string =>
  text.replaceAll("\u2060", "").replaceAll("\u00a0", " ").replace(/\.$/u, "");

const factBlock = (): string =>
  [
    "## Program facts",
    "",
    ...(["fll", "frc"] as const).map(
      (key) =>
        `- ${programs[key].name}: ` +
        [
          ...FACT_KEYS.map((fact) => `${FACT_LABELS[fact]}: ${plain(programFacts[key][fact])}`),
          `Where: ${site.location.workspace}, ${site.location.region}`,
        ].join(". ") +
        ".",
    ),
    `- Cost: ${programs.sc2.cost}`,
    `- ${nextSeason}`,
    "- Recommended attendance is guidance, not a requirement. Team space and openings are not guaranteed; ask through the Get involved form.",
    "",
  ].join("\n");

const isoDay = (date: Date): string =>
  new Intl.DateTimeFormat("en-CA", { dateStyle: "short", timeZone: site.location.timeZone }).format(
    date,
  );

export const GET: APIRoute = async () => {
  const events = (await getVisibleEvents()).toSorted(
    (a, b) => a.data.start.getTime() - b.data.start.getTime(),
  );

  const wiki = (await getCollection("wiki")).toSorted((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description} We meet at ${site.location.workspace}, ${site.location.region}. ` +
      `Our community: ${site.location.areaServed}. ${site.legal}`,
    "",
    section("Programs", [
      {
        title: "Robotics programs",
        href: programs.sc2.href,
        description: "Explore both robotics programs and choose a fit for your age and interests.",
      },
      {
        title: programs.fll.name,
        href: programs.fll.href,
        description: `${eligibility.fll}. Small teams build LEGO robots and investigate real-world problems. ${nextSeason}`,
      },
      {
        title: programs.frc.name,
        href: programs.frc.href,
        description: `${programs.frc.teamName}, ${programs.frc.shortName} Team ${String(programs.frc.teamNumber)}, welcomes high-school students ages ${programs.frc.ages} to build full-size competition robots. The team has competed since ${String(programs.frc.since)}.`,
      },
      {
        title: "Season history",
        href: nav.robots.href,
        description: `Competition results and awards for every Biohazard season since ${String(programs.frc.since)}, with robot photos and design details where available.`,
      },
    ]),
    factBlock(),
    section("Get involved", [
      {
        title: nav.cta.label,
        href: nav.cta.href,
        description:
          "Ask about joining a team, arrange a visit, become a mentor or volunteer, or explore sponsorship. Every visit is scheduled in advance; a volunteer confirms a time and sends directions.",
      },
      {
        title: nav.about.label,
        href: nav.about.href,
        description:
          "Our mission, history, mentorship, and community involvement in south-central Pennsylvania.",
      },
      {
        title: nav.history.label,
        href: nav.history.href,
        description:
          "Our founding story and team photo archive, with the newest photographs first.",
      },
      {
        title: nav.calendar.label,
        href: nav.calendar.href,
        description:
          "Meetings, competitions, and outreach, combining the SC2 and Biohazard public calendars.",
      },
      {
        title: nav.frcCalendar.label,
        href: nav.frcCalendar.href,
        description:
          "Build sessions and competitions for Biohazard, from the team's public calendar.",
      },
    ]),
    section("Calendar data", [
      {
        title: "Combined calendar feed (JSON)",
        href: "/api/calendar/sc2",
        description:
          "Events from the SC2 and Biohazard public Google Calendars in the next 90 days, merged and tagged by `calendar` (`sc2` or `frc`). The Biohazard calendar is part of this feed, so its events also appear in the Biohazard feed. `start` and `end` are ISO 8601 instants; the calendars keep Eastern Time (America/New_York). If one source is unreachable the response lists it in `missing` and is incomplete; if none is reachable it returns status 502 with no events.",
      },
      {
        title: "Biohazard calendar feed (JSON)",
        href: "/api/calendar/frc",
        description:
          "Biohazard events in the next 90 days, with the same fields and Eastern Time convention, without the `calendar` tag. Status 502 means the feed was unreachable. A calendar listing is not an open invitation to drop in: schedule a visit through the Get involved form.",
      },
    ]),
    section("Support", [
      {
        title: nav.donate.label,
        href: nav.donate.href,
        description:
          "Ways to support our teams, from financial gifts to workshop equipment, with a wishlist of current needs.",
      },
      {
        title: nav.sponsors.label,
        href: nav.sponsors.href,
        description:
          "Meet the sponsors supporting hands-on learning and explore the sponsorship packet.",
      },
    ]),
    section(
      "Events",
      events.map((entry) => {
        const href = eventRoutes.get(entry.id);
        if (href === undefined) {
          throw new Error(`events/${entry.id} has no route in src/data/events.ts.`);
        }
        return {
          title: entry.data.title,
          href,
          description: `${isoDay(entry.data.start)} - ${entry.data.description}`,
        };
      }),
    ),
    section("Contact", [
      {
        title: nav.contact.label,
        href: nav.contact.href,
        description:
          "Message form for general questions and free robot demonstration requests (date, location, and audience), plus the workspace address and directions.",
      },
    ]),
    section(nav.wiki.label, [
      {
        title: nav.wiki.label,
        href: nav.wiki.href,
        description:
          "Workspace directions, Onshape setup, our equipment wishlist, and the sponsor packet.",
      },
      ...wiki.map((entry) => ({
        title: entry.data.title,
        href: wikiPath(entry.id),
        description: entry.data.description,
      })),
    ]),
    "## Also",
    "",
    `- [Sitemap](${absoluteUrl("/sitemap-index.xml")}): every indexable page on this site.`,
    "",
  ]
    // An omitted section would otherwise join as a stray blank line.
    .filter((part): part is string => part !== undefined)
    .join("\n");

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
