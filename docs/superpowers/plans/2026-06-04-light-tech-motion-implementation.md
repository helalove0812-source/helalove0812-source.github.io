# Light Tech Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add restrained light-tech motion to the academic homepage through hero entrance, scroll reveal, hover feedback, and reduced-motion-safe behavior.

**Architecture:** Keep the current one-page homepage structure and light editorial theme, then layer motion in three places: HTML reveal hooks, CSS animation states, and vanilla JavaScript Intersection Observer logic. Protect the work with focused string-based regression tests for markup, styles, and script markers before changing production files.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, pytest

---

## File Map

- Modify: `index.html`
  - Add reveal hooks to sections, cards, and poster items without restructuring content.
- Modify: `assets/css/style.css`
  - Add motion tokens, entrance keyframes, reveal states, hover glow treatment, hero ambient glow, and `prefers-reduced-motion` fallbacks.
- Modify: `assets/js/script.js`
  - Add ready-state class and Intersection Observer reveal logic while preserving current sidebar and nav behavior.
- Modify: `tests/test_homepage_structure.py`
  - Require motion-related markup hooks in the homepage.
- Modify: `tests/test_light_editorial_theme.py`
  - Require motion selectors, hover states, and reduced-motion rules in the stylesheet.
- Create: `tests/test_motion_script.py`
  - Lock in the new motion script markers and reduced-motion-safe observer behavior.

## Task 1: Add failing tests for motion markup, styles, and script hooks

**Files:**
- Modify: `tests/test_homepage_structure.py`
- Modify: `tests/test_light_editorial_theme.py`
- Create: `tests/test_motion_script.py`
- Test: `tests/test_homepage_structure.py`
- Test: `tests/test_light_editorial_theme.py`
- Test: `tests/test_motion_script.py`

- [ ] **Step 1: Add the failing homepage markup test in `tests/test_homepage_structure.py`**

```python
def test_homepage_includes_motion_reveal_hooks():
    html = read_homepage()

    required_strings = (
        'class="hero-text" data-reveal="hero-copy"',
        'class="content-card hero-card hero-panel" data-reveal="hero-panel"',
        'class="research-card" data-reveal="card"',
        'class="project-card" data-reveal="card"',
        'class="timeline-block" data-reveal="card"',
        'class="output-item" data-reveal="card"',
        'class="poster-card" data-reveal="card"',
        'class="contact-card compact-card" data-reveal="card"',
    )

    for text in required_strings:
        assert text in html
```

- [ ] **Step 2: Add the failing stylesheet test in `tests/test_light_editorial_theme.py`**

```python
def test_light_editorial_theme_motion_rules_present():
    css = read_styles()

    required_markers = (
        "--glow-cyan:",
        "@keyframes heroFadeRise {",
        "@keyframes ambientGlowDrift {",
        "[data-reveal] {",
        "[data-reveal].is-visible {",
        ".page-ready .hero-text {",
        ".page-ready .hero-panel {",
        ".light-editorial-theme .project-card:hover,",
        ".light-editorial-theme .poster-card:hover,",
        "@media (prefers-reduced-motion: reduce) {",
    )

    for marker in required_markers:
        assert marker in css
```

- [ ] **Step 3: Create the failing script test in `tests/test_motion_script.py`**

```python
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCRIPT_JS = ROOT / "assets" / "js" / "script.js"


def read_script() -> str:
    return SCRIPT_JS.read_text(encoding="utf-8")


def test_motion_script_contains_ready_state_and_reveal_observer():
    script = read_script()

    required_markers = (
        "const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));",
        "document.body.classList.add('page-ready');",
        "window.matchMedia('(prefers-reduced-motion: reduce)')",
        "const revealObserver = new IntersectionObserver(",
        "entry.target.classList.add('is-visible');",
        "revealObserver.unobserve(entry.target);",
    )

    for marker in required_markers:
        assert marker in script
```

- [ ] **Step 4: Run tests to verify they fail**

Run: `python3 -m pytest tests/test_homepage_structure.py tests/test_light_editorial_theme.py tests/test_motion_script.py -q`
Expected: FAIL because the homepage does not yet have reveal hooks, the stylesheet does not yet define the motion system, and the script does not yet include reveal logic.

- [ ] **Step 5: Commit**

```bash
git add tests/test_homepage_structure.py tests/test_light_editorial_theme.py tests/test_motion_script.py
git commit -m "test: add motion system regression coverage"
```

