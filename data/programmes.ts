/**
 * Programme and event content.
 * Add an event only after Frances confirms its title, description, date,
 * location and enquiry/registration details.
 */

export type ProgrammeStatus =
	| "Featured"
	| "Upcoming"
	| "By invitation"
	| "Past";

export type Programme = {
	slug: string;
	title: string;
	category: string;
	status: ProgrammeStatus;
	date: string;
	location: string;
	description: string;
	featured?: boolean;
};

export const programmes: Programme[] = [];

export const pastHighlights: { title: string; caption: string }[] = [];
