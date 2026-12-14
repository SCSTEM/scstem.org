import { programs, type ProgramTheme } from "@/data/site";

export const FACT_KEYS = [
  "ages",
  "team",
  "season",
  "schedule",
  "commitment",
  "robot",
  "joining",
  "equipment",
  "visit",
] as const;

export type FactKey = (typeof FACT_KEYS)[number];

export const FACT_LABELS = {
  ages: "Eligibility",
  team: "Team size",
  season: "Season",
  schedule: "Schedule",
  commitment: "Commitment",
  robot: "Robot",
  joining: "Joining",
  equipment: "Equipment",
  visit: "First visit",
} as const satisfies Record<FactKey, string>;

const { fll, frc } = programs;

export const eligibility = {
  fll: `Ages ${fll.ages} for ${fll.agesSeason}`,
  frc: `Ages ${frc.ages}, high school`,
} as const satisfies Record<ProgramTheme, string>;

export const nextSeason = `For ${fll.nextSeason.label}, we plan to offer FIRST’s new robotics program for grades ${fll.nextSeason.grades}, separate from FIRST LEGO League.`;

export const programFacts = {
  fll: {
    ages: eligibility.fll,
    team: `${String(fll.teams)} teams of ${fll.teamSize.range} students, ${String(fll.teamSize.max)} at most`,
    season: fll.season,
    schedule: fll.meets,
    commitment: fll.commitment,
    robot: fll.robot,
    joining: fll.joining,
    equipment: fll.equipment,
    visit: fll.firstVisit,
  },
  frc: {
    ages: eligibility.frc,
    team: `A roster of ${frc.students} students is typical`,
    season: frc.season,
    schedule: `${frc.meets}. ${frc.hours}`,
    commitment: frc.commitment,
    robot: frc.robot,
    joining: frc.joining,
    equipment: frc.equipment,
    visit: frc.firstVisit,
  },
} as const satisfies Record<ProgramTheme, Record<FactKey, string>>;

/** The facts a family checks first, in the order a program page summarizes them. */
export const SUMMARY_FACTS = ["ages", "season", "schedule"] as const satisfies readonly FactKey[];
