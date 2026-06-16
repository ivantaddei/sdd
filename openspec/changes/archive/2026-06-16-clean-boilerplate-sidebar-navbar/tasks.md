# Tasks: Clean boilerplate + sidebar & navbar

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~145 (65 additions, 80 deletions) |
| 400-line budget risk | Low |
| Chained PRs recommended | No |
| Suggested split | single PR |
| Delivery strategy | ask-on-risk |
| Chain strategy | single-pr |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: single-pr
400-line budget risk: Low

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 + 2 + 3 | Foundation → Core → Cleanup | PR 1 | Single PR, no chaining needed. Well under 400-line budget. |

## Phase 1: Foundation — Create components

- [x] 1.1 Create `components/` directory
- [x] 1.2 Create `components/navbar.tsx` — fixed `<header>` (top-0, h-16, border-b, branding placeholder text), Server Component, zero props
- [x] 1.3 Create `components/sidebar.tsx` — fixed `<aside>` (top-16, w-64, h-[calc(100vh-4rem)], border-r), `<Link href="/">Inicio</Link>`, Server Component

## Phase 2: Core — Modify layout, page, globals

- [x] 2.1 Modify `app/globals.css` — keep `@import "tailwindcss"` and `@theme inline` (Geist vars), remove `body { background/color/font-family }` block
- [x] 2.2 Modify `app/layout.tsx` — clean metadata (title: "SDD"), import Navbar + Sidebar, `<html lang="es">`, body with content wrapper, `<main className="pt-16 pl-64 p-6">{children}</main>`
- [x] 2.3 Modify `app/page.tsx` — replace full boilerplate with centered `<h1 className="text-4xl font-bold">Bienvenido</h1>`, remove `next/image` import

## Phase 3: Cleanup & Verification

- [x] 3.1 Delete boilerplate SVGs: `public/next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`
- [x] 3.2 Verify `next build` passes with no errors
- [ ] 3.3 Visual verification: sidebar visible left (w-64, "Inicio" link), navbar visible top (h-16, branding), content offset correctly, no boilerplate remains

## Implementation Order

Phase 1 first (foundation components must exist before imports). Phase 2 second (wires them into the app shell). Phase 3 last (cleanup and verify). Each phase depends on the previous.
