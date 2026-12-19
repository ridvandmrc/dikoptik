import { CATEGORIES } from '../data/categories'
import { GAMES } from '../data/games'
import type { Category, CategoryId, Game } from '../types/game'

export interface CategorySummary {
  category: Category
  gameCount: number
  availableCount: number
}

// The contract the UI depends on. A real API client can replace the mock implementation.
export interface GamesService {
  getCategorySummaries: () => Promise<CategorySummary[]>
  getGames: (categoryId: CategoryId) => Promise<Game[]>
  getGame: (gameId: string) => Promise<Game | null>
}

export const mockGamesService: GamesService = {
  getCategorySummaries() {
    return Promise.resolve(
      CATEGORIES.map((category) => {
        const games = GAMES.filter((game) => game.categoryId === category.id)
        return {
          category,
          gameCount: games.length,
          availableCount: games.filter((game) => game.status === 'available').length,
        }
      }),
    )
  },

  getGames(categoryId) {
    return Promise.resolve(GAMES.filter((game) => game.categoryId === categoryId))
  },

  getGame(gameId) {
    return Promise.resolve(GAMES.find((game) => game.id === gameId) ?? null)
  },
}
