import { SectionHeading } from "@/components/ui/section-heading";

const videos = [
  { src: "/videos/frances-udu-testimonial1.mp4", poster: "/videos/frances-udu-testimonial1.jpg", label: "First client video testimonial" },
  { src: "/videos/frances-udu-testimonial-2.mp4", poster: "/videos/frances-udu-testimonial-2.jpg", label: "Second client video testimonial" },
];

/** Real client videos. They only download when a visitor presses play. */
export function VideoSection() {
  return (
    <section className="bg-mist-light py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          title="Hear from those we have worked with"
          lead="Clients share their experiences at our Wealth Creation Hub event, held at Top Golf Club, Abuja, and how our support helped them get started in real estate."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {videos.map((video) => (
            <video
              key={video.src}
              controls
              playsInline
              preload="none"
              poster={video.poster}
              aria-label={video.label}
              className="aspect-video w-full bg-ink object-contain"
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          ))}
        </div>
      </div>
    </section>
  );
}
