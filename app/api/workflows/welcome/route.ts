import { start } from "workflow/api";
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

  return Response.json({ started: true, run });
}
