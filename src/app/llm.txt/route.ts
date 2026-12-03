import { llmsTxt, textHeaders } from "@/lib/llms";

// The standard name is /llms.txt; some tools look for /llm.txt, so it gets the same file.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: textHeaders });
}
