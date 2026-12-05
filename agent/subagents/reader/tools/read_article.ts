import { defineTool } from "eve/tools";
import { z } from "zod";
import { headers } from "../../../lib/sources";

export default defineTool({
  description: "Fetch a news article and return the text of its paragraphs.",
  inputSchema: z.object({ url: z.string() }),
  async execute({ url }) {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`The page returned ${res.status}`);
    const html = (await res.text()).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ");
    // Article text sits in <p> tags. Menus and buttons mostly don't.
    const paragraphs = [...html.matchAll(/<p[\s>][\s\S]*?<\/p>/gi)]
      .map((p) => p[0].replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim())
      .filter((p) => p.length > 40);
    // The first 6,000 characters are enough for a summary.
    return paragraphs.join("\n").slice(0, 6000);
  },
});
