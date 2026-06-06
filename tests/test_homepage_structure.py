from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INDEX_HTML = ROOT / "index.html"


def read_homepage() -> str:
    return INDEX_HTML.read_text(encoding="utf-8")


def test_homepage_uses_academic_sections():
    html = read_homepage()

    for section_id in ("about", "research", "projects", "experience", "outputs", "contact"):
        assert f'id="{section_id}"' in html


def test_homepage_removes_template_portfolio_content():
    html = read_homepage()

    forbidden_strings = (
        "Richard hanrick",
        "Testimonials",
        "Clients",
        "Design conferences in 2022",
        "Task Manager",
        "Brawlhalla",
        'data-page="resume"',
        'data-page="portfolio"',
        'data-page="blog"',
        'data-page="contact"',
    )

    for text in forbidden_strings:
        assert text not in html


def test_homepage_includes_yikang_peng_content():
    html = read_homepage()

    required_strings = (
        "Yikang Peng",
        "Research Interests",
        "Optical Strain Sensor Based on Dye-Doped Polymer Optical Fiber",
        "BJT Test System with a Test-Dedicated Agent",
        "Design of Active Devices for On-Chip Integrated Optical Waveguides",
        "pengyk7@mail2.sysu.edu.cn",
    )

    for text in required_strings:
        assert text in html


def test_homepage_includes_github_profile_links():
    html = read_homepage()

    required_strings = (
        "https://github.com/helalove0812-source",
        'aria-label="GitHub"',
        "<strong>GitHub:</strong>",
        "github.com/helalove0812-source",
    )

    for text in required_strings:
        assert text in html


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


def test_homepage_includes_outputs_poster_gallery():
    html = read_homepage()

    required_strings = (
        "Poster Gallery",
        "CLEO 2026 Poster",
        "ACP 2025 Poster",
        "Research Overview Poster",
        "./assets/images/cleo-2026-poster.png",
        "./assets/images/poster-acp-2025.jpg",
        "./assets/images/poster-overview.png",
    )

    for text in required_strings:
        assert text in html


def test_bjt_project_uses_stack_text_instead_of_tag_list():
    html = read_homepage()

    assert "Stack: Python, React, Vite, automation workflows, LLM-assisted testing" in html
    assert '<ul class="tag-list">' not in html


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
