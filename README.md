# Frances Ndu Consults

A premium website for Frances Ndu, a private wellness and lifestyle ecosystem for women. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm run start   # run the production build
```

## Where to change things

Everything is designed to be edited in one obvious place.

| What you want to change | File |
| --- | --- |
| WhatsApp number, email, location, social links | `lib/config.ts` |
| Default WhatsApp message | `lib/config.ts` |
| Colours, fonts, spacing tokens | `app/globals.css` (the `@theme` block) |
| The logo mark | `components/ui/logo.tsx` and `public/favicon.svg` |
| Service page content | `data/services.ts` |
| Programmes and events | `data/programmes.ts` |
| The five pillars | `data/pillars.ts` |
| Mission, vision, values, tiers | `data/brand.ts` |
| Testimonials (currently sample placeholders) | `data/testimonials.ts` |
| Navigation links | `data/navigation.ts` |

## Replacing image placeholders

Images are shown with the `ImagePlaceholder` component
(`components/ui/image-placeholder.tsx`). When real photography is ready, drop
the files into `public/images/` and swap each `ImagePlaceholder` for a
`next/image`. Every placeholder is labelled so you can see what belongs there.

## Pages

- `/` Home
- `/about` About Frances
- `/services` Services overview
- `/services/[soft-skills | communication-skills | leadership | wellness-coaching | womens-empowerment]`
- `/programmes` Programmes and events
- `/contact` Contact

## Forms setup

Submissions go to `app/api/contact` and `app/api/newsletter`, which save them to
Supabase and email them to the owner through Resend.

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Create a Resend account **using the owner's email** (the one in
   `lib/config.ts`) and create an API key. Without a verified domain, Resend
   only delivers to the address the account was registered with.
3. Copy `.env.example` to `.env.local` and fill it in. Add the same variables
   in Vercel, then redeploy.

If only one of the two services fails, the visitor still sees success and the
failure is logged with the prefix `[forms]` in the Vercel logs.

## Notes

- The contact and newsletter forms save to Supabase and email the site owner.
  See "Forms setup" above.
- All copy is placeholder material written in the brand voice. No biography,
  credentials or testimonials have been invented.
- The private brand source material lives in the `.brief` folder (ignored by git).
