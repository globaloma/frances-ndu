# Frances Ndu Consults

A premium website for Frances Ndu, a private wellness and lifestyle ecosystem for women. Built with Next.js, TypeScript and Tailwind CSS.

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
| All photos | `data/images.ts` |
| The logo | `public/images/logo`, plus `app/icon.png` and `app/apple-icon.png` for browser and phone icons |
| Social sharing image | `app/opengraph-image.jpg` |
| Service page content | `data/services.ts` |
| Programmes and events | `data/programmes.ts` |
| The five pillars | `data/pillars.ts` |
| Mission, vision, values, tiers | `data/brand.ts` |
| Client videos | `components/sections/video-section.tsx` |
| Navigation links | `data/navigation.ts` |

## Replacing the stock photos

Photos in `public/images/stock` are temporary stock images, listed with their
sources in `CREDITS.md` there. To use a real photo, add it to `public/images`
and update its `src` and `alt` in `data/images.ts`. Every page updates.

## Pages

- `/` Home
- `/about` About Frances
- `/services` Services overview
- `/services/[soft-skills-training | personal-development-financial-empowerment | womens-wellness]`
- `/programmes` Programmes and events
- `/contact` Contact
- `/privacy` Privacy policy. Update it if the forms or services behind them change.
- `/sitemap.xml` and `/robots.txt` for search engines, built from `data/navigation.ts`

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
- Do not run `npm run build` while `npm run dev` is running. They share the `.next`
  folder and the running site will lose its styles.
