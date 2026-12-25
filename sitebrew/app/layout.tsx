import type { ReactNode } from 'react'
import './utilities.css'
import './globals.css'

export const metadata = {"title":"소개","description":""}
const initialThemeAttr = {"data-sb-theme":"light"}
const fontLinks: string[] = ["https://fonts.googleapis.com/css2?family=Archivo:wght@100;200;300;400;500;600;700;800;900&display=swap","https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css","https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.css","https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css","https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@100;200;300;400;500;600;700;800;900&display=swap","https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap","https://fonts.googleapis.com/css2?family=Gothic+A1:wght@100;200;300;400;500;600;700;800;900&display=swap","https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@100;200;300;400;500;600;700&display=swap"]

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang={"ko"} {...initialThemeAttr} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: "try {\n  const k = 'sb-theme';\n  const t = localStorage.getItem(k);\n  if (t === 'light' || t === 'dark') document.documentElement.dataset.sbTheme = t;\n} catch {}" }} />
      {fontLinks.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      <style>{":root {--sb-grain-light: url(\"/textures/glass-grain-light.webp\"); --sb-grain-dark: url(\"/textures/glass-grain-dark.webp\");}"}</style>
    </head>
    <body className="sb-body" {...{"data-sb-layout":"bento","data-sb-header":"H3","data-sb-surface":"C2","data-sb-button":"B1","data-sb-radius":"R0","data-sb-shadow":"S2","data-sb-texture":"X2","data-sb-display":"D2","data-sb-table":"T3","data-sb-input":"I3"}}>{children}</body>
  </html>
}
