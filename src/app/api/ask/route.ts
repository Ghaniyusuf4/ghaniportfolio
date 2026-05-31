import { streamText, convertToModelMessages, gateway, type UIMessage } from "ai";
import { ASK_SYSTEM_PROMPT } from "@/lib/ask-context";

// Allow up to 30s for streaming responses on Vercel.
export const maxDuration = 30;

export async function POST(request: Request) {
  let body: { messages?: UIMessage[] };
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response("No messages provided", { status: 400 });
  }

  // Bound context on this public endpoint: only the most recent turns are sent.
  const recent = messages.slice(-12);

  const result = streamText({
    // Vercel AI Gateway — uses VERCEL_OIDC_TOKEN automatically on Vercel,
    // or AI_GATEWAY_API_KEY locally. Haiku 4.5: fast + cheap for grounded Q&A.
    model: gateway("anthropic/claude-haiku-4.5"),
    system: ASK_SYSTEM_PROMPT,
    messages: await convertToModelMessages(recent),
  });

  return result.toUIMessageStreamResponse();
}
