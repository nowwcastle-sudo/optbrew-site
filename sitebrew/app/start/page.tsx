import SiteRenderer from '@/components/sitebrew/SiteRenderer'
import documents from '@/lib/site-model.json'

export const metadata = {"title":"시작하기","description":"","alternates":{"canonical":"https://optbrew.abrdns.com/start"},"openGraph":{"title":"시작하기","description":"","url":"https://optbrew.abrdns.com/start","images":["https://optbrew.abrdns.com/og-card.svg"]}}

export default function Page() {
  return <>
    <SiteRenderer document={documents[1]} basePath={""} />
  </>
}
