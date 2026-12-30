---
name: next-static-scaffold
description: Creates or repairs the Next.js App Router static-export scaffold for this company website. Use when the repo is missing Next.js files, next.config.ts is not set to output export, Cache Components is enabled, or package scripts still assume a Node server.
---

# Next.js static scaffold

Use this when the project is empty, partially created, or the static-export config drifted.

## Target stack

- Next.js App Router, TypeScript, Tailwind CSS, ESLint
- `output: "export"`
- No Cache Components, no Partial Prefetching
- Production artifact: `out/`

## If Next.js is missing

From the repo root, scaffold without overwriting `.git` or `resources/`:

```bash
npx create-next-app@latest /tmp/sb-next-scaffold --ts --tailwind --eslint --app --empty --no-cache-components --agents-md --no-agent-feedback --use-npm --yes --disable-git
```

Copy the generated app files into the repo. Keep existing `resources/`, `.git`, and agent files.

## Required config

`next.config.ts` must include:

```ts
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
```

Keep any existing Turbopack Tailwind rule.

## Required scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "preview": "npx --yes serve out",
  "lint": "eslint",
  "typecheck": "next typegen && tsc --noEmit"
}
```

Do not use `next start`. Static export has no Next.js production server.

## After scaffolding

1. Preserve the managed Next.js blocks in `AGENTS.md`.
2. Run `next-static-verify`.
3. Continue with `next-static-pages` for real company pages.
