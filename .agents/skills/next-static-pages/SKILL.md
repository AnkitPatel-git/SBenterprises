---
name: next-static-pages
description: Adds or edits Next.js App Router pages, layouts, navigation, and UI for this static company website. Use when creating routes such as home, about, services, contact, or when changing layout, header, footer, or page structure.
paths:
  - "app/**/*.{ts,tsx,css}"
  - "components/**/*.{ts,tsx}"
---

# Next.js static pages

Read `node_modules/next/dist/docs/app/getting-started/` for the installed App Router APIs before editing.

## File conventions

- Route UI lives in `app/**/page.tsx`
- Shared chrome lives in `app/layout.tsx` or nested layouts
- Reusable UI lives in `components/`
- Static files live in `public/`
- Use `next/link` for internal navigation
- Use `next/image` with explicit `width` and `height` (images are unoptimized)

## Page workflow

1. Confirm the route path and whether it is static or dynamic.
2. For `app/**/[param]/page.tsx`, export `generateStaticParams()` and set `dynamicParams = false`. Await `params`.
3. Keep pages as Server Components unless they need state, effects, or browser APIs.
4. Put interactive islands in small Client Components.
5. Export `metadata` or `generateMetadata` on every page. Then run `next-static-seo`.
6. Match existing layout, type, and spacing. Do not invent a second design system.

## Company site defaults

Unless the user specifies otherwise, a company static site usually needs:

- `/` home
- `/about/`
- `/services/` or equivalent offer pages
- `/contact/`
- shared header and footer

Use copy and assets from `resources/` via `next-static-content`. Do not invent legal claims, addresses, or certifications.

## Contact forms

Static export cannot process form posts. Use a third-party form endpoint, `mailto:`, or a client-side submit to an external service. Do not add Server Actions or POST Route Handlers.

## Verify

Run `next-static-verify`. If `next dev` is running, also run `next-dev-loop` against the edited routes.
