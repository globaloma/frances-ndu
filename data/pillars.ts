import type { IconName } from "./services";

/**
 * Key areas of focus for Frances Ndu Consults.
 * These reflect the brand's work in personal development,
 * financial empowerment, wellness and organisational growth.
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
		title: "Personal Development",
		icon: "compass",
		description:
			"Encouraging self-awareness, confidence and continuous growth through learning and practical personal development experiences.",
	},
	{
		number: "02",
		title: "Leadership and Communication",
		icon: "users",
		description:
			"Building leadership, public speaking, communication and interpersonal skills that support personal and professional growth.",
	},
	{
		number: "03",
		title: "Financial Empowerment",
		icon: "gem",
		description:
			"Helping women build financial awareness, explore wealth creation opportunities and learn about options such as real estate investment through relevant professional guidance.",
	},
	{
		number: "04",
		title: "Women's Wellness",
		icon: "flower",
		description:
			"Promoting healthier lifestyles through wellness activities, exercise, social experiences and opportunities to prioritise personal well-being.",
	},
	{
		number: "05",
		title: "Organisational Development",
		icon: "sparkles",
		description:
			"Supporting organisations with staff development and training that strengthen professional skills, workplace communication and leadership.",
	},
];
