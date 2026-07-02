import { streamText, type ModelMessage } from "ai";
import { defaultModel } from "@/lib/ai";

export function createChatStream(messages: ModelMessage[]) {
  return streamText({
    model: defaultModel,
    messages,
  });
}
