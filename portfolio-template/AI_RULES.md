# AI rules for this project

These are the conventions for building features in this app. Build features with whatever standard libraries fit the job; there is no required list of packages.

## Stack

- Next.js (App Router) with TypeScript, React, and Tailwind CSS.
- UI primitives live in `src/components/ui` (shadcn/ui); icons come from `lucide-react`. Reuse these before adding another UI kit.
- Page sections live in `src/components` and the portfolio content lives in `src/lib/portfolio.ts`.
- Install packages with `bun add <package>` so `package.json` and `bun.lock` stay in sync.

## What this template does not include

- This is a portfolio site with no sign-in, database, or API layer. Add them only when the user asks for a feature that needs them.
- Database: use PostgreSQL. The connection string comes from `DATABASE_URL`, which Krut already sets. Use Prisma, and never hardcode a database URL.
- Sign-in: if the user asks for accounts or sign-in, use `@krutai/auth` (Krut-managed Google sign-in; `KRUTAI_API_KEY` and `KRUTAI_SERVER_URL` are already set). Do not add another auth provider unless the user asks. Use those two variables only for sign-in, and do not add other `KRUTAI_API_KEY`-based services.
- Server work (contact forms, saving data): keep it in server code (Server Actions, server components, or route handlers), never in client components.

## Third-party services and API keys

- For features like AI, email, payments, file storage, or background jobs, pick a standard, well-maintained library or the provider's official SDK.
- The user brings their own API keys. Read every key from `process.env.NAME` in server code only.
- Never hardcode a key, never put one in client code or in a `NEXT_PUBLIC_*` variable, and never ask the user to paste a key into the chat.
- When a feature needs a key that is not set, the feature must fail gracefully with a clear message instead of crashing. Then tell the user the exact variable name(s) to add on the project's Secrets page (the link is in the message context as "Secrets page").
- Krut injects saved secrets into the environment. Do not write secret values into `.env*` files or source code.
- Krut sets `DATABASE_URL`, `NEXT_PUBLIC_BASE_PATH`, and the `KRUTAI_*` variables automatically. Never ask the user to set or change them.

## Security

- Validate all form and request input on the server (for example with `zod`).
- Keep secrets, tokens, and database access on the server.
