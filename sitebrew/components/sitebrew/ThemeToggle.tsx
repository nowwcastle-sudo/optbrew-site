'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { bindThemeToggle } from './theme-script.mjs'

export default function ThemeToggle({ attributes, children }: {
  attributes: Record<string, string | boolean | number>; children: ReactNode
}) {
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => bindThemeToggle(button.current), [])
  return <button ref={button} {...attributes}>{children}</button>
}
