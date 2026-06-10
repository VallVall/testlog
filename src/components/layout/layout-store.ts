import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface LayoutStore {
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
}

export const useLayoutStore = create<LayoutStore>()(
  persist(
    (set) => ({
      drawerOpen: false,
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    { name: 'layout' },
  ),
)
