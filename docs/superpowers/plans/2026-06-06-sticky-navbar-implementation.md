# Sticky Navbar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage top navigation stay visible while scrolling without changing the current section-highlighting behavior.

**Architecture:** Keep the existing HTML and JavaScript intact, and implement sticky behavior in CSS on the current `.navbar`. Protect the change with one focused stylesheet regression test that locks in sticky positioning, surface styling, and safe layering.

**Tech Stack:** Static HTML, CSS, pytest

---

## File Map

- Modify: `tests/test_light_editorial_theme.py`
  - Add a focused regression test for sticky navbar markers.
- Modify: `assets/css/style.css`
  - Add sticky positioning and light surface rules for `.light-editorial-theme .navbar`.

### Task 1: Add failing coverage for sticky navbar rules

**Files:**
- Modify: `tests/test_light_editorial_theme.py`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add the failing sticky-navbar stylesheet test**

```python
def test_light_editorial_theme_sticky_navbar_rules_present():
    css = read_styles()

    required_markers = (
        ".light-editorial-theme .navbar {",
        "position: sticky;",
        "top: 24px;",
        "z-index: 6;",
        "background: hsla(0, 0%, 100%, 0.88);",
        "backdrop-filter: blur(14px);",
    )

    for marker in required_markers:
        assert marker in css
```

- [ ] **Step 2: Run the stylesheet test to verify it fails**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: FAIL because the stylesheet does not yet include the sticky navbar markers.

- [ ] **Step 3: Commit**

```bash
git add tests/test_light_editorial_theme.py
git commit -m "test: add sticky navbar regression coverage"
```

### Task 2: Implement sticky navbar styling

**Files:**
- Modify: `assets/css/style.css`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add sticky positioning and surface styling in `assets/css/style.css`**

```css
.light-editorial-theme .navbar {
  position: sticky;
  top: 24px;
  z-index: 6;
  background: hsla(0, 0%, 100%, 0.88);
  border: 1px solid rgba(17, 24, 39, 0.08);
  box-shadow: 0 16px 32px hsla(216, 24%, 35%, 0.08);
  backdrop-filter: blur(14px);
}
```

- [ ] **Step 2: Add a mobile-safe top offset override**

```css
@media (max-width: 1023px) {
  .light-editorial-theme .navbar {
    top: 12px;
  }
}
```

- [ ] **Step 3: Run the stylesheet test to verify it passes**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: PASS

- [ ] **Step 4: Run a targeted diagnostics check**

Run diagnostics for:

- `assets/css/style.css`
- `tests/test_light_editorial_theme.py`

Expected: no new diagnostics.

- [ ] **Step 5: Commit**

```bash
git add assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "feat: make homepage navbar sticky"
```
