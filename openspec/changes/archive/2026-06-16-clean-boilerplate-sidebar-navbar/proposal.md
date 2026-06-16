# Proposal: Clean boilerplate + sidebar & navbar

## Intent

Remove default Next.js boilerplate from `create-next-app` and add a desktop layout with fixed sidebar + fixed navbar with a single nav item "Inicio".

## Scope

### In Scope
- Clean `app/layout.tsx` metadata, integrate sidebar + navbar
- Replace `app/page.tsx` landing page with simple "Bienvenido" content
- Simplify `app/globals.css` (keep `@import "tailwindcss"`, remove redundant body styles)
- Delete all 5 default SVGs from `public/`
- Create `components/sidebar.tsx` (fixed, w-64, "Inicio" link)
- Create `components/navbar.tsx` (fixed top bar, branding)
- All UI strings in Spanish

### Out of Scope
- Mobile responsiveness (desktop-only)
- Route groups or multiple layouts
- Additional nav items beyond "Inicio"
- shadcn/ui or any UI library
- Dark mode toggle

## Capabilities

### New Capabilities
- `app-layout`: sidebar + navbar shell wrapping page content

### Modified Capabilities
- None

## Approach

Single root layout pattern. Fixed sidebar (w-64) on the left, fixed navbar (h-16) at top. Children offset with `pl-64 pt-16`. Components built with Tailwind CSS v4 only — no external UI library. Keep Geist fonts as-is. Replace `page.tsx` with a simple centered "Bienvenido" heading.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `app/layout.tsx` | Modified | Clean metadata, add sidebar+navbar wrapper |
| `app/page.tsx` | Modified | Replace welcome page with simple landing |
| `app/globals.css` | Modified | Simplify, keep Tailwind import + Geist vars |
| `public/next.svg` | Deleted | Unused |
| `public/vercel.svg` | Deleted | Unused |
| `public/file.svg` | Deleted | Unused |
| `public/globe.svg` | Deleted | Unused |
| `public/window.svg` | Deleted | Unused |
| `components/sidebar.tsx` | Created | Fixed sidebar with "Inicio" link |
| `components/navbar.tsx` | Created | Fixed top navbar with branding |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| CSS layout conflict | Low | Use Tailwind utilities, test visually |

## Rollback Plan

```bash
git checkout -- app/layout.tsx app/page.tsx app/globals.css
rm -rf components/ public/*.svg
```

## Dependencies

- None

## Success Criteria

- [ ] Sidebar visible on `/` with "Inicio" link
- [ ] Navbar visible with branding text
- [ ] No default Next.js boilerplate visible
- [ ] No unused SVGs in `public/`
- [ ] UI strings consistent in Spanish
