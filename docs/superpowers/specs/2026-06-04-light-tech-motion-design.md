# Light Tech Motion Design Spec

## Goal

Add motion and interaction to the existing light editorial academic homepage so it feels more aligned with photonics and sensing research without becoming flashy or distracting.

This iteration focuses on:

- page-load entrance motion
- scroll-triggered reveal animations
- hover and focus feedback
- subtle hero glow and motion treatment

It does not redesign the page structure or rewrite homepage content.

## Chosen Direction

The selected direction is a light-tech editorial motion system.

The page should still feel:

- academic
- credible
- readable
- restrained

The motion layer should add:

- a subtle blue-cyan research-tech atmosphere
- clearer interaction feedback
- smoother progression as users scroll through sections

It should not feel:

- like a startup landing page
- like a particle-effect demo
- like an overloaded animated portfolio

## Motion Principles

### Restraint First

Motion should support reading order and interaction affordance, not compete with the content. The homepage is still primarily a research profile.

### Lightweight Implementation

Implementation should use the existing HTML, CSS, and vanilla JavaScript. No animation library should be introduced.

### Accessibility

All motion must respect `prefers-reduced-motion`. When reduced motion is requested, transitions and scroll-triggered reveals should collapse to near-static behavior.

## Motion System

### 1. Hero Entrance

On initial page load:

- the left hero copy should fade in and rise slightly
- the right editorial panel should enter with a small delay
- CTA buttons may fade in last for a gentle staged entrance

The motion should be short and soft, with no large travel distance.

### 2. Scroll Reveal

Major content groups should reveal as they enter the viewport:

- research cards
- project cards
- timeline blocks
- output items
- poster gallery cards
- contact cards

The reveal effect should be a combination of:

- low-distance upward movement
- opacity fade-in
- slight stagger between siblings where practical

The triggering mechanism should use a simple Intersection Observer pattern in the existing script file.

### 3. Hover and Focus Feedback

Interactive elements should gain a clearer response:

- navigation links
- CTA buttons
- inline links
- project cards
- poster cards

The interaction language should include:

- slight upward or forward translation
- soft cyan-blue shadow or glow
- subtle border emphasis

These effects should remain understated and must not cause layout shift.

### 4. Hero Tech Atmosphere

The hero area should gain a very subtle photonics-inspired motion layer:

- faint radial glow behind the hero or summary panel
- slow gradient drift or shimmer-like movement
- emphasis on cool blue-cyan accents rather than strong neon

This treatment should be almost ambient. Users should notice a more alive page, not a visibly animated banner.

## Visual Language

### Color Accent

Motion accents should extend the current light editorial palette with cool research-oriented tones:

- cyan-blue glow
- muted blue-gray edge light
- minimal warm-gold retention for hierarchy only

### Spatial Feel

Movement distances should remain small. Cards should feel like they lift slightly from a paper-like surface, not fly around the screen.

### Timing

Animations should be quick enough to keep the site feeling polished and responsive:

- short for hover/focus
- moderate for page-load entrance
- slightly staggered for grouped reveal sequences

## Technical Scope

### CSS

CSS will handle:

- keyframes for entrance and ambient glow
- hover transitions
- reveal state styles
- reduced-motion fallbacks

### JavaScript

JavaScript will handle:

- adding a ready state for initial hero animation
- observing reveal targets on scroll
- toggling reveal classes once elements enter the viewport

The current navigation logic should remain intact.

## Acceptance Criteria

The motion design is successful when:

- the homepage gains visible but restrained motion polish
- hero, cards, and interactive elements feel more alive
- the site reads as a light academic homepage with subtle tech character
- scrolling through sections feels smoother and more intentional
- reduced-motion users are not forced through animation-heavy behavior
- no extra libraries are added
- existing homepage structure tests still pass
