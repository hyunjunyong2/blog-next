import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import type { PostListItemProps } from "@/types/blog/index.type"

export function Content({
  title,
  excerpt,
  date,
  id
}: PostListItemProps) {
  return (
    <article className="py-6">
      <h2 className="text-lg font-semibold tracking-tight">
        {title}
      </h2>

      {date && (
        <p className="mt-1 text-xs text-muted-foreground">
          {date}
        </p>
      )}

      <p className="mt-2 text-sm text-muted-foreground">
        {excerpt}
      </p>

      <div className="mt-3">
        <Button asChild variant="link" className="px-0">
          <Link href={`blog/${id}`}>Read more →</Link>
        </Button>
      </div>

      <Separator className="mt-6" />
    </article>
  )
}
