import { NextResponse } from "next/server";
import { CheckRequest, CheckResult, type ApiError } from "@adcheck/shared";
import { runCheck, extractJson } from "@/server/anthropic";

export const runtime = "nodejs";
export const maxDuration = 30;

function error(status: number, body: ApiError) {
  return NextResponse.json(body, { status });
}

export async function POST(req: Request) {
  // 1. Validate input. Rate limiting is added on Day 5.
  let input: CheckRequest;
  try {
    input = CheckRequest.parse(await req.json());
  } catch {
    return error(400, { error: "invalid_input", message: "Please add your ad text (up to 2,000 characters)." });
  }

  const started = Date.now();
  try {
    // 2. Ask the model, then 3. make sure the reply has the exact shape the apps expect.
    const { text, usage } = await runCheck(input);
    const result = CheckResult.parse(extractJson(text));

    // Log numbers only, never the ad itself.
    console.log(JSON.stringify({ event: "check", verdict: result.verdict, lang: result.detectedLanguage, issues: result.issues.length, ms: Date.now() - started, usage }));
    return NextResponse.json(result);
  } catch (e) {
    // Zod errors list which fields were wrong (field names only, never ad text).
    const reason =
      e instanceof Error && "issues" in e
        ? "Bad model JSON: " + JSON.stringify((e as { issues: { path: unknown[]; message: string }[] }).issues.map((i) => `${i.path.join(".")}: ${i.message}`))
        : (e as Error).message;
    console.error(JSON.stringify({ event: "check_failed", ms: Date.now() - started, reason: reason.slice(0, 500) }));
    const dev = process.env.NODE_ENV === "development";
    return error(500, {
      error: "server_error",
      message: dev ? `[dev] ${reason.slice(0, 500)}` : "We couldn't check this ad right now. Please try again.",
    });
  }
}
