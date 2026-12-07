import { useMutation } from "@tanstack/react-query";
import { checkAd } from "./client";
import type { CheckRequest } from "./schema";

/** Shared by web and mobile: one hook, same result shape everywhere. */
export function useCheckAd(baseUrl: string, deviceId?: string) {
  return useMutation({
    mutationKey: ["check-ad"],
    mutationFn: (input: CheckRequest) => checkAd(baseUrl, input, { deviceId }),
  });
}
