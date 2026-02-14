import { create } from 'zustand'

export const useWeatherStore = create((set) => ({
  city: 'bishkek',
  setCity: (newCity) => set({ city: newCity }),
}))
