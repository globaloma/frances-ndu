/**
 * Programme and event content.
 * Placeholder entries in the brand voice. Dates, locations and registration
 * details are intentionally left as placeholders. Replace when confirmed.
 */

export type ProgrammeStatus = "Featured" | "Upcoming" | "By invitation" | "Past";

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

export const programmes: Programme[] = [
  {
    slug: "the-reset-retreat",
    title: "The Reset Retreat",
    category: "Wellness and Reset",
    status: "Featured",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "A weekend away from the noise. Spa mornings, slow meals and quiet company, designed to help you return to yourself before you return to everything else.",
    featured: true,
  },
  {
    slug: "the-salon-evening",
    title: "The Salon Evening",
    category: "Networking and Growth",
    status: "Upcoming",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "An intimate gathering with a guest speaker, honest conversation and the kind of introductions that quietly change the shape of a year.",
  },
  {
    slug: "candlelight-and-craft",
    title: "Candlelight and Craft",
    category: "Creative and Social Bonding",
    status: "Upcoming",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "An evening of candle making, good wine and easy laughter. A reminder that connection is often built with your hands, not just your words.",
  },
  {
    slug: "the-long-table",
    title: "The Long Table",
    category: "Lifestyle and Leisure",
    status: "Upcoming",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "A curated fine dining experience where the menu is considered and the guest list even more so. Lifestyle and leisure, done properly.",
  },
  {
    slug: "founders-circle",
    title: "The Founders Circle",
    category: "Networking and Growth",
    status: "By invitation",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "A private room for women building something of their own. Collaboration over competition, with real business conversations and real follow through.",
  },
  {
    slug: "coastal-escape",
    title: "The Coastal Escape",
    category: "Travel and Retreats",
    status: "By invitation",
    date: "Dates to be announced",
    location: "Location to be confirmed",
    description:
      "An international getaway for a small group of members. Rest, beauty and the sort of friendships that outlast the trip itself.",
  },
];

export const pastHighlights: { title: string; caption: string }[] = [
  { title: "An afternoon of tea and tastings", caption: "Lifestyle and Leisure" },
  { title: "A morning of yoga and stillness", caption: "Wellness and Reset" },
  { title: "A book club that ran late into the night", caption: "Creative and Social Bonding" },
  { title: "A speaker evening on building wealth", caption: "Networking and Growth" },
];
