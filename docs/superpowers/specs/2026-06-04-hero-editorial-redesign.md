# Hero Editorial Redesign Spec

## Goal

Refine the homepage hero into a cleaner editorial academic cover that better matches the `web-design` reference library while preserving the existing one-page academic homepage structure.

This iteration focuses only on the hero area:

- left column hero copy
- right column summary panel
- top navigation spacing and relationship to the hero

It does not redesign the rest of the page structure yet.

## Design Direction

The chosen direction is an editorial homepage hero with a mixed right-side information panel.

The visual reference should lean toward:

- Cream Editorial from the external `web-design` style seeds
- light, magazine-like hierarchy
- restrained academic tone
- high readability and clear section contrast

The hero should feel:

- calm
- credible
- editorial
- academic

It should not feel:

- like a portfolio dashboard
- like a dark residual template block
- like two unrelated columns stitched together

## Structure

### Left Column

The left side remains the primary narrative area and keeps:

- eyebrow label
- name
- research positioning sentence
- short supporting summary
- two CTA buttons

The copy remains mostly unchanged in this iteration. The redesign is primarily presentational.

### Right Column

The current `Highlights` bullet card is replaced conceptually by a mixed panel with two layers of information:

#### Academic Profile

- School
- Degree
- Expected Graduation

#### Research Snapshot

- Focus
- Current Project
- Recent Outputs

This panel should read more like a compact academic dossier than a marketing highlight card.

## Visual Changes

### Hero Layout

- Keep the two-column hero layout on desktop
- Increase the sense of separation and rhythm between the text column and the right-side panel
- Make the hero feel anchored below the floating navbar rather than crowded by it

### Right Panel Styling

- Remove the dark-card visual residue from the current `content-card` treatment
- Use a light surface with subtle border and low-contrast depth
- Introduce internal grouping between “Academic Profile” and “Research Snapshot”
- Replace the unordered highlight bullets with short label-value rows or compact grouped items

### Typography

- Keep the current body font stack if needed for stability
- Strengthen hierarchy through spacing, label treatment, and heading weight
- Ensure all hero text stays fully readable and does not clip

### Navigation Relationship

- Preserve the existing navbar behavior and links
- Improve its spacing relationship with the hero so it reads like a floating navigation layer above an editorial cover
- Avoid visual overlap or cramped composition in the top-right area

## Content Mapping

The right panel content should map as follows:

### Academic Profile

- School: Sun Yat-sen University
- Degree: B.Eng. in Microelectronics Science and Technology
- Expected Graduation: June 2027

### Research Snapshot

- Focus: Wearable photonic sensing, integrated photonics, flexible and polymer optical fibers
- Current Project: Optical Strain Sensor Based on Dye-Doped Polymer Optical Fiber
- Recent Outputs: CLEO 2026, CLEO-PR 2026, ACP 2025

## Implementation Scope

This iteration should preferably be completed with:

- minor HTML updates in the hero block
- focused CSS updates in the academic homepage override section

No JavaScript changes are required unless layout behavior exposes a real issue.

## Acceptance Criteria

The redesign is successful when:

- the hero no longer contains a generic “Highlights” bullet card
- the right-side panel reads as an academic profile plus research snapshot
- the hero feels visually unified with the light editorial theme
- the navbar no longer visually crowds the hero composition
- the page remains responsive and readable
- current homepage structure tests continue to pass
