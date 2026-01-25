import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import type { ContentDetailProps } from '@/types/blog/index.type'

export function ContentDetail({
  title,
  date,
  tags,
  children,
}: ContentDetailProps) {
  return (
    <article className="mx-auto max-w-2xl py-10">
      {/* Title */}
      <h1 className="text-3xl font-bold tracking-tight">
        {title}
      </h1>

      {/* Meta */}
      <div className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
        {date && <time>{date}</time>}
        {tags?.map(tag => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      <Separator className="my-8" />

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        {children}
      </div>

      <Separator className="my-10" />

      {/* Footer */}
      <footer className="flex justify-between text-sm text-muted-foreground">
        <span>← Previous</span>
        <span>Next →</span>
      </footer>
    </article>
  )
}
