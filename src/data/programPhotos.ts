import type { ImageMetadata } from "astro";

import fllBuild from "@/assets/fll/mid-build.webp";
import driveTeam from "@/assets/frc/frc-driveteam.webp";
import students from "@/assets/sc2/students.webp";
import { type ProgramKey, programs } from "@/data/site";

export const programPhotos = {
  sc2: {
    image: students,
    alt: "South Central STEM Collective students at work in the Chambersburg workspace",
    caption: "Students in the workspace",
  },
  frc: {
    image: driveTeam,
    alt: `Team ${String(programs.frc.teamNumber)} ${programs.frc.teamName}'s drive team standing with their robot at competition`,
    caption: "Drive team and robot",
  },
  fll: {
    image: fllBuild,
    alt: "Two FIRST LEGO League students in light-blue team shirts building a LEGO robot at the edge of an ocean-themed game mat",
    caption: "Building a LEGO® robot at a tournament",
  },
} as const satisfies Record<ProgramKey, { image: ImageMetadata; alt: string; caption: string }>;
