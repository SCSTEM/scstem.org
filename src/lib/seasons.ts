import { type CollectionEntry, getCollection } from "astro:content";

import { programs } from "@/data/site";

type Season = CollectionEntry<"frcRobots">;

export const getSeasons = async (): Promise<Season[]> =>
  (await getCollection("frcRobots")).toSorted((a, b) => b.data.year - a.data.year);

/** Counted from the founding year, not from the entries: one robot can span two seasons. */
export const seasonCount = (seasons: readonly Season[]): number =>
  (seasons[0]?.data.year ?? programs.frc.since) - programs.frc.since + 1;

/** Regional winner and finalist titles count as awards because FIRST presents them as such. */
export const awardCount = (seasons: readonly Season[]): number =>
  seasons.reduce((total, season) => total + (season.data.awards?.length ?? 0), 0);

export const championshipSeasons = (seasons: readonly Season[]): Season[] =>
  seasons
    .filter((season) => season.data.events?.some((event) => event.startsWith("FIRST Championship")))
    .toReversed();

const CHAMPIONSHIP = "FIRST Championship";

interface SeasonEvent {
  name: string;
  /** The team's finish there; empty when unrecorded. */
  finish: string;
}

/** Splits an `events` entry at its " — " into the event and the team's finish. */
export const eventParts = (event: string): SeasonEvent => {
  const [name = event, finish = ""] = event.split(" — ");
  return { name, finish };
};

/** A two-season label ("2020-2021") shortens to "2020–21"; any other label passes through. */
export const shortSeasonLabel = (label: string): string =>
  label.replace(/^(\d{4})\s*[-–]\s*\d{2}(\d{2})$/u, "$1–$2");

const splitAtLastComma = (text: string): { head: string; tail: string } => {
  const at = text.lastIndexOf(", ");
  return at < 0 ? { head: text, tail: "" } : { head: text.slice(0, at), tail: text.slice(at + 2) };
};

interface Honor {
  championship: boolean;
  /** What was won or reached. */
  honor: string;
  /** Where it happened; empty when the source names no event. */
  event: string;
}

/** The season history's fragment for a season, named by its sort year ("season-2021" for 2020–21). */
export const seasonAnchor = (year: number): string => `season-${String(year)}`;

export interface LedgerSeason {
  label: string;
  year: number;
  honors: Honor[];
}

/** Seasons with a championship berth or an award, oldest first. */
export const honorLedger = (seasons: readonly Season[]): LedgerSeason[] =>
  seasons
    .filter(
      ({ data }) =>
        (data.awards?.length ?? 0) > 0 ||
        data.events?.some((event) => event.startsWith(CHAMPIONSHIP)),
    )
    .toReversed()
    .map(({ data }) => ({
      label: shortSeasonLabel(data.yearLabel ?? String(data.year)),
      year: data.year,
      honors: [
        ...(data.events ?? [])
          .filter((event) => event.startsWith(CHAMPIONSHIP))
          .map((event) => eventParts(event).name)
          .map((event) => ({
            championship: true,
            honor: `Qualified for the ${CHAMPIONSHIP}`,
            event: event.slice(CHAMPIONSHIP.length).replace(/^,\s*/u, ""),
          })),
        ...(data.awards ?? []).map((award) => {
          const { head, tail } = splitAtLastComma(award);
          return { championship: false, honor: head, event: tail };
        }),
      ],
    }));
