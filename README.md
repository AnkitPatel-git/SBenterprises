# SB Enterprises

Static company website built with Next.js App Router and `output: "export"`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development
- `npm run build` — static export to `out/`
- `npm run preview` — serve the exported site on port 3001
- `npm run pm2:start` — build `out/`, then keep the static server running with PM2
- `npm run pm2:stop` — stop the PM2 process
- `npm run pm2:restart` — rebuild `out/`, then restart PM2
- `npm run lint` — ESLint
- `npm run typecheck` — generate route types, then TypeScript

## Agent setup

This repo includes a project skill set for building and verifying the static site. Start with `AGENTS.md`. Framework APIs come from `node_modules/next/dist/docs/`.

## Deploy

`npm run build` writes HTML/CSS/JS to `out/`. Host that folder on any static file server.

For a long-running Node host, use PM2 as described in `pm2/README.md`. PM2 serves `out/` and does not run `next start`.
