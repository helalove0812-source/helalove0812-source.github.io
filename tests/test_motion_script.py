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
