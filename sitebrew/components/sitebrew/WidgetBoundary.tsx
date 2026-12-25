'use client'

import type { ReactNode } from 'react'
import { handleWidgetEvent } from './widgets.mjs'

export default function WidgetBoundary({ attributes, children }: {
  attributes: Record<string, string | boolean | number>; children: ReactNode
}) {
  return <div {...attributes} onClick={handleWidgetEvent} onInput={handleWidgetEvent}>{children}</div>
}
