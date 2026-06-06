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


def test_light_editorial_theme_typography_safety_rules_present():
    css = read_styles()

    required_markers = (
        ".light-editorial-theme .info-content .name,",
        ".light-editorial-theme .project-body .h4,",
        ".light-editorial-theme .output-item strong {",
        "line-height: 1.3;",
        ".light-editorial-theme .navbar-link,",
        ".light-editorial-theme .inline-link,",
        ".light-editorial-theme .form-btn {",
        "min-height: 44px;",
        "line-height: 1.5;",
    )

    for marker in required_markers:
        assert marker in css


def test_light_editorial_theme_sidebar_and_card_readability_rules_present():
    css = read_styles()

    required_markers = (
        ".light-editorial-theme .info-content .title {",
        "width: 100%;",
        "max-width: 100%;",
        "white-space: normal;",
        ".light-editorial-theme .research-card .h4,",
        ".light-editorial-theme .compact-card .h3,",
        ".light-editorial-theme .compact-card p,",
        ".light-editorial-theme .research-card p {",
        "color: var(--ink-1);",
        "color: var(--ink-2);",
    )

    for marker in required_markers:
        assert marker in css


def test_light_editorial_theme_hero_surface_rules_present():
    css = read_styles()

    required_markers = (
        ".light-editorial-theme .content-card {",
        ".light-editorial-theme .content-card::before {",
        ".light-editorial-theme .hero-card {",
        "margin-top: 10px;",
        "@media (min-width: 1024px) {",
        ".light-editorial-theme .academic-homepage {",
        "padding-top: 104px;",
    )

    for marker in required_markers:
        assert marker in css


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


def test_light_editorial_theme_outputs_poster_gallery_rules_present():
    css = read_styles()

    required_markers = (
        ".outputs-gallery {",
        ".poster-grid {",
        ".poster-card {",
        ".poster-card img {",
        ".light-editorial-theme .poster-card {",
        ".light-editorial-theme .poster-card figcaption {",
    )

    for marker in required_markers:
        assert marker in css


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


def test_light_editorial_theme_sticky_navbar_rules_present():
    css = read_styles()

    required_markers = (
        ".light-editorial-theme .navbar {",
        "position: sticky;",
        "top: 12px;",
        "bottom: auto;",
        "right: auto;",
        "z-index: 6;",
    )

    for marker in required_markers:
        assert marker in css
