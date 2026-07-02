# Next.js App Template

A reusable, opinionated boilerplate for dashboard-first web apps. Clone it, run the bootstrap, and start building.

> **Two ways to use this template:**
>
> 1. **`degit` (recommended)** — `pnpm dlx degit yourhandle/nextjs-app-template my-new-app`
> 2. **GitHub template** — click "Use this template" on GitHub
>
> Then run `pnpm bootstrap` to hydrate the project with your app-specific config.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2 (App Router, no `src/` dir, Turbopack default) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 (CSS-first config) + Geist font |
| UI Components | shadcn/ui (New York style) |
| UI Blocks | `login-05` (email OTP) + `dashboard-01` (sidebar shell) |
| Icons | Lucide React |
| Animations | Motion (formerly Framer Motion) — `motion/react` |
| Database | PostgreSQL (Neon or Supabase) |
| ORM | Drizzle ORM + drizzle-kit |
| Validation | Zod |
| Auth | Better Auth (email OTP — passwordless, no sign-up page) |
| Email | Resend (`resend` SDK) + React Email (`@react-email/components`) |
| React | React 19.2 (View Transitions, `useEffectEvent`, `<Activity>`) |
| AI | Vercel AI SDK 6 (`ai`) + AI Gateway (`AI_GATEWAY_API_KEY`) |
| Workflows | Workflow DevKit (WDK) |
| Unit / Integration Tests | Vitest |
| E2E Tests | Playwright |
| Linting | ESLint 9 (flat config — `next lint` removed in v16) |
| Node.js | 20.9.0+ (v18 dropped in Next.js 16) |
| Package Manager | pnpm |

---

## Quick Start

```bash
# 1. Clone the template
pnpm dlx degit yourhandle/nextjs-app-template my-new-app
cd my-new-app

# 2. Install dependencies
pnpm install

# 3. Edit bootstrap.config.ts with your app details (see below)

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

---

## 1. Bootstrap Config — `bootstrap.config.ts`

This is the **only file you edit** before bootstrapping a new project. Everything that changes per project lives here. The bootstrap script reads this file and hydrates the template.

```ts
import type { BootstrapConfig } from "./scripts/bootstrap";

