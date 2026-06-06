# Academic Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the existing vCard portfolio template into an English-first, continuous-scroll academic homepage for Yikang Peng using the current static HTML/CSS/JS stack.

**Architecture:** Keep the site as a single static page, but replace the existing tabbed `article[data-page]` model with anchor-based section navigation. Reuse the current visual base, strip portfolio-only interactions, and rebuild the content hierarchy around academic identity, research interests, projects, outputs, CV access, and contact links.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Ionicons, Google Fonts, local static preview via Python `http.server`

---

## File Map

- **Modify:** `/Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
  - Replace designer-portfolio content with academic-homepage content
  - Convert navbar to anchor navigation
  - Remove testimonials, blog, clients, portfolio filters, map, and contact form
- **Modify:** `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`
  - Convert page layout from article toggles to continuous-scroll sections
  - Add styles for hero, research cards, project cards, outputs list, and anchor nav states
- **Modify:** `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js`
  - Remove modal/filter/form/page-toggle logic
  - Keep sidebar toggle
  - Add lightweight smooth-scroll/active-nav support only if needed
- **Verify against:** `/Users/helap/Documents/Project/vcard-personal-portfolio/CV_YikangPeng_SYSU.pdf`
  - Use as the source of truth for identity, education, experience, and baseline profile content

## Task 1: Rebuild the page structure in `index.html`

**Files:**
- Modify: `/Users/helap/Documents/Project/vcard-personal-portfolio/index.html`

- [ ] **Step 1: Replace the navbar buttons with anchor links**

Use this navigation structure so the page scrolls to sections instead of toggling hidden articles:

```html
<nav class="navbar">
  <ul class="navbar-list">
    <li class="navbar-item"><a class="navbar-link active" href="#about">About</a></li>
    <li class="navbar-item"><a class="navbar-link" href="#research">Research</a></li>
    <li class="navbar-item"><a class="navbar-link" href="#projects">Projects</a></li>
    <li class="navbar-item"><a class="navbar-link" href="#experience">Experience</a></li>
    <li class="navbar-item"><a class="navbar-link" href="#outputs">Outputs</a></li>
    <li class="navbar-item"><a class="navbar-link" href="#contact">Contact</a></li>
  </ul>
</nav>
```

- [ ] **Step 2: Replace the existing `article[data-page]` blocks with continuous sections**

Use one wrapper article and section IDs so the current layout can stay visually consistent while switching to scroll navigation:

```html
<article class="about active">
  <section class="hero" id="about">
    <header>
      <p class="section-tag">Academic Homepage</p>
      <h2 class="h2 article-title">Yikang Peng</h2>
    </header>

    <p class="hero-lead">
      Replace this sentence with the verified one-line academic positioning copied directly from the CV and project materials.
    </p>

    <div class="hero-actions">
      <a class="form-btn" href="./CV_YikangPeng_SYSU.pdf" target="_blank" rel="noreferrer">
        <ion-icon name="download-outline"></ion-icon>
        <span>Download CV</span>
      </a>
      <a class="form-btn secondary-btn" href="#contact">
        <ion-icon name="mail-outline"></ion-icon>
        <span>Contact</span>
      </a>
    </div>
  </section>

  <section class="content-section" id="research">
    <h3 class="h3 section-heading">Research Interests</h3>
    <div class="research-grid"></div>
  </section>

  <section class="content-section" id="projects">
    <h3 class="h3 section-heading">Selected Projects</h3>
    <div class="project-grid"></div>
  </section>

  <section class="content-section" id="experience">
    <h3 class="h3 section-heading">Education & Experience</h3>
  </section>

  <section class="content-section" id="outputs">
    <h3 class="h3 section-heading">Publications & Outputs</h3>
  </section>

  <section class="content-section" id="contact">
    <h3 class="h3 section-heading">Contact</h3>
  </section>
