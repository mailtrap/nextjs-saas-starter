# AGENTS.md — nextjs-saas-starter

## Purpose

Open-source Next.js SaaS **scaffold** (not a product). Mailtrap is the email layer. Audience: learners and indie hackers.

## Stack

Next.js 16 App Router · Server Actions · TypeScript strict · Supabase · Drizzle · Stripe · Mailtrap · Tailwind · shadcn/ui

## Conventions

- **Mutations** → `src/actions/` (Server Actions)
- **Reads in RSC** → query Drizzle in page components
- **Webhooks** → `src/app/api/webhooks/`
- **New product code** → `src/features/<name>/`

## Adding a transactional email

1. Create hosted Handlebars template in [Mailtrap](https://mailtrap.io/email-templates)
2. Add UUID to `.env` and `EmailTemplateKey` in `src/config/emails.ts`
3. Call `sendEmail({ templateKey, to, variables, idempotencyKey, userId })` from the triggering action or webhook handler

## Mailtrap

- Local dev: `MAILTRAP_SANDBOX=true` + `MAILTRAP_TEST_INBOX_ID` → `sendEmail()` uses Email Testing API
- Production: unset sandbox flag → real Sending API delivery
- Local webhook testing: `pnpm webhook:test:mailtrap` (no ngrok)

## Mailtrap MCP

Configured in `.mcp.json`. Tools: send email, list/create templates, sandbox messages.

## Local dev

- `pnpm db:setup` — Docker Supabase (Auth + Postgres only), migrations, `.env.local` Supabase vars
- `NEXT_PUBLIC_APP_URL` in `.env.local` drives dev port (`pnpm dev`), Supabase auth redirects, and the Send Email Hook URI (`pnpm sync:env`)
- Migrations: `supabase/migrations/` only; `pnpm db:reset` to re-apply
- Stripe webhooks: `stripe listen --forward-to localhost:PORT/api/webhooks/stripe`

## Do not

- Add job queues unless the brief changes
- Replace hosted templates with React Email
- Build production-grade RBAC — use `ADMIN_EMAILS` for admin routes

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
