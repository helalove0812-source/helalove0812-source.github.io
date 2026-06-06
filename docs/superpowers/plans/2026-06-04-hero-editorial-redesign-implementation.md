# Hero Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the homepage hero into an editorial two-column academic cover with a mixed academic-profile and research-snapshot panel.

**Architecture:** Keep the existing one-page homepage and navigation behavior, then replace the current hero right column content and tighten the hero-specific CSS overrides. Use focused regression tests to lock the new hero information model and the editorial surface treatment before changing HTML and CSS.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, pytest

---

## File Map

- Modify: `index.html`
  - Replace the current `Highlights` hero card markup with the mixed editorial panel structure.
- Modify: `assets/css/style.css`
  - Add hero-specific editorial layout, grouping, spacing, and panel styling on top of the current light theme.
- Modify: `tests/test_homepage_structure.py`
  - Update homepage assertions so the new hero panel content is required.
- Modify: `tests/test_light_editorial_theme.py`
  - Add hero editorial surface and grouping assertions to protect the redesign.

## Task 1: Add failing tests for the new hero panel content

**Files:**
- Modify: `tests/test_homepage_structure.py`
- Modify: `tests/test_light_editorial_theme.py`
- Test: `tests/test_homepage_structure.py`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Write the failing content test in `tests/test_homepage_structure.py`**

```python
def test_homepage_includes_editorial_hero_panel_content():
    html = read_homepage()

    required_strings = (
        "Academic Profile",
        "Research Snapshot",
        "School",
        "Degree",
        "Expected Graduation",
        "Current Project",
        "Recent Outputs",
        "CLEO 2026, CLEO-PR 2026, ACP 2025",
    )

    for text in required_strings:
        assert text in html
```

- [ ] **Step 2: Write the failing hero-style test in `tests/test_light_editorial_theme.py`**

```python
def test_light_editorial_theme_editorial_hero_panel_rules_present():
    css = read_styles()

    required_markers = (
        ".hero-panel {",
        ".hero-panel-section {",
        ".hero-panel-label {",
        ".hero-panel-value {",
        ".light-editorial-theme .hero-card {",
        ".light-editorial-theme .hero-panel-section + .hero-panel-section {",
        ".light-editorial-theme .hero-panel-label {",
        ".light-editorial-theme .hero-panel-value {",
    )

    for marker in required_markers:
        assert marker in css
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `python3 -m pytest tests/test_homepage_structure.py tests/test_light_editorial_theme.py -q`
Expected: FAIL because the hero still uses the old `Highlights` card and the new hero panel CSS selectors do not exist.

- [ ] **Step 4: Commit**

```bash
git add tests/test_homepage_structure.py tests/test_light_editorial_theme.py
git commit -m "test: add hero editorial redesign coverage"
```

## Task 2: Replace the hero card markup with the mixed panel structure

**Files:**
- Modify: `index.html`
- Test: `tests/test_homepage_structure.py`

- [ ] **Step 1: Replace the current hero card block in `index.html`**

```html
<div class="content-card hero-card hero-panel">
  <section class="hero-panel-section">
    <p class="hero-panel-eyebrow">Academic Profile</p>
    <div class="hero-panel-row">
      <p class="hero-panel-label">School</p>
      <p class="hero-panel-value">Sun Yat-sen University</p>
    </div>
    <div class="hero-panel-row">
      <p class="hero-panel-label">Degree</p>
      <p class="hero-panel-value">B.Eng. in Microelectronics Science and Technology</p>
    </div>
    <div class="hero-panel-row">
      <p class="hero-panel-label">Expected Graduation</p>
      <p class="hero-panel-value">June 2027</p>
    </div>
  </section>

  <section class="hero-panel-section">
    <p class="hero-panel-eyebrow">Research Snapshot</p>
    <div class="hero-panel-row">
      <p class="hero-panel-label">Focus</p>
      <p class="hero-panel-value">Wearable photonic sensing, integrated photonics, flexible and polymer optical fibers</p>
    </div>
    <div class="hero-panel-row">
      <p class="hero-panel-label">Current Project</p>
      <p class="hero-panel-value">Optical Strain Sensor Based on Dye-Doped Polymer Optical Fiber</p>
    </div>
    <div class="hero-panel-row">
      <p class="hero-panel-label">Recent Outputs</p>
      <p class="hero-panel-value">CLEO 2026, CLEO-PR 2026, ACP 2025</p>
    </div>
  </section>
