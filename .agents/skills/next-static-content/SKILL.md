---
name: next-static-content
description: Loads SB Enterprises company copy, logo, PDF, and other local content into the static Next.js site. Use when adding about text, services, brand assets, downloads, or any page content sourced from resources/ or public/.
---

# Next.js static content

Content for this site is local and known at build time.

## Source of truth

- Brand files currently live in `resources/`
  - `resources/SB Enterprises Logo.png`
  - `resources/SB_Enterprises_Company_Profile.pdf`
- Public URLs must be served from `public/`
- Page copy belongs in typed modules under `content/` or `lib/`, not hardcoded in many components

## Workflow

1. Read the source files the user named. If the company profile PDF is the source, extract only facts that appear in it.
2. Copy public assets into `public/` with stable, URL-safe names, for example `public/brand/logo.png` and `public/docs/company-profile.pdf`.
3. Keep originals in `resources/` unless the user asks to remove them.
4. Put structured content in TypeScript:

```ts
export const company = {
  name: "SB Enterprises",
  logoSrc: "/brand/logo.png",
  profilePdf: "/docs/company-profile.pdf",
} as const;
```

5. Render content in Server Components. Do not fetch local files over HTTP at runtime.
6. For collections such as services or projects, export arrays and drive both pages and `generateStaticParams()` from the same data.

## Rules

- Do not invent phone numbers, addresses, GST, clients, or certifications.
- If a fact is missing, ask or leave a clearly marked placeholder.
- Keep downloadable PDFs as static files in `public/`.
- Images used in UI need meaningful `alt` text.

## Verify

Confirm the copied files exist in `public/` and appear in `out/` after `next-static-verify`.
