export type NavLink = {
  label: string;
  href: string;
};

export const serviceLinks: NavLink[] = [
  { label: "Soft Skills Development", href: "/services/soft-skills" },
  { label: "Communication Skills", href: "/services/communication-skills" },
  { label: "Leadership Development", href: "/services/leadership" },
  { label: "Wellness Coaching", href: "/services/wellness-coaching" },
  { label: "Women's Empowerment", href: "/services/womens-empowerment" },
];

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Programmes", href: "/programmes" },
  { label: "Contact", href: "/contact" },
];
