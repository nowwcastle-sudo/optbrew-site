#!/usr/bin/env node
// optbrew-overrides/apply.mjs — sitebrew compile 뒤에 매번 실행한다. 같은 결과를 여러 번 내도 안전하다.
// sitebrew 설정으로 안 되는 3가지를 결과물에 덧붙인다:
//   1) 제목 글꼴 굵기·줄 간격·카드 글자 크기·Google 카드 정렬 (overrides.css → app/globals.css 끝)
//   2) 첫 화면 명령 칸을 안내 문장 바로 위로 옮기고 복사 단추를 단다 (SiteRenderer.tsx)
//   3) 첫 화면 오른쪽 아래의 원래 명령 줄은 그리지 않는다 (SiteRenderer.tsx)
// 고칠 자리 문자열을 못 찾으면 멈추고 실패한다.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const START = '/* optbrew-overrides:start */'
const END = '/* optbrew-overrides:end */'

function fail(msg) { console.error('apply.mjs: ' + msg); process.exit(1) }

// --revert: sitebrew compile 전에 실행한다. sitebrew는 자기가 만든 파일이 바뀌어 있으면(hash_drift) 다시 만들기를 거부한다.
// 덧붙인 부분만 정확히 빼서 sitebrew가 만든 원래 바이트로 되돌린다.
if (process.argv.includes('--revert')) {
  const cssPath = join(root, 'app/globals.css')
  let css = readFileSync(cssPath, 'utf8')
  const s = css.indexOf(START), e = css.indexOf(END)
  if (s >= 0 && e > s) css = css.slice(0, s) + css.slice(e + END.length + 1)
  writeFileSync(cssPath, css)
  const rPath = join(root, 'components/sitebrew/SiteRenderer.tsx')
  let r = readFileSync(rPath, 'utf8')
  r = r.split('\n').filter((line) => !line.includes("import HeroCommand from '@/components/optbrew/HeroCommand'") && !line.includes("from '@/components/optbrew/")).join('\n')
  r = r.replace(/    \/\/ optbrew-overrides:[\s\S]*?\n    \/\/ optbrew-overrides:end\n/g, '')
  writeFileSync(rPath, r)
  console.log('apply.mjs: 되돌림 완료')
  process.exit(0)
}

// 1) CSS
const cssPath = join(root, 'app/globals.css')
let css = readFileSync(cssPath, 'utf8')
const block = `${START}\n${readFileSync(join(here, 'overrides.css'), 'utf8').trim()}\n${END}\n`
const s = css.indexOf(START), e = css.indexOf(END)
if (s >= 0 && e > s) css = css.slice(0, s) + block + css.slice(e + END.length + 1)
else css = css.replace(/\n*$/, '\n') + block
writeFileSync(cssPath, css)

// 2) HeroCommand 컴포넌트
mkdirSync(join(root, 'components/optbrew'), { recursive: true })
copyFileSync(join(here, 'HeroCommand.tsx'), join(root, 'components/optbrew/HeroCommand.tsx'))
copyFileSync(join(here, 'HeroTerminal.tsx'), join(root, 'components/optbrew/HeroTerminal.tsx'))

// 3) 휴대폰용 보고서 사진(한 항목만 자른 것)
mkdirSync(join(root, 'public/media/optbrew'), { recursive: true })
copyFileSync(join(here, 'media/report-fix-tall.webp'), join(root, 'public/media/optbrew/report-fix-tall.webp'))

// 4) SiteRenderer
const rPath = join(root, 'components/sitebrew/SiteRenderer.tsx')
let r = readFileSync(rPath, 'utf8')
const MARK = '// optbrew-overrides'
if (!r.includes(MARK)) {
  const importAnchor = "import CustomModule from './custom-registry'"
  const stringAnchor = "    if (typeof node === 'string') return node"
  const renderAnchor = "    const props = { ...node.attributes, key }"
  for (const a of [importAnchor, stringAnchor, renderAnchor]) if (!r.includes(a)) fail('고칠 자리를 못 찾음: ' + a)
  r = r.replace(importAnchor, `${importAnchor}\nimport HeroCommand from '@/components/optbrew/HeroCommand' ${MARK}\nimport HeroTerminal from '@/components/optbrew/HeroTerminal' ${MARK}`)
  r = r.replace(stringAnchor, [
    `    ${MARK}: 명령과 옵션(--ai claude 같은)이 줄 끝에서 갈라지지 않게 묶는다`,
    "    if (typeof node === 'string') {",
    "      const parts = node.split(/(npx optbrew(?: [a-z]+)?|optbrew [a-z]+|\\$optbrew|--[a-z][a-z-]*(?: (?:auto|claude|codex|en|ko))?)/g)",
    "      if (parts.length === 1) return node",
    "      return <span key={key}>{parts.map((part, i) => i % 2 ? <span key={i} className=\"ob-nowrap\">{part}</span> : part)}</span>",
    "    }",
    `    ${MARK}:end`,
    stringAnchor,
  ].join('\n'))
  r = r.replace(renderAnchor, [
    `    ${MARK}: 첫 화면 명령 칸을 안내 문장 위로 옮기고 오른쪽의 원래 명령 줄은 뺀다. 휴대폰에서는 보고서 사진을 한 항목만 크게.`,
    "    const section = node.attributes['data-sb-section']",
    "    if (section === 'hero') {",
    "      const el = node.attributes['data-sb-element']",
    "      if (el === 'facts') return null",
    "      if (el === 'body') {",
    "        const hero = (document.sections as Array<{ id?: string; facts?: Record<string, string> }>).find((x) => x.id === 'hero')",
    "        const command = hero?.facts?.quickCommand ?? 'npx optbrew https://내-홈페이지-주소'",
    "        return <div key={key} className=\"ob-hero-body\"><HeroCommand command={command} />{createElement(node.tag, { ...node.attributes }, ...node.children.map(render))}</div>",
    "      }",
    "    }",
    "    if (section === 'hero' && node.tag === 'img') return <HeroTerminal key={key} />",
    "    if (section === 'report' && node.tag === 'img') {",
    "      return <picture key={key}><source media=\"(max-width: 640px)\" srcSet={basePath + '/media/optbrew/report-fix-tall.webp'} />{createElement('img', { ...node.attributes })}</picture>",
    "    }",
    `    ${MARK}:end`,
    renderAnchor,
  ].join('\n'))
  writeFileSync(rPath, r)
}
console.log('apply.mjs: 완료')
