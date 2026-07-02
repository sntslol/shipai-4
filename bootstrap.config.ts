import type { BootstrapConfig } from "./scripts/bootstrap";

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
      { label: "Analytics", href: "/analytics", icon: "BarChart3" },
    ],
    secondary: [
      { label: "Settings", href: "/settings", icon: "Settings" },
    ],
  },
  auth: {
    otp: {
      length: 6,
      expiresIn: 300,
    },
  },
  ai: {
    defaultModel: "anthropic/claude-sonnet-4-5",
  },
  theme: {
    defaultTheme: "system",
  },
};

export default config;
