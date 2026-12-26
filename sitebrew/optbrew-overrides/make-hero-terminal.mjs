// optbrew-overrides: youthdc.com 실제 터미널 출력(term.txt)에서 HeroTerminal.tsx를 만든다.
// 사용: node make-hero-terminal.mjs <term.txt> <commit> <YYYY년 M월 D일>
// 넣는 줄: 명령, 첫 줄 요약(「점검 결과:」), 「먼저 볼 문제」 묶음(점수 줄까지). 나머지는 줄였다고 적는다.
import { readFileSync, writeFileSync } from 'node:fs'
const [termPath, commit, day] = process.argv.slice(2)
if (!termPath || !commit || !day) { console.error('usage: node make-hero-terminal.mjs <term.txt> <commit> <date>'); process.exit(2) }
const all = readFileSync(termPath, 'utf8').split('\n')
const first = all.find(l => l.startsWith('점검 결과:'))
const s = all.findIndex(l => l.startsWith('먼저 볼 문제:'))
let e = s + 1
while (e < all.length && all[e].startsWith('  ')) e++
if (!first || s < 0) { console.error('term.txt에 「점검 결과:」 또는 「먼저 볼 문제:」 줄이 없습니다'); process.exit(1) }
const tone = l => /^ +\d+\. \[(매우 급함|급함)\]/.test(l) ? "p1" : /^ +\d+\. \[보통\]/.test(l) ? "p2" : /점에서 .*점이 됩니다/.test(l) ? 'score' : undefined
const lines = [
  { text: '$ npx optbrew https://youthdc.com --ai auto', tone: 'cmd' },
  { text: first, tone: 'first' },
  { text: '… (가운데 줄 생략)', tone: 'note' },
  ...all.slice(s, e).map(t => ({ text: t, tone: tone(t) })),
  { text: '… (뒷줄 생략)', tone: 'note' },
]
const out = `// optbrew-overrides: 첫 화면 오른쪽 칸. youthdc.com 실제 검사 터미널 출력을 글자 그대로 보여 준다.
// make-hero-terminal.mjs가 만든 파일이다. 직접 고치지 말고 term.txt로 다시 만든다.
// 출처: ${day} 게시 파일 ${commit}(1.3.0) \`npx optbrew https://youthdc.com --ai auto\`.
const lines: Array<{ text: string; tone?: string }> = ${JSON.stringify(lines, null, 2)}

export default function HeroTerminal() {
  return (
    <figure className="ob-term" aria-label="youthdc.com 실제 검사 터미널 출력: 첫 줄 요약, 먼저 볼 문제 2개, 고친 뒤 점수">
      <div className="ob-term-bar" aria-hidden="true"><span /><span /><span /><b>터미널 · 실제 출력</b></div>
      <pre className="ob-term-body">
        {lines.map((l, i) => <span key={i} className={'ob-term-line' + (l.tone ? ' ob-term-' + l.tone : '')}>{l.text}{'\\n'}</span>)}
      </pre>
      <figcaption className="ob-term-cap">${day} youthdc.com을 1.3.0으로 검사한 터미널 출력입니다. 첫 줄 요약과 「먼저 볼 문제」 부분은 글자를 바꾸지 않았고, 그 사이 줄(AI 내용 검사 안내, 점수 설명)과 뒷줄(연락 경로, 다시 검사 명령 등)은 줄였습니다.</figcaption>
    </figure>
  )
}
`
writeFileSync(new URL('./HeroTerminal.tsx', import.meta.url), out)
console.log('lines', lines.length)
