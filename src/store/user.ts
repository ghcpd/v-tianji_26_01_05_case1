import { defineStore } from 'pinia'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null as User | null,
    isAuthenticated: false,
  }),

  getters: {
    userName: (state) => state.currentUser?.name || 'Guest',
  },

  actions: {
    setUser(user: User) {
      this.currentUser = user
      this.isAuthenticated = true
    },

    logout() {
      this.currentUser = null
      this.isAuthenticated = false
    },
  },
})