const config: BootstrapConfig = {
  // ── App Identity ──────────────────────────────────────────────
  app: {
    name: "MyApp",                       // Appears in sidebar, <title>, metadata
    description: "A short description",  // Used in metadata and README
    url: "https://app.myapp.com",        // Production URL (BETTER_AUTH_URL in prod)
  },

  // ── Navigation ────────────────────────────────────────────────
  // Defines the sidebar nav items. Each item maps to a route.
  // Icons are Lucide icon component names (e.g. "LayoutDashboard", "Settings").
  nav: {
    main: [
      { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
      { label: "Projects", href: "/projects", icon: "FolderKanban" },
      { label: "Analytics", href: "/analytics", icon: "BarChart3" },
    ],
    secondary: [
      { label: "Settings", href: "/settings", icon: "Settings" },
    ],
  },

  // ── Auth ───────────────────────────────────────────────────────
  auth: {
    otp: {
      length: 6,              // OTP digit count
      expiresIn: 300,         // Seconds before OTP expires (5 min)
    },
  },

  // ── AI ─────────────────────────────────────────────────────────
  ai: {
    defaultModel: "anthropic/claude-sonnet-4-5",  // AI Gateway model string (provider/model)
  },

  // ── Theme ──────────────────────────────────────────────────────
  theme: {
    defaultTheme: "system",    // "light" | "dark" | "system"
  },
};

export default config;
```

### What the bootstrap script does

When you run `pnpm bootstrap`, the script (`scripts/bootstrap.ts`):

1. Reads `bootstrap.config.ts`
2. Updates `data/constants/config.ts` with `app.name`, `app.description`
3. Updates `data/constants/routes.ts` with route entries derived from `nav.main` and `nav.secondary`
4. Generates `components/app-sidebar.tsx` nav items array from `nav.main` + `nav.secondary` with the correct Lucide imports
5. Updates `lib/auth/index.ts` OTP config (`otpLength`, `expiresIn`)
6. Updates `lib/ai/index.ts` with the correct provider and model
7. Updates `components/providers/index.tsx` default theme
8. Updates `app/layout.tsx` metadata (title, description)
9. Writes a `.bootstrapped` marker file so it won't run twice accidentally
10. Deletes itself and `bootstrap.config.ts` from the project (clean repo)

---

## 2. Directory Structure

```
bootstrap.config.ts               # ← Your per-project config (deleted after bootstrap)
scripts/
├── bootstrap.ts                  # Hydrates template from config (deleted after bootstrap)
└── setup-blocks.sh               # Moves shadcn block files into place (one-time, for template creation)

app/                              # Next.js App Router
├── layout.tsx                    # Root layout (fonts, providers, metadata)
├── globals.css                   # Tailwind CSS 4 directives + @theme config
├── error.tsx                     # Global error boundary
├── global-error.tsx              # Root layout error boundary
├── not-found.tsx                 # Custom 404 page
├── (auth)/                       # Public auth route group (no shell)
│   ├── layout.tsx                # Minimal centered layout
│   ├── loading.tsx               # Auth loading skeleton
│   └── sign-in/page.tsx          # Email OTP login (auto-registers new users)
├── (dashboard)/                  # Authenticated route group (with shell)
│   ├── layout.tsx                # Dashboard shell (SidebarProvider + SidebarInset)
│   ├── loading.tsx               # Dashboard loading skeleton
│   ├── page.tsx                  # Dashboard home (/ when authenticated)
│   └── settings/
│       └── page.tsx              # Example nested route
└── api/
    ├── auth/[...all]/route.ts    # Better Auth catch-all handler
    ├── chat/route.ts             # AI SDK chat endpoint
    ├── health/route.ts           # Health check endpoint
    └── workflows/
        └── welcome/route.ts      # Example: trigger welcome workflow

proxy.ts                          # Auth guard — redirects unauthenticated → /sign-in (replaces middleware.ts in Next.js 16)

emails/                           # React Email templates (rendered server-side, sent via Resend)
├── components/                   # Shared email building blocks
│   ├── email-layout.tsx          # Base layout (Html, Head, Body, Container, Tailwind)
│   ├── email-header.tsx          # App logo + name header
│   └── email-footer.tsx          # Footer with company address + unsubscribe
├── otp.tsx                       # OTP verification email
├── welcome.tsx                   # Welcome / onboarding email
└── static/                       # Images for email templates (logo, etc.)

workflows/                        # WDK durable workflows
├── welcome.ts                    # Example: post-registration onboarding workflow
└── steps/
    └── send-welcome-email.ts

components/                       # React components
├── ui/                           # shadcn/ui primitives (auto-generated)
├── app-sidebar.tsx               # Sidebar (from dashboard-01, hydrated by bootstrap)
├── nav-main.tsx                  # Primary nav items (from dashboard-01)
├── nav-secondary.tsx             # Bottom nav items (from dashboard-01)
├── nav-user.tsx                  # User avatar + dropdown (wired to Better Auth)
├── site-header.tsx               # Top header with SidebarTrigger + Breadcrumb
├── section-cards.tsx             # Example stat cards (from dashboard-01)
├── chart-area-interactive.tsx    # Example chart (from dashboard-01)
├── data-table.tsx                # Example data table (from dashboard-01)
├── login-form.tsx                # Email OTP two-step form (customized from login-05)
├── shared/
│   ├── theme-toggle.tsx          # Light/dark/system toggle (uses next-themes)
│   └── animated-container.tsx    # Motion wrapper
└── providers/
    └── index.tsx                 # Composed client providers

data/                             # Data layer — single source of truth
├── schemas/                      # Drizzle table definitions
│   ├── index.ts
│   ├── users.ts
│   ├── sessions.ts
│   ├── accounts.ts
│   └── verifications.ts
├── types/
│   ├── index.ts
│   ├── auth.ts                   # Drizzle-inferred user/session types
│   └── api.ts
├── constants/
│   ├── index.ts
│   ├── routes.ts                 # ← Hydrated by bootstrap
│   └── config.ts                 # ← Hydrated by bootstrap
└── validators/
    ├── index.ts
    ├── auth.ts                   # Email OTP validation schemas
    └── common.ts

lib/                              # Core application logic
├── db/
│   └── index.ts                  # Drizzle client (Neon)
├── auth/
│   ├── index.ts                  # Better Auth server (emailOTP plugin) ← hydrated
│   └── client.ts                 # Better Auth client (emailOTPClient plugin)
├── ai/
│   └── index.ts                  # ← Hydrated by bootstrap (model + provider)
├── email/
│   ├── index.ts                  # Resend client + sendEmail helper
│   └── send.ts                   # Type-safe email sending functions (sendOtp, sendWelcome)
├── services/
│   ├── user.service.ts
│   └── chat.service.ts
└── utils/
    ├── cn.ts
    ├── format.ts
    └── env.ts                    # Type-safe env validation (Zod)

hooks/
└── use-auth.ts                   # Auth convenience hook (wraps useSession)

tests/
├── setup.ts                      # Vitest global setup (jest-dom matchers)
├── unit/
│   └── utils/
│       └── format.test.ts
├── integration/
│   └── services/
│       └── user-service.test.ts
└── e2e/
    ├── auth.spec.ts
    └── dashboard.spec.ts

drizzle/
└── migrations/
drizzle.config.ts
vitest.config.ts
playwright.config.ts
next.config.ts                    # Wrapped with withWorkflow
.env.example
.nvmrc                            # Pins Node.js version (20.9.0+ required by Next.js 16)
```

---

## 3. Data Layer — `data/`

The `data/` directory is the **single source of truth** for all data shapes, constants, and validation logic. Nothing in `lib/` or `components/` defines types or schemas — they import from `data/`.

### 3.1 Drizzle Schemas — `data/schemas/`

#### `data/schemas/users.ts`

```ts
import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
```

#### `data/schemas/sessions.ts`

```ts
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
```

#### `data/schemas/accounts.ts`

```ts
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";

export const accounts = pgTable("accounts", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
```

#### `data/schemas/verifications.ts`

```ts
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const verifications = pgTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});
```

#### `data/schemas/index.ts`

```ts
export * from "./users";
export * from "./sessions";
export * from "./accounts";
export * from "./verifications";
```

### 3.2 Zod Validators — `data/validators/`

#### `data/validators/auth.ts`

```ts
import { z } from "zod";

export const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const otpSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export type EmailInput = z.infer<typeof emailSchema>;
export type OtpInput = z.infer<typeof otpSchema>;
```

#### `data/validators/common.ts`

```ts
import { z } from "zod";

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export const idSchema = z.object({
  id: z.string().min(1),
});

export type PaginationInput = z.infer<typeof paginationSchema>;
```

### 3.3 Constants — `data/constants/`

These files contain **placeholder values** that the bootstrap script hydrates from `bootstrap.config.ts`.

#### `data/constants/routes.ts`

```ts
// ⚡ Hydrated by bootstrap — edit bootstrap.config.ts, not this file
export const ROUTES = {
  DASHBOARD: "/",
  SETTINGS: "/settings",
  SIGN_IN: "/sign-in",
  API: {
    AUTH: "/api/auth",
    CHAT: "/api/chat",
  },
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.SIGN_IN,
  ROUTES.API.AUTH,
] as const;
```

#### `data/constants/config.ts`

```ts
// ⚡ Hydrated by bootstrap — edit bootstrap.config.ts, not this file
export const APP_CONFIG = {
  name: "__APP_NAME__",
  description: "__APP_DESCRIPTION__",
  defaultLocale: "en",
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
  },
} as const;
```

### 3.4 Types — `data/types/`

#### `data/types/auth.ts`

```ts
import type { InferSelectModel, InferInsertModel } from "drizzle-orm";
import type { users, sessions } from "@/data/schemas";

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;
export type Session = InferSelectModel<typeof sessions>;
```

#### `data/types/api.ts`

Uses a discriminated union so `data` and `error` are mutually exclusive:

```ts
export type ApiResponse<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: { message: string; code?: string } };

