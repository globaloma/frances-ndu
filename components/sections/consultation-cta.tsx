import { photos, type Photo as PhotoData } from "@/data/images";
import { Photo } from "@/components/ui/photo";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

/** Closing call to action, used at the end of most pages. */
export function ConsultationCTA({
  heading = "Ready to take your next step?",
  text = "Start with a private conversation. Tell us what you would like to work on and we will help you find the right place to begin.",
  message,
  photo = photos.conversation,
}: {
  heading?: string;
  text?: string;
  message?: string;
  photo?: PhotoData;
}) {
  return (
    <section className="grid bg-navy-light text-white lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
        <h2 className="title-lg">{heading}</h2>
        <p className="mt-6 max-w-lg text-lg">{text}</p>
        <WhatsAppButton size="lg" message={message} className="mt-9 self-start" />
      </div>
      <Photo
        photo={photo}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="min-h-80 lg:min-h-[34rem]"
      />
    </section>
  );
}
