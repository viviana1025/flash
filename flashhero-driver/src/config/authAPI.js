const http = uni.$u.http


function wxGetUserProfile() {
	return new Promise((resolve, reject) => {
		uni.getUserProfile({
			desc: '获取您的昵称，头像',
			success: (userProfile) => {
				resolve(userProfile);
			},
			fail: (err) => {
				uni.showToast({
					title: '授权失败',
					icon: 'error'
				});
				reject(err);
			}
		});
	});
}

function wxLoginCode() {
	return new Promise((resolve, reject) => {
		uni.login({
			provider: 'weixin',
			success: (loginRes) => {
				resolve(loginRes.code);
			}
		});
	});
}

export function wxLogin(that) {
	let userProfile = wxGetUserProfile();
	let loginCode = wxLoginCode();
	loginCode.then(code => {
		return code;
	}).then(code => {
		return new Promise((resolve, reject) => {
			userProfile.then(res => {
				console.log('debug here');
				console.log(res);
				that.$store.commit('setUserInfo', res.userInfo);
				http.post('/user/loginByWechat',
				{
					code: code, type: 2,
				}).then(res => {//无需检测res.code是不是等于200，因为在拦截器interceptors.response已经检查过
					uni.setStorageSync('token', res.tokenHead.concat(res.token))
					that.$store.commit('setToken', res.tokenHead.concat(res.token));
					that.$store.commit('setLogin', true);
					that.$store.commit('setUserID', res.userId);
					that.$store.commit('setBalance',res.userInfo.balance)
					that.$store.commit('setUserName', res.userInfo.username)
					that.$store.commit('setAvatar', res.userInfo.icon)
					that.$store.commit('setIdentify', res.userInfo.status)
					if(res.userInfo.status === 1) {
						uni.switchTab({
							url: '../index/index'
						});
					}else {
						uni.navigateTo({
							url: '../identification/identification'
						})
					}
				}).catch(err => {
					console.log(err);
				})
				uni.hideLoading()
				uni.navigateBack()
				
			}).catch(err => {
				reject(err)
			});
		});
	}).then(res => {
		console.log(res);
	}).catch(err => {
		console.log(err);
	});
}



export function wxLoginOld(e) {
	        const that = e;
			that.logining = true;
	        uni.login({
	            provider:"weixin",
	            success:(loginRes => {
	                let code = loginRes.code;
					console.log("click");
	                uni.getUserInfo({
						desc: '登录',
	                    success(info_res) {
							console.log("check here");
							console.log(info_res);
							http.post('/user/loginByWechat', 
							{
								code: code, type: 2,
							}).then(res => {//无需检测res.code是不是等于200，因为在拦截器interceptors.response已经检查过
								uni.setStorageSync('token', res.tokenHead.concat(res.token))
								that.$store.commit('setToken', res.tokenHead.concat(res.token));
								that.$store.commit('setLogin', true);
								that.$store.commit('setUserID', res.userId);
								that.$store.commit('setBalance',res.userInfo.balance)
								that.$store.commit('setUserName', res.userInfo.username)
								that.$store.commit('setAvatar', res.userInfo.icon)
								that.$store.commit('setIdentify', res.userInfo.status)
								if(res.userInfo.status === 1) {
									uni.switchTab({
										url: '../index/index'
									});
								}else {
									uni.navigateTo({
										url: '../identification/identification'
									})
								}
							}).catch(err => {
								console.log(err);
							})
	                        uni.hideLoading()
	                        uni.navigateBack()
	                    },
						fail(err) {
							console.log(err);
						}
	                })
	                
	            })
	            })
	        }