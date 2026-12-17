# Nyvian website

One page Next.js (App Router, TypeScript) build of the redesigned nyvian.com.

## Run it

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Where things live

- `lib/content.ts`: all copy, links, services, posts. Edit text here.
- `app/globals.css`: the whole design (tokens at the top).
- `components/`: Header, Hero, Services, About, Blogs, Contact, Footer, plus the effects
  (`CursorFx` trail and sparks, `TiltCard`, `BookButton`, `Objects` 3D shapes, `Brand` logo).
- `app/api/contact/route.ts`: contact form endpoint.

## Contact form

Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY`: from resend.com
- `CONTACT_FROM`: a sender on a domain you verified in Resend, e.g. `Nyvian <hello@nyvian.com>`
- `CONTACT_TO`: where enquiries go (default contact@nyvian.com)
- `NEXT_PUBLIC_SITE_URL`: https://nyvian.com

Without a key the form falls back to a ready to send email draft, so nothing is lost.
The endpoint validates input, has a hidden honeypot field, and limits to 5 messages per 10 minutes per IP
(in memory, per server instance; swap for Upstash or Redis if you run several instances).

## Deploy

Vercel: import the repo, add the env vars, deploy. Any Node host works with `npm run build && npm start`.

## Not included yet

Privacy, terms and cookie pages, testimonials and the FAQ from the old site, and blog posts themselves
(cards link to the existing WordPress posts).
