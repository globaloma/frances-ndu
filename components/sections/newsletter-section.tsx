import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="title-lg">Stay in touch</h2>
          <p className="mt-4 max-w-md text-lg">
            Occasional notes on upcoming programmes, wellness and personal growth.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
