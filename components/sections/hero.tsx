import Image from "next/image";
import { photos } from "@/data/images";
import { Button } from "@/components/ui/buttons";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

/** Frances's portrait stands directly on a background matched to its backdrop. */
export function Hero() {
  return (
    <section className="hero-backdrop overflow-hidden">
      <div className="wrap grid lg:grid-cols-[1.08fr_1fr] lg:gap-6">
        <div className="self-center pb-8 pt-12 sm:pt-16 lg:py-20">
          <h1 className="title-xl">
            Helping women grow in confidence, leadership and life.
          </h1>
          <p className="mt-6 max-w-lg text-lg sm:text-xl">
            Leadership training, coaching and wellness with Frances Ndu, for women
            ready to take their next step.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton size="lg" />
            <Button href="/services" variant="outline" size="lg">
              Explore our services
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[40rem] self-end lg:-mr-6 lg:w-[calc(100%+1.5rem)]">
          <Image
            src={photos.frances.src}
            alt={photos.frances.alt}
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="portrait-blend object-cover"
          />
        </div>
      </div>
    </section>
  );
}
