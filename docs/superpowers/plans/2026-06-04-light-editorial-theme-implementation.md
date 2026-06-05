# Light Editorial Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the current academic homepage into a light editorial research site without changing its content architecture.

**Architecture:** Keep the current one-page academic homepage structure and interaction model, then replace the dark portfolio-derived visual system with a warm light palette, lighter surfaces, editorial spacing, and calmer link/button treatments. Use one regression test to lock the theme direction and keep the existing homepage structure test green.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, pytest

---

## File Map

- Modify: `assets/css/style.css`
  - Replace the dark visual assumptions in the academic homepage override section with a light editorial palette and component system.
- Modify: `index.html`
  - Make only minimal markup refinements if needed for the light theme, while preserving section structure and content.
- Create: `tests/test_light_editorial_theme.py`
  - Add a focused regression test that checks for the expected light editorial theme markers in `style.css`.
- Verify: `tests/test_homepage_structure.py`
  - Ensure the existing homepage content structure still passes unchanged.

## Task 1: Add a failing light-theme regression test

**Files:**
- Create: `tests/test_light_editorial_theme.py`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Write the failing test**

```python
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STYLE_CSS = ROOT / "assets" / "css" / "style.css"


def read_styles() -> str:
    return STYLE_CSS.read_text(encoding="utf-8")


def test_light_editorial_theme_markers_present():
    css = read_styles()

    required_markers = (
        "--paper-white:",
        "--surface-1:",
        "--ink-1:",
        "--accent-gold:",
        "--accent-blue-gray:",
        "body.light-editorial-theme",
        ".light-editorial-theme .sidebar",
        ".light-editorial-theme .navbar",
        ".light-editorial-theme .project-card",
    )

    for marker in required_markers:
        assert marker in css
```

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: FAIL because the new light editorial theme tokens and selectors do not exist yet.

- [ ] **Step 3: Commit**

```bash
git add tests/test_light_editorial_theme.py
git commit -m "test: add light editorial theme regression"
```

## Task 2: Implement the light editorial palette and page-level theme

**Files:**
- Modify: `assets/css/style.css`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add light editorial theme tokens near the academic homepage override block**

```css
:root {
  --paper-white: hsl(42, 33%, 97%);
  --surface-1: hsl(36, 24%, 94%);
  --surface-2: hsl(40, 20%, 98%);
  --ink-1: hsl(222, 24%, 18%);
  --ink-2: hsl(218, 13%, 34%);
  --line-soft: hsl(30, 20%, 84%);
  --accent-gold: hsl(35, 45%, 42%);
  --accent-blue-gray: hsl(208, 21%, 42%);
  --shadow-soft: 0 20px 40px hsla(220, 30%, 20%, 0.08);
}
```

- [ ] **Step 2: Apply a page-level class-driven light theme**

```css
body.light-editorial-theme {
  background: var(--paper-white);
  color: var(--ink-2);
}

.light-editorial-theme .academic-homepage {
  background: transparent;
}

.light-editorial-theme .sidebar,
.light-editorial-theme article,
.light-editorial-theme .research-card,
.light-editorial-theme .timeline-block,
.light-editorial-theme .project-card,
.light-editorial-theme .output-item,
.light-editorial-theme .compact-card,
.light-editorial-theme .hero-card {
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  box-shadow: var(--shadow-soft);
}
```

- [ ] **Step 3: Remove dark-surface assumptions inside the academic homepage override section**

```css
.light-editorial-theme .research-card::before,
.light-editorial-theme .timeline-block::before,
.light-editorial-theme .project-card::before,
.light-editorial-theme .output-item::before,
.light-editorial-theme .compact-card::before {
  background: linear-gradient(
    180deg,
    hsla(0, 0%, 100%, 0.75),
    hsla(36, 22%, 96%, 0.96)
  );
}
```

- [ ] **Step 4: Run the light-theme test to verify it passes**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "feat: add light editorial theme palette"
```

## Task 3: Restyle sidebar, navbar, hero, and editorial spacing

**Files:**
- Modify: `assets/css/style.css`
- Modify: `index.html`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add the body class in `index.html`**

```html
<body class="light-editorial-theme">
```

- [ ] **Step 2: Restyle the sidebar and navbar for the light editorial layout**

```css
.light-editorial-theme .sidebar {
  background: hsla(40, 30%, 99%, 0.9);
  backdrop-filter: blur(14px);
}

.light-editorial-theme .navbar {
  background: hsla(40, 30%, 99%, 0.88);
  border: 1px solid var(--line-soft);
  box-shadow: none;
}

