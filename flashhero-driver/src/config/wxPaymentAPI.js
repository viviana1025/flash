export function bondPayment() {
	wx.requestPayment({
		timeStamp: '1643197048',
	 	nonceStr: 'e11367e7ac314bdc9d650f5a6e2e33f6',
	 	package: 'prepay_id=wx26193728385587a43f09fc233c655f0000',
	 	signType: 'MD5',
	 	paySign: 'BAC6897A02FAE0C4695F86232ED907FE',
	 	success(res) {
	 		console.log('pay success', res)
	 	},
	 	fail(err) {
	 		console.error('pay fail', err)
	 	}
	})
}