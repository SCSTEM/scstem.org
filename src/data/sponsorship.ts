import type { SPONSOR_LEVELS } from "@/content.config";

type Level = (typeof SPONSOR_LEVELS)[number];

export const sponsorship = {
  fiscalYear: "July 1 to June 30",

  contributions: {
    Platinum: "$10,000+",
    Gold: "$5,000–$9,999",
    Silver: "$1,000–$4,999",
    Bronze: "$500–$999",
    Friend: "$100–$499",
  },

  footerLevels: ["Platinum", "Gold", "Silver"],

  tones: {
    Platinum: "platinum",
    Gold: "gold",
    Silver: "silver",
    Bronze: "bronze",
    // Friend sits outside the metals and has no tier color; `muted` is the neutral chip.
    Friend: "muted",
  },
} as const satisfies {
  fiscalYear: string;
  contributions: Record<Level, string>;
  footerLevels: readonly Level[];
  tones: Record<Level, string>;
};
