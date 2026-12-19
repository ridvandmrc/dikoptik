import { create } from 'zustand'

interface AnnouncerState {
  id: number
  message: string
  announce: (message: string) => void
}

// Feeds the global live region. Each message gets a new id so a repeated message is announced again.
export const useAnnouncerStore = create<AnnouncerState>()((set) => ({
  id: 0,
  message: '',
  announce: (message) => set((state) => ({ id: state.id + 1, message })),
}))
