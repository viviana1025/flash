const http = uni.$u.http;

//这里是uview自己写得不好，和get方法不同，post方法的第二个参数是request body，而并不是uveiw里写的那个在config里的params，uview用了两个重名的变量名
export const grabList = (that, longitude, latitude, page, refresh, config={custom: {auth: true}}) => 
http.post('/order/grablist', 
	{
		currentLongitude: longitude, 
		currentLatitude: latitude,
		status: 2,
		pageNum: page
	}, config).then(res => {
		console.log(res);
		if(refresh) {
			that.$store.commit('clearGrabList')
		}
		that.$store.commit('addGrabList', res.records)
		that.$store.commit('setCurrentPage', res.current)
		that.$store.commit('setTotalPage', res.pages)
		if(res.records.length === 0) {
			that.$store.commit('setListEmpty', true)
		}else {
			that.$store.commit('setListEmpty', false)
		}
	//res存入vuex通过mutation，然后就mapstate，这一点和我们5619的mapstate应该是一个设计方向
	}).catch(err => {
		console.log(err);
	})

export const orderList = (that, status, pageNum, refresh, config={custom: {auth: true}}) => 
http.post('/order/orderlist', 
	{
		status: status,
		pageNum: pageNum
	}, config).then(res => {
		console.log(res);
		if(refresh) {
			that.$store.commit('clearProcessingList')
			that.$store.commit('clearCompletedList')
		}
		
		if(status == 3) { //processing order
			that.$store.commit('addProcessingList', res.records)
			that.$store.commit('setCurrentPageProcessing', res.current)
			that.$store.commit('setTotalPageProcessing', res.pages)
			if(res.records.length === 0) {
				that.$store.commit('setProcessingListEmpty', true)
			}else {
				that.$store.commit('setProcessingListEmpty', false)
			}
		} else if(status == 5) { //completed order
			that.$store.commit('addCompletedList', res.records)
			that.$store.commit('setCurrentPageCompleted', res.current)
			that.$store.commit('setTotalPageCompleted', res.pages)
			if(res.records.length === 0) {
				that.$store.commit('setCompletedListEmpty', true)
			}else {
				that.$store.commit('setCompletedListEmpty', false)
			}
		}
		return res;
	}).catch(err => {
		console.log(err);
		return err;
	})
	
export const grabOrder = (e, orderID, config={custom: {auth: true}}) => 
http.post('/order/grabOrder',
	{
		orderId: orderID,
	}, config).then(res => {
		console.log(res);
		uni.navigateTo({
			url: '../orderDetail/orderDetail?orderID=' + String(orderID)
		});
	}).catch(err => {
		// uni.navigateTo({
		// 	url: '../orderDetail/orderDetail'
		// });
		const that = e;
		uni.startPullDownRefresh();
		console.log(err);
	})


	
export const processOrder = (that, orderInfo, config={custom: {auth: true}}) => 
http.post('/order/setProgress',
	{
		orderId: orderInfo.orderID,
		driverStatus: orderInfo.driverStatus+1,
		shippingCode: orderInfo.shippingCode,
		receivingCode: orderInfo.receivingCode,
		currentLongitude: orderInfo.currentLongitude,
		currentLatitude: orderInfo.currentLatitude,
		picUrl: orderInfo.picUrl,
	}, config).then(res => {
		console.log("setprogree success");
		console.log(res);
		that.$store.commit('setOrderStatus', orderInfo.driverStatus+1)
		return 200;
	}).catch(err => {
		console.log("setprogree fail");
		console.log(err);
	})
	
	
export const orderDetail = (that, orderID, config={custom: {auth: true}}) =>
http.post('/order/detail', 
	{
		orderId: orderID
	}, config).then(res => {
		that.$store.commit('setOrderInfo', res)
		that.$store.commit('setOrderStatus', res.driverStatus)
		that.$store.commit('setOrderContact', JSON.parse(res.sendInfo))
		console.log(res);
		return res;
	}).catch(err => {
		console.log(err);
		return err;
	})