import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex);//vue的插件机制

//Vuex.Store 构造器选项
const store = new Vuex.Store({
    state:{//存放状态
		userInfo: {
			hasLogin: false,
			token: '',
			userType: 2,
			userID: null,
			balance: 0,
			userName: null,
			avatar: null,
			identify: 0
		},
		orderList: {
			grabList: [],
			displaySize: 0,
			currentPage: 0,
			totalPage: 0,
			empty: false
		},
		order: {
			orderInfo: null,
			orderStatus: 0,
			orderContact: null
		},
		processingOrderList: {
			orderList: [],
			displaySize: 0,
			currentPage: 0,
			totalPage: 0,
			empty: false
		},
		completedOrderList: {
			orderList: [],
			displaySize: 0,
			currentPage: 0,
			totalPage: 0,
			empty: false
		},
		payList: {
			payList: [],
			displaySize: 0,
			currentPage: 0,
			totalPage: 0,
			empty: false
		},
		
		dailyStatic: {
			orderAmount: 0,
			orderNumber: 0,
			orderReject: 0
		},
		userInfo: {
			nickName: '',
			avatarUrl: ''
		}
		
    },
	mutations: {
		setUserInfo(state, userInfo) {
			state.userInfo.nickName = userInfo.nickName;
			state.userInfo.avatarUrl = userInfo.avatarUrl;
		},
		
		setDailyStatic(state, dailyStat) {
			state.dailyStatic.orderAmount = dailyStat.orderAmount;
			state.dailyStatic.orderNumber = dailyStat.orderNumber;
			state.dailyStatic.orderReject = dailyStat.orderReject;
		},
		setOrderContact(state, orderContact) {
			state.order.orderContact = orderContact;
		},
		setOrderInfo(state, orderInfo) {
			state.order.orderInfo = orderInfo;
		},
		setOrderStatus(state, orderStatus) {
			state.order.orderStatus = orderStatus;
		},
		setListEmpty(state, empty) {
			state.orderList.empty = empty;
		},
		addGrabList(state, grablist) {
			state.orderList.grabList.push.apply(state.orderList.grabList, grablist)
		},
		clearGrabList(state) {
			state.orderList.grabList = [];
		},
		setCurrentPage(state, page) {
			state.orderList.currentPage = page;
		},
		setTotalPage(state, page) {
			state.orderList.totalPage = page;
		},
		
		
		setProcessingListEmpty(state, empty) {
			state.processingOrderList.empty = empty;
		},
		addProcessingList(state, processingOrderList) {
			state.processingOrderList.orderList.push.apply(state.processingOrderList.orderList, processingOrderList)
		},
		clearProcessingList(state) {
			state.processingOrderList.orderList = [];
		},
		setCurrentPageProcessing(state, page) {
			state.processingOrderList.currentPage = page;
		},
		setTotalPageProcessing(state, page) {
			state.processingOrderList.totalPage = page;
		},
		
		
		setCompletedListEmpty(state, empty) {
			state.completedOrderList.empty = empty;
		},
		addCompletedList(state, completedOrderList) {
			state.completedOrderList.orderList.push.apply(state.completedOrderList.orderList, completedOrderList)
		},
		clearCompletedList(state) {
			state.completedOrderList.orderList = [];
		},
		setCurrentPageCompleted(state, page) {
			state.completedOrderList.currentPage = page;
		},
		setTotalPageCompleted(state, page) {
			state.completedOrderList.totalPage = page;
		},
		
		setPayListEmpty(state, empty) {
			state.payList.empty = empty;
		},
		addPayList(state, payList) {
			state.payList.payList.push.apply(state.payList.payList, payList)
		},
		clearPayList(state) {
			state.payList.payList = [];
		},
		setCurrentPagePay(state, page) {
			state.payList.currentPage = page;
		},
		setTotalPagePay(state, page) {
			state.payList.totalPage = page;
		},
		
		setToken(state, token) {
			state.userInfo.token = token;
		},
		setLogin(state, status) {
			state.userInfo.hasLogin = status;
		},
		setUserID(state, id) {
			state.userInfo.userID = id;
		},
		setBalance(state, change) {
			state.userInfo.balance += change;
		},
		setUserName(state, name) {
			state.userInfo.userName = name;
		},
		setAvatar(state, avatar) {
			state.userInfo.avatar = avatar;
		},
		setIdentify(state, identify) {
			state.userInfo.identify = identify;
		},
		setGrabList(state, grabList) {
			state.grabList = grabList;
		}
	}
})
export default store