/**
 * Demonstration testimonials.
 * These are sample placeholders to show the layout. They are not real client
 * statements. Replace with authentic, approved testimonials before launch.
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I arrived thinking I needed another strategy. What I actually needed was a room where I could breathe and be honest. I left lighter, clearer and genuinely connected.",
    name: "Sample Member",
    role: "Private Circle, placeholder quote",
  },
  {
    quote:
      "The conversations here are different. No performance, no competition. Just capable women who want to see each other do well. It changed how I show up everywhere else.",
    name: "Sample Member",
    role: "Core Circle, placeholder quote",
  },
  {
    quote:
      "I came for the networking and stayed for the friendships. I have never felt so held while also growing this fast. It is a rare combination.",
    name: "Sample Member",
    role: "Elite Circle, placeholder quote",
  },
];
