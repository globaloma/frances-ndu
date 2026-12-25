# Finishing the form emails (Resend)

The contact and newsletter forms save every submission to Supabase. Once the
Resend key is added, each new submission is also emailed to
francesnduconsults@gmail.com.

## Before you start

- [ ] `supabase/schema.sql` has been run in the Supabase SQL Editor.
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel.
- [ ] The client has created a Resend account with francesnduconsults@gmail.com
      and confirmed it. Resend may send a confirmation link or code to that
      inbox, so the client should be reachable when you log in.

## When you get the login

1. In Resend, create an API key with **Sending access**.
2. In Vercel, go to Settings > Environment Variables, add the key as
   `RESEND_API_KEY`, then redeploy.
3. Send a test from each form on the live site. Check Frances's inbox,
   including spam, and check that both rows appear in Supabase.

Never put real keys in this repository.

## Optional: verify the domain

The API key alone is enough for submissions to reach Frances's inbox. Verifying
the domain looks more professional and can help keep emails out of spam.

1. Add francesnduconsults.com in Resend, then add the DNS records it gives you wherever
   the domain's DNS is managed.
2. Once it is verified, add this in Vercel and redeploy:
   `RESEND_FROM` = `Frances Ndu Consults <website@francesnduconsults.com>`

Without `RESEND_FROM`, emails still come from Resend's default address.

## Until the Resend key is added

Submissions are saved but no email alerts are sent. Check the
`contact_submissions` and `newsletter_subscribers` tables in Supabase's Table
Editor. Submissions made before the key is added will not be emailed later.
