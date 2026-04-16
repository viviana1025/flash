<template>
	<view>
		<image class="wallet-icon"
		 style="width: 400rpx; height: 400rpx; background-color: #ffffff;"
		 src="../../static/image/wallet-removebg-preview.png"
		@error="imageError">
		</image>
		<view style="color: gray; text-align: center;">当前保证金余额(AUD)</view>
		<view style="; text-align: center; font-size: 90rpx; margin-top: 40rpx;">$ 0.00</view>
		<view class="button-sp-area" >
			<button class="withdraw-btn" size="default" @click="pay" style="margin-bottom: 30rpx;">缴纳</button>
			<button class="withdraw-btn" size="default" @click="pay">解冻</button>
		</view>
	</view>
</template>

<script>
	import { bondPayment } from '../../config/wxPaymentAPI.js'
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			pay() {
				bondPayment();
			}
			
		}
	}
</script>

<style>
	
	.wallet-icon {
		display: block;
		margin: 0 auto;
	}
	
	.button-sp-area {
	    margin: 300rpx auto;
	    width: 40%;
	}
	
	.withdraw-btn {
		background-color: #2979FF;
		color: white;
	}

</style>
