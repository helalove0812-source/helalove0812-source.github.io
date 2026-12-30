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
    for text in (
        "Yikang Peng", "彭怡康", "Research Interests",
        "Optical Neural Networks", "Wearable Photonic Sensing",
        "Integrated Photonics", "pengyk7@mail2.sysu.edu.cn",
    ):
        assert text in html


def test_bilingual_bio_mentions_upcoming_physics_degree():
    html = read_homepage()
    en = html.split('class="bio en">', 1)[1].split("</p>", 1)[0]
    zh = html.split('class="bio zh">', 1)[1].split("</p>", 1)[0]
    assert "September 2027" in en and "MSc in Physics" in en
    assert "2027 年 9 月" in zh and "物理学硕士" in zh
    assert 'href="#education">The Chinese University of Hong Kong</a>' in en
    assert 'href="#education">香港中文大学</a>' in zh


def test_profile_links_and_cv():
    html = read_homepage()
    assert 'href="https://github.com/helalove0812-source"' in html
    assert 'href="mailto:pengyk7@mail2.sysu.edu.cn"' in html
    assert 'href="files/yikang-peng-cv.pdf"' in html
    assert (ROOT / "CV_YikangPeng_SYSU.pdf").read_bytes() == (
        ROOT / "files" / "yikang-peng-cv.pdf"
    ).read_bytes()


def test_homepage_keeps_previous_bookmarks():
    html = read_homepage()
    for key in ("projects", "outputs", "contact", "poster-gallery-title"):
        assert html.count(f'id="{key}"') == 1


def test_experience_separates_education_and_research():
    html = read_homepage()
    experience = html.split('id="experience"', 1)[1].split('id="honors"', 1)[0]
    education, research = experience.split('id="research-experience"', 1)
    assert 'href="#experience"' in html
    assert 'id="education"' in education
    assert 'data-zh="教育经历">Education</h3>' in education
    assert 'data-zh="研究经历">Research Experience</h3>' in research
    assert education.count("<article>") == 2
    assert education.index("The Chinese University of Hong Kong") < education.index("Sun Yat-sen University")
    for text in (
        "香港中文大学", "assets/preview/cuhk.webp", "Sep 2027 – Jun 2028",
        "MSc in Physics", "物理学理学硕士", "预计入学", "Incoming",
        "Sun Yat-sen University", "assets/preview/sysu.webp", "Sep 2023",
        "B.Eng. in Microelectronics Science and Engineering", "Expected June 2027",
        "微电子科学与工程", "预计 2027 年 6 月毕业",
    ):
        assert text in education
    assert "'#research-experience'" in (ROOT / "site.js").read_text(encoding="utf-8")


def test_research_experience_lists_only_two_groups():
    html = read_homepage()
    section = html.split('id="research-experience"', 1)[1].split("</section>", 1)[0]
    assert section.count("<article>") == 2
    for text in (
        "Prof. Jingwen Ma", "Prof. Qingming Chen", "https://www.jwma-lab.com/",
        "assets/sysu.png", "assets/sustech.png",
    ):
        assert text in section
    assert "BJTagent" not in section


def test_research_experience_retains_bilingual_project_details():
    html = read_homepage()
    section = html.split('id="research-experience"', 1)[1].split("</section>", 1)[0]
    _, sustech, sysu = section.split("<article>")
    assert "GPU" in sustech and "Prof. Jingwen Ma" in sustech
    affiliation = sustech.split('class="affiliation">', 1)[1].split("</div>", 1)[0]
    assert "Southern University of Science and Technology" in affiliation
    assert 'href="https://www.jwma-lab.com/"' in affiliation
    assert "MacroPhotonic Lab" in affiliation and "宏观光子实验室" in affiliation
    sysu_affiliation = sysu.split('class="affiliation">', 1)[1].split("</div>", 1)[0]
    assert "Sun Yat-sen University" in sysu_affiliation
    assert "微纳光电子器件与制造工艺实验室" in sysu_affiliation
    assert "Micro- and Nano-Optoelectronic Devices and Fabrication Lab" in sysu_affiliation
    for text in ("Prof. Qingming Chen", "省级大创项目负责人", "项目获评“优秀”",
                 "Project Lead", "“Excellent”", "FOSGlove", 'id="watch-glove"'):
        assert text in sysu
    assert html.count('src="assets/preview/fosglove.mp4"') == 1


def test_honors_list_scholarships_and_competitions_individually():
    html = read_homepage()
    section = html.split('id="honors"', 1)[1].split("</section>", 1)[0]
    awards = section.split("<li>")[1:]
    for year, name in (
        ("2026", "中山大学优秀学生奖学金"),
        ("2026", "中山大学专项奖学金"),
        ("2026", "明石杯"),
        ("2026", "第十届全国大学生集成电路"),
        ("2025", "第九届全国大学生集成电路"),
    ):
        assert any(f">{year}</span>" in row and name in row for row in awards)


def test_papers_and_posters():
    html = read_homepage()
    js = (ROOT / "site.js").read_text(encoding="utf-8")
    bib = (ROOT / "files/yikang-peng.bib").read_text(encoding="utf-8")
    for paper, doi in (
        ("cleo-2026", "10.1364/CLEO_AT.2026.JW1.92"),
        ("cleo-pr-2026", "10.1109/CLEO-PR70283.2026.11765722"),
        ("acp-2025", "10.1109/ACP66871.2025.11350589"),
    ):
        assert f'href="files/{paper}.pdf"' in html
        assert f'https://doi.org/{doi}' in html
        assert doi in bib and doi in js
    for name in ("cleo-2026", "acp-2025", "fosglove"):
        poster = f"files/{name}-poster.webp"
        assert poster in html or poster in js
        assert (ROOT / poster).is_file()


def test_static_site_references_resolve():
    import re
    from urllib.parse import urlsplit

    html = read_homepage()
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    links = re.findall(r'(?:href|src)="([^"]+)"', html)
    links.extend(re.findall(r'url\("([^"]+)"\)', css))
    assert re.search(r'<link rel="stylesheet" href="style\.css(?:\?[^"]+)?"', html)
    assert re.search(r'<script src="site\.js(?:\?[^"]+)?"', html)
    for url in links:
        if url.startswith("#"):
            assert f'id="{url[1:]}"' in html
        elif not url.startswith(("https:", "mailto:")):
            assert (ROOT / urlsplit(url).path).is_file(), url
