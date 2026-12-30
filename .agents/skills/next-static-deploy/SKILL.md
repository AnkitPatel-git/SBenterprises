---
name: next-static-deploy
description: Builds and publishes the Next.js static export from out/ to a static host. Use when the user asks to deploy, publish, ship, host, or put the company website live on GitHub Pages, Cloudflare Pages, Netlify, S3, nginx, or another static file host.
---

# Next.js static deploy

This site ships as files in `out/`. Do not deploy it as a Node server and do not run `next start`.

## Preflight

1. Run `next-static-verify`.
2. Confirm `next.config.ts` still uses `output: "export"`.
3. Ask which host to use if the user did not name one.
4. Confirm the production domain before writing canonical URLs.

## Build

```bash
npm run build
```

Publish the **contents** of `out/`, not the Next.js source tree.

## Host notes

- Any static host: upload `out/`
- GitHub Pages project sites may need `basePath` and `assetPrefix`. Ask before adding them.
- Cloudflare Pages / Netlify: set the publish directory to `out`
- nginx: serve `out/` and map missing routes to `404.html`
- Keep `trailingSlash: true` unless the chosen host requires otherwise

## After deploy

Open the live URL, check `/`, one inner page, a missing URL, and any PDF or image from `public/`. Report the live URL and the host used.

Do not create paid resources or change DNS unless the user asked for that.
