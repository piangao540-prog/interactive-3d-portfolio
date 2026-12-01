import {create} from 'zustand'

type PortFolioState = {
    selectedSlug: string | null
    select: (slug: string | null) => void
}

export const usePortfolioStore = create<PortFolioState>((set) => ({
    selectedSlug: null,
    select: (selectedSlug) => set({selectedSlug})
}))