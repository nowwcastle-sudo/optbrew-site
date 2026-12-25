'use client'

import type { ComponentType, ReactNode } from "react"
import Module0 from "@/components/custom/start-commands"

const customModules: Record<string, ComponentType> = {
  "l2-4258a522-5325-45c7-af75-b142817471b8": Module0,
}

export default function CustomModule({ id, children }: { id: string; children: ReactNode }) {
  const Module = Object.hasOwn(customModules, id) ? customModules[id] : undefined
  return Module ? <Module /> : <>{children}</>
}
