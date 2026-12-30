---
name: next-static-site
description: Orchestrates work on this Next.js static company website. Use when building, editing, reviewing, or shipping SB Enterprises pages, layouts, content, SEO, accessibility, performance, or static hosting. Routes to the matching project skill and keeps output: export constraints in force.
---

# Next.js static site

This repo is a **static export** Next.js App Router site. There is no Node server at request time.

## Before writing code

1. Read the relevant guide in `node_modules/next/dist/docs/`. Start with `app/guides/static-exports.md`.
2. Confirm `next.config.ts` still has `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`.
3. Keep `cacheComponents` and `partialPrefetching` off. Those features are unsupported with static export.

## Route the task

| Task | Skill |
| --- | --- |
| Create or repair the Next.js static scaffold | `next-static-scaffold` |
| Add or edit routes, layouts, nav, UI | `next-static-pages` |
| Company copy, logo, PDF, local data | `next-static-content` |
| Titles, metadata, sitemap, robots, JSON-LD | `next-static-seo` |
| Keyboard, semantics, contrast, labels | `next-static-a11y` |
| Lint, types, `next build`, inspect `out/` | `next-static-verify` |
| Runtime check in `next dev` | `next-dev-loop` |
| Slow load or heavy client JS | `next-performance`, then `next-bundle-optimizer` |
| React/Next performance patterns | `vercel-react-best-practices` |
| Component API shape | `vercel-composition-patterns` |
| UI review | `web-design-guidelines` |
| Page transitions | `vercel-react-view-transitions` |
| Publish `out/` | `next-static-deploy` |

## Hard constraints

Do not introduce:

- Server Actions, cookies, headers, draft mode, ISR, `revalidate`
- `redirects`, `rewrites`, `headers`, or Proxy / middleware
- Route Handlers that read `Request`
- Dynamic routes without `generateStaticParams()`
- Default `next/image` optimization
- `next start` as the production server

Prefer Server Components. Add `"use client"` only for interactivity. Fetch at build time from local files or public APIs that do not need secrets.

## Verify

After UI or route edits: run `next-static-verify`. If `next dev` is already running, also run `next-dev-loop`.
