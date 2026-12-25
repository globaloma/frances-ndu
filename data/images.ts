/**
 * Every photo used on the site, in one place.
 * Files in /images/stock are temporary stock photos. To swap one for a real
 * photo, add the file to public/images and change `src` and `alt` here.
 */

export type Photo = { src: string; alt: string; position?: string };

const stock = "/images/stock";

export const photos = {
	frances: {
		src: "/images/frances-ndu.jpeg",
		alt: "Frances Ndu, founder of Frances Ndu Consults",
	},
	presenting: {
		src: "/images/frances-speaking-at-Woodi.jpg",
		alt: "A woman speaking to a group during a workshop",
	},
	laptop: {
		src: `${stock}/laptop.jpg`,
		alt: "A woman in a red top working on her laptop",
		position: "70% 50%",
	},
	friends: {
		src: `${stock}/friends.jpg`,
		alt: "Three women laughing together outdoors",
	},
	team: {
		src: `${stock}/team.jpg`,
		alt: "A team in discussion around a meeting table",
	},
	conversation: {
		src: "/images/frances-teaching.jpg",
		alt: "Frances Ndu speaking at Defence Space Administration Officers Wives Association (DSAOWA) on international women's day celebration",
	},
	gathering: {
		src: `${stock}/gathering.jpg`,
		alt: "Four women smiling together against an orange wall",
	},
	golf: {
		src: `${stock}/golf.jpg`,
		alt: "A golfer on an open course",
		position: "60% 50%",
	},
	audience: {
		src: `${stock}/audience.jpg`,
		alt: "Women listening in an auditorium",
	},
	professional: {
		src: `${stock}/professional.jpg`,
		alt: "A professional woman at her desk",
	},
	portrait: {
		src: `${stock}/portrait.jpg`,
		alt: "A woman smiling outdoors",
	},
} satisfies Record<string, Photo>;

/** The two photos used for each service, by service slug. */
export const servicePhotos: Record<string, { main: Photo; second: Photo }> = {
	"soft-skills-training": { main: photos.presenting, second: photos.audience },
	"personal-development-financial-empowerment": {
		main: photos.laptop,
		second: photos.professional,
	},
	"womens-wellness": { main: photos.friends, second: photos.golf },
};