</article>
```

- [ ] **Step 3: Remove portfolio-only template sections**

Delete these blocks entirely from `index.html`:

```html
<section class="testimonials">...</section>
<section class="clients">...</section>
<article class="resume" data-page="resume">...</article>
<article class="portfolio" data-page="portfolio">...</article>
<article class="blog" data-page="blog">...</article>
<article class="contact" data-page="contact">...</article>
```

Expected result:
- Only the academic homepage content remains
- No `data-page`, `data-select`, `data-filter-item`, `data-form`, or testimonial modal markup remains

- [ ] **Step 4: Run a local preview and verify the page still renders**

Run:

```bash
python3 -m http.server 4173
```

Open:

```text
http://localhost:4173
```

Expected:
- Page loads without blank sections
- Navbar links are visible
- Removed template sections are gone from the DOM

## Task 2: Rewrite the sidebar and content with academic information

**Files:**
- Modify: `/Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
- Verify against: `/Users/helap/Documents/Project/vcard-personal-portfolio/CV_YikangPeng_SYSU.pdf`

- [ ] **Step 1: Replace sidebar identity and contact details**

Update the sidebar markup so it uses verified profile data instead of the template persona:

```html
<div class="info-content">
  <h1 class="name" title="Yikang Peng">Yikang Peng</h1>
  <p class="title">Current role copied from the verified CV</p>
</div>

<ul class="contacts-list">
  <li class="contact-item">
    <div class="icon-box"><ion-icon name="mail-outline"></ion-icon></div>
    <div class="contact-info">
      <p class="contact-title">Email</p>
      <a href="mailto:verified-email@example.com" class="contact-link">verified-email@example.com</a>
    </div>
  </li>
  <li class="contact-item">
    <div class="icon-box"><ion-icon name="school-outline"></ion-icon></div>
    <div class="contact-info">
      <p class="contact-title">Institution</p>
      <p class="contact-link">Sun Yat-sen University</p>
    </div>
  </li>
</ul>
```

Rule:
- Replace every remaining `Richard hanrick`, `richard@example.com`, `Sacramento`, and social placeholder link

- [ ] **Step 2: Replace hero/about copy with verified academic bio**

Use this content pattern:

```html
<section class="content-section about-copy">
  <h3 class="h3 section-heading">About</h3>
  <p>
    Replace this paragraph with the verified academic bio drafted from the CV and supplied project materials.
  </p>
</section>
```

Rule:
- Keep the tone academic and factual
- Do not leave any portfolio/designer language in place

- [ ] **Step 3: Populate research interests, projects, experience, outputs, and links**

Use these structures when filling content:

```html
<div class="research-grid">
  <article class="research-card">
    <h4 class="h4">Research Area Title</h4>
    <p>One-sentence factual focus description sourced from verified materials.</p>
  </article>
</div>

<ol class="timeline-list">
  <li class="timeline-item">
    <h4 class="h4 timeline-item-title">Degree or Role Title</h4>
    <span>Verified date range</span>
    <p class="timeline-text">Two-line factual summary sourced from the verified CV.</p>
  </li>
</ol>

<ul class="project-grid">
  <li class="project-card">
    <h4 class="h4">Project Title</h4>
    <p class="project-meta">Verified date or context</p>
    <p>One sentence defining the project problem.</p>
    <p>One sentence describing Yikang Peng's contribution.</p>
  </li>
</ul>

<ol class="outputs-list">
  <li class="output-item">
    <strong>Output Title</strong>
    <span>Venue or output type, year</span>
  </li>
</ol>
```

Rule:
- Prefer omission over invented filler if a section is not yet fully supported by source material

- [ ] **Step 4: Verify all visible text is real content**

Run:

```bash
rg -n "Richard hanrick|richard@example.com|Sydney|UI/UX|Testimonials|Clients|Design conferences|Lorem|Web developer" /Users/helap/Documents/Project/vcard-personal-portfolio/index.html
```

Expected:
- No matches

## Task 3: Update styles for continuous scrolling and academic presentation

**Files:**
- Modify: `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`

- [ ] **Step 1: Remove article toggle dependency and make the main page always visible**

Replace the article visibility rules with always-visible continuous layout rules:

```css
article {
  display: block;
  animation: fade 0.5s ease backwards;
}

.main-content article {
  min-height: auto;
}

.content-section,
.hero {
  padding-block: 1.5rem;
}
```

- [ ] **Step 2: Add styles for the new academic sections**

Add styles for hero actions, section spacing, research cards, project cards, and outputs list:

```css
.section-tag {
  color: var(--orange-yellow-crayola);
  font-size: var(--fs-7);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.hero-lead {
  color: var(--light-gray);
  line-height: 1.8;
  margin-bottom: 20px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.research-grid,
.project-grid {
  display: grid;
  gap: 16px;
}

.research-card,
.project-card,
.output-item {
  background: var(--border-gradient-onyx);
  border-radius: 16px;
  padding: 18px;
}
```

