import type { IconName } from "./services";

/**
 * Core brand content drawn from the Frances Ndu prospectus.
 * Vision, mission, values, differentiators and membership tiers.
 */

export const vision =
  "To become the most sought after private wellness and lifestyle circle for women, where relaxation meets influence and connection leads to opportunity.";

export const mission =
  "To curate safe, confidential and high quality experiences that help women recharge mentally and emotionally, build meaningful relationships, access new social, business and financial opportunities, and live a more intentional and elevated lifestyle.";

export type Value = {
  title: string;
  icon: IconName;
  description: string;
};

export const values: Value[] = [
  {
    title: "Growth",
    icon: "sparkles",
    description:
      "We believe in women who choose depth over surface and keep becoming more of who they are.",
  },
  {
    title: "Confidence",
    icon: "gem",
    description:
      "We build the quiet, durable kind of confidence that does not need to announce itself.",
  },
  {
    title: "Leadership",
    icon: "compass",
    description:
      "We nurture women who lead with clarity, warmth and a steady sense of self.",
  },
  {
    title: "Wellbeing",
    icon: "leaf",
    description:
      "We protect rest and renewal as fiercely as ambition, because both matter.",
  },
];

export type Differentiator = {
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    title: "Curated experiences",
    description:
      "Every gathering is intentional and considered, never a random event on a calendar.",
  },
  {
    title: "Network power",
    description:
      "Genuine access to high value women who open doors you did not know existed.",
  },
  {
    title: "Emotional safety",
    description:
      "A confidential space built on trust, where you can finally let your guard down.",
  },
  {
    title: "Holistic integration",
    description:
      "Wellness, lifestyle and opportunity woven together into one considered whole.",
  },
];

export type Tier = {
  name: string;
  level: string;
  access: string;
  description: string;
  highlighted?: boolean;
};

export const tiers: Tier[] = [
  {
    name: "Core Circle",
    level: "Tier One",
    access: "Membership",
    description:
      "Access to monthly wellness and social events, foundational community access and curated group experiences.",
  },
  {
    name: "Private Circle",
    level: "Tier Two",
    access: "Premium",
    description:
      "Priority access to events, exclusive smaller gatherings, premium experiences and deeper networking and collaboration.",
    highlighted: true,
  },
  {
    name: "Elite Circle",
    level: "Tier Three",
    access: "Invitation only",
    description:
      "Private retreats and travel, high level networking rooms, a concierge style experience and direct access to opportunity.",
  },
];
