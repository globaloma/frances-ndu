import type { IconName } from "./services";

/**
 * Core brand content for Frances Ndu Consults.
 * Vision, mission, values and approach.
 */

export const vision =
	"To see women and organisations become more confident, capable and equipped to create meaningful growth, improve lives and make a lasting impact.";

export const mission =
	"To support women through practical learning, personal development, financial empowerment education and wellness experiences, while helping organisations develop the skills and confidence needed to grow.";

export type Value = {
	title: string;
	icon: IconName;
	description: string;
};

export const values: Value[] = [
	{
		title: "Excellence",
		icon: "sparkles",
		description:
			"Delivering quality training, services and experiences with care and professionalism.",
	},
	{
		title: "Integrity",
		icon: "compass",
		description:
			"Acting with honesty, transparency and accountability in every relationship.",
	},
	{
		title: "Empowerment",
		icon: "gem",
		description:
			"Sharing knowledge and building practical skills that help people make informed decisions and take meaningful steps forward.",
	},
	{
		title: "Growth",
		icon: "leaf",
		description:
			"Encouraging continuous learning, personal development and the confidence to embrace new opportunities.",
	},
	{
		title: "Collaboration",
		icon: "users",
		description:
			"Working with individuals, organisations and professionals to create valuable learning and development experiences.",
	},
	{
		title: "Impact",
		icon: "heart",
		description:
			"Focusing on meaningful improvements in people's lives, professional development and organisational growth.",
	},
];

export type Differentiator = {
	title: string;
	description: string;
};

export const differentiators: Differentiator[] = [
	{
		title: "Practical learning",
		description:
			"Learning experiences designed to help people build useful skills and apply what they learn in everyday life and work.",
	},
	{
		title: "Women-centred development",
		description:
			"Supporting women to build confidence, strengthen their abilities and explore opportunities for personal and financial growth.",
	},
	{
		title: "Personal and professional growth",
		description:
			"Bringing together personal development, communication, leadership and wellness to support growth in different areas of life.",
	},
	{
		title: "Informed financial empowerment",
		description:
			"Creating opportunities for women to learn about wealth creation and explore options such as real estate investment with access to relevant professional guidance.",
	},
];
