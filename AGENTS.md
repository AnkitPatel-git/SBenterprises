# SB Enterprises

Static Next.js company website. Production output is `out/` from `output: "export"`.

## Agent workflow

1. Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code.
2. Load `next-static-site` for any site work, then the skill it names for the task.
3. After edits, run `next-static-verify`. If `next dev` is running, also run `next-dev-loop`.
4. Do not enable Cache Components or Partial Prefetching. Both are unsupported with static export.
5. Company facts and brand files come from `resources/`. Do not invent addresses, certifications, or client names.

## Skill map

- Site orchestration: `next-static-site`
- Scaffold and config: `next-static-scaffold`
- Pages and UI: `next-static-pages`
- Copy and assets: `next-static-content`
- SEO: `next-static-seo`
- Accessibility: `next-static-a11y`
- Build verification: `next-static-verify`
- Deploy: `next-static-deploy`
- Runtime loop: `next-dev-loop` (needs `agent-browser` on PATH)
- Performance: `next-performance`, `next-bundle-optimizer`, `vercel-react-best-practices`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
