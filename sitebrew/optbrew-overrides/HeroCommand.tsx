'use client'
// optbrew-overrides: 첫 화면 명령 칸과 복사 단추. apply.mjs가 components/optbrew/로 복사한다.
import { useState } from 'react'

export default function HeroCommand({ command }: { command: string }) {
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
    <div className="ob-hero-command" data-ob-hero-command="">
      <code className="ob-hero-command-text">
        {command.split(/(--ai \w+)/).map((part, i) => i % 2 ? <span key={i} className="ob-nowrap">{part}</span> : part)}
      </code>
      <button type="button" className="sb-cta ob-hero-command-copy" onClick={copy} aria-label="검사 명령 복사">
        {copied ? '복사됨' : '복사'}
      </button>
    </div>
  )
}