## Task 2: Add motion hooks to homepage markup

**Files:**
- Modify: `index.html`
- Test: `tests/test_homepage_structure.py`

- [ ] **Step 1: Add reveal attributes to the hero copy and hero panel in `index.html`**

```html
<div class="hero-text" data-reveal="hero-copy">
  <p class="section-eyebrow">Academic Homepage</p>
  <h2 class="hero-name">Yikang Peng</h2>
  <p class="hero-lead">
    Undergraduate researcher working on wearable photonic sensing, integrated photonics,
    flexible polymer optical fibers, optical sensing mechanisms, and portable integrated
    optical sensing systems for human motion and healthcare monitoring.
  </p>
  <p class="hero-summary">
    I am a Bachelor of Engineering candidate in Microelectronics Science and Technology at
    Sun Yat-sen University. My work combines photonic device design, fiber-based sensing,
    embedded readout systems, and intelligent signal processing to build practical optical
    sensing platforms for wearable and healthcare applications.
  </p>
  <div class="hero-actions">
    <a href="./assets/documents/CV_YikangPeng_SYSU.pdf" class="form-btn">
      <ion-icon name="download-outline"></ion-icon>
      <span>Download CV</span>
    </a>
    <a href="#contact" class="form-btn secondary-btn">
      <ion-icon name="mail-outline"></ion-icon>
      <span>Contact</span>
    </a>
  </div>
</div>

<div class="content-card hero-card hero-panel" data-reveal="hero-panel">
```

- [ ] **Step 2: Add reveal attributes to cards and blocks throughout the page**

```html
<article class="research-card" data-reveal="card">
...
<article class="project-card" data-reveal="card">
...
<div class="timeline-block" data-reveal="card">
...
<article class="output-item" data-reveal="card">
...
<figure class="poster-card" data-reveal="card">
...
<article class="contact-card compact-card" data-reveal="card">
```

- [ ] **Step 3: Run the homepage structure test to verify it passes**

Run: `python3 -m pytest tests/test_homepage_structure.py -q`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add index.html tests/test_homepage_structure.py
git commit -m "feat: add homepage motion reveal hooks"
```

## Task 3: Implement CSS motion system and reduced-motion fallbacks

**Files:**
- Modify: `assets/css/style.css`
- Test: `tests/test_light_editorial_theme.py`

- [ ] **Step 1: Add motion tokens and keyframes near the light editorial theme variables**

```css
:root {
  --glow-cyan: hsla(192, 85%, 58%, 0.18);
  --glow-cyan-strong: hsla(196, 88%, 56%, 0.28);
  --lift-soft: 0 24px 48px hsla(215, 42%, 30%, 0.12);
  --motion-fast: 180ms;
  --motion-mid: 420ms;
  --motion-slow: 1200ms;
}

@keyframes heroFadeRise {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes ambientGlowDrift {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 0.42;
  }
  50% {
    transform: translate3d(8px, -10px, 0) scale(1.03);
    opacity: 0.58;
  }
  100% {
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 0.42;
  }
}
```

- [ ] **Step 2: Add hero entrance and ambient glow styles**

```css
.hero {
  position: relative;
}

.hero::after {
  content: "";
  position: absolute;
  inset: 6% 8% auto auto;
  width: min(320px, 44vw);
  height: min(320px, 44vw);
  border-radius: 50%;
  background: radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%);
  filter: blur(8px);
  pointer-events: none;
  z-index: 0;
  animation: ambientGlowDrift var(--motion-slow) ease-in-out infinite;
}

.hero-text,
.hero-panel {
  position: relative;
  z-index: 1;
}

.page-ready .hero-text {
  animation: heroFadeRise var(--motion-mid) ease-out both;
}