.light-editorial-theme .navbar-link {
  color: var(--ink-2);
}

.light-editorial-theme .navbar-link.active {
  color: var(--ink-1);
  background: hsla(35, 35%, 88%, 0.8);
  border-radius: 999px;
}
```

- [ ] **Step 3: Give the hero and section rhythm a calmer editorial treatment**

```css
.light-editorial-theme .hero-lead {
  color: var(--ink-1);
  font-size: clamp(1.15rem, 1rem + 0.7vw, 1.5rem);
  line-height: 1.75;
}

.light-editorial-theme .hero-summary,
.light-editorial-theme .project-body p,
.light-editorial-theme .timeline-text,
.light-editorial-theme .outputs-list p {
  color: var(--ink-2);
}

.light-editorial-theme .content-section {
  margin-top: 56px;
}

.light-editorial-theme .section-tag,
.light-editorial-theme .project-meta,
.light-editorial-theme .project-role,
.light-editorial-theme .skill-label {
  color: var(--accent-gold);
}
```

- [ ] **Step 4: Run regression tests**

Run: `python3 -m pytest tests/test_light_editorial_theme.py tests/test_homepage_structure.py -q`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/style.css tests/test_light_editorial_theme.py tests/test_homepage_structure.py
git commit -m "feat: restyle homepage for light editorial layout"
```

## Task 4: Refine project links, publication list, and mobile readability

**Files:**
- Modify: `assets/css/style.css`
- Verify: `index.html`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Replace dark chip-heavy affordances with lighter editorial links**

```css
.light-editorial-theme .inline-link,
.light-editorial-theme .tag-list li {
  background: transparent;
  border: 1px solid var(--line-soft);
  color: var(--ink-1);
}

.light-editorial-theme .inline-link:hover,
.light-editorial-theme .inline-link:focus {
  background: hsla(35, 45%, 88%, 0.8);
  color: var(--ink-1);
}
```

- [ ] **Step 2: Make publication items feel more like an academic list**

```css
.light-editorial-theme .output-item {
  background: transparent;
  border: 1px solid var(--line-soft);
  box-shadow: none;
}

.light-editorial-theme .output-item strong {
  color: var(--ink-1);
}
```

- [ ] **Step 3: Tighten mobile behavior for the light theme**

```css
@media (max-width: 579px) {
  .light-editorial-theme .sidebar,
  .light-editorial-theme .navbar {
    background: var(--surface-2);
  }

  .light-editorial-theme .project-body,
  .light-editorial-theme .research-card,
  .light-editorial-theme .timeline-block,
  .light-editorial-theme .compact-card {
    padding: 20px;
  }
}
```

- [ ] **Step 4: Run regression tests**

Run: `python3 -m pytest tests/test_light_editorial_theme.py tests/test_homepage_structure.py -q`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "feat: polish light editorial components"
```

## Task 5: Final verification and preview review

**Files:**
- Verify: `index.html`
- Verify: `assets/css/style.css`
- Verify: `assets/js/script.js`
- Verify: `tests/test_light_editorial_theme.py`
- Verify: `tests/test_homepage_structure.py`

- [ ] **Step 1: Run the full focused test suite**

Run: `python3 -m pytest tests/test_light_editorial_theme.py tests/test_homepage_structure.py -q`
Expected: PASS

- [ ] **Step 2: Run diagnostics on edited files**

Run the editor diagnostics for:
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js`

Expected: no diagnostics

- [ ] **Step 3: Review the live preview**

Run: `python3 -m http.server 4173`
Expected: site loads locally and shows:
- warm white background
- light sidebar and navbar
- editorial hero spacing
- softened project and output treatments

- [ ] **Step 4: Commit final verification if implementation files changed during QA**

```bash
git add index.html assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "chore: verify light editorial theme"
```

## Spec Coverage Check

- Goal and scope: covered by Tasks 2-4
- Light editorial palette: covered by Task 2
- Sidebar and navbar redesign: covered by Task 3
- Hero and spacing shift: covered by Task 3
- Project cards and outputs refinement: covered by Task 4
- Responsive preservation and QA: covered by Task 5

## Placeholder Scan

- No `TBD`, `TODO`, or deferred implementation placeholders remain
- File paths, commands, and test content are explicit

## Type and Selector Consistency

- Theme class is consistently `light-editorial-theme`
- Palette tokens are consistently named:
  - `--paper-white`
  - `--surface-1`
  - `--surface-2`
  - `--ink-1`
  - `--ink-2`
  - `--line-soft`
  - `--accent-gold`
  - `--accent-blue-gray`

