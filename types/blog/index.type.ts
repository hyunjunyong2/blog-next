import { ReactNode } from "react"

export type PostListItemProps = {
  title: string
  excerpt: string
  href: string
  date?: string
  children?: ReactNode
}