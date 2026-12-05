import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { z } from 'zod'

export const progressSchema = z.object({
  completedPartIds: z.array(z.string()),
})

export type Progress = z.infer<typeof progressSchema>

interface ProgressState extends Progress {
  togglePart: (partId: string) => void
  resetProgress: () => void
}

/** Fallback storage so the store also works in non-browser environments (tests, SSR). */
const memoryStorage: StateStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completedPartIds: [],
      togglePart: (partId) =>
        set((state) => ({
          completedPartIds: state.completedPartIds.includes(partId)
            ? state.completedPartIds.filter((id) => id !== partId)
            : [...state.completedPartIds, partId],
        })),
      resetProgress: () => set({ completedPartIds: [] }),
    }),
    {
      name: 'code-on-progress',
      storage: createJSONStorage(() =>
        typeof window === 'undefined' ? memoryStorage : window.localStorage,
      ),
      // Never trust data from localStorage: validate it with zod before merging.
      merge: (persistedState, currentState) => {
        const parsed = progressSchema.safeParse(persistedState)
        return parsed.success ? { ...currentState, ...parsed.data } : currentState
      },
    },
  ),
)