</div>
```

- [ ] **Step 2: Run the homepage structure test to verify it passes**

Run: `python3 -m pytest tests/test_homepage_structure.py -q`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add index.html tests/test_homepage_structure.py
git commit -m "feat: replace hero highlights with editorial panel"
```

## Task 3: Implement editorial hero panel styling and top-of-page rhythm

**Files:**
- Modify: `assets/css/style.css`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add base structural styles for the new hero panel**

```css
.hero-panel {
  display: grid;
  gap: 18px;
}

.hero-panel-section {
  display: grid;
  gap: 12px;
}

.hero-panel-row {
  display: grid;
  gap: 4px;
}

.hero-panel-label {
  font-size: var(--fs-7);
  font-weight: var(--fw-500);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.hero-panel-value {
  font-size: var(--fs-6);
  line-height: 1.7;
}
```

- [ ] **Step 2: Add light editorial hero panel styling**

```css
.light-editorial-theme .hero-card {
  display: grid;
  gap: 18px;
  padding: 28px;
  background: linear-gradient(180deg, hsla(42, 40%, 99%, 0.98), hsla(40, 24%, 96%, 0.95));
  box-shadow: 0 18px 32px hsla(220, 18%, 18%, 0.06);
}

.light-editorial-theme .hero-panel-section + .hero-panel-section {
  padding-top: 18px;
  border-top: 1px solid var(--line-soft);
}

.light-editorial-theme .hero-panel-eyebrow,
.light-editorial-theme .hero-panel-label {
  color: var(--accent-gold);
}

.light-editorial-theme .hero-panel-value {
  color: var(--ink-1);
}
```

- [ ] **Step 3: Improve hero spacing against the navbar**

```css
.light-editorial-theme .hero {
  gap: 40px;
}

@media (min-width: 1024px) {
  .light-editorial-theme .academic-homepage {
    padding-top: 116px;
  }
}
```

- [ ] **Step 4: Run the light-theme tests to verify they pass**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "feat: style editorial hero panel"
```

## Task 4: Final verification of the hero redesign

**Files:**
- Verify: `index.html`
- Verify: `assets/css/style.css`
- Verify: `tests/test_homepage_structure.py`
- Verify: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Run focused regression tests**

Run: `python3 -m pytest tests/test_homepage_structure.py tests/test_light_editorial_theme.py -q`
Expected: PASS

- [ ] **Step 2: Run diagnostics on edited files**

Run the editor diagnostics for:
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/tests/test_homepage_structure.py`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/tests/test_light_editorial_theme.py`

Expected: no diagnostics

- [ ] **Step 3: Verify the local preview**

Run: `python3 -m http.server 4173`
Expected:
- hero left column remains unchanged in content
- right column shows `Academic Profile` and `Research Snapshot`
- no dark residual hero card remains
- navbar no longer visually crowds the hero

- [ ] **Step 4: Commit final QA if any follow-up change is required**

```bash
git add index.html assets/css/style.css tests/test_homepage_structure.py tests/test_light_editorial_theme.py
git commit -m "chore: verify hero editorial redesign"
```

## Spec Coverage Check

- Goal and scope: covered by Tasks 2-4
- Editorial hero direction: covered by Tasks 2-3
- Mixed right-side panel: covered by Task 2
- Surface and spacing refinement: covered by Task 3
- Responsive and regression safety: covered by Task 4

## Placeholder Scan

- No placeholders remain
- File paths, code snippets, commands, and expectations are explicit

## Type and Selector Consistency

- New hero panel selectors are consistently named:
  - `.hero-panel`
  - `.hero-panel-section`
  - `.hero-panel-row`
  - `.hero-panel-eyebrow`
  - `.hero-panel-label`
  - `.hero-panel-value`
- The panel content strings match the approved spec wording
