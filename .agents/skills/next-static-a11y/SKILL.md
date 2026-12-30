---
name: next-static-a11y
description: Audits and fixes accessibility on this static Next.js company website. Use when building UI, reviewing pages, or when the user mentions accessibility, a11y, keyboard navigation, contrast, labels, or WCAG.
---

# Next.js static accessibility

Review the rendered page, not only the source. Prefer `web-design-guidelines` for a broader UI pass, then apply the checks below.

## Required checks

- One `h1` per page, heading levels in order
- Landmark elements: `header`, `nav`, `main`, `footer`
- Skip link to `#main` on multi-section pages
- Visible keyboard focus on links, buttons, and inputs
- Color contrast at least WCAG AA for text
- Images have useful `alt`, decorative images use `alt=""`
- Icon-only controls have accessible names
- Forms have labels, errors, and instructions
- `html` has `lang`
- Motion respects `prefers-reduced-motion`
- Interactive targets are large enough to tap

## Implementation notes

- Use native `button`, `a`, `input`, `label` before ARIA
- Do not put click handlers on non-interactive elements
- Client menus must close on Escape and restore focus
- Contact forms on a static site still need labels even if submit goes to a third party

## Verify

1. Keyboard through the changed page.
2. Check the accessibility tree or a snapshot of names and roles.
3. Run `next-static-verify`.
4. If `next dev` is running, confirm the same page with `next-dev-loop`.
