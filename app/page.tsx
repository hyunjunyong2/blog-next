import type { PostListItemProps } from "@/types/blog/index.type"
import { Content } from "@/components/blog/content"

export const metadata = {
  title: "FE Developer Dea Blog",
  description: "next.js로 만들어진 Dea Blog",
}

const content: PostListItemProps = {
  id: 1,
  title: '타이틀 테스트',
  excerpt: '테스트',
  date: '2026-01-24'
}

export default function Home() {
  return <Content
    title={content.title}
    excerpt={content.excerpt}
    id={content.id}
    date={content.date}
  >테스트</Content>
}