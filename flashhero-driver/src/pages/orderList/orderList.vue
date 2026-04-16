<template>
	<view>
		
		<scroll-view id="tab-bar" class="scroll-h" :scroll-x="true" :show-scrollbar="true" :scroll-into-view="scrollInto">
			<view v-for="(tab,index) in tabBars" :key="tab.id" class="uni-tab-item" :id="tab.id" :data-current="index" @click="ontabtap" >
				<text class="uni-tab-item-title" :class="tab.id==curTab ? 'uni-tab-item-title-active' : ''">{{tab.name}}</text>
			</view>
		</scroll-view>
		<view class="divider"/>
		<view v-if="processingListEmpty  && curTab=='processing'" style="text-align: center; margin-top: 300rpx;">{{statusText}}</view>
		<view v-if="curTab=='processing'" v-for="(order,index) of processingList" :key="index" @click="naviOrderDetail(order.orderId)">
			<view class="uni-flex uni-row" style="-webkit-justify-content: space-between;justify-content: space-between;">
				<view class="text" style="color: red; padding-left: 30rpx;">${{order.payAmount/100}}</view>
				<view class="text">
					<view style="display: flex; flex-direction: column; text-align: right;">
						<text>预计送达</text>
					</view>
					<view>{{order.expectedArriveTime | formatDate}}</view>
				</view>
			</view>
			<view>
				<order :detail="false"
				:senderAddress="order.senderFuzzyAddress"
				:receiverAddress="order.receiverFuzzyAddress"></order>
			</view>
			<view style="margin-bottom: 10rpx; margin-left: 30rpx; color: gray; size: 15rpx;">
				订单号：{{order.orderSn}}
			</view>
		<!-- 	<view class="button-sp-area">
				<button class="cancel-btn" size="default" style="-webkit-flex: 1;flex: 1;">取消配送</button>
				<button class="confirm-btn" size="default" style="-webkit-flex: 1;flex: 1;">取货拍照</button>
			</view> -->
			<view class="divider"/>
		</view>
		
		<view v-if="completedListEmpty && curTab=='completed'" style="text-align: center; margin-top: 300rpx;">{{statusText}}</view>
		<view v-if="curTab=='completed'" v-for="(order,index) of completedList" :key="index">
			<view class="uni-flex uni-row" style="-webkit-justify-content: space-between;justify-content: space-between;">
				<view class="text" style="color: red; padding-left: 30rpx;">${{order.payAmount/100}}</view>
				<view class="text">完成日期: 2021.10.11</view>
			</view>
			<view>
				<order :detail="false"
				:senderAddress="order.senderFuzzyAddress"
				:receiverAddress="order.receiverFuzzyAddress"></order>
			</view>
			<view style="margin-bottom: 10rpx; margin-left: 30rpx; color: gray; size: 15rpx;">
				订单号：{{order.orderSn}}
			</view>
			<view class="divider"/>
		</view>
	</view>
</template>