export type PaginatedResponse<T> =
  | {
      success: true;
      data: T[];
      meta: { page: number; limit: number; total: number; totalPages: number };
    }
  | { success: false; error: { message: string; code?: string } };
```

#### `data/types/index.ts`

```ts
export * from "./auth";
export * from "./api";
```

---

## 4. Lib Layer — `lib/`

### 4.1 Database Client — `lib/db/index.ts`

Uses the current Drizzle ORM object-config pattern with validated env:

```ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/data/schemas";
import { env } from "@/lib/utils/env";

const sql = neon(env.DATABASE_URL);
export const db = drizzle({ client: sql, schema });
```

### 4.2 Environment Validation — `lib/utils/env.ts`

Uses lazy validation to avoid crashing during `next build` when env vars may not be set:

```ts
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url(),
  RESEND_API_KEY: z.string().startsWith("re_"),
  RESEND_FROM_EMAIL: z.string().email(),
  AI_GATEWAY_API_KEY: z.string().min(1),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

let _env: z.infer<typeof envSchema> | undefined;

export function getEnv() {
  if (!_env) {
    _env = envSchema.parse(process.env);
  }
  return _env;
}

// Convenience export — lazy, only parses on first access
export const env = new Proxy({} as z.infer<typeof envSchema>, {
  get(_, prop: string) {
    return getEnv()[prop as keyof z.infer<typeof envSchema>];
  },
});
```

### 4.3 Better Auth — `lib/auth/index.ts`

The Drizzle adapter requires explicit schema mapping because Better Auth expects singular model names (`user`) while our Drizzle schemas use plural table names (`users`).

**Important:** The `otpLength` and `expiresIn` values use valid TypeScript defaults (`6` and `300`) instead of raw placeholders. The bootstrap script replaces these numeric values rather than inserting invalid identifiers, so the template can pass type-checking before bootstrapping.

```ts
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP } from "better-auth/plugins/email-otp";
import { db } from "@/lib/db";
import * as schema from "@/data/schemas";
import { sendOtpEmail } from "@/lib/email/send";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts,
      verification: schema.verifications,
    },
  }),
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        await sendOtpEmail({ to: email, otp, type });
      },
      otpLength: 6,       // ⚡ Replaced by bootstrap (config.auth.otp.length)
      expiresIn: 300,      // ⚡ Replaced by bootstrap (config.auth.otp.expiresIn)
    }),
  ],
});
```

#### `lib/auth/client.ts`

```ts
import { createAuthClient } from "better-auth/react";
import { emailOTPClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL!,
  plugins: [emailOTPClient()],
});

export const { useSession, signOut } = authClient;
```

### 4.4 Auth API Route — `app/api/auth/[...all]/route.ts`

```ts
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
```

### 4.5 AI SDK Setup — `lib/ai/index.ts`

Uses the **Vercel AI Gateway** — a single provider that routes to OpenAI, Anthropic, Google, etc. via `AI_GATEWAY_API_KEY`. No separate provider packages needed (`@ai-sdk/openai`, `@ai-sdk/anthropic`) — the `gateway` function is built into the `ai` package.

Models are specified as `provider/model` strings (e.g., `anthropic/claude-sonnet-4-5`, `openai/gpt-4o`, `google/gemini-2.0-flash`).

```ts
// ⚡ Hydrated by bootstrap — model comes from bootstrap.config.ts
import { gateway } from "ai";

export const defaultModel = gateway("anthropic/claude-sonnet-4-5"); // ⚡ Replaced by bootstrap
```

> **Always fetch current model IDs** before writing code. Run:
> ```bash
> curl -s https://ai-gateway.vercel.sh/v1/models | jq -r '[.data[] | select(.id | startswith("anthropic/")) | .id] | reverse | .[]'
> ```
> Replace `anthropic` with `openai`, `google`, etc. to see other providers. Use the model with the highest version number.

#### `app/api/chat/route.ts`

Uses AI SDK 6 API (`toUIMessageStreamResponse`). Includes auth check — API routes should not rely solely on proxy for protection (per `server-auth-actions` best practice).

```ts
import { streamText } from "ai";
import { defaultModel } from "@/lib/ai";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { messages } = await req.json();

  const result = streamText({
    model: defaultModel,
    messages,
  });

  return result.toUIMessageStreamResponse();
}
```

> **AI SDK 6 breaking changes to be aware of:**
> - `generateObject()` is deprecated → use `generateText()` with `output: Output.object({ schema })`
> - `maxTokens` → `maxOutputTokens`
> - `maxSteps` → `stopWhen: stepCountIs(n)`
> - Tool `parameters` → `inputSchema`
> - `useChat` no longer manages input state — use `useState` + `sendMessage()` manually
> - `addToolResult` → `addToolOutput`
> - See the `ai-sdk` skill's `references/common-errors.md` for the full migration guide
```

### 4.6 Workflow DevKit (WDK)

#### `next.config.ts`

Turbopack is the default in Next.js 16 — no `--turbopack` flag needed. `reactCompiler` is promoted to top-level.

```ts
import { withWorkflow } from "workflow/next";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
};

export default withWorkflow(nextConfig);
```

> **Note:** The old `create-user` workflow step has been removed. Better Auth's `emailOTP` plugin auto-creates users on first sign-in, so a separate `createUser` step would conflict (attempting to insert a user that already exists). The welcome workflow now triggers _after_ Better Auth registration and only handles post-registration tasks.

#### `workflows/steps/send-welcome-email.ts`

