# 망상적 프롬프트

그대로 복사해 쓰는 한글 프롬프트 12개를 모은 한 장짜리 사이트. { } 자리는 페이지에서 바로 고칠 수 있고, 고친 그대로 복사됨.

https://subicura.com/delusional-prompts/

## 로컬에서 보기

```sh
npm install
npm run dev     # http://localhost:4321/delusional-prompts/
npm run build   # dist/
```

Node 24(`.tool-versions`).

## 배포

- `main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해 GitHub Pages에 올림
- 처음 한 번: 저장소 Settings → Pages → Source를 **GitHub Actions**로
- 주소는 `astro.config.mjs`의 `site`, `base`

## 구조

| 경로 | 내용 |
| --- | --- |
| `src/prompts/<slug>.txt` | 프롬프트 원문. 반말("~해 줘")로. `{ }` 안의 글자가 고칠 수 있는 자리가 됨 |
| `src/data/prompts.ts` | 묶음, 이름, 쓸 때, 이유, 주의할 점, 출처(남의 글에서 가져온 것만). 문장은 존댓말로 |
| `src/components/Prompt.astro` | 프롬프트 한 개. 자리 입력과 복사 |
| `src/components/Header.astro` | 상단 메뉴와 GitHub 링크. 휴대폰에서는 묶음의 `short` 이름 |
| `src/pages/index.astro` | 첫 화면, 목록, 묶음 |
| `src/assets/font/` | 페이지에 나오는 글자만 담은 Pretendard(OFL). 없는 글자는 npm `pretendard`가 채움 |
| `scripts/make-font.py` | 위 글꼴을 다시 만듦 |
| `scripts/make-og.py` | 공유 미리보기 이미지(1200×630) `public/og.png`(`scripts/og.html`) |

## 프롬프트 추가

1. `src/prompts/<slug>.txt`에 프롬프트
2. `src/data/prompts.ts`에 항목. `slug`가 주소의 `#slug`가 됨
3. 긴 글을 붙여 넣는 자리면 `Prompt.astro`의 `LONG`에 이름 추가
4. 개수가 바뀌면 `index.astro`와 `scripts/og.html`의 "12개"도 고침

```sh
python3 scripts/make-font.py   # 필요: fonttools, brotli
python3 scripts/make-og.py     # 필요: Python Playwright(chromium)
```
