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
