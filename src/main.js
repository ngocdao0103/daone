import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'

import'bootstrap/dist/css/bootstrap.min.css'
import'bootstrap/dist/js/bootstrap.bundle.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { router } from './routes/routet'
createApp(App).use(router).mount('#app')
