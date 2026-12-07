import { z } from "zod";

/** Language styles AdCheck supports in v1. */
export const LanguageStyle = z.enum(["english", "hindi", "hinglish", "roman_hindi"]);
export type LanguageStyle = z.infer<typeof LanguageStyle>;

export const AdCategory = z.enum([
  "general",
  "health_wellness",
  "finance_credit",
  "housing_employment",
  "social_political",
]);
export type AdCategory = z.infer<typeof AdCategory>;

/** What the web and mobile apps send to /api/check. */
export const CheckRequest = z.object({
  headline: z.string().max(255).default(""),
  adText: z.string().min(1, "Add your ad text").max(2000),
  category: AdCategory.default("general"),
  /** Base64 JPEG or PNG, already resized on the client. Optional. */
  imageBase64: z.string().max(7_000_000).optional(),
  imageMediaType: z.enum(["image/jpeg", "image/png"]).optional(),
  /** Show explanations in English even if the ad is in Hindi. */
  explainInEnglish: z.boolean().default(false),
});
export type CheckRequest = z.infer<typeof CheckRequest>;
/** What callers pass in: fields with defaults are optional. */
export type CheckRequestInput = z.input<typeof CheckRequest>;

export const RiskLevel = z.enum(["high", "medium", "low"]);

export const Issue = z.object({
  policy: z.string(),
  flaggedText: z.string(),
  risk: RiskLevel,
  explanation: z.string(),
  source: z.enum(["text", "image"]),
});
export type Issue = z.infer<typeof Issue>;

/** What /api/check returns. The model must produce exactly this shape. */
export const CheckResult = z.object({
  verdict: z.enum(["likely_approved", "at_risk", "likely_rejected"]),
  detectedLanguage: LanguageStyle,
  summary: z.string(),
  issues: z.array(Issue),
  rewrite: z.object({
    headline: z.string(),
    adText: z.string(),
    imageTip: z.string().optional(),
  }),
});
export type CheckResult = z.infer<typeof CheckResult>;

export const ApiError = z.object({
  error: z.enum(["invalid_input", "rate_limited", "server_error"]),
  message: z.string(),
  checksLeftToday: z.number().optional(),
});
export type ApiError = z.infer<typeof ApiError>;
