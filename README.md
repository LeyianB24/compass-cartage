# Compass Cartage Web Platform

A high-performance relocation and logistics web application for Compass Cartage based in Edmonton, Alberta.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Prisma 7 & Neon Postgres
- Resend Transactional Email
- Vercel Blob Storage

## Cloudflare Workers

This project uses OpenNext to run Next.js on Cloudflare Workers. The Worker
configuration is in `wrangler.jsonc`; use a Linux/WSL environment for the most
reliable OpenNext builds on Windows.

```bash
npm run preview
npm run deploy
```

Run `npx wrangler login` before deploying. Configure these Worker secrets in
Cloudflare before serving production traffic:

- `DATABASE_URL` — Neon pooled connection string
- `ADMIN_PASSWORD` — admin login password
- `RESEND_API_KEY` — Resend API key
- `BLOB_READ_WRITE_TOKEN` — Vercel Blob token used for quote photo uploads

Set `NEXT_PUBLIC_SITE_URL` to the canonical site URL as a Cloudflare build
variable. `SENDER_EMAIL` and `CONTACT_EMAIL` are optional; the application has
defaults for both. `DIRECT_URL` is only used for database migration tooling and
is not required by the deployed Worker.

For local Worker preview, copy `.dev.vars.example` to `.dev.vars` and add the
same runtime secrets there. Do not commit `.dev.vars`.

The root-domain and `www` custom domains are attached in Cloudflare after the
Worker is deployed and the zone is active. DNS nameserver changes at Wix are a
separate account operation and are not performed by this project configuration.

---

Built by [Bezalel Technologies](https://bezalel-tech.com/)
