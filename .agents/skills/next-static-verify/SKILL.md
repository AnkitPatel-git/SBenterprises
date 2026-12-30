---
name: next-static-verify
description: Verifies the Next.js static export by linting, typechecking, building, and inspecting the out/ directory. Use after route, config, content, or SEO changes, and before deploy or when the user asks whether the static site still builds.
---

# Next.js static verify

A change is not done until the static export succeeds.

## Run

```bash
bash .agents/skills/next-static-verify/scripts/verify.sh
```

The script runs lint, typecheck, and `next build`, then checks that `out/index.html` exists.

## After a successful build

Confirm:

- `out/` contains one HTML file per public route
- `trailingSlash: true` produced folder indexes such as `out/about/index.html`
- New files from `public/` were copied into `out/`
- `out/sitemap.xml` and `out/robots.txt` exist once SEO files are added
- No server-only APIs slipped in: cookies, headers, Server Actions, middleware

## If the build fails

1. Read the Next.js error and the matching page under `node_modules/next/dist/docs/messages/` when present.
2. Fix static-export violations first. See `node_modules/next/dist/docs/app/guides/static-exports.md`.
3. Rebuild. Do not skip the export check.

## Runtime

`next-static-verify` proves the export. It does not prove the UI. If `next dev` is running, follow with `next-dev-loop`. To inspect the production files, run `npm run preview` and open the served `out/` site.
