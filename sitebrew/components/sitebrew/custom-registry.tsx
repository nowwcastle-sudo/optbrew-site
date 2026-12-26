'use client'

import type { ComponentType, ReactNode } from "react"
import Module0 from "@/components/custom/start-commands"

const customModules: Record<string, ComponentType> = {
  "l2-0849b789-5b7b-45c2-a545-8dd4930f0d6b": Module0,
}

export default function CustomModule({ id, children }: { id: string; children: ReactNode }) {
  const Module = Object.hasOwn(customModules, id) ? customModules[id] : undefined
  return Module ? <Module /> : <>{children}</>
}
