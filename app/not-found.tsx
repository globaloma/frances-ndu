import { Button } from "@/components/ui/buttons";

export default function NotFound() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap flex min-h-[70vh] flex-col items-start justify-center py-20">
        <h1 className="title-xl max-w-3xl">We could not find that page.</h1>
        <p className="mt-6 max-w-md text-lg">
          It may have moved, or the link may be wrong. The homepage is a good place to
          start again.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/" size="lg">Go to the homepage</Button>
          <Button href="/contact" variant="outlineLight" size="lg">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
