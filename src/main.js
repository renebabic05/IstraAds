import { createSSRApp } from 'vue'
import App from './App.vue'
import { langFromPath } from './i18n/index.js'
import './assets/fonts.css'
import './assets/main.css'
import './assets/form.css'
import './assets/motion.css'
import './assets/shadows.css'

const lang = langFromPath(window.location.pathname)
document.documentElement.lang = lang
createSSRApp(App, { lang }).mount('#app')
