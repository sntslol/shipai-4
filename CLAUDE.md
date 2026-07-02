@AGENTS.md

# Project: Next.js Dashboard Template

Dashboard-first Next.js 16.2 boilerplate with a bootstrap hydration system. Users clone, edit `bootstrap.config.ts`, run `pnpm bootstrap`, and get a working app.

## Key Architecture

- **`proxy.ts`** — Auth guard (Next.js 16 replaces middleware.ts). Node.js runtime, not Edge.
- **`data/`** — Single source of truth for schemas, types, constants, validators. Nothing in `lib/` or `components/` defines types.
- **`lib/`** — Core logic. DB, auth, AI, email, services, utils. All lazy-initialized (Proxy pattern) so `next build` works without env vars.
- **`emails/`** — React Email templates rendered server-side, sent via Resend.
- **`components/`** — shadcn/ui uses **Base UI** (not Radix). Use `render=` prop instead of `asChild` for Base UI components. Drawer/Dialog (vaul) still uses `asChild`.
- **`workflows/`** — WDK durable workflows. Import `start` from `workflow/api`, not `workflow`.

## Conventions

- **File naming**: kebab-case. Dot notation for typed files (`user.service.ts`).
- **Auth**: Better Auth with `emailOTP` plugin. Drizzle adapter requires explicit schema mapping (plural table names → singular model names).
- **AI**: Vercel AI Gateway — `import { gateway } from "ai"`. Models use `provider/model` format.
- **Email**: Resend SDK returns `{ data, error }` — never throws. Always check `error`. Use idempotency keys.
- **Env vars**: All access goes through `lib/utils/env.ts` (lazy Proxy). Never use `process.env` directly in app code.

## Bootstrap Placeholders

Template uses valid TypeScript defaults that the bootstrap script replaces:
- `"__APP_NAME__"`, `"__APP_DESCRIPTION__"`, `"__APP_URL__"`, `"__DEFAULT_THEME__"` — string placeholders
- `otpLength: 6`, `expiresIn: 300`, `OTP_LENGTH = 6` — numeric defaults
- `gateway("anthropic/claude-sonnet-4-5")` — AI model string

## Commands

```
pnpm dev          # Dev server (Turbopack default)
pnpm build        # Production build
pnpm test         # Vitest (unit + integration)
pnpm test:e2e     # Playwright E2E
pnpm lint         # ESLint (not `next lint` — removed in v16)
pnpm db:push      # Push schema to database
pnpm email:dev    # React Email preview (port 3001)
pnpm bootstrap    # Hydrate template (one-time, deletes itself)
```

## Testing

- OTPs are logged to terminal in development.
- `/api/test/otp` endpoint exists for E2E tests — requires `x-test-secret` header. Dev/test only.
- `lib/auth/otp-store.ts` — in-memory OTP store for test infrastructure.
