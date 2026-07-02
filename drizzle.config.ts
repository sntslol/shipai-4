import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./data/schemas/index.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
