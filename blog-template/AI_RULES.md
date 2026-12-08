# AI rules for this project

These are the conventions for building features in this app. Build features with whatever standard libraries fit the job; there is no required list of packages.

## Stack

- Next.js (App Router) with TypeScript, React, and Tailwind CSS.
- UI primitives live in `src/components/ui` (shadcn/ui); icons come from `lucide-react`. Reuse these before adding another UI kit.
- Install packages with `bun add <package>` so `package.json` and `bun.lock` stay in sync.

## API layer: tRPC only

- All application API work goes through tRPC. Add server operations as routers/procedures in `src/server/api/routers`, register them in `src/server/api/root.ts`, and call them from client code through `src/lib/trpc.ts`.
- Use `protectedProcedure` (from `src/server/api/trpc.ts`) for anything that needs a signed-in user; `ctx.session` holds the session.
- Do not add REST endpoints under `src/app/api` for normal app features. Only add a route handler when an external protocol requires one, such as a third-party webhook or an OAuth redirect.

## Database: PostgreSQL via Prisma

- PostgreSQL is the database. Do not switch primary persistence to SQLite, MySQL, or another engine unless the user asks.
- The connection string comes from `DATABASE_URL`, which Krut already sets. Never hardcode a database URL.
- The schema is `prisma/schema.prisma` and migrations live in `prisma/migrations`. The generated client is in `src/generated/prisma`.
- Get the Prisma client with `getPrisma()` from `src/lib/krutai-server.ts` (in tRPC procedures: `await ctx.getPrisma()`). Do not create a second client or pool.

## Sign-in

- Sign-in is already built with `@krutai/auth` and needs no setup: Google sign-in uses a Krut-managed OAuth client, and email/password sign-up with email codes is also wired.
- Use it for all auth. Do not add another auth provider or library unless the user asks.
- Where things are:
  - `src/hooks/use-auth.ts`: session state and sign-in/sign-up/sign-out for client components.
  - `src/lib/krutai-server.ts`: server-side auth client (`getAuthClient`, `getGoogleAuthClient`) and database helpers.
  - `src/server/api/routers/auth.ts`: auth procedures (email sign-in, sign-up, sign-out, session).
  - `src/app/api/auth/google/start` and `src/app/api/auth/google/callback`: the Google OAuth routes.
  - `src/app/(auth)`: sign-in, sign-up, and forgot-password pages.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are optional. Set them only when the app should use its own Google OAuth client, and always set both. The redirect URI to register is `${APP_URL}/api/auth/google/callback`.
- `KRUTAI_API_KEY` and `KRUTAI_SERVER_URL` exist only for this sign-in. Do not use them for anything else, and do not add other `KRUTAI_API_KEY`-based services.

## Third-party services and API keys

- For features like AI, email, payments, file storage, or background jobs, pick a standard, well-maintained library or the provider's official SDK.
- The user brings their own API keys. Read every key from `process.env.NAME` in server code only (tRPC procedures, route handlers, server components).
- Never hardcode a key, never put one in client code or in a `NEXT_PUBLIC_*` variable, and never ask the user to paste a key into the chat.
- When a feature needs a key that is not set, the feature must fail gracefully with a clear message instead of crashing. Then tell the user the exact variable name(s) to add on the project's Secrets page (the link is in the message context as "Secrets page").
- Krut injects saved secrets into the environment. Do not write secret values into `.env*` files or source code.
- Krut sets `DATABASE_URL`, `NEXT_PUBLIC_BASE_PATH`, and the `KRUTAI_*` variables automatically. Never ask the user to set or change them.

## Security

- Validate all tRPC input with `zod`.
- Check the session (and ownership of the record) on the server before reading or changing user data. Never trust user IDs sent from the client.
- Keep secrets, tokens, and database access on the server.
