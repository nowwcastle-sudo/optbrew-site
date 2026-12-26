
import { createElement } from 'react'
import type { ReactNode } from 'react'
import { buildRenderTree, mediaUrl } from './render-tree.mjs'
import ThemeToggle from './ThemeToggle'
import WidgetBoundary from './WidgetBoundary'
import type siteModel from '@/lib/site-model.json'
import CustomModule from './custom-registry'
import HeroCommand from '@/components/optbrew/HeroCommand' // optbrew-overrides
import HeroTerminal from '@/components/optbrew/HeroTerminal' // optbrew-overrides


type Document = (typeof siteModel)[number]

type ElementNode = { tag: string; attributes: Record<string, string | boolean | number>; children: Node[] }
type Node = string | ElementNode

export default function SiteRenderer({ document, basePath }: { document: Document; basePath: string }) {
  function render(node: Node, key: number): ReactNode {
    // optbrew-overrides: 명령과 옵션(--ai claude 같은)이 줄 끝에서 갈라지지 않게 묶는다
    if (typeof node === 'string') {
      const parts = node.split(/(npx optbrew(?: [a-z]+)?|optbrew [a-z]+|\$optbrew|--[a-z][a-z-]*(?: (?:auto|claude|codex|en|ko))?)/g)
      if (parts.length === 1) return node
      return <span key={key}>{parts.map((part, i) => i % 2 ? <span key={i} className="ob-nowrap">{part}</span> : part)}</span>
    }
    // optbrew-overrides:end
    if (typeof node === 'string') return node
    const id = node.attributes['data-sb-l2-module']
    if (typeof id === 'string') return <div key={key} {...node.attributes}><CustomModule id={id}>{node.children.map(render)}</CustomModule></div>
    
    // optbrew-overrides: 첫 화면 명령 칸을 안내 문장 위로 옮기고 오른쪽의 원래 명령 줄은 뺀다. 휴대폰에서는 보고서 사진을 한 항목만 크게.
    const section = node.attributes['data-sb-section']
    if (section === 'hero') {
      const el = node.attributes['data-sb-element']
      if (el === 'facts') return null
      if (el === 'body') {
        const hero = (document.sections as Array<{ id?: string; facts?: Record<string, string> }>).find((x) => x.id === 'hero')
        const command = hero?.facts?.quickCommand ?? 'npx optbrew https://내-홈페이지-주소'
        return <div key={key} className="ob-hero-body"><HeroCommand command={command} />{createElement(node.tag, { ...node.attributes }, ...node.children.map(render))}</div>
      }
    }
    if (section === 'hero' && node.tag === 'img') return <HeroTerminal key={key} />
    if (section === 'report' && node.tag === 'img') {
      return <picture key={key}><source media="(max-width: 640px)" srcSet={basePath + '/media/optbrew/report-fix-tall.webp'} />{createElement('img', { ...node.attributes })}</picture>
    }
    // optbrew-overrides:end
    const props = { ...node.attributes, key }
    const children = node.children.map(render)
    if ('data-sb-theme-toggle' in node.attributes) return <ThemeToggle key={key} attributes={node.attributes}>{children}</ThemeToggle>
    if ('data-sb-widget' in node.attributes) return <WidgetBoundary key={key} attributes={node.attributes}>{children}</WidgetBoundary>
    return createElement(node.tag, props, ...children)
  }

  return <>{(buildRenderTree(document, {
    routeUrl: (route: string) => basePath + route,
    assetUrl: (path: string) => basePath + mediaUrl(path),
  }) as Node[]).map(render)}</>
}
