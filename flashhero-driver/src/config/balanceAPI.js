const http = uni.$u.http;

export const payList = (that, page, refresh, config={custom: {auth: true}}) => 
http.post('/pay/payList', 
	{
		pageNum: page
	}, config).then(res => {
		if(refresh) {
			that.$store.commit('clearPayList')
		}
		that.$store.commit('addPayList', res.records)
		that.$store.commit('setCurrentPagePay', res.current)
		that.$store.commit('setTotalPagePay', res.pages)
		if(res.records.length === 0) {
			that.$store.commit('setPayListEmpty', true)
		}else {
			that.$store.commit('setPayListEmpty', false)
		}
	//res存入vuex通过mutation，然后就mapstate，这一点和我们5619的mapstate应该是一个设计方向
	}).catch(err => {
		console.log(err);
	})