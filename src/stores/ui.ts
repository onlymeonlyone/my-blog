import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    darkMode: localStorage.getItem('darkMode') === 'true'
  }),
  actions: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode
      localStorage.setItem('darkMode', String(this.darkMode))
      this.applyDarkMode()
    },
    applyDarkMode() {
      if (this.darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }
})
