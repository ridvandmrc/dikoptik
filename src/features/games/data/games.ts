import { Balloon, Puzzle } from 'lucide-react'
import type { Game } from '../types/game'

// Placeholder catalog: these entries have no gameplay yet. Thumbnails are placeholder icons.
export const GAMES: readonly Game[] = [
  {
    id: 'balloon-pop',
    categoryId: 'visual',
    titleKey: 'games.balloonPop.title',
    summaryKey: 'games.balloonPop.summary',
    instructionsKey: 'balloonPop.instructions',
    thumbnailIcon: Balloon,
    thumbnailTone: 'primary',
    difficulty: 'easy',
    status: 'available',
  },
  {
    id: 'puzzle-merge',
    categoryId: 'visual',
    titleKey: 'games.puzzleMerge.title',
    summaryKey: 'games.puzzleMerge.summary',
    thumbnailIcon: Puzzle,
    thumbnailTone: 'secondary',
    difficulty: 'medium',
    status: 'coming-soon',
  },
]