- [ ] **Step 3: Add anchor-nav polish and secondary button styling**

Add these rules:

```css
html {
  font-family: var(--ff-poppins);
  scroll-behavior: smooth;
}

.navbar-link {
  color: var(--light-gray);
}

.navbar-link.active {
  color: var(--orange-yellow-crayola);
}

.secondary-btn {
  opacity: 0.85;
}
```

- [ ] **Step 4: Verify responsive layout at existing breakpoints**

Run:

```bash
python3 -m http.server 4173
```

Check:
- ~375px wide mobile layout
- ~768px tablet layout
- ~1024px and above desktop layout

Expected:
- Sidebar remains readable
- Hero buttons wrap cleanly
- Research/project cards stack without overflow

## Task 4: Simplify JavaScript to match the new page model

**Files:**
- Modify: `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js`

- [ ] **Step 1: Remove dead template logic**

Delete these variables and handlers:

```js
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const pages = document.querySelectorAll("[data-page]");
```

Delete the associated modal, filter, form, and page-toggle functions as well.

- [ ] **Step 2: Keep sidebar toggle and add lightweight active-link handling**

Replace the script body with this simpler behavior:

```js
'use strict';

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
const navLinks = document.querySelectorAll(".navbar-link");
const sections = document.querySelectorAll("section[id]");

if (sidebarBtn && sidebar) {
  sidebarBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });
}

const setActiveLink = () => {
  let currentId = sections[0]?.id;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isCurrent);
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);
```

- [ ] **Step 3: Verify the simplified script works**

Run:

```bash
python3 -m http.server 4173
```

Expected:
- Mobile sidebar button still expands/collapses the sidebar
- Clicking navbar links scrolls to the correct section
- Active nav state updates while scrolling
- No JavaScript errors appear in the browser console

## Task 5: Final content pass and link verification

**Files:**
- Modify: `/Users/helap/Documents/Project/vcard-personal-portfolio/index.html`

- [ ] **Step 1: Replace all sample strings with verified final content**

Before finishing, replace every sample string used during implementation, including text such as:

```text
Current role copied from the verified CV
verified-email@example.com
Research Area Title
Project Title
Output Title
Venue or output type, year
```

Rule:
- Every sample string must be replaced with verified content or the corresponding block must be removed

- [ ] **Step 2: Verify links and downloadable assets**

Check:

```bash
rg -n "href=\"#|mailto:|CV_YikangPeng_SYSU.pdf|github|linkedin|scholar" /Users/helap/Documents/Project/vcard-personal-portfolio/index.html
```

Expected:
- All major links are intentional
- CV link points to `./CV_YikangPeng_SYSU.pdf`
- Social/profile links point to real destinations rather than `#`

- [ ] **Step 3: Run a final placeholder scan**

Run:

```bash
rg -n "Richard hanrick|richard@example.com|Lorem|Testimonials|Clients|Design digest|Task Manager|Brawlhalla|placeholder|\\[.*\\]" /Users/helap/Documents/Project/vcard-personal-portfolio/index.html /Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css /Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js
```

Expected:
- No matches from the old template
- No bracket placeholders remain in production files

- [ ] **Step 4: Commit the finished homepage refactor**

Run:

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: turn portfolio template into academic homepage"
```

Expected:
- Commit succeeds with only the intended implementation files staged

## Task 6: Final QA checklist

**Files:**
- Verify: `/Users/helap/Documents/Project/vcard-personal-portfolio/index.html`
- Verify: `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/css/style.css`
- Verify: `/Users/helap/Documents/Project/vcard-personal-portfolio/assets/js/script.js`

- [ ] **Step 1: Start a final preview server**

Run:

```bash
python3 -m http.server 4173
```

- [ ] **Step 2: Perform manual acceptance checks**

Confirm:

```text
1. The page reads like an academic homepage, not a designer portfolio.
2. The page is one continuous scroll experience.
3. The nav points to About, Research, Projects, Experience, Outputs, and Contact.
4. The sidebar shows real identity/contact details.
5. The CV button opens the local PDF.
6. No deleted template features still appear or flash during load.
7. Mobile and desktop layouts are both readable.
```

- [ ] **Step 3: Record final status**

Run:

```bash
git status --short
```

Expected:
- Working tree is clean after the feature commit