.page-ready .hero-panel {
  animation: heroFadeRise calc(var(--motion-mid) + 80ms) ease-out both;
}
```

- [ ] **Step 3: Add reveal, hover, and focus styles for cards and links**

```css
[data-reveal] {
  opacity: 0;
  transform: translate3d(0, 18px, 0);
  transition:
    opacity var(--motion-mid) ease,
    transform var(--motion-mid) ease,
    box-shadow var(--motion-fast) ease,
    border-color var(--motion-fast) ease;
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.light-editorial-theme .project-card:hover,
.light-editorial-theme .project-card:focus-within,
.light-editorial-theme .poster-card:hover,
.light-editorial-theme .poster-card:focus-within,
.light-editorial-theme .contact-card:hover,
.light-editorial-theme .contact-card:focus-within {
  transform: translate3d(0, -4px, 0);
  border-color: hsla(196, 72%, 62%, 0.45);
  box-shadow:
    0 20px 36px hsla(215, 34%, 24%, 0.1),
    0 0 0 1px hsla(196, 72%, 62%, 0.14),
    0 0 24px var(--glow-cyan);
}

.light-editorial-theme .navbar-link:hover,
.light-editorial-theme .navbar-link:focus,
.light-editorial-theme .inline-link:hover,
.light-editorial-theme .inline-link:focus,
.light-editorial-theme .form-btn:hover,
.light-editorial-theme .form-btn:focus {
  box-shadow: 0 0 0 1px hsla(196, 72%, 62%, 0.18), 0 0 18px var(--glow-cyan);
}
```

- [ ] **Step 4: Add reduced-motion fallbacks**

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  [data-reveal] {
    opacity: 1;
    transform: none;
  }

  .hero::after {
    animation: none;
  }
}
```

- [ ] **Step 5: Run the stylesheet test to verify it passes**

Run: `python3 -m pytest tests/test_light_editorial_theme.py -q`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add assets/css/style.css tests/test_light_editorial_theme.py
git commit -m "feat: add light tech motion styles"
```

## Task 4: Implement reveal logic in the existing script

**Files:**
- Modify: `assets/js/script.js`
- Test: `tests/test_motion_script.py`

- [ ] **Step 1: Add reveal target collection and reduced-motion detection near the top of `assets/js/script.js`**

```javascript
const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
```

- [ ] **Step 2: Add page-ready setup and reduced-motion short-circuit**

```javascript
window.addEventListener('load', () => {
  document.body.classList.add('page-ready');
  setActiveSection();

  if (prefersReducedMotion.matches) {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  revealTargets.forEach((target) => revealObserver.observe(target));
});
```

- [ ] **Step 3: Add the Intersection Observer reveal logic**

```javascript
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.18,
  rootMargin: '0px 0px -8% 0px',
});
```

- [ ] **Step 4: Run the script test to verify it passes**

Run: `python3 -m pytest tests/test_motion_script.py -q`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add assets/js/script.js tests/test_motion_script.py
git commit -m "feat: add homepage reveal interaction logic"
```

## Task 5: Final verification of the motion system

**Files:**
- Verify: `index.html`
- Verify: `assets/css/style.css`
- Verify: `assets/js/script.js`
- Verify: `tests/test_homepage_structure.py`
- Verify: `tests/test_light_editorial_theme.py`
- Verify: `tests/test_motion_script.py`

- [ ] **Step 1: Run focused regression tests**

Run: `python3 -m pytest tests/test_homepage_structure.py tests/test_light_editorial_theme.py tests/test_motion_script.py -q`
Expected: PASS

- [ ] **Step 2: Run diagnostics on edited files**

Run the editor diagnostics for:
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/tests/test_homepage_structure.py`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/tests/test_light_editorial_theme.py`
- `file:///Users/helap/Documents/Project/vcard-personal-portfolio/tests/test_motion_script.py`

Expected: no diagnostics

- [ ] **Step 3: Verify the local preview**

Run: `python3 -m http.server 4173`
Expected:
- hero text enters first and the hero panel follows shortly after
- research, projects, outputs, posters, and contact cards reveal as they enter the viewport
- hover on cards and links shows light cyan-blue feedback without layout shift
- reduced-motion users see content immediately without forced animation

- [ ] **Step 4: Commit final QA if any follow-up change is required**

```bash
git add index.html assets/css/style.css assets/js/script.js tests/test_homepage_structure.py tests/test_light_editorial_theme.py tests/test_motion_script.py
git commit -m "chore: verify light tech motion system"
```

## Spec Coverage Check

- Hero entrance motion: covered by Tasks 2-4
- Scroll reveal animation: covered by Tasks 2-4
- Hover and focus feedback: covered by Task 3
- Hero ambient tech atmosphere: covered by Task 3
- Reduced-motion support: covered by Tasks 3-5
- No extra animation library: enforced by Tasks 3-4

## Placeholder Scan

- No placeholders remain
- All file paths, selectors, commands, and test targets are explicit

## Type and Selector Consistency

- Motion hooks consistently use `data-reveal`
- Reveal state consistently uses `.is-visible`
- Ready-state class is consistently `.page-ready`
- JS and CSS both use the same selector names and reduced-motion contract
