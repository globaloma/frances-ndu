import type { Programme } from "@/data/programmes";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="flex h-full flex-col items-start bg-mist p-7 sm:p-8">
      <p className="font-semibold text-gold-dark">{programme.date}</p>
      <h3 className="title-md mt-2">{programme.title}</h3>
      <p className="mt-1 text-ink-soft">{programme.location}</p>
      <p className="mb-7 mt-4 flex-1">{programme.description}</p>
      <WhatsAppButton
        label="Ask about this event"
        message={`Hello Frances, I would like more information about ${programme.title}, including participation details and fees.`}
      />
    </article>
  );
}
