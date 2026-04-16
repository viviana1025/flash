const http = uni.$u.http;


export const dailyStat = (that, config={custom: {auth: true}}) =>
http.post('/order/getTodayData',
	{
		
	}, config).then(res => {
		that.$store.commit('setDailyStatic', res);
	}).catch(err => {
		
	})
