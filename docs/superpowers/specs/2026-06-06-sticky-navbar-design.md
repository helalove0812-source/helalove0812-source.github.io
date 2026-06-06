# Sticky Navbar Design Spec

## Goal

Make the top navigation bar stay visible while the page scrolls so section switching remains convenient on long-form academic content pages.

This iteration focuses on:

- sticky behavior for the existing top navigation
- visual separation from scrolling content
- compatibility with the current light editorial theme
- safe behavior on desktop and mobile layouts

It does not change the left profile sidebar, homepage information architecture, or section content.

## Chosen Direction

The selected direction is a CSS-first sticky navbar.

The navigation should:

- remain attached to the top area of the main content column
- stay readable above scrolling sections
- keep the current active-link highlighting behavior
- feel integrated with the existing light academic editorial style

It should not:

- become a large floating toolbar
- cover important hero copy
- require extra JavaScript for scroll-state switching

## Interaction Principles

### Keep It Minimal

This is a usability improvement, not a redesign. The smallest stable implementation is preferred.

### Preserve Existing Behavior

The current anchor navigation and active-section highlighting should continue to work exactly as they do now.

### Avoid Visual Noise

Because the homepage already has reveal motion and hover effects, the sticky navbar should use restrained styling so it does not compete with the content.

## Navbar Behavior

### 1. Sticky Positioning

The existing `.navbar` should use sticky positioning inside the main content column.

Expected behavior:

- before the page reaches the navigation area, the navbar appears in normal document flow
- once the user scrolls past it, the navbar stays pinned near the top of the viewport
- when the user continues scrolling through sections, the navbar remains visible

### 2. Visual Surface

While sticky, the navbar should still feel like part of the page rather than a detached overlay.

The surface should include:

- a solid or near-solid light background
- a subtle border
- a soft shadow or blur only if needed for legibility

The result should help the navigation stand out against section content without looking heavy.

### 3. Responsive Safety

On smaller screens, the sticky navbar must remain usable:

- it should not cover the hero title or buttons
- it should keep enough spacing from the top edge
- horizontally scrollable nav behavior, if already present, must remain intact

## Technical Scope

### HTML

No structural HTML changes are required unless a test hook is needed.

### CSS

CSS should handle:

- sticky positioning for `.navbar`
- top offset
- z-index
- background, border, and shadow treatment
- any mobile-safe spacing adjustments

### JavaScript

No new JavaScript behavior is required. The existing active-link logic remains unchanged.

## Acceptance Criteria

The sticky navbar design is successful when:

- the top navigation remains visible while scrolling long sections
- the sticky state does not block or visually clash with content
- the current active-link state still updates correctly
- the layout remains stable on desktop and mobile
- no extra JavaScript is added for sticky behavior
