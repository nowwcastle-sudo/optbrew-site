'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Command = { title: string; command: string; notes: string[] }

const commands: Command[] = [
  {
    title: '터미널에서 바로 검사',
    command: 'npx optbrew https://내-홈페이지-주소 --ai auto',
    notes: [
      '주소 자리에 내 홈페이지 주소를 넣습니다.',
      '--ai auto는 글 내용까지 AI로 검토합니다. 로그인한 claude·codex 명령이나 ANTHROPIC_API_KEY가 없으면 --ai auto를 빼고 실행합니다.',
      'AI 인용 확인은 npx optbrew cite 주소, PDF 보고서는 끝에 --pdf를 붙입니다.',
    ],
  },
  {
    title: 'Claude Code·Codex에서 쓰기',
    command: 'npx optbrew install --agents claude-code,codex --scope user',
    notes: ['설치한 뒤 새 세션에서 $optbrew를 부르면 검사부터 내용 검토, 결과 설명까지 대화로 진행합니다.'],
  },
]

// 명령과 옵션(--ai claude 같은)이 줄 끝에서 갈라지지 않게 묶는다
const token = /(npx optbrew(?: [a-z]+)?|optbrew [a-z]+|\$optbrew|--[a-z][a-z-]*(?: (?:auto|claude|codex|en|ko))?)/g
function Keep({ text }: { text: string }) {
  return (
    <>
      {text.split(token).map((part, i) =>
        i % 2 === 1 ? <span key={i} className="whitespace-nowrap">{part}</span> : part,
      )}
    </>
  )
}

function CommandBox({ title, command, notes }: Command) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="grid gap-3">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-muted p-3">
        <code className="min-w-0 flex-1 font-mono text-sm select-all">
              {command.split(' ').map((word, i) => (
                <span key={i} className="whitespace-nowrap">{(i ? ' ' : '') + word}</span>
              ))}
            </code>
        <Button type="button" variant="outline" size="sm" onClick={copy} aria-label={title + ' 명령 복사'}>
          {copied ? '복사됨' : '복사'}
        </Button>
      </div>
      <ul className="grid gap-1 text-base">
        {notes.map((note) => (
          <li key={note}><Keep text={note} /></li>
        ))}
      </ul>
    </div>
  )
}

export default function StartCommands() {
  return (
    <div id="start-commands" className="grid gap-8">
      {commands.map((item) => (
        <CommandBox key={item.command} {...item} />
      ))}
    </div>
  )
}
