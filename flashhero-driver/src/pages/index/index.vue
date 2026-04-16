<template>
	<view>

		<!-- <view class="divider"/> -->
		<view v-if="listEmpty" style="text-align: center; margin-top: 300rpx;">{{statusText}}</view>
		<view v-if="!listEmpty" v-for="(order,index) of orderList" :key="index">
			<view class="uni-flex uni-row" style="-webkit-justify-content: space-between;justify-content: space-between;">
				<view class="uni-flex uni-row">
					<view class="price-text">
						${{order.payAmount/100}}
					</view>
					<view class="uni-flex uni-row" style="margin-top: 10rpx; margin-left: 20rpx;">
						<view>
							<image
							style="width: 50rpx; height: 70rpx; background-color: #ffffff;"
							 src="../../static/image/pickup-removebg-preview.png"
							@error="imageError"></image>
						</view>
						<view style="margin-top: 10rpx;">
							<text>- {{order.distance}}km -</text>
						</view>
						<view>
							<image style="width: 50rpx; height: 70rpx; background-color: #ffffff;"
							 src="../../static/image/destination-removebg-preview.png"
							@error="imageError"></image>
						</view>
					</view>
				</view>
				
				<view class="text">
					<view style="display: flex; flex-direction: column; text-align: right;">
						<text>预计送达</text>
					</view>
					<view>{{order.expectedArriveTime | formatDate}}</view>
				</view>
			</view>
			<order :detail="false" 
			:senderAddress="order.senderFuzzyAddress"
			:receiverAddress="order.receiverFuzzyAddress"></order>
		<!-- 	<view class="padding flex flex-direction">
				<button class="cu-btn bg-yellow round "  @click="jump_fill">抢单</button>
			</view> -->
			<view class="button-sp-area" >
				<button class="order-btn" size="default" @click="bid(order.orderId)" :disabled="!permission">抢单</button>
			</view>
			<view class="divider"/>
			<!-- <u-popup
				:safeAreaInsetBottom="true"
				:safeAreaInsetTop="true"
				:mode="popupData.mode"
				:show="popupData.show"
				:overlay="popupData.overlay"
				:overlayOpacity="popupData.overlayOpacity"
				:closeable="popupData.closeable"
				:closeOnClickOverlay="popupData.closeOnClickOverlay"
				@close="close"
				@open="open"
			>
				<view style="display: flex; align-items: center; flex-direction: column;">
					<text>该订单已被他人获取</text>
				</view>
				<view
					class="u-popup-slot uni-flex uni-column"
					:style="{
						width: ['bottom', 'top'].includes(popupData.mode) ? '750rpx' : '200px',
						marginTop: ['left', 'right'].includes(popupData.mode) ? '480rpx' : '0',
					}"
				>
					<u-button
						type="error"
						text="关闭"
						customStyle="width: 200rpx"
						@click="close"
					></u-button>
				</view>
			</u-popup> -->
		</view>
	</view>
</template>

<script>
	import {grabList, grabOrder} from '../../config/orderAPI.js';
	import { mapState } from 'vuex'//引入mapState
	var timer = null;
	export default {
		data() {
			return {
				statusText: "暂无更多订单",
				permission: false,
				tabs: ['接单页', '订单页'],
				currentTabIndex: 0,
				list:[1,2,3,4],
				popupData: {
					show: false,
					overlay: true,
					mode: 'bottom',
					closeable: false,
					closeOnClickOverlay: true,
					overlayOpacity: 0.25
				},
				longitude: null,
				latitude: null
			}
		},
		
		computed: {
            ...mapState({
				listEmpty: state => state.orderList.empty,
				orderList: state => state.orderList.grabList
            })
        },
		// computed: mapState({
		// 	totalPage: state => state.orderList.totalPage,
		// 	currentPage: state => state.orderList.currentPage,
		// 	orderList: state => state.orderList.grabList
		// }),
		onLoad() {
		},
		onShow() {
			uni.startPullDownRefresh();
		},
		onPullDownRefresh() {
			const that = this;
			console.log("refresh");
			uni.getLocation({
				type: 'gcj02',
				success: (res) => {
					that.permission = true;
					that.longitude = res.longitude;
					that.latitude = res.latitude;
					console.log("定位授权成功");
					console.log(res);
					grabList(that, res.longitude, res.latitude, 1, true);
					uni.stopPullDownRefresh();
				},
				fail: (res) => {
					console.log(res);
					if(res.errMsg && res.errMsg.includes('onLocationChange')) {
						console.log('debug here');
						grabList(that, that.longitude, that.latitude, 1, true);
						uni.stopPullDownRefresh();
						return
					}
					console.log("定位授权失败");
					this.permission = false;
					uni.stopPullDownRefresh();
					uni.navigateTo({
						url: '../introPermission/introPermission'
					});
				}
			});
		},
		
		onReachBottom() {
			const that = this;
			if(timer != null) {
				clearTimeout(timer);
			}
			
			timer = setTimeout(function(){
				that.getMoreOrders()
			}, 1000);
		},
		
		methods: {
			getMoreOrders() {
				console.log("得到更多");
				console.log(this.$store.state.orderList.currentPage);
				console.log(this.$store.state.orderList.totalPage);
				const that = this;
				if(this.$store.state.orderList.currentPage >= this.$store.state.orderList.totalPage) {
					console.log("没有更多");
					return false;
				}
				grabList(that, that.longitude, that.latitude, this.$store.state.orderList.currentPage+1, false)
			},
			tabNavi(e) {
				var id = e.currentTarget.dataset.tabid;
				this.currentTabIndex = id;
				console.log(this.currentTabIndex);
			},
			
			bid(orderID) {
				console.log(orderID);
				uni.showLoading({
				    title: '加载中'
				});
				grabOrder(this, orderID).then(res => {
					uni.hideLoading();
				});
			},
			
			bid2() {
				this.popupData.show = true
			},
			open() {
				// console.log('open');
			},
			close() {
				this.popupData.show = false
				// console.log('close');
			}
			

		},
		
		filters: {
            formatDate: function(value) {
                var date = new Date();
                date.setTime(value);
                var month = date.getMonth() + 1;
                var hours = date.getHours();
                if (hours < 10)
                    hours = "0" + hours;
                var minutes = date.getMinutes();
                if (minutes < 10)
                    minutes = "0" + minutes;
                var time = date.getFullYear() + "-" + month + "-" + date.getDate() +
                    " " + hours + ":" + minutes;
                return time;
            }

        }
	}
</script>

<style lang='scss' scoped>	
	.price-text {
		margin-top: 20rpx;
		color: red;
		font-size:35rpx;
		padding-left: 20rpx;
		
	}
	.text {
		margin-top: 20rpx;
		font-size:35rpx;
		padding-right: 20rpx;
	}
	
	.order-btn {
		background-color: orange;
		color: white;
	}
	
	button {
		margin-top: 30rpx;
		margin-bottom: 30rpx;
		padding: 0rpx;
		font-size: 40rpx;
	}
	
	.button-sp-area {
	    margin: 0 auto;
	    width: 40%;
	}
	
	.divider{
		 background-color: #e6e6e6;
		 width: 100%;
		 height: 15rpx;
	}
	
	.u-popup-slot {
			width: 200px;
			height: 150px;
			@include flex;
			justify-content: center;
			align-items: center;
	}
	
	
	
	
</style>
