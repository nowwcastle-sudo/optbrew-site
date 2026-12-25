import SiteRenderer from '@/components/sitebrew/SiteRenderer'
import documents from '@/lib/site-model.json'

export const metadata = {"title":"소개","description":"","alternates":{"canonical":"https://optbrew.abrdns.com/"},"openGraph":{"title":"소개","description":"","url":"https://optbrew.abrdns.com/","images":["https://optbrew.abrdns.com/og-card.svg"]}}

export default function Page() {
  return <>
    <SiteRenderer document={documents[0]} basePath={""} />
  </>
}
