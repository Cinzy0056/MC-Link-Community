import Vue from 'vue'
import axios from 'axios'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import 'animate.css'
import App from './App.vue'
import router from './router'
import './styles/global.css'
import { fadeIn } from './directives/fadeIn'

// 后端服务公共地址：统一在此修改即可
const API_BASE_URL = 'http://localhost:5000'

Vue.prototype.$apiBase = API_BASE_URL
axios.defaults.baseURL = process.env.NODE_ENV === 'development' ? '' : API_BASE_URL
axios.defaults.timeout = 10000

Vue.config.productionTip = false
Vue.use(ElementUI)
Vue.directive('fade-in', fadeIn)

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
