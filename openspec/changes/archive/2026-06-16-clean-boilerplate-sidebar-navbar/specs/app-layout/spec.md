# App-Layout Specification

## Purpose

The app-layout capability provides the desktop chrome shell — a fixed sidebar with navigation and a fixed top navbar — wrapping all page content.

## Requirements

### Requirement: Layout chrome

The system MUST render a full-viewport layout with three structural regions: a fixed sidebar (`w-64`), a fixed top navbar (`h-16`), and a scrollable content area offset as `pl-64 pt-16`.

#### Scenario: Happy path renders chrome shell

- GIVEN the app is loaded at any route
- WHEN the layout renders
- THEN the sidebar is visible on the left with width `w-64`
- AND the navbar is visible at the top with height `h-16`
- AND the content area is offset by `pl-64 pt-16` so nothing is hidden behind fixed elements

### Requirement: Sidebar navigation

The sidebar MUST display a single navigation link labeled "Inicio" pointing to `/`.

#### Scenario: Navigation link renders

- GIVEN the layout is rendered
- WHEN the user inspects the sidebar
- THEN a link with the text "Inicio" MUST be present

#### Scenario: Clicking Inicio navigates to home

- GIVEN the user is on any page
- WHEN the user clicks "Inicio" in the sidebar
- THEN the browser navigates to `/`

### Requirement: Active navigation

The system SHOULD mark the active navigation link with a distinct visual style.

#### Scenario: Inicio is marked active on home

- GIVEN the user is on `/`
- WHEN the sidebar renders
- THEN the "Inicio" link SHOULD have an active visual state (e.g., highlighted or selected style)

### Requirement: Fixed positioning

The sidebar and navbar MUST remain fixed during content scrolling.

#### Scenario: Sidebar stays fixed while content scrolls

- GIVEN the layout is rendered with content taller than the viewport
- WHEN the user scrolls the content area
- THEN the sidebar remains visible and does not scroll
- AND the navbar remains visible and does not scroll
- AND the content area scrolls independently

### Requirement: Navbar branding

The navbar MUST display branding text. The branding text MAY be the project name or a short label. All visible UI strings MUST use Spanish.

#### Scenario: Navbar shows branding

- GIVEN the layout is rendered
- WHEN the user inspects the navbar
- THEN branding text is visible
- AND all UI strings in the layout are in Spanish