```ts
import { sendWelcomeEmail as sendEmail } from "@/lib/email/send";

export async function sendWelcomeEmail(email: string, name: string) {
  "use step";

  const result = await sendEmail({ to: email, name });

  if (result.error) {
    throw new Error(`Failed to send welcome email: ${result.error.message}`);
  }

  return { sent: true, to: email, id: result.data?.id };
}
```

#### `workflows/welcome.ts`

This workflow triggers after Better Auth has already created the user. It handles post-registration tasks (welcome email, follow-up).

```ts
import { sleep } from "workflow";
import { sendWelcomeEmail } from "./steps/send-welcome-email";

export async function welcomeWorkflow(email: string, name: string) {
  "use workflow";

  await sendWelcomeEmail(email, name);
  await sleep("3 days");
  console.log(`Follow-up for ${name}`);

  return { onboarded: true };
}
```

#### `app/api/workflows/welcome/route.ts`

Includes auth check — workflow triggers should not be publicly accessible.

```ts
import { start } from "workflow";
import { welcomeWorkflow } from "@/workflows/welcome";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { email } = await req.json();
  const run = await start(welcomeWorkflow, [email, session.user.name]);

  return Response.json({ runId: run.id });
}
```

### 4.7 Utility — `lib/utils/cn.ts`

```ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### 4.8 Email — Resend + React Email

The email system has three layers:

1. **`lib/email/`** — Resend client and type-safe sending functions
2. **`emails/`** — React Email templates (React components that render to HTML)
3. **`emails/components/`** — Shared email building blocks (layout, header, footer)

#### `lib/email/index.ts` — Resend Client

```ts
import { Resend } from "resend";
import { env } from "@/lib/utils/env";

export const resend = new Resend(env.RESEND_API_KEY);

export const EMAIL_FROM = env.RESEND_FROM_EMAIL;
```

> **Key gotcha:** The Resend SDK does NOT throw exceptions — it returns `{ data, error }`. Always check `error` explicitly instead of using try/catch for API errors.

#### `lib/email/send.ts` — Type-Safe Sending Functions

Each email type gets its own function. This keeps sending logic co-located and ensures idempotency keys follow a consistent format.

```ts
import { resend, EMAIL_FROM } from "./index";
import { render } from "@react-email/components";
import { OtpEmail } from "@/emails/otp";
import { WelcomeEmail } from "@/emails/welcome";
import { APP_CONFIG } from "@/data/constants/config";

export async function sendOtpEmail({
  to,
  otp,
  type,
}: {
  to: string;
  otp: string;
  type: string;
}) {
  const html = await render(<OtpEmail otp={otp} appName={APP_CONFIG.name} />);

  return resend.emails.send(
    {
      from: `${APP_CONFIG.name} <${EMAIL_FROM}>`,
      to: [to],
      subject: `Your ${APP_CONFIG.name} verification code: ${otp}`,
      html,
    },
    { idempotencyKey: `otp-${type}/${to}/${otp}` }
  );
}

export async function sendWelcomeEmail({
  to,
  name,
}: {
  to: string;
  name: string;
}) {
  const html = await render(
    <WelcomeEmail name={name} appName={APP_CONFIG.name} />
  );

  return resend.emails.send(
    {
      from: `${APP_CONFIG.name} <${EMAIL_FROM}>`,
      to: [to],
      subject: `Welcome to ${APP_CONFIG.name}!`,
      html,
    },
    { idempotencyKey: `welcome-email/${to}` }
  );
}
```

> **Idempotency keys** prevent duplicate emails when retrying. Format: `<event-type>/<entity-id>`. Keys expire after 24 hours.

#### Email Templates — `emails/`

Templates are React components using `@react-email/components`. They use the `Tailwind` component with `pixelBasedPreset` (email clients don't support `rem`). No flexbox, no CSS media queries — table-based layouts only.

#### `emails/components/email-layout.tsx` — Shared Base Layout

```tsx
import {
  Html,
  Head,
  Body,
  Container,
  Tailwind,
  pixelBasedPreset,
} from "@react-email/components";

interface EmailLayoutProps {
  children: React.ReactNode;
  preview?: string;
}

export function EmailLayout({ children, preview }: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                brand: "#18181b", // ⚡ Match your app's primary color
              },
            },
          },
        }}
      >
        <Head />
        {preview && (
          <span style={{ display: "none", maxHeight: 0, overflow: "hidden" }}>
            {preview}
          </span>
        )}
        <Body className="bg-gray-100 font-sans py-10">
          <Container className="bg-white rounded-lg mx-auto p-8 max-w-xl">
            {children}
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
```

#### `emails/components/email-header.tsx`

```tsx
import { Img, Text } from "@react-email/components";

interface EmailHeaderProps {
  appName: string;
}

const baseURL =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_APP_URL ?? ""
    : "";

export function EmailHeader({ appName }: EmailHeaderProps) {
  return (
    <>
      <Img
        src={`${baseURL}/static/logo.png`}
        alt={appName}
        width="40"
        height="40"
      />
      <Text className="text-xl font-bold text-gray-900 mt-4 mb-0">
        {appName}
      </Text>
    </>
  );
}
```

#### `emails/components/email-footer.tsx`

```tsx
import { Hr, Text } from "@react-email/components";

interface EmailFooterProps {
  appName: string;
}

export function EmailFooter({ appName }: EmailFooterProps) {
  return (
    <>
      <Hr className="border-gray-200 border-solid my-6" />
      <Text className="text-xs text-gray-400 m-0">
        &copy; {new Date().getFullYear()} {appName}. All rights reserved.
      </Text>
    </>
  );
}
```

#### `emails/otp.tsx` — OTP Verification Email

```tsx
import { Text, Section } from "@react-email/components";
import { EmailLayout } from "./components/email-layout";
import { EmailHeader } from "./components/email-header";
import { EmailFooter } from "./components/email-footer";

interface OtpEmailProps {
  otp: string;
  appName: string;
}

