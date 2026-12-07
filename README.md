# AdCheck

Check a Meta (Facebook and Instagram) ad for policy problems before it goes live.
Built for how Indian small businesses write ads: English, Hindi, Hinglish and Roman Hindi.

Status: Day 1 setup. Full plan in the AdCheck Build Plan doc.

## Repo layout

```
apps/web        Next.js: landing page, web checker, /api/check
apps/mobile     Expo (React Native)
packages/shared Zod schema, types, API client, useCheckAd() hook
```
