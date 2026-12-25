/**
 * Central site configuration.
 * Update brand details, contact info and WhatsApp number here only.
 * Every component reads from this file, so one change updates the whole site.
 */

export const siteConfig = {
	name: "Frances Ndu Consults",
	shortName: "Frances Ndu",
	monogram: "FN",
	tagline: "Empowering Women. Developing People. Transforming Lives.",
	description:
		"Frances Ndu Consults supports women through personal development, financial empowerment and wellness, while helping individuals and organisations build confidence, strengthen professional skills and achieve meaningful growth.",
	url: "https://www.francesnduconsults.com",

	contact: {
		// Digits only, international format, no plus sign or spaces.
		whatsappNumber: "2347080815918",
		email: "francesnduconsults@gmail.com",
		phoneDisplay: "+234 708 0815 918",
		location: "Abuja, Nigeria",
	},

	social: {
		instagram:
			"https://www.instagram.com/todayshappywoman?bqrl=MWZuaHRieHU0MnVsdQ==",
		linkedin: "#",
		facebook: "https://www.facebook.com/share/1EPFkivSpm/?mibextid=wwXIfr",
		youtube: "#",
	},
} as const;

export const whatsappDefaultMessage =
	"Hello Frances, I visited your website and would like to learn more about your services.";
