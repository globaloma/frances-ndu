/**
 * Central site configuration.
 * Update brand details, contact info and WhatsApp number here only.
 * Every component reads from this file, so one change updates the whole site.
 */

export const siteConfig = {
	name: "Frances Ndu Consults",
	shortName: "Frances Ndu",
	monogram: "FN",
	tagline: "Empowering People. Transforming Lives. Building Wealth.",
	description:
		"Frances Ndu Consults is a multidisciplinary consulting and empowerment firm committed to advancing personal development, professional excellence, women's wellness, financial empowerment and sustainable wealth creation..",
	url: "https://francesndu.com",

	// Placeholder contact details. Replace with real values when available.
	contact: {
		// Digits only, international format, no plus sign or spaces.
		whatsappNumber: "2348000000000",
		email: "hello@francesndu.com",
		phoneDisplay: "+234 800 000 0000",
		location: "Abuja, Nigeria",
	},

	social: {
		instagram: "#",
		linkedin: "#",
		facebook: "#",
		youtube: "#",
	},
} as const;

export const whatsappDefaultMessage =
  "Hello Frances, I visited your website and would like to make an enquiry about your services and possibly book a consultation.";
