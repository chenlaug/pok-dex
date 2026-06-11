import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/app/[lang]/dictionaries'

interface PaginationProps {
  page: number
  totalCount: number
  pageSize: number
  lang: Locale
  dict: { previous: string; next: string; page: string; of: string }
}

export default function Pagination({ page, totalCount, pageSize, lang, dict }: PaginationProps) {
  const totalPages = Math.ceil(totalCount / pageSize)

  return (
    <div className="flex items-center justify-center gap-4 mt-10">
      {page > 1 ? (
        <Button asChild variant="default">
          <Link href={`/${lang}?page=${page - 1}`}>{dict.previous}</Link>
        </Button>
      ) : (
        <Button variant="default" disabled>{dict.previous}</Button>
      )}

      <span className="text-muted-foreground text-sm">
        {dict.page} {page} {dict.of} {totalPages}
      </span>

      {page < totalPages ? (
        <Button asChild variant="default">
          <Link href={`/${lang}?page=${page + 1}`}>{dict.next}</Link>
        </Button>
      ) : (
        <Button variant="default" disabled>{dict.next}</Button>
      )}
    </div>
  )
}
