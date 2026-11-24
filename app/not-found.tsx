import Link from "next/link";
import { Button } from "@/components/ui/buttons";
import { Monogram } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-navy-900 px-5 text-center text-ivory grain">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative">
        <Monogram className="mx-auto h-16 w-auto" tone="gold" />
        <p className="mt-8 eyebrow text-gold-300">Page not found</p>
        <h1 className="mt-5 font-serif text-5xl font-medium sm:text-6xl">
          This path is not part of the journey.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-ivory/70">
          The page you are looking for may have moved. Let us guide you back to
          familiar ground.
        </p>
        <div className="mt-9 flex justify-center">
          <Button href="/" variant="gold" withArrow>
            Return Home
          </Button>
        </div>
        <div className="mt-6">
          <Link href="/contact" className="text-sm text-gold-300 underline underline-offset-4">
            Or get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
