import type { IconName } from "./services";

/**
 * Core brand content drawn from the Frances Ndu prospectus.
 * Vision, mission, values, differentiators and membership tiers.
 */

export const vision =
	"To become a leading centre of excellence in consulting, human capital development, women's wellness and wealth creation, empowering individuals and organisations to achieve sustainable growth, financial independence and lasting impact.";
  
export const mission =
  "To deliver innovative consulting solutions, transformative learning experiences, holistic wellness programmes and strategic wealth creation opportunities that empower women, individuals, strengthen organisations and improve lives.";
  
export type Value = {
  title: string;
  icon: IconName;
  description: string;
};

export const values: Value[] = [
	{
		title: "Excellence",
		icon: "sparkles",
		description: "Maintaining high standards in every service and engagement.",
	},
	{
		title: "Integrity",
		icon: "compass",
		description:
			"Building relationships through transparency, accountability and trust.",
	},
	{
		title: "Empowerment",
		icon: "compass",
		description:
			"Equipping individuals with the knowledge, skills and opportunities to succeed.",
	},
	{
		title: "Innovation",
		icon: "leaf",
		description: "Embracing creative ideas and forward-thinking solutions.",
	},
	{
		title: "Collaboration",
		icon: "users",
		description: "Building meaningful partnerships that create shared value.",
	},
	{
		title: "Impact",
		icon: "heart",
		description:
			"Prioritising measurable outcomes and sustainable transformation.",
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
      "A confidential space built on trust, where you can finally let loose.",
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
