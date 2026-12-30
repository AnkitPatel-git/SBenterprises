---
name: next-static-seo
description: Adds static-export SEO for this Next.js site, including metadata, canonical URLs, Open Graph, sitemap.ts, robots.ts, and JSON-LD. Use when creating pages, changing titles, preparing launch, or when the user mentions SEO, sitemap, robots, or social previews.
---

# Next.js static SEO

Read these bundled docs first:

- `node_modules/next/dist/docs/app/getting-started/metadata-and-og-images.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/sitemap.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/robots.md`

## Site URL

Use one canonical origin from `lib/site.ts` or `NEXT_PUBLIC_SITE_URL`. Do not mix trailing-slash styles. This project uses `trailingSlash: true`, so canonical paths end with `/` except the file URLs for sitemap and robots.

If the production domain is unknown, ask before publishing SEO files with a fake domain.

## Per page

Every `page.tsx` needs a unique title and description:

```tsx
export const metadata = {
  title: "About",
  description: "Company overview for SB Enterprises.",
};
```

Root layout should set `metadataBase`, default title template, and Open Graph defaults.

## Site files

Add or update:

- `app/sitemap.ts` returning every public route
- `app/robots.ts` allowing `/` and pointing at the sitemap
- optional `app/opengraph-image.tsx` if a generated share image is needed

`sitemap.ts` and `robots.ts` must stay fully static. Do not read cookies, headers, or request URLs.

## JSON-LD

For a company site, add Organization JSON-LD in the root layout using only known facts. Render it with a `<script type="application/ld+json">` tag.

## Checklist

- [ ] Unique title and description per route
- [ ] Canonical URL uses the production origin
- [ ] `sitemap.ts` includes every public page
- [ ] `robots.ts` references the sitemap
- [ ] Share image and alt text exist if Open Graph is required
- [ ] `next build` emits `out/sitemap.xml` and `out/robots.txt`

Then run `next-static-verify`.
