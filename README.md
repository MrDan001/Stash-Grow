# Stash & Grow Savings Club

A standalone savings-club web platform built with Next.js, TypeScript, and Supabase.

## Development status

The initial application scaffold and public/member/admin experience are being developed. Financial collection, payout execution, and live plan enrolment remain disabled until the club's operating model, disclosures, regulatory position, and payment-provider arrangements have been reviewed.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable key.
3. Run `npm run dev`.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)

Never expose a Supabase service-role key in browser code.
