// Import function to create Vue app
import { createApp } from 'vue'

// Pinia = state management (like Redux but easier)
import { createPinia } from 'pinia'

// Root component
import App from './App.vue'

// Router (pages navigation)
import { router } from './app/router'

// Global styles (SCSS)
import './assets/styles/main.scss'

// Create Vue app instance
const app = createApp(App)

// Connect Pinia and Router to app
app.use(createPinia())
app.use(router)

// Mount app to HTML (#app in index.html)
app.mount('#app')