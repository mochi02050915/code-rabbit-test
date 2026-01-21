import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Mock Service Worker セットアップ (開発環境)
async function initializeApp() {
  if (import.meta.env.DEV) {
    try {
      const { worker } = await import('./mocks/browser')
      await worker.start({
        onUnhandledRequest: 'bypass',
      })
    } catch (error) {
      console.error('Failed to start MSW:', error)
    }
  }

  const app = createApp(App)

  app.use(router)

  app.mount('#app')
}

initializeApp()
