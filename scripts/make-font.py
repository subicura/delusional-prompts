"""페이지에 나오는 글자만 담은 글꼴(src/assets/font/Pretendard-page.woff2)을 다시 만듦.

문안을 고쳤으면 실행. 잊어도 빠진 글자는 npm pretendard의 나눔 글꼴이 채움

사용: python3 scripts/make-font.py
필요: pip install fonttools brotli, npm install
"""
import pathlib

from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"
OUT = ROOT / "src/assets/font/Pretendard-page.woff2"


def main():
    chars = {chr(c) for c in range(0x20, 0x7F)} | {"\u200b"}
    for f in (ROOT / "src").rglob("*"):
        if f.suffix in {".txt", ".ts", ".astro"}:
            chars |= set(f.read_text(encoding="utf-8"))
    opt = subset.Options(flavor="woff2", layout_features=["*"], name_IDs=["*"])
    font = subset.load_font(str(SRC), opt)
    s = subset.Subsetter(opt)
    s.populate(text="".join(chars))
    s.subset(font)
    subset.save_font(font, str(OUT), opt)
    print(f"완료 {OUT.name} {len(chars)}자 {OUT.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
