// optbrew-overrides: 첫 화면 오른쪽 칸. youthdc.com 실제 검사 터미널 출력을 글자 그대로 보여 준다.
// make-hero-terminal.mjs가 만든 파일이다. 직접 고치지 말고 term.txt로 다시 만든다.
// 출처: 2026년 12월 25일 main fc120c7(1.3.0) `optbrew https://youthdc.com --ai claude`.
const lines: Array<{ text: string; tone?: string }> = [
  {
    "text": "$ optbrew https://youthdc.com --ai claude",
    "tone": "cmd"
  },
  {
    "text": "점검 결과: 급한 문제 없음 · 확인한 페이지 50쪽 · 기술 점수 99.3/100",
    "tone": "first"
  },
  {
    "text": "… (가운데 줄 생략)",
    "tone": "note"
  },
  {
    "text": "먼저 볼 문제: ([매우 급함]·[급함] 먼저 고칠 문제, [보통] 시간 날 때 고칠 문제)"
  },
  {
    "text": "  1. [보통] 글 작성·수정일 — 글 정보 코드(Article 구조화 데이터)에 처음 쓴 날(datePublished)과 고친 날(dateModified)을 넣고 내용이 바뀔 때 dateModified를 갱신하세요. (영향 13쪽)",
    "tone": "p2"
  },
  {
    "text": "  2. [보통] 첫 화면 큰 사진 늦게 뜸 — 첫 화면에서 가장 큰 사진은 「나중에 불러오기」(loading=\"lazy\")를 지우고 「먼저 불러오기」(fetchpriority=\"high\")를 넣으세요. (영향 1쪽)",
    "tone": "p2"
  },
  {
    "text": "  3. [보통] 사이트맵 수정일 — 사이트맵 주소 35개 중 4개에만 수정일(lastmod)이 있습니다. 나머지 주소에도 실제 내용이 바뀐 날짜를 넣으세요. 사이트 제작 도구가 사이트맵을 만든다면 수정일 넣기 설정을 켜세요. (영향 1쪽)",
    "tone": "p2"
  },
  {
    "text": "  먼저 볼 문제 3개(1~3번)를 고치면 이 검사의 기술 점수가 99.3점에서 100점이 됩니다(같은 계산식으로 다시 매긴 값). 검색 순위나 AI 인용이 그만큼 오른다는 뜻은 아닙니다.",
    "tone": "score"
  },
  {
    "text": "… (뒷줄 생략)",
    "tone": "note"
  }
]

export default function HeroTerminal() {
  return (
    <figure className="ob-term" aria-label="youthdc.com 실제 검사 터미널 출력: 첫 줄 요약, 먼저 볼 문제 3개, 고친 뒤 점수">
      <div className="ob-term-bar" aria-hidden="true"><span /><span /><span /><b>터미널 · 실제 출력</b></div>
      <pre className="ob-term-body">
        {lines.map((l, i) => <span key={i} className={'ob-term-line' + (l.tone ? ' ob-term-' + l.tone : '')}>{l.text}{'\n'}</span>)}
      </pre>
      <figcaption className="ob-term-cap">2026년 12월 25일 youthdc.com을 1.3.0으로 검사한 터미널 출력입니다. 첫 줄 요약과 「먼저 볼 문제」 부분은 글자를 바꾸지 않았고, 그 사이 줄(AI 내용 검사 안내, 점수 설명)과 뒷줄(연락 경로, 다시 검사 명령 등)은 줄였습니다.</figcaption>
    </figure>
  )
}