export function OtpEmail({ otp, appName }: OtpEmailProps) {
  return (
    <EmailLayout preview={`Your verification code is ${otp}`}>
      <EmailHeader appName={appName} />
      <Text className="text-base text-gray-700">
        Use the following code to verify your email address:
      </Text>
      <Section className="bg-gray-50 rounded-lg py-4 px-6 text-center my-4">
        <Text className="text-3xl font-mono font-bold tracking-widest text-gray-900 m-0">
          {otp}
        </Text>
      </Section>
      <Text className="text-sm text-gray-500">
        This code expires in 5 minutes. If you didn't request this, you can safely
        ignore this email.
      </Text>
      <EmailFooter appName={appName} />
    </EmailLayout>
  );
}

OtpEmail.PreviewProps = {
  otp: "123456",
  appName: "MyApp",
} satisfies OtpEmailProps;

export default OtpEmail;
```

#### `emails/welcome.tsx` — Welcome Email

```tsx
import { Text, Button } from "@react-email/components";
import { EmailLayout } from "./components/email-layout";
import { EmailHeader } from "./components/email-header";
import { EmailFooter } from "./components/email-footer";

interface WelcomeEmailProps {
  name: string;
  appName: string;
}

export function WelcomeEmail({ name, appName }: WelcomeEmailProps) {
  return (
    <EmailLayout preview={`Welcome to ${appName}!`}>
      <EmailHeader appName={appName} />
      <Text className="text-base text-gray-700">Hi {name},</Text>
      <Text className="text-base text-gray-700">
        Welcome to {appName}! Your account is ready to go.
      </Text>
      <Button
        href="__APP_URL__"
        className="bg-brand text-white px-6 py-3 rounded-lg text-sm font-semibold no-underline text-center box-border"
      >
        Go to Dashboard
      </Button>
      <EmailFooter appName={appName} />
    </EmailLayout>
  );
}

WelcomeEmail.PreviewProps = {
  name: "John",
  appName: "MyApp",
} satisfies WelcomeEmailProps;

export default WelcomeEmail;
```

#### Email Preview Script

Add to `package.json` scripts to preview email templates locally with React Email's dev server:

```json
{
  "email:dev": "email dev --dir emails --port 3001"
}
```

> **Port 3001** avoids conflicting with `next dev` on port 3000.

---

## 5. App Shell & Routing

This is a **dashboard-first app** (e.g. `app.domain.com`). There is no landing page — the root `/` serves the authenticated dashboard. Unauthenticated users are redirected to `/sign-in`.

**There is no separate sign-up flow.** Users enter their email, receive a 6-digit OTP, and are automatically registered on first sign-in via Better Auth's `emailOTP` plugin (`signIn.emailOtp` auto-creates the user if they don't exist).

### 5.1 shadcn Blocks (pre-installed in template)

The UI shell is built from two official shadcn blocks. These are **already installed and reorganized** in the template — no manual block setup required when cloning.

- **`login-05`** → `components/login-form.tsx` — customized into the two-step email OTP flow
- **`dashboard-01`** → `components/app-sidebar.tsx`, `nav-main.tsx`, `nav-secondary.tsx`, `nav-user.tsx`, `site-header.tsx`, `section-cards.tsx`, `chart-area-interactive.tsx`, `data-table.tsx`

The bootstrap script updates `app-sidebar.tsx` with nav items from your `bootstrap.config.ts`.

### 5.2 Proxy — `proxy.ts`

Next.js 16 replaces `middleware.ts` with `proxy.ts`. The proxy runs on the **Node.js runtime** by default (Edge is not supported), which means `auth.api.getSession()` works without any runtime config — it can access the database directly.

```ts
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { PUBLIC_ROUTES } from "@/data/constants/routes";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic = PUBLIC_ROUTES.some((route) => pathname === route || pathname.startsWith(route + "/"));
  if (isPublic) return NextResponse.next();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/auth).*)",
  ],
};
```

### 5.3 Auth Layout — `app/(auth)/layout.tsx`

```tsx
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
```

### 5.4 Login Form — `components/login-form.tsx`

Two-step email OTP flow. New users are auto-registered on first sign-in.

The OTP length constant (`OTP_LENGTH`) is replaced by the bootstrap script to match `config.auth.otp.length`. This keeps the UI in sync with the server-side OTP configuration. A 60-second resend cooldown prevents abuse.

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const OTP_LENGTH = 6; // ⚡ Replaced by bootstrap (config.auth.otp.length)
const RESEND_COOLDOWN_SECONDS = 60;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";

  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleSendOtp = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { error } = await authClient.emailOtp.sendVerificationOtp({
      email,
      type: "sign-in",
    });

    setLoading(false);
    if (error) {
      setError(error.message ?? "Failed to send code");
    } else {
      setStep("otp");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    }
  }, [email]);

  const handleVerifyOtp = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { error } = await authClient.signIn.emailOtp({
      email,
      otp,
    });

    setLoading(false);
    if (error) {
      setError(error.message ?? "Invalid code");
    } else {
      router.push(callbackUrl);
    }
  }, [email, otp, callbackUrl, router]);

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Welcome</CardTitle>
        <CardDescription>
          {step === "email"
            ? "Enter your email to continue"
            : `We sent a code to ${email}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === "email" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendOtp();
            }}
            className="grid gap-4"
          >
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Continue
            </Button>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerifyOtp();
            }}
            className="grid gap-4"
          >
            <div className="grid gap-2">
              <Label htmlFor="otp">Verification code</Label>
              <InputOTP
                maxLength={OTP_LENGTH}
                value={otp}
                onChange={setOtp}
                autoFocus
              >
                <InputOTPGroup>
                  {Array.from({ length: OTP_LENGTH }).map((_, i) => (
                    <InputOTPSlot key={i} index={i} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading || otp.length < OTP_LENGTH}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign in
            </Button>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="ghost"
                className="flex-1"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setError(null);
                }}
              >
                Use a different email
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="flex-1"
                disabled={cooldown > 0}
                onClick={handleSendOtp}
              >
                {cooldown > 0 ? `Resend (${cooldown}s)` : "Resend code"}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
