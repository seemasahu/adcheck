import { CheckRequest, CheckResult, ApiError, type CheckRequestInput } from "./schema";

export class AdCheckError extends Error {
  constructor(public readonly body: ApiError, public readonly status: number) {
    super(body.message);
  }
}

/**
 * Calls the AdCheck API. Web passes "" (same origin).
 * Mobile passes the deployed URL, e.g. https://adcheck.vercel.app
 */
export async function checkAd(
  baseUrl: string,
  input: CheckRequestInput,
  opts: { deviceId?: string } = {}
): Promise<CheckResult> {
  const body = CheckRequest.parse(input);
  const res = await fetch(`${baseUrl}/api/check`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(opts.deviceId ? { "X-Device-Id": opts.deviceId } : {}),
    },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new AdCheckError(ApiError.parse(json), res.status);
  return CheckResult.parse(json);
}
