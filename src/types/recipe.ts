export type Category = 
  | 'Frühstück'
  | 'Vorspeisen'
  | 'Hauptspeisen'
  | 'Suppen'
  | 'Nachspeisen'
  | 'Dessert'
  | 'Komponenten'
  | 'Grillen'
  | 'Festmahl'
  | 'Ideen'

export type SubCategory = 
  | 'Hauptgerichte'
  | 'Pasta'
  | 'Specials'

export interface Recipe {
  id: string
  title: string
  description: string
  category: Category
  subCategory?: SubCategory
  notionCategory?: string // Original category name from Notion
  vegetarian?: string // Dynamic value from Notion
  coverImage?: string
  coverImageFocalPoint?: { x: number; y: number } // Focal point from Notion (0-1 range)
  pageIcon?: string // Emoji or icon URL
  categoryColor?: string
  url?: string
  tags?: string[]
  status?: string // Dynamic value from Notion
  statusColor?: string // Color from Notion status select
  content?: any[] // All richtext blocks from Notion page (preserves formatting)
  createdTime?: string // Notion page created_time (ISO). Used for the "Neu" badge.
  lastEditedTime?: string // Notion page last_edited_time (ISO). Used as sitemap lastmod.
  slug: string
}

