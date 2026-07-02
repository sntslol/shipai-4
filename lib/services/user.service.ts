import { db } from "@/lib/db";

export async function getUserById(id: string) {
  return db.query.users.findFirst({
    where: (u, { eq }) => eq(u.id, id),
  });
}

export async function getUserByEmail(email: string) {
  return db.query.users.findFirst({
    where: (u, { eq }) => eq(u.email, email),
  });
}
