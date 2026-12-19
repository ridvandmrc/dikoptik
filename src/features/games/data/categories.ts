import { BookOpen, Ear, Eye } from 'lucide-react'
import type { Category } from '../types/game'

export const CATEGORIES: readonly Category[] = [
  {
    id: 'visual',
    icon: Eye,
    titleKey: 'category.visual.title',
    descriptionKey: 'category.visual.description',
    status: 'available',
  },
  {
    id: 'hearing',
    icon: Ear,
    titleKey: 'category.hearing.title',
    descriptionKey: 'category.hearing.description',
    status: 'coming-soon',
  },
  {
    id: 'dyslexia',
    icon: BookOpen,
    titleKey: 'category.dyslexia.title',
    descriptionKey: 'category.dyslexia.description',
    status: 'coming-soon',
  },
]
