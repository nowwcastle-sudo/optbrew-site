# 소개 사이트 원본 (sitebrew)

저장소 맨 위의 index.html·start.html·_next/·media/ 는 이 폴더를 빌드한 결과다.
privacy.html·terms.html·design.css·CNAME 은 손으로 쓴 기존 파일이며 빌드와 무관하다.

- sitebrew 2.0.0 후보 B(revision 27)로 컴파일한 Next.js 정적 사이트
- `optbrew-overrides/` 는 sitebrew 설정으로 안 되는 고침을 덧붙이는 층이다. 이 폴더의 생성 파일은 덧붙인 뒤 상태다. 절차는 `optbrew-overrides/README.md`.
- `material/` 은 youthdc.com 실제 검사 보고서 화면을 잘라 낸 원본 그림이다(개인정보 없음 확인).

다시 빌드: `npm ci && npx next build` → `out/` 을 저장소 맨 위로 복사.
