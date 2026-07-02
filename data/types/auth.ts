import type { InferSelectModel, InferInsertModel } from "drizzle-orm";
import type { users, sessions } from "@/data/schemas";

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;
export type Session = InferSelectModel<typeof sessions>;
