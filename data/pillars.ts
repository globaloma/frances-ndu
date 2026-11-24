import type { IconName } from "./services";

/**
 * The five curated pillars of the Frances Ndu ecosystem.
 * Drawn from the brand prospectus. These shape the community experience.
 */

export type Pillar = {
  number: string;
  title: string;
  icon: IconName;
  description: string;
};

export const pillars: Pillar[] = [
  {
    number: "01",
    title: "Wellness and Reset",
    icon: "flower",
    description:
      "Spa experiences, yoga, pilates, meditation, mental wellness sessions and quiet retreat days to help you recharge.",
  },
  {
    number: "02",
    title: "Lifestyle and Leisure",
    icon: "crown",
    description:
      "Golfing, fine dining experiences, tea tastings and considered luxury outings for the woman who enjoys the finer things.",
  },
  {
    number: "03",
    title: "Creative and Social Bonding",
    icon: "sparkles",
    description:
      "Candle making, book clubs, art sessions and themed social evenings that turn acquaintances into real friendships.",
  },
  {
    number: "04",
    title: "Networking and Growth",
    icon: "users",
    description:
      "Business conversations, collaboration sessions, skill building workshops and intimate guest speaker evenings.",
  },
  {
    number: "05",
    title: "Travel and Retreats",
    icon: "compass",
    description:
      "Local and international trips, curated retreats and luxury getaways designed around rest and connection.",
  },
];
