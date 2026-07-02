import * as schema from "@/data/schemas";
import { env } from "@/lib/utils/env";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

type DbClient = PostgresJsDatabase<typeof schema>;

let _db: DbClient | undefined;

function getDb(): DbClient {
  if (!_db) {
    const client = postgres(env.DATABASE_URL);
    _db = drizzle({ client, schema });
  }
  return _db;
}

// Lazy proxy — db is only initialized on first property access
export const db = new Proxy({} as DbClient, {
  get(_, prop) {
    return (getDb() as unknown as Record<string | symbol, unknown>)[prop];
  },
});
