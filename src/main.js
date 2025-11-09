import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.directive("maxSize",(el,order)=>{
    el.style.fontSize = order.value + "px";
})
app.directive("changeColor",(el,order)=>{
    el.style.color = order.value;
})

app.mount('#app')
