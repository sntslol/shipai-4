# Next.js App Template

A reusable, opinionated boilerplate for dashboard-first web apps. Clone it, run the bootstrap, and start building.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 + Geist font |
| UI | shadcn/ui (New York) + dashboard-01 + login-05 blocks |
| Auth | Better Auth (email OTP, passwordless) |
| Database | PostgreSQL (Supabase) + Drizzle ORM |
| Email | Resend + React Email |
| AI | Vercel AI SDK 6 (AI Gateway) |
| Workflows | Workflow DevKit (WDK) |
| Testing | Vitest + Playwright |

## Quick Start

```bash
# 1. Clone the template
pnpm dlx degit yourhandle/nextjs-app-template my-new-app
cd my-new-app

# 2. Install dependencies
pnpm install

# 3. Edit bootstrap.config.ts with your app details

# 4. Run the bootstrap script
pnpm bootstrap

# 5. Set up your environment
cp .env.example .env
# Fill in DATABASE_URL, BETTER_AUTH_SECRET, RESEND_API_KEY, AI_GATEWAY_API_KEY

# 6. Push the schema to your database
pnpm db:push

# 7. Start developing
pnpm dev
```

## Bootstrap Config

Edit `bootstrap.config.ts` before bootstrapping. This is the only file you touch:

```ts
const config: BootstrapConfig = {
  app: {
    name: "MyApp",
    description: "A short description",
    url: "https://app.myapp.com",
  },
  nav: {
    main: [
      { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
      { label: "Projects", href: "/projects", icon: "FolderKanban" },
    ],
    secondary: [
      { label: "Settings", href: "/settings", icon: "Settings" },
    ],
  },
  auth: { otp: { length: 6, expiresIn: 300 } },
  ai: { defaultModel: "anthropic/claude-sonnet-4-5" },
  theme: { defaultTheme: "system" },
};
```

Running `pnpm bootstrap` hydrates the template, generates nav/routes, then deletes itself.

## Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit + integration tests (Vitest) |
| `pnpm test:e2e` | E2E tests (Playwright) |
| `pnpm db:push` | Push schema to database |
| `pnpm db:studio` | Open Drizzle Studio |
| `pnpm db:generate` | Generate migrations |
| `pnpm email:dev` | Preview email templates (port 3001) |

## Project Structure

```
app/                          # Next.js App Router
├── (auth)/                   # Public auth routes (sign-in)
├── (dashboard)/              # Authenticated routes (sidebar shell)
├── api/                      # API routes (auth, chat, health, workflows)
├── error.tsx                 # Error boundary
├── not-found.tsx             # 404 page
└── layout.tsx                # Root layout (Geist, Providers, metadata)

components/                   # UI components
├── ui/                       # shadcn/ui primitives
├── app-sidebar.tsx           # Dashboard sidebar (from dashboard-01)
├── login-form.tsx            # Email OTP form (from login-05)
├── nav-user.tsx              # User dropdown (Better Auth)
├── shared/                   # Theme toggle, animated container
└── providers/                # Client providers (ThemeProvider)

data/                         # Data layer (schemas, types, constants, validators)
lib/                          # Core logic (db, auth, ai, email, services, utils)
emails/                       # React Email templates (OTP, welcome)
workflows/                    # WDK durable workflows
hooks/                        # React hooks (use-auth)
tests/                        # Vitest + Playwright tests
proxy.ts                      # Auth guard (Next.js 16 proxy)
```

## Environment Variables

See `.env.example` for all required variables:

- `DATABASE_URL` — PostgreSQL connection string (Supabase)
- `BETTER_AUTH_SECRET` — Min 32 chars (`openssl rand -base64 32`)
- `BETTER_AUTH_URL` / `NEXT_PUBLIC_BETTER_AUTH_URL` — App URL
- `RESEND_API_KEY` / `RESEND_FROM_EMAIL` — Email delivery
- `AI_GATEWAY_API_KEY` — Vercel AI Gateway

## Auth Flow

Passwordless email OTP. No sign-up page — users enter their email, receive a 6-digit code, and are auto-registered on first sign-in. In development, OTPs are logged to the terminal.

## License

MIT
