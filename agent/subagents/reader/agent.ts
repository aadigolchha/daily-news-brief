import { anthropic } from "eve/models/anthropic";
import { defineAgent } from "eve";

export default defineAgent({
  description: "Reads one news article from its link and returns a two-sentence summary.",
  model: anthropic("claude-haiku-5-5"),
  defaultTools: false,
});
