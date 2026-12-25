import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What personal information Frances Ndu Consults collects through this website, how it is used and the choices you have.",
};

const heading = "title-md mt-12";
const list = "mt-3 list-disc space-y-2 pl-6";

export default function PrivacyPage() {
  const { email, location } = siteConfig.contact;
  const emailLink = (
    <a href={`mailto:${email}`} className="break-words font-semibold underline underline-offset-4">
      {email}
    </a>
  );

  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-16 sm:py-24">
          <h1 className="title-xl">Privacy policy</h1>
          <p className="mt-6 max-w-xl text-lg">
            What we collect when you use this website, why we collect it and the choices
            you have.
          </p>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <div className="max-w-3xl text-lg">
          <p>
            This website is run by {siteConfig.name}, based in {location}. In this policy,
            &ldquo;we&rdquo; means {siteConfig.name}. For any question about your personal
            information, email {emailLink}.
          </p>
          <p className="mt-4 text-ink-soft">Last updated: 25 December 2026</p>

          <h2 className={heading}>What we collect</h2>
          <ul className={list}>
            <li>
              <strong>Enquiry form:</strong> your name, email address, area of interest and
              message, and your phone number if you choose to give it.
            </li>
            <li>
              <strong>Newsletter form:</strong> your email address.
            </li>
            <li>
              <strong>WhatsApp:</strong> if you message us there, we receive your number and
              what you send. WhatsApp&apos;s own privacy policy also applies.
            </li>
            <li>
              <strong>Technical information:</strong> the companies that host this website may
              record details such as your IP address and browser to keep it running and secure.
            </li>
          </ul>
          <p className="mt-4">
            Please do not send sensitive details, such as medical or bank information,
            through the forms.
          </p>

          <h2 className={heading}>How we use it</h2>
          <ul className={list}>
            <li>To reply to your enquiry and arrange any service you ask for.</li>
            <li>To send you our newsletter, if you signed up for it.</li>
            <li>To keep the website secure and prevent spam.</li>
          </ul>
          <p className="mt-4">
            We use your details because you have asked us to contact you or agreed to hear
            from us. We do not sell your personal information.
          </p>

          <h2 className={heading}>Who handles it for us</h2>
          <p className="mt-3">We use these companies to run the website and our messages:</p>
          <ul className={list}>
            <li>Vercel, which hosts the website.</li>
            <li>Supabase, which stores what you send through the forms.</li>
            <li>Resend and Google, which deliver form messages to our inbox.</li>
          </ul>
          <p className="mt-4">
            They may process information outside Nigeria. We may also share information if
            the law requires it.
          </p>

          <h2 className={heading}>Cookies</h2>
          <p className="mt-3">
            This website does not use advertising or analytics cookies.
          </p>

          <h2 className={heading}>How long we keep it</h2>
          <p className="mt-3">
            We keep enquiries for as long as we need them to respond and provide our services,
            and newsletter addresses until you ask us to remove you.
          </p>

          <h2 className={heading}>Your choices and rights</h2>
          <p className="mt-3">
            Under the Nigeria Data Protection Act 2023, you can ask us for a copy of your
            personal information, ask us to correct or delete it, object to how we use it, or
            withdraw your consent. To do any of this, or to leave the newsletter, email{" "}
            {emailLink}.
          </p>
          <p className="mt-4">
            If you are not happy with how we respond, you can complain to the Nigeria Data
            Protection Commission.
          </p>

          <h2 className={heading}>Changes to this policy</h2>
          <p className="mt-3">
            If we change this policy, we will update this page and the date above.
          </p>
        </div>
      </section>
    </>
  );
}
