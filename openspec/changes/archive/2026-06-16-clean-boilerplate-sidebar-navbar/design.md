# Design: Clean boilerplate + sidebar & navbar

## Technical Approach

Single root layout hosting two fixed-position components — a sidebar (`w-64`) and a navbar (`h-16`) — wrapping page content with `ml-64 pt-16` offset. Components built with Tailwind CSS v4 only. Geist fonts kept as-is. Follows the proposal's single-layout strategy; spec requirements for chrome shell, fixed positioning, sidebar nav, and navbar branding are satisfied in one pass.

## Architecture Decisions

### Layout strategy: single root layout vs route group

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Single root layout | Chrome shared across ALL routes; no duplication, no full-page reloads | ✅ Single root layout |
| Route group `(app)` | Adds folder indirection; only useful if non-chrome routes exist; unnecessary for desktop-only MVP | ❌ Rejected |

**Rationale**: The sidebar and navbar are global — every page needs them. A single root layout in `app/layout.tsx` is the simplest and most correct approach. Route groups would add a wrapping folder with zero benefit.

### Sidebar: Client vs Server Component

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Server Component | `Link` works in RSC; no JS shipped for sidebar; but cannot read `usePathname` for active-link styling | ✅ Server Component (MVP) |
| Client Component | Enables `usePathname` for active highlights; ships JS bundle for a static link | ❌ Rejected for now |

**Rationale**: A single static link (`"Inicio"` → `/`) needs no client hooks. The spec lists active-link styling as SHOULD (not MUST). Ship zero JS for the sidebar; convert to Client Component later if active detection is needed. Use `Link` from `next/link` directly in a Server Component — works fine in RSC.

### Navbar: Client vs Server Component

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Server Component | Pure presentational; no hooks, no state; zero JS | ✅ Server Component |
| Client Component | Unnecessary bundle for branding text | ❌ Rejected |

**Rationale**: Navbar is branding text only. A static `<header>` with Tailwind classes. No interactivity whatsoever.

### CSS positioning

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Fixed + padding offset | Elements stay put on scroll; content offset via `ml-64 pt-16`; simple, predictable | ✅ Fixed positioning |
| Tailwind Grid | Grid rows/columns; but fixed elements still need offset; more complex for this 2-region layout | ❌ Rejected |
| Sticky | Sidebar would scroll with content; spec requires fixed | ❌ Rejected |

### Geist fonts

Keep existing config — Geist Sans and Geist Mono via `next/font/google` in root layout, CSS variables mapped through `@theme inline` in `globals.css`. No changes needed.

## Layout Structure

```
┌──────────────────────────────────┐
│          Navbar (fixed) h-16      │
├────────┬─────────────────────────┤
│ Sidebar│     {children}           │
│ (fixed)│     (ml-64 mt-16 p-6)    │
│ w-64   │                          │
│        │                          │
│ Inicio │                          │
│        │                          │
└────────┴─────────────────────────┘
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `components/sidebar.tsx` | Create | Fixed sidebar, `w-64`, "Inicio" Link → `/`, Server Component |
| `components/navbar.tsx` | Create | Fixed top navbar, `h-16`, branding text, Server Component |
| `app/layout.tsx` | Modify | Clean metadata (Spanish), import sidebar+navbar, `html lang="es"`, body with `flex-nowrap` offset |
| `app/page.tsx` | Modify | Replace boilerplate with centered `<h1>Bienvenido</h1>` |
| `app/globals.css` | Modify | Keep `@import "tailwindcss"`, `@theme inline`, and CSS vars; remove `body { background/color/font-family }` |
| `public/next.svg` | Delete | Boilerplate |
| `public/vercel.svg` | Delete | Boilerplate |
| `public/file.svg` | Delete | Unused |
| `public/globe.svg` | Delete | Unused |
| `public/window.svg` | Delete | Unused |

## Component Responsibilities

- **`components/navbar.tsx`**: Renders fixed `<header>` (`fixed top-0 left-0 right-0 h-16 border-b flex items-center px-6 bg-background text-foreground`). Single branding text node (e.g. "SDD App"). Zero props.
- **`components/sidebar.tsx`**: Renders fixed `<aside>` (`fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] border-r bg-background`). Single `<Link href="/">Inicio</Link>` inside `<nav>`. Server Component.
- **`app/layout.tsx`**: Root layout. Renders `<Navbar />`, `<Sidebar />`, and `<main className="ml-64 pt-16 p-6">{children}</main>`. Updates `<html lang="es">`, metadata to Spanish.
- **`app/page.tsx`**: Simple Server Component — `<section className="flex items-center justify-center min-h-[calc(100vh-10rem)]"><h1 className="text-4xl font-bold">Bienvenido</h1></section>`.

## Testing Strategy

No test runner. Visual verification only — load app, check sidebar (left, `w-64`) and navbar (top, `h-16`) are visible and fixed during scroll. Click "Inicio" → `/`. Confirm no boilerplate SVGs remain. Verify `public/*.svg` returns empty.

## Migration / Rollout

No migration required. Delete-and-replace on existing files.

## Open Questions

- [ ] **Branding text**: What exact text for the navbar? Proposal says "solo branding" — use project name or placeholder? Decision needed at implementation.