<script>
	import {orderList} from '../../config/orderAPI.js';
	import { mapState } from 'vuex'//引入mapState
	
	export default {
		data() {
			return {
				statusText: "暂无更多订单",
				curTab: 'processing',
				processingOrderList:[1,2,3,4],
				completedOrderList:[1,2],
				newsList: [],
				cacheTab: [],
				tabIndex: 0,
				tabBars: [{
				    name: '进行中',
				    id: 'processing'
				}, {
				    name: '已完成',
				    id: 'completed'
				}],
			}
		},
		
		computed: {
		    ...mapState({
				processingListEmpty: state => state.processingOrderList.empty,
				processingList: state => state.processingOrderList.orderList,
				completedListEmpty: state => state.completedOrderList.empty,
				completedList: state => state.completedOrderList.orderList
		    })
		},
		onLoad:function() {
			try {
				const value = uni.getStorageSync('tabcur');
				console.log("debug here values");
				console.log(value);
				if (value) {
					console.log(value);
					this.curTab = value;
					try {
						console.log("debug 存储 here");
						uni.removeStorageSync('tabcur');
					} catch(e) {
						console.log(e);
					}
				}
			} catch(e) {
				console.log(e);
			} finally {
				uni.startPullDownRefresh();
			}
		},
		
		onShow() {
		},
		
		onPullDownRefresh() {
			let status = 0;
			if(this.curTab == "processing") {
				status = 3;
			}else if(this.curTab == "completed") {
				status = 5;
			}
			orderList(this, status, 1, true).then(res => {
				uni.stopPullDownRefresh();
			});
		},
		
		onReachBottom() {
			let status = 0;
			if(this.curTab == "processing") {
				status = 3;
				if(this.$store.state.processingOrderList.currentPage >= this.$store.state.processingOrderList.totalPage) {
					console.log("没有更多");
					return;
				}
				orderList(this, status, this.$store.state.processingOrderList.currentPage+1, false)
			}else if(this.curTab == "completed") {
				status = 5;
				if(this.$store.state.completedOrderList.currentPage >= this.$store.state.completedOrderList.totalPage) {
					console.log("没有更多");
					return;
				}
				orderList(this, status, this.$store.state.completedOrderList.currentPage+1, false)
			}
		},
		methods: {
			ontabtap(e) {
			    let index = e.currentTarget.dataset.current;
				if(index == 0) {
					this.curTab = 'processing';
					uni.startPullDownRefresh();
				}else {
					this.curTab = 'completed'
					uni.startPullDownRefresh();
				}
			},
			
			naviOrderDetail(orderID) {
				console.log("clicked");
				uni.navigateTo({
					url: '../orderDetail/orderDetail?orderID=' + String(orderID)
				});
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

<style scoped>
	.divider{
		 background-color: #e6e6e6;
		 width: 100%;
		 height: 15rpx;
	}
	
/* 	.text {
		margin-top: 20rpx;
		font-size:30rpx;
		padding-right: 20rpx;
		padding-left: 20rpx;
	} */
	
	.text {
		margin-top: 20rpx;
		font-size: 33rpx;
		padding-right: 20rpx;
	}
	
	.button-sp-area {
		margin: 0 auto;
		display: flex;
		flex-direction: row;
	}
	
	.cancel-btn {
		margin-top: 10rpx;
		margin-bottom: 20rpx;
		margin-right: 50rpx;
		margin-left: 50rpx;
		width: 30%;
		background-color: #f0f0f0;
		color: black;
	}
	.confirm-btn {
		margin-top: 10rpx;
		margin-bottom: 20rpx;
		margin-right: 50rpx;
		width: 30%;
		background-color: orange;
		color: black;
	}
	
	.tabs {
	    flex: 1;
	    flex-direction: column;
	    overflow: hidden;
	    background-color: #ffffff;
	    /* #ifndef APP-PLUS */
	    height: 100vh;
	    /* #endif */
	}
	
	.scroll-h {
	    width: 750rpx;
		/* #ifdef H5 */
		width:100%;
		/* #endif */
		height: 80rpx;
	    flex-direction: row;
	    /* #ifndef APP-PLUS */
	    white-space: nowrap;
	    /* #endif */
	    /* flex-wrap: nowrap; */
	    /* border-color: #cccccc;
		border-bottom-style: solid;
		border-bottom-width: 1px; */
	}
	
	.uni-tab-item {
	    /* #ifndef APP-PLUS */
	    display: inline-block;
	    /* #endif */
	    flex-wrap: nowrap;
	    padding-left: 150rpx;
	    padding-right: 150rpx;
	}
	
	.uni-tab-item-title {
	    color: #555;
	    font-size: 30rpx;
	    height: 80rpx;
	    line-height: 80rpx;
	    flex-wrap: nowrap;
	    /* #ifndef APP-PLUS */
	    white-space: nowrap;
	    /* #endif */
	}
	
	.uni-tab-item-title-active {
	    color: #007AFF;
	}
	

</style>
