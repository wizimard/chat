import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ui from '@nuxt/ui/vue-plugin'

import App from './app/App.vue'
import router from './app/router/index.ts'
import { i18n } from './shared/locale/index.ts'

import './shared/assets/main.css'

const app = createApp(App)

app.use(i18n)
app.use(createPinia())
app.use(router)
app.use(ui)

app.config.errorHandler = (err: unknown) => {
    console.error('Global error handler:', err)
}

app.mount('#app')
