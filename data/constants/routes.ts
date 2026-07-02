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
