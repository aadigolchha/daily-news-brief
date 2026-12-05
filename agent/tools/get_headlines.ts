import { extractFromXml } from "@extractus/feed-extractor";
import { defineTool } from "eve/tools";
import { z } from "zod";
import { headers, sources } from "../lib/sources";

const DAY = 24 * 60 * 60 * 1000;

// Up to eight stories a source published in the last 24 hours.
async function recentStories(feed: string) {
  const res = await fetch(feed, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`returned ${res.status}`);
  const { entries = [] } = extractFromXml(await res.text());
  return entries
    .filter((e) => e.title && e.link && e.published)
    .filter((e) => Date.now() - new Date(e.published!).getTime() < DAY)
    .slice(0, 8)
    .map((e) => ({ title: e.title!, link: e.link! }));
}

export default defineTool({
  description: "Get the last 24 hours of headlines from every news source.",
  inputSchema: z.object({}),
  async execute() {
    const results = await Promise.allSettled(sources.map((s) => recentStories(s.feed)));
    const seen = new Set<string>();
    return sources.flatMap((source, i) => {
      const result = results[i];
      // One broken feed shouldn't stop the brief. Log it and carry on.
      if (result.status === "rejected") {
        console.warn(`${source.name} ${result.reason.message}`);
        return [];
      }
      // Sister feeds repeat stories, so keep each link once.
      const stories = result.value.filter((s) => !seen.has(s.link) && seen.add(s.link));
      return stories.length ? [{ source: source.name, topic: source.topic, stories }] : [];
    });
  },
});
