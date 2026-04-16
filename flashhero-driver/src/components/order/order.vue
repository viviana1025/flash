<template>
	<view class="Process padding-xs" >
	  <view class="process_01">
			<view class="process_01_l">
				<view class="process_01_l_01 qy-bg-yellow text-white">
					<view class="tex">取</view>
				</view>
			</view>
	
			<view class="process_01_r">
				<view class='uni-flex uni-row' style="-webkit-justify-content: space-between;justify-content: space-between;">
					<view class="process_01_r_01" v-if="detail">
						<text space="emsp" style="font-weight: 400;">{{senderName}} {{senderPhone}}</text>
					</view>
					<view class="process_01_r_01" v-if="!detail" style="margin-top: 30rpx;">{{senderAddress}}</view>
					<!-- <view style="color: grey; font-size: 25rpx;">距您5km</view> -->
				</view>
				<view v-if="detail">
					<text style="font-size: 500;">{{senderAddressDetail}}</text>
				</view>
			</view>
		</view>
		<view class="process_01">
			<view class="process_01_l">
				<view class="process_01_l_01 qy-bg-red text-white">
					<view class="tex">送</view>
				</view>
			</view>
			<view class="process_01_r">
				<view class='uni-flex uni-row' style="-webkit-justify-content: space-between;justify-content: space-between;">
					<view class="process_01_r_01" v-if="detail">
						<text space="emsp" style="font-weight: 400;">{{receiverName}} {{receiverPhone}}</text>
					</view>
					<view class="process_01_r_01" v-if="!detail" style="margin-top: 30rpx;">{{receiverAddress}}</view>
					<!-- <view style="color: grey; font-size: 25rpx;">距您10km</view> -->
				</view>
				<view v-if="detail">
					<text style="font-size: 500;">{{receiverAddressDetail}}</text>
				</view>
			</view>
			
		</view>
	</view>
</template>

<script>
	export default {
		name:"order",
		props: {
			detail: {
				type: Boolean,
				default: true
			},
			
			senderAddress: {
				type: String,
				default: "地址"
			},
			
			receiverAddress: {
				type: String,
				default: "地址"
			},
			senderAddressDetail: {
				type: String,
				default: "地址"
			},
			receiverAddressDetail: {
				type: String,
				default: "地址"
			},
			senderPhone: {
				type: String,
				default: "未知"
			},
			receiverPhone: {
				type: String,
				default: "未知"
			},
			senderName: {
				type: String,
				default: "未知"
			},
			receiverName: {
				type: String,
				default: "未知"
			}
		},
		// props: ['title'],
		data() {
			return {
				id: ""
			};
		}
	}
</script>

<style lang="less">
	.qy-bg-red{background-color: #FB303C;}
	.qy-bg-grey{background-color: #EDECF2;}
	.qy-bg-white{background-color: #fff;}
	.qy-bg-yellow{background-color: #FBBD08;}
	.text-white {
		color: #ffffff;
	}
	
	.Process {
		background-color: #fff;padding: 25rpx;
		.process_01{display: flex;padding: 25rpx 0;justify-content: space-between;border-bottom: 16rpx solid #FAFAFA;
			.process_01_l{width: 10%;display:flex;align-items: center;
				.process_01_l_01{width: 35rpx;height: 35rpx;text-align: center;line-height: 35rpx;font-size: 27rpx;
				border-radius:31rpx 31rpx 31rpx 0;
				-webkit-transform:rotate(-45deg);
				-moz-transform: ratate(-45deg);
				transform:rotate(-45deg);
					.tex{transform:rotate(45deg);}
				}
			}
			.process_01_r{width: 88%;font-size: 31rpx;font-weight: 600;
				.process_01_r_01{padding-bottom: 21rpx;}
				span{font-size: 27rpx;font-weight: 100;}
			}
	}
	.icon-map{
	
	}
	
} 
</style>
