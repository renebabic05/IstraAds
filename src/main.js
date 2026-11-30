import { createSSRApp } from 'vue'
import App from './App.vue'
import './assets/fonts.css'
import './assets/main.css'
import './assets/form.css'
import './assets/motion.css'
import './assets/shadows.css'

createSSRApp(App).mount('#app')