```

### 5.5 Sign-In Page — `app/(auth)/sign-in/page.tsx`

```tsx
import { LoginForm } from "@/components/login-form";

export default function SignInPage() {
  return <LoginForm />;
}
```

### 5.6 Dashboard Layout — `app/(dashboard)/layout.tsx`

```tsx
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
```

### 5.7 Motion Wrapper — `components/shared/animated-container.tsx`

Uses `motion/react` (the `framer-motion` package was renamed to `motion`).

```tsx
"use client";

import { motion, type HTMLMotionProps } from "motion/react";

interface AnimatedContainerProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
}

export function AnimatedContainer({ children, ...props }: AnimatedContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
```

### 5.8 Theme Toggle — `components/shared/theme-toggle.tsx`

```tsx
"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

### 5.9 Nav User — `components/nav-user.tsx`

Wired to Better Auth's `useSession` and `signOut`. Handles loading state and missing user data gracefully.

```tsx
"use client";

import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { LogOut, Settings, ChevronsUpDown } from "lucide-react";

export function NavUser() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <SidebarMenuButton size="lg" className="animate-pulse">
        <div className="h-8 w-8 rounded-lg bg-muted" />
        <div className="flex-1 space-y-1">
          <div className="h-3 w-20 rounded bg-muted" />
          <div className="h-2 w-28 rounded bg-muted" />
        </div>
      </SidebarMenuButton>
    );
  }

  const user = session?.user;
  const initials = user?.name?.slice(0, 2).toUpperCase() ?? "?";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton size="lg">
          <Avatar className="h-8 w-8 rounded-lg">
            <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? ""} />
            <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">{user?.name ?? "User"}</span>
            <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
          </div>
          <ChevronsUpDown className="ml-auto h-4 w-4" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" side="top" sideOffset={4}>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/settings")}>
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            await signOut();
            router.push("/sign-in");
          }}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

### 5.10 Providers — `components/providers/index.tsx`

```tsx
"use client";

import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="__DEFAULT_THEME__" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
```

### 5.11 Root Layout — `app/layout.tsx`

The root layout wires together fonts, providers, and metadata. The bootstrap script replaces `__APP_NAME__`, `__APP_DESCRIPTION__`, and `__APP_URL__` placeholders.

```tsx
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("__APP_URL__"),          // ⚡ Replaced by bootstrap
  title: { default: "__APP_NAME__", template: "%s | __APP_NAME__" }, // ⚡ Replaced
  description: "__APP_DESCRIPTION__",            // ⚡ Replaced by bootstrap
  robots: { index: false, follow: false },       // Dashboard apps should not be indexed
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### 5.12 Global CSS — `app/globals.css`

Tailwind CSS 4 uses a CSS-first configuration. No `tailwind.config.js` — everything is in CSS via `@import` and `@theme`.

```css
@import "tailwindcss";

@theme {
  --font-sans: "Geist Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
}

/* shadcn/ui CSS variables — generated by `shadcn init` */
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    /* ... remaining shadcn theme variables ... */
  }

  .dark {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    /* ... remaining dark theme variables ... */
  }
}
```

### 5.13 Error Boundaries

#### `app/error.tsx` — Global error boundary

```tsx
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
```

#### `app/global-error.tsx` — Root layout error boundary

```tsx
"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html>
      <body>
        <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}>
          <h2>Something went wrong</h2>
          <button onClick={reset}>Try again</button>
        </div>
      </body>
    </html>
  );
}
```

#### `app/not-found.tsx` — Custom 404

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
      <Button asChild>
        <Link href="/">Go home</Link>
      </Button>
    </div>
  );
}
```

### 5.14 Loading States

#### `app/(dashboard)/loading.tsx`

```tsx
import { Loader2 } from "lucide-react";

export default function DashboardLoading() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}
```

### 5.15 Health Check — `app/api/health/route.ts`

```ts
import { db } from "@/lib/db";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    await db.execute(sql`SELECT 1`);
    return Response.json({ status: "ok", timestamp: new Date().toISOString() });
  } catch {
    return Response.json({ status: "error" }, { status: 503 });
  }
}
```

### 5.16 Auth Hook — `hooks/use-auth.ts`

Convenience hook wrapping Better Auth's `useSession` with derived state.

```ts
import { useSession, signOut } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useAuth() {
  const { data: session, isPending, error } = useSession();
  const router = useRouter();

  const handleSignOut = useCallback(async () => {
    await signOut();
    router.push("/sign-in");
  }, [router]);

  return {
    user: session?.user ?? null,
    session,
    isAuthenticated: !!session,
    isPending,
    error,
    signOut: handleSignOut,
  };
}
```

---

## 6. Configuration Files

### 6.1 `drizzle.config.ts`

```ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./data/schemas/index.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

### 6.2 `vitest.config.ts`

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/unit/**/*.test.ts", "tests/integration/**/*.test.ts"],
  },
});
```

#### `tests/setup.ts`

```ts
import "@testing-library/jest-dom/vitest";
```

### 6.3 `playwright.config.ts`

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

### 6.4 `package.json` Scripts

`next lint` is removed in Next.js 16 — use ESLint directly. Turbopack is the default bundler, no flag needed.

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "bootstrap": "npx tsx scripts/bootstrap.ts",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "vitest --ui",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "email:dev": "email dev --dir emails --port 3001",
    "workflow:web": "npx workflow web",
    "workflow:inspect": "npx workflow inspect runs"
  }
}
```

### 6.5 Key Dependencies

