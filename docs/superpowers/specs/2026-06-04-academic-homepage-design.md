# Academic Homepage Redesign Spec

## Overview

This project adapts the existing `vcard-personal-portfolio` HTML/CSS/JS template into a personal academic homepage for Yikang Peng. The first release is English-first, focused on academic presentation, and uses the existing template as a visual and structural base rather than replacing the stack.

The target outcome is a single-page, continuously scrolling academic homepage that presents research identity, selected projects, education and experience, outputs, CV access, and contact links in a way that feels modern, credible, and easy to maintain.

## Goals

- Reposition the current generic portfolio template as an academic homepage
- Keep the site English-first for academic and international audiences
- Present both research identity and selected project work
- Launch the first version from CV content plus supplementary project materials
- Reduce template-like filler and replace it with accurate personal information
- Preserve lightweight static-site deployment

## Non-Goals

- No CMS or backend integration in the first version
- No blog system
- No contact form processing
- No advanced filtering, modal-heavy interactions, or portfolio-style category browsing
- No bilingual implementation in the first version

## Users and Primary Tasks

### Target Visitors

- Professors, supervisors, and academic collaborators
- Graduate admissions reviewers or research recruiters
- Peers who want to understand research interests and background
- Project collaborators who need quick access to links and CV

### Key Visitor Tasks

- Understand who Yikang Peng is within a few seconds
- Learn current affiliation, interests, and research direction
- Review selected projects and relevant experience
- Access publications or research outputs
- Download CV and open external academic/profile links
- Contact Yikang Peng by email or professional profile

## Current Template Constraints

- The project is a static HTML/CSS/JavaScript site
- All content is currently hard-coded in `index.html`
- The template uses section switching through `article[data-page]` and `.active` state classes
- The current content structure and copy are portfolio/designer oriented

These constraints support a lightweight redesign, but the interaction model must change from tabbed page switching to continuous scrolling with anchor navigation.

## Chosen Direction

The approved direction is a modern research-profile homepage:

- English-first
- Single-page continuous scrolling
- Academic tone with moderate personal branding
- Strong emphasis on research identity, selected projects, and CV access
- Existing visual base retained where it supports a professional academic presentation

## Information Architecture

The first release uses the following section order:

1. Hero
2. About
3. Research Interests
4. Selected Projects
5. Education & Experience
6. Publications / Research Outputs
7. CV & Links
8. Contact

## Content Design

### 1. Hero

Purpose:
- Establish identity and current role immediately
- Provide direct access to CV and contact

Content:
- Name
- Current identity line (student / researcher / affiliation)
- Institution or school
- One-sentence academic positioning statement
- Short research keywords line
- Primary CTAs: `Download CV`, `Contact`

### 2. About

Purpose:
- Expand on academic background and interests

Content:
- One concise academic bio paragraph
- Focus on background, research curiosity, methods, and current focus
- Tone should read like an academic bio, not a marketing pitch

### 3. Research Interests

Purpose:
- Make research themes quickly scannable

Content:
- Three to five research directions
- Each direction uses a short title plus one-sentence explanation

Presentation:
- Compact cards or two-column list
- Avoid long paragraph blocks

### 4. Selected Projects

Purpose:
- Show concrete research- or project-based work

Content:
- Three to five featured projects in the first release
- For each project:
  - Title
  - Time or context
  - One sentence defining the problem
  - One sentence describing Yikang Peng's contribution
  - Optional links: GitHub, demo, poster, report, paper

Presentation:
- Card layout remains acceptable, but content should emphasize problem, method, contribution, and outcome rather than visual-thumbnail-first presentation

### 5. Education & Experience

Purpose:
- Provide timeline credibility and background

Content:
- Education timeline
- Research, internship, assistantship, or other relevant experience timeline
- Each entry stays within two to three lines
- Emphasize topic, role, and outputs rather than generic responsibility copy

### 6. Publications / Research Outputs

Purpose:
- Offer academic evidence of work

Content:
- If formal publications exist, list title, venue, year, and authors
- If publication list is still small, the section may be titled `Selected Outputs`
- Acceptable item types include papers, posters, reports, competition results, and open-source outputs

Presentation:
- Prefer readable list format over highly visual cards

### 7. CV & Links

Purpose:
- Centralize high-value external actions

Content:
- Download CV
- Email
- GitHub
- LinkedIn
- Google Scholar
- Any additional academic homepage or profile link if available

Presentation:
- This section should be highly visible
- Core links should also be echoed in the persistent profile area

