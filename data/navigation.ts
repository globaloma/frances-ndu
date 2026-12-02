export type NavLink = {
	label: string;
	href: string;
};

export const serviceLinks: NavLink[] = [
	{
		label: "Soft Skills Training",
		href: "/services/soft-skills-training",
	},
	{
		label: "Personal Development & Financial Empowerment",
		href: "/services/personal-development-financial-empowerment",
	},
	{
		label: "Women's Wellness",
		href: "/services/womens-wellness",
	},
];

export const primaryNav: NavLink[] = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Services", href: "/services" },
	{ label: "Programmes", href: "/programmes" },
	{ label: "Contact", href: "/contact" },
];
