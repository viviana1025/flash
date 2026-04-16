import Vue from 'vue'
import App from './App'
import store from './store'

Vue.prototype.$store = store
Vue.config.productionTip = false

App.mpType = 'app'

import uView from "uview-ui";
Vue.use(uView);
// uni.$u.config.unit = 'rpx'


const app = new Vue({
	store,
	...App
})

require('config/request.js')(app)

app.$mount()
