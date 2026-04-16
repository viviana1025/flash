<template>
	<view >
		<image class="logo" mode=""
		 style="width: 200rpx; height: 200rpx; background-color: #ffffff;
		 border-radius: 50%;"
		 src="../../static/flash_logo.png"
		@error="imageError">
		<view class="title">Flash Hero</view>
		<view class="content">澳洲同城速递</view>
		<button type="primary" style="width: 80%;" 
		class="confirm-btn" open-type="getUserProfile" 
		@tap="login" :disabled="logining">
			微信授权登录
		</button>
	</view>
</template>

<script>
	import { mapState } from 'vuex'
	import { wxLogin } from '../../config/authAPI.js'

	export default {
	    data() {
	        return {
	            logining: false
	        };
	    },
		
		// computed: {
		// 	...mapState({
		// 		token: state => state.userInfo.token
		// 	})
		// },
		
	    onLoad() {},
		
	    methods: {		
			login() {
				wxLogin(this);
			}
	        
	    }
}
</script>

<style scoped>
	.logo {
		display: block;
		margin: 0 auto;
		margin-top: 300rpx;
	}
	.title {
		margin-top: 30rpx;
		display: flex;
		text-align: center;
		flex-direction: column;
		font-size: 80rpx;
	}
	.content {
		display: flex;
		text-align: center;
		flex-direction: column;
		margin-bottom: 25rpx;
	}

</style>
