# optbrew-overrides

sitebrew 설정으로 안 되는 고침을 결과물에 덧붙이는 층이다.
순서(sitebrew compile은 생성 파일이 바뀌어 있으면 거절한다):

1. `node optbrew-overrides/apply.mjs --revert` — 덧붙인 것을 걷어 생성 파일을 원래 바이트로 되돌림
2. sitebrew compile
3. `node optbrew-overrides/apply.mjs` — 다시 덧붙임 (안 하면 아래 고침이 사라진다)
4. `npx next build` → out/

- overrides.css → app/globals.css 끝(표지 `optbrew-overrides:start/end` 사이)
  - 큰 제목(h1·h2)은 Black Han Sans, 굵기 400, font-synthesis: none (원래 굵기 1개뿐이라 가짜 굵게를 막음)
  - 카드 작은 제목(h3)은 Gothic A1 800
  - 첫 화면 제목 줄 간격 1.16, 카드 본문 16px
  - Google 안내 카드 5개 줄 맞춤(넓은 화면 3+2, 중간 폭 2+2+1 전체)
  - 첫 화면 보고서 사진을 크게
- HeroCommand.tsx → components/optbrew/HeroCommand.tsx (첫 화면 명령 칸 + 복사 단추)
- media/fix1-narrow.webp → public/media/optbrew/ (휴대폰 폭에서 첫 화면·보고서 사진 대신 쓰는 한 항목 확대본)
- SiteRenderer.tsx 수정:
  - 첫 화면 안내 문장 바로 위에 명령 칸, 오른쪽 아래 원래 명령 줄은 그리지 않음
  - 첫 화면·보고서 사진을 <picture>로 감싸 640px 이하에서 fix1-narrow.webp
  - 글 속 명령·옵션(npx optbrew, --ai claude, --lang en 등)을 줄바꿈 안 되는 span(.ob-nowrap)으로
- 휴대폰(480px 이하)에서 명령 칸 복사 단추는 칸 너비 전체

여러 번 실행해도 결과는 같다. 고칠 자리 문자열을 못 찾으면 실패하고 멈춘다(sitebrew가 바뀐 경우).

## 첫 화면 터미널 글 바꾸기

`HeroTerminal.tsx`는 직접 고치지 않는다. youthdc.com을 다시 검사한 터미널 출력을 파일로 저장하고 아래 명령으로 다시 만든다. 첫 줄 요약과 「먼저 볼 문제」 묶음만 글자 그대로 옮기고, 나머지 줄은 줄였다고 적는다.

```
node optbrew-overrides/make-hero-terminal.mjs <term.txt> <커밋> '2026년 12월 25일'
```
