import { ReactNode } from "react"

export type PostListItemProps = {
  id: number
  title: string
  excerpt: string
  date?: string
  children?: ReactNode
}

export type ContentDetailProps = {
  title: string
  date?: string
  tags?: string[]
  children: React.ReactNode
}