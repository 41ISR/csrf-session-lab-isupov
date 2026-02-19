import { create } from 'zustand'

const useStore = create((set) => ({
  user: null,
  balance: 0,
  csrfToken: null,
  setUser: (user) => set({ user }),
  setBalance: (balance) => set({ balance }),
  setCsrfToken: (token) => set({ csrfToken: token }),
  logout: () => set({ user: null, balance: 0, csrfToken: null })
}))

export default useStore
