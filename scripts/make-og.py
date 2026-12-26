"""공유 미리보기 이미지(1200×630)를 다시 만듦. scripts/og.html → public/og.png

사용: python3 scripts/make-og.py
필요: Python Playwright(chromium), npm install
다른 Chromium을 쓰려면 CHROMIUM=실행 파일 경로
"""
import os
import pathlib
import tempfile

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT = ROOT / "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"
OUT = ROOT / "public" / "og.png"


def main():
    html = (ROOT / "scripts" / "og.html").read_text(encoding="utf-8").replace("FONT", FONT.as_uri())
    page_file = pathlib.Path(tempfile.mkdtemp(prefix="og-")) / "og.html"
    page_file.write_text(html, encoding="utf-8")
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        pg = b.new_page(viewport={"width": 1200, "height": 630})
        pg.goto(page_file.as_uri())
        pg.evaluate("async () => { await document.fonts.ready; }")
        pg.screenshot(path=str(OUT))
        b.close()
    print("완료", OUT.name)


if __name__ == "__main__":
    main()
