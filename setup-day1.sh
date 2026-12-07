#!/bin/bash
# AdCheck Day 1 setup. Run from anywhere: bash ~/code/adcheck/setup-day1.sh
set -e
cd "$(dirname "$0")"

echo "==> 1/4 Creating the web app (Next.js)"
if [ ! -d apps/web ]; then
  npx --yes create-next-app@latest apps/web --ts --app --eslint --tailwind --src-dir --use-npm --import-alias "@/*" --yes
fi

echo "==> 2/4 Creating the mobile app (Expo)"
if [ ! -d apps/mobile ]; then
  npx --yes create-expo-app@latest apps/mobile --template blank-typescript
fi

echo "==> 3/4 Installing packages and linking the shared package"
npm install
npm install @tanstack/react-query zod @adcheck/shared@0.1.0 -w web -w mobile

echo "==> 4/4 Pushing to GitHub"
if [ ! -d .git ]; then
  git init -b main
fi
git add -A
git commit -m "Day 1: monorepo with web, mobile and shared package" || true
if ! git remote get-url origin >/dev/null 2>&1; then
  gh repo create adcheck --public --source=. --push
else
  git push
fi

echo ""
echo "Done. Repo: $(gh repo view --json url -q .url 2>/dev/null || echo 'check GitHub')"
echo "Next: tell Claude 'Day 1 done'."
