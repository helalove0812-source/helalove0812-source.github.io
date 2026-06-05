# Light Editorial Theme Design

## Goal

Convert the current academic homepage from a dark portfolio-inspired presentation into a light editorial research homepage with a warm, magazine-like reading experience.

The redesign should preserve the existing content architecture and section order while changing the visual tone, spacing, and component treatment so the site feels closer to a high-quality personal academic homepage than a product or portfolio site.

## Scope

This change covers:

- Theme palette and surface system
- Typography emphasis and section spacing
- Sidebar, navbar, hero, project cards, outputs list, and contact presentation
- Minor component refinements needed to support the new visual direction

This change does not cover:

- Rewriting the site content structure
- Adding new sections or new data sources
- Introducing a dark/light toggle
- Replacing the existing JavaScript interaction model beyond what the current layout already needs

## Visual Direction

The approved direction is a light editorial theme closest to a magazine-style academic homepage.

Key traits:

- Warm white page background instead of dark charcoal
- Deep ink text instead of pure black
- Soft gray-beige section surfaces instead of heavy dark cards
- Low-saturation accent colors, primarily muted gold and blue-gray
- Stronger hierarchy through typography and whitespace rather than contrast-heavy blocks

The site should feel:

- clean
- academic
- editorial
- restrained
- credible

It should not feel:

- like a SaaS landing page
- like a startup dashboard
- like a conventional lab template with harsh blue accents
- like a portfolio built around thick dark cards

## Layout Strategy

The existing HTML structure remains the foundation. The redesign should come primarily from CSS changes and only minimal markup adjustments if required.

### Sidebar

The left sidebar stays as the persistent identity column, but its treatment changes from a dark card to a soft fixed panel.

Requirements:

- Use a light surface with thin border and subtle shadow
- Keep the portrait, name, title, affiliation, and contact information
- Reduce the “widget” feeling and make it read more like a profile column
- Keep mobile collapse behavior intact

### Main Content

The main content area should read like an editorial column with clearer vertical rhythm.

Requirements:

- Increase section spacing
- Reduce the visual weight of repeated card treatments
- Make headings and intro copy carry more of the hierarchy
- Keep anchor navigation and section ordering unchanged

### Hero

The hero should become the clearest expression of the editorial direction.

Requirements:

- Use larger, calmer typography
- Keep the summary readable with a narrower text measure
- Preserve the action buttons, but restyle them as light editorial controls
- Keep the highlights block, but make it feel like an annotation panel rather than a dark info card

## Component Design

### Navigation

- Navbar should become a light, semi-floating strip or soft bordered bar
- Active state should rely on subtle background, underline, or border treatment
- Avoid strong saturated fills

### Research Cards

- Keep the grid layout
- Use very light surfaces and thin separators
- Make cards feel informational rather than promotional

### Project Cards

- Keep project content and featured poster image
- Lighten card surfaces, borders, and shadows
- Increase whitespace around titles and project metadata
- Preserve link affordances, but replace heavy pills with lighter editorial buttons or text-link chips

### Outputs List

- Shift closer to publication list styling
- Keep PDF access visible
- Reduce capsule/button dominance so the list reads more like academic output than product features

### Contact Area

- Present contact as a light note or closing section
- Make it simple and calm
- Keep email, phone, LinkedIn, and CV actions intact

## Color System

The palette should move to a warm editorial set.

Suggested system:

- Page background: warm off-white / paper white
- Surface background: very light beige-gray
- Primary text: deep ink gray
- Secondary text: muted neutral gray
- Accent one: restrained gold-brown
- Accent two: cool blue-gray for subtle technical balance
- Borders: faint warm gray
- Shadows: soft and low contrast

The exact hex values can be tuned during implementation, but the palette must stay low saturation and readable.

## Typography

Typography should do more work than surfaces.

Requirements:

- Increase the sense of hierarchy in section headings and hero copy
- Keep body text highly readable and not overly compressed
- Preserve a professional academic tone
- Avoid decorative display styles or dramatic font contrast

The existing font stack can remain if it supports the editorial tone sufficiently; changing the font is optional and not required for this phase.

## Imagery

### Portrait

- Keep the current profile photo
- Restyle its framing so it feels cleaner in a light theme
- Avoid thick dark framing

### Featured Poster

- Keep the poster image in the featured project
- Let it function as the strongest visual element on the page
- Ensure the poster does not overpower text or feel like a portfolio thumbnail wall

## Responsive Behavior

The light theme must preserve the current responsive behavior.

Requirements:

- Sidebar remains collapsible on smaller screens
- Layout should still stack cleanly on mobile
- Light surfaces and borders must remain readable on small screens
- Buttons and inline links must remain tappable and legible

## Implementation Strategy

Implementation should be conservative and CSS-led.

Recommended approach:

1. Keep the current content structure and JavaScript behavior
2. Replace dark palette assumptions with a warm light palette
3. Retune spacing, borders, shadows, and component density
4. Make small HTML tweaks only if necessary for better visual grouping

This keeps risk low and avoids reworking content during a purely visual redesign.

## Testing

The change should be verified by:

- Existing homepage structure regression test continuing to pass
- Manual review in local preview on desktop and mobile widths
- Diagnostics check for edited files

Additional tests are not required unless the HTML structure changes materially.

## Acceptance Criteria

The redesign is successful when:

- The homepage clearly reads as a light academic editorial site
- The current content structure remains intact
- The page no longer feels like a dark portfolio template
- Research, projects, and publications remain easy to scan
- The sidebar, hero, and project cards all visually belong to the same light system
- Existing structure tests still pass
