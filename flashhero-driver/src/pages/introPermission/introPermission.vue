<template>
	<view>
		<view style="margin-top: 400rpx; display: flex; 
			flex-direction: column; text-align: center;">
			<text style="color: #576B95;">请打开定位以继续使用此小程序</text>
			<text style="color: #576B95;">如已授权，请检查手机系统是否给予微信使用位置的权限</text>
		</view>
		<view style="width: 30%; margin: 0 auto; margin-top: 30rpx;">
			<u-button type="primary" text="打开设置页"
			:plain="true" :hairline="true"
			@click="openSetting"></u-button>
		</view>
			
		
		

	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		onShow() {
			wx.getSetting({
				success(res) {
					// if(res.authSetting['scope.userLocation']) {
					// 	uni.switchTab({
					// 		url: '../index/index'
					// 	});
					// }
				}
			});
		},
		methods: {
			openSetting() {  
				wx.openSetting()
			}
			
		}
	}
</script>

<style>

</style>