```json
{
  "dependencies": {
    "next": "^16.2.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "better-auth": "^1.x",
    "drizzle-orm": "^0.x",
    "@neondatabase/serverless": "^0.x",
    "ai": "^6.x",
    "motion": "^12.x",
    "resend": "^6.9.2",
    "@react-email/components": "^0.x",
    "workflow": "^0.x",
    "next-themes": "^0.x",
    "zod": "^3.x",
    "clsx": "^2.x",
    "tailwind-merge": "^3.x",
    "lucide-react": "^0.x",
    "input-otp": "^1.x",
    "geist": "^1.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "tailwindcss": "^4.x",
    "@tailwindcss/postcss": "^4.x",
    "drizzle-kit": "^0.x",
    "vitest": "^3.x",
    "@vitejs/plugin-react": "^4.x",
    "@testing-library/jest-dom": "^6.x",
    "@playwright/test": "^1.x",
    "react-email": "^4.x",
    "eslint": "^9.x",
    "tsx": "^4.x"
  }
}
```

> **Note:** Version ranges shown are indicative. Pin to exact versions at template creation time. The AI Gateway is built into the `ai` package — no separate `@ai-sdk/openai` or `@ai-sdk/anthropic` packages needed. If a user needs to bypass the gateway and connect to a provider directly, they can install the provider-specific package (e.g., `pnpm add @ai-sdk/openai`).

---

## 7. Environment Variables

### `.env.example`

```bash
# Database (Neon or Supabase PostgreSQL connection string)
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"

# Better Auth
BETTER_AUTH_SECRET="generate-a-32-char-min-secret-here"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"

# Resend (email delivery)
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="noreply@yourdomain.com"

# AI (Vercel AI Gateway — routes to OpenAI, Anthropic, Google, etc.)
AI_GATEWAY_API_KEY="your_api_key_here"

# App
NODE_ENV="development"
```

> **Note on `NEXT_PUBLIC_*` env vars:** `NEXT_PUBLIC_BETTER_AUTH_URL` is inlined at build time by Next.js and is needed by the auth client (browser-side). It is intentionally _not_ included in the server-side `env.ts` Zod schema because `NEXT_PUBLIC_*` variables are replaced at compile time. The server-side `BETTER_AUTH_URL` (without the prefix) is the one validated by `env.ts`.

---

## 8. Example Test Files

### Unit Test — `tests/unit/utils/format.test.ts`

```ts
import { describe, it, expect } from "vitest";

describe("format utils", () => {
  it("should be a placeholder for real tests", () => {
    expect(true).toBe(true);
  });
});
```

### Integration Test — `tests/integration/services/user-service.test.ts`

```ts
import { describe, it, expect } from "vitest";

describe("UserService", () => {
  it("should be a placeholder for service integration tests", () => {
    expect(true).toBe(true);
  });
});
```

### E2E Test — `tests/e2e/dashboard.spec.ts`

```ts
import { test, expect } from "@playwright/test";

test("unauthenticated user is redirected to sign-in", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("sign-in page renders", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.getByRole("heading", { name: /welcome/i })).toBeVisible();
});
```

---

## 9. shadcn/ui Config (pre-configured in template)

Already initialized with these options:

- Style: **New York**
- Base color: **Neutral**
- CSS variables: **Yes**
- Components alias: `@/components/ui`
- Utils alias: `@/lib/utils/cn`

### Pre-installed components

```
button card input label form dialog dropdown-menu avatar toast
separator sheet tooltip input-otp sidebar breadcrumb chart
```

### Pre-installed blocks

```
login-05     → customized into email OTP flow (components/login-form.tsx)
dashboard-01 → full shell (app-sidebar, site-header, nav-*, section-cards, chart, data-table)
```

---

## 10. Bootstrap Script — `scripts/bootstrap.ts`

This is the script that `pnpm bootstrap` runs. Claude Code should generate this when creating the template.

### Design principles

1. **Type-safe defaults:** Placeholders that appear in TypeScript code use valid defaults (e.g., `6` not `__OTP_LENGTH__`) so the raw template can pass `tsc --noEmit`, lint, and build before bootstrapping.
2. **Validate inputs:** The config is validated with Zod at the start of the script. Invalid icon names, empty strings, or out-of-range OTP lengths fail fast with clear errors.
3. **Atomic writes:** All replacements are computed in memory first, then written to disk in one pass. If the script crashes mid-write, re-running is safe because the `.bootstrapped` marker is written last.
4. **String escaping:** App name, description, and other user-provided strings are escaped before insertion to prevent broken TypeScript (handles quotes, backslashes, template literals).

### Type definition

```ts
import { z } from "zod";

const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().startsWith("/"),
  icon: z.string().min(1), // Lucide icon component name
});

const bootstrapConfigSchema = z.object({
  app: z.object({
    name: z.string().min(1).max(50),
    description: z.string().min(1).max(200),
    url: z.string().url(),
  }),
  nav: z.object({
    main: z.array(navItemSchema).min(1),
    secondary: z.array(navItemSchema),
  }),
  auth: z.object({
    otp: z.object({
      length: z.number().int().min(4).max(8),
      expiresIn: z.number().int().min(60).max(3600),
    }),
  }),
  ai: z.object({
    defaultModel: z.string().min(1),  // AI Gateway model string, e.g. "anthropic/claude-sonnet-4-5"
  }),
  theme: z.object({
    defaultTheme: z.enum(["light", "dark", "system"]),
  }),
});

export type NavItem = z.infer<typeof navItemSchema>;
export type BootstrapConfig = z.infer<typeof bootstrapConfigSchema>;
```

### Placeholder replacement map

All string placeholders use the `__PLACEHOLDER__` convention. Numeric values use valid TypeScript defaults that get overwritten so the template can pass type-checking before bootstrapping.

