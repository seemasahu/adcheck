import { useMutation } from "@tanstack/react-query";
import { checkAd } from "./client";
import type { CheckRequestInput } from "./schema";

/** Shared by web and mobile: one hook, same result shape everywhere. */
export function useCheckAd(baseUrl: string, deviceId?: string) {
  return useMutation({
    mutationKey: ["check-ad"],
    mutationFn: (input: CheckRequestInput) => checkAd(baseUrl, input, { deviceId }),
  });
}