### 8. Contact

Purpose:
- End the page with a simple action point

Content:
- Short invitation to connect
- Email and external profile links
- Optional line indicating openness to collaboration or graduate opportunities

Non-content:
- No complex contact form in the first release

## Template Mapping

The redesign should reuse the current codebase selectively:

- Sidebar concept is retained, but content is rewritten for academic identity
- Navbar is converted from tab switching to in-page anchor navigation
- `About` content region becomes Hero + About + Research Interests
- `Resume` region becomes Education & Experience, and may also absorb a lightweight methods/skills subsection if justified by CV content
- `Portfolio` region becomes Selected Projects
- `Blog`, `Testimonials`, `Clients`, map embed, and contact form are removed

## Visual Direction

### Tone

Keywords:
- clean
- academic
- modern
- credible

The site should feel more like a research homepage than a designer portfolio. Visual polish supports readability and trust rather than visual spectacle.

### Sidebar / Profile Area

- Keep the current left-side profile card concept on desktop
- Show photo, name, role, institution, email, and key links
- Preserve quick scanning and persistent access to identity and contact details
- On mobile, collapse into a compact top card or expandable panel

### Main Content Area

- Use continuous scrolling sections
- Strengthen spacing rhythm and hierarchy
- Keep section titles consistent
- Ensure the hero introduces identity quickly without overloading the first screen

### Project Presentation

- Remove current category filters and portfolio taxonomy
- Use academic project cards with emphasis on:
  - research question
  - method or task
  - contribution
  - outputs or links

### Outputs Presentation

- Use lists rather than image-heavy cards
- Allow subtle highlight treatment for especially important items

## Interaction Design

- Replace current page-toggle behavior with anchor-based navigation
- Support smooth scrolling between sections
- Reduce unnecessary interactive complexity
- Avoid modal-based content unless a later content need justifies it
- Keep the site stable, readable, and lightweight

## Responsive Strategy

- Desktop keeps a prominent profile area and a clear main reading column
- Mobile prioritizes readable typography and simple vertical flow
- Projects and outputs stack vertically on smaller screens
- Navigation should remain easy to access without requiring precision interactions

## Content Sourcing Strategy

The first release combines:

- Existing CV content as the baseline source of truth
- Additional project materials supplied by the user

Content rules:

- No template placeholder copy may remain
- Missing information may be omitted or kept as minimal, explicit placeholders during drafting, but not in the final public version
- The first release should favor accuracy and clarity over quantity

## Technical Direction

### Stack

- Continue using static HTML, CSS, and JavaScript
- Keep deployment simple and compatible with static hosting

### File-Level Direction

- `index.html` remains the main content source for the first release
- `assets/css/style.css` is updated to support continuous-scroll layout and academic styling refinements
- `assets/js/script.js` is simplified to match the new navigation and remove unused template interactions

### Component-Level Changes

- Remove testimonial modal logic if testimonials are deleted
- Remove portfolio filter logic if project categories are removed
- Remove contact form enable/disable logic if no form remains
- Add anchor navigation support and any active-section highlighting only if it stays lightweight

## Error Handling and Content Risks

### Content Risks

- CV extraction may not provide perfect text structure
- Project materials may vary in completeness
- Some sections may need graceful omission if source material is incomplete

### Handling Strategy

- Prioritize verified content from the CV and user-supplied material
- If a section lacks enough content, reduce it rather than padding it
- Ensure all outbound links are validated before publishing

## Testing Strategy

The implementation phase should validate:

- Anchor navigation behavior
- Responsive layout at the existing breakpoints
- Removal of dead interactions from the original template
- Correct rendering of all updated sections and external links
- CV download link behavior
- Basic accessibility checks for headings, link labels, and keyboard navigation

Automated testing is optional for this static site; focused manual verification is likely sufficient unless JavaScript behavior becomes more complex.

## Acceptance Criteria

- The site reads as an academic homepage rather than a generic portfolio
- The homepage is English-first and continuous-scroll
- Navigation links scroll to the correct sections
- Template filler content is removed
- The final sections include identity, research interests, selected projects, experience, outputs, CV access, and contact
- The site remains responsive and easy to scan on desktop and mobile
- The first release can be filled primarily from CV content plus user project materials

## Open Inputs Needed Before Implementation

- Final academic bio copy
- Final project list and supporting links
- Final publication/output entries
- Final profile links and preferred contact points
- Preferred profile photo or avatar treatment
