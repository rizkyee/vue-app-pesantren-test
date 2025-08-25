import { createApp } from 'vue'
import App from './App.vue' // Gunakan App.vue sebagai entry point
import router from './router' // Impor router
import { createHead } from '@vueuse/head'
import 'bootstrap-icons/font/bootstrap-icons.css'

const app = createApp(App) // Gunakan App.vue, bukan LoginView atau DashboardView
const head = createHead()

app.use(head)
app.use(router) // Gunakan Vue Router
app.mount('#app')
