import { notFound } from 'next/navigation'
import { hasLocale, type Locale } from './dictionaries'
import Navbar from '@/app/components/Navbar'

export function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }]
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  return (
    <>
      <Navbar lang={lang as Locale} />
      {children}
    </>
  )
}
