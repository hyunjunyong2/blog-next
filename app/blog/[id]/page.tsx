import { ContentDetail } from '@/components/blog/contentDetail'
import type { ContentDetailProps } from '@/types/blog/index.type'

const detail = {
  title: '테스트',
  date: '2026-01-24',
  tags: ['테스트']
}

export default function BlogContent() {
  return <ContentDetail
    title={detail.title}
    date={detail.date}
    tags={detail.tags}
  >test</ContentDetail>
}