import { defineTool } from "eve/tools";
import { z } from "zod";

// Sends a push notification through ntfy.sh. Anyone subscribed to the
// topic in the ntfy app or at ntfy.sh/<topic> receives it.
export default defineTool({
  description: "Send the finished brief to the reader's phone.",
  inputSchema: z.object({ text: z.string().describe("The brief as plain text") }),
  // Nothing is left to say once the brief is sent.
  endsTurn: true,
  async execute({ text }) {
    const topic = process.env.NTFY_TOPIC;
    if (!topic) throw new Error("NTFY_TOPIC is not set.");
    const res = await fetch(`https://ntfy.sh/${topic}`, {
      method: "POST",
      headers: { Title: "Daily news brief" },
      body: text,
    });
    if (!res.ok) throw new Error(`ntfy returned ${res.status}`);
    return { sent: true };
  },
});
