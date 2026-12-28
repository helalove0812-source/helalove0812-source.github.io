from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / "index.html").read_text(encoding="utf-8")


def test_homepage_previews_are_small_and_streamable():
    clips = re.findall(r'data-preview="([^"]+)"', PAGE)
    assert len(set(clips)) == 3
    assert sum((ROOT / name).stat().st_size for name in clips) < 500_000
    demo = re.search(r'<template>\s*<figure class="demo">\s*(<video [^>]+>)', PAGE)[1]
    assert 'preload="none"' in demo
    video = re.search(r'src="([^"]+)"', demo)[1]
    assert (ROOT / video).stat().st_size < 600_000
    assert 'files/fosglove.mp4' in (ROOT / "site.js").read_text(encoding="utf-8")
    for name in [*clips, video]:
        data = (ROOT / name).read_bytes()
        assert data.index(b"moov") < data.index(b"mdat"), name


def test_homepage_uses_thumbnails_and_retains_originals():
    photos = re.findall(r'<img [^>]*src="(assets/preview/[^"]+)"', PAGE)
    assert sum((ROOT / name).stat().st_size for name in photos) < 150_000
    figures = re.findall(r'<img [^>]*src="([^"]+)" data-full="([^"]+)"', PAGE)
    assert len(figures) == 3
    for preview, original in figures:
        assert (ROOT / preview).stat().st_size < (ROOT / original).stat().st_size
    for poster in ("cleo-2026", "acp-2025", "fosglove"):
        assert (ROOT / "assets" / "preview" / f"{poster}-poster.webp").is_file()
