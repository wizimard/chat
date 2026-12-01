import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './app/App.vue'
import router from './app/router/index.ts'
import { i18n } from './app/locale/index.ts'

const app = createApp(App)

app.use(i18n)
app.use(createPinia())
app.use(router)

app.config.errorHandler = (err: unknown) => {
    console.error('Global error handler:', err)
}

app.mount('#app')
