import { llmsFullTxt, textHeaders } from "@/lib/llms";

// Written once at build time (needed for the static website build).
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), { headers: textHeaders });
}