| Placeholder / Pattern | Source | Target file(s) | Strategy |
|---|---|---|---|
| `__APP_NAME__` | `config.app.name` | `data/constants/config.ts`, `app/layout.tsx`, `app-sidebar.tsx` | String replace |
| `__APP_DESCRIPTION__` | `config.app.description` | `data/constants/config.ts`, `app/layout.tsx` | String replace |
| `__APP_URL__` | `config.app.url` | `app/layout.tsx` (metadataBase) | String replace |
| `otpLength: 6` | `config.auth.otp.length` | `lib/auth/index.ts` | Numeric replace |
| `expiresIn: 300` | `config.auth.otp.expiresIn` | `lib/auth/index.ts` | Numeric replace |
| `OTP_LENGTH = 6` | `config.auth.otp.length` | `components/login-form.tsx` | Numeric replace |
| AI Gateway model string | `config.ai.defaultModel` | `lib/ai/index.ts` | String replace in `gateway()` call |
| `__DEFAULT_THEME__` | `config.theme.defaultTheme` | `components/providers/index.tsx` | String replace |
| Nav items array | `config.nav` | `components/app-sidebar.tsx`, `data/constants/routes.ts` | Code generation |

### Post-hydration cleanup

After replacing all placeholders the script:

1. Generates `data/constants/routes.ts` with route entries from nav config
2. Deletes `bootstrap.config.ts`
3. Deletes `scripts/bootstrap.ts` and `scripts/setup-blocks.sh`
4. Removes the `"bootstrap"` script from `package.json`
5. Writes `.bootstrapped` marker (git-ignored) to prevent re-runs

---

## 11. Template Creation Checklist

> **This section is for building the template repo itself.** Run this once with Claude Code, push to GitHub, then never again. All future projects just clone + bootstrap.

### One-time setup (Claude Code executes this)

1. `pnpm create next-app@latest` (with `--no-src-dir`, choose ESLint for linter), install all deps — creates a Next.js 16 project with Turbopack as default
2. Configure Geist font, Tailwind CSS 4 (`@import "tailwindcss"` + `@theme`), tsconfig paths, enable `reactCompiler: true`, wrap `next.config.ts` with `withWorkflow`
3. `pnpm dlx shadcn@latest init` + add all base components
4. `pnpm dlx shadcn@latest add login-05 dashboard-01`
5. Run `scripts/setup-blocks.sh` to reorganize block files into `components/`
6. Customize `login-form.tsx` → email OTP two-step flow with configurable `OTP_LENGTH` and resend cooldown
7. Wire `nav-user.tsx` → Better Auth `useSession` / `signOut` (see section 5.9)
8. Create `components/shared/theme-toggle.tsx` (see section 5.8)
9. Create `data/` layer with valid default values and `__PLACEHOLDER__` strings
10. Create `lib/` layer (db, auth with emailOTP + schema mapping, AI, email/Resend, utils) with placeholders
10a. Create `lib/email/` — Resend client (`index.ts`) and type-safe sending functions (`send.ts`)
10b. Create `emails/` — React Email templates (otp, welcome) with shared layout components
11. Create `proxy.ts` (Next.js 16 replacement for middleware.ts, Node.js runtime by default)
12. Create `app/layout.tsx` with metadata, Geist fonts, and Providers (see section 5.11)
13. Create route groups — `(auth)` and `(dashboard)` layouts + pages
14. Create error boundaries (`error.tsx`, `global-error.tsx`, `not-found.tsx`) and loading states
15. Create `app/api/health/route.ts` health check endpoint
16. Create `workflows/` with post-registration welcome workflow
17. Create config files — `drizzle.config.ts`, `vitest.config.ts`, `playwright.config.ts`
18. Create `.env.example` and `.nvmrc`
19. Create test scaffolds
20. Create `hooks/use-auth.ts` convenience hook (see section 5.16)
21. Create `bootstrap.config.ts` with example values
22. Create `scripts/bootstrap.ts` (with Zod validation, string escaping, atomic writes)
23. Create `scripts/setup-blocks.sh`
24. Add `"bootstrap"` script to `package.json`
25. Verify: `pnpm lint` → zero errors
26. Verify: `pnpm test` → tests pass
27. Verify: `tsc --noEmit` → zero type errors (template uses valid TS defaults)
28. Verify: `pnpm build` → clean build
29. Commit and push as template repo

### Per-project usage (what developers do)

```bash
pnpm dlx degit yourhandle/nextjs-app-template my-new-app
cd my-new-app && pnpm install
# Edit bootstrap.config.ts
pnpm bootstrap
cp .env.example .env  # fill in secrets
pnpm db:push
pnpm dev
```

---

## 12. Performance & Best Practices Notes

> These notes are informed by the Vercel React best practices and composition patterns skills included in this repo's `.agents/skills/` directory.

### Barrel file imports

Lucide React has ~1,500+ icons. Importing from the barrel (`import { X } from "lucide-react"`) loads all of them (~2.8s in dev). Next.js's `optimizePackageImports` handles this automatically for known packages — ensure `lucide-react` is included:

```ts
// next.config.ts — already handled by default in Next.js 16, but verify
```

If not using `optimizePackageImports`, import icons directly: `import X from "lucide-react/dist/esm/icons/x"`.

### Suspense boundaries

Dashboard pages that fetch data should use `<Suspense>` boundaries so the shell (sidebar, header) renders immediately while data streams in. Don't `await` data in the page component — push it into an async child:

```tsx
// app/(dashboard)/page.tsx — CORRECT
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <>
      <Suspense fallback={<CardsSkeleton />}>
        <SectionCards />
      </Suspense>
      <Suspense fallback={<ChartSkeleton />}>
        <ChartAreaInteractive />
      </Suspense>
    </>
  );
}
```

### Server Action authentication

All Server Actions (`"use server"`) must verify auth inside the action body — never rely solely on middleware. Server Actions are exposed as public HTTP endpoints. See the `server-auth-actions` rule.

### Non-blocking side effects

Use Next.js `after()` for logging, analytics, and other work that shouldn't block the response:

```ts
import { after } from "next/server";

export async function POST(req: Request) {
  const result = await doWork();

  after(async () => {
    await logActivity(result); // Runs after response is sent
  });

  return Response.json(result);
}
```
