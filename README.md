# Kundu.tech

Independent engineering and technology website for Kundu.tech.

## Architecture

- This repository is separate from `KaranJoyKundu/kundu-electronics`.
- The Vercel project is intended to be `kundu-tech`.
- The Kundu.tech engineering homepage, Projects, Lab, About, Contact and Journal are served by this application.
- `/shop/` is a first-party Kundu Electronics business landing page on Kundu.tech. It is not a redirect.
- Catalogue, account, cart, order and admin service routes are intended to remain on the existing Kundu Electronics deployment through same-domain rewrites. Verify all route and asset behavior before production domain cutover.
- No Supabase credentials, payment secrets, supplier prices or private commerce data belong in this repository.

## Stack

Next.js App Router, React, TypeScript and custom CSS.

## Local development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Domain safety

Do not attach `kundu.tech` or `www.kundu.tech` to this project until the owner explicitly approves the production cutover. The existing `kundu-electronics` project and repository must remain intact.
