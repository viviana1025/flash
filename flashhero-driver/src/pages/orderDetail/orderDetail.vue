<template>
	<view>
		<view>
			<map id="map" :scale="map.scale" 
			:latitude="map.latitude" :longitude="map.longitude" :markers="covers"
			:show-location="true">
			<!-- @callouttap 点击标记点对应的气泡时触发，e.detail = {markerId}-->
			<!-- @markertap 点击标记点时触发，e.detail = {markerId}-->
			</map>
		</view>
		<view class="button-sp-area">
			<button class="cancel-btn" size="mini" style="-webkit-flex: 1;flex: 1;" @click="naviPickUp">取货点导航</button>
			<button class="confirm-btn" size="mini" style="-webkit-flex: 1;flex: 1;" @click="naviDestination">目的地导航</button>
		</view>
		
		<order :detail="true"
		:senderAddressDetail="orderContact.senderAddressInfo"
		:receiverAddressDetail="orderContact.receiverAddressInfo"
		:senderName="orderContact.senderName"
		:senderPhone="orderContact.senderphone"
		:receiverName="orderContact.receiverName"
		:receiverPhone="orderContact.receiverphone"></order>
		
		<view class="uni-flex uni-row" style="margin-left: 80rpx; margin-bottom: 10rpx;">
			<view class="uni-flex uni-row" style="width: 40%; -webkit-flex: 1;flex: 1;"
			@click="call(orderContact.senderphone)">
				<u-icon name="phone" color="green" size="50rpx" 
				label="取" labelColor="green" labelPos="left" labelSize="30rpx"></u-icon>
				<text>{{orderContact.senderphone}}</text>
			</view>
			<div style="float:left;width: 1px;height: 25px; background: #b3b3b3; "></div> 
			<view class="uni-flex uni-row" style="width: 40%; -webkit-flex: 1;flex: 1; margin-left: 80rpx;"
			@click="call(orderContact.receiverphone)">
				<u-icon name="phone" color="#0f80ff" size="50rpx" 
				label="送" labelColor="#0f80ff" labelPos="left" labelSize="30rpx"></u-icon>
				<text>{{orderContact.receiverphone}}</text>
			</view>
		</view>
		
		<u-divider :dashed="true"></u-divider>
		<view class="button-sp-area" style="margin-top: 20rpx;">
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; padding-top: 35rpx; 
			padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-icon name="map" :color="buttonColors[0]" size="28" label="我已到达" 
				labelPos="bottom" labelSize="26rpx"
				@click="checkArrival"></u-icon>
			</view>
			
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-icon name="camera" :color="buttonColors[1]" size="28" label="拍照取货" 
				labelPos="bottom" labelSize="26rpx"
				@click="photo"></u-icon>
			</view>
			
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-icon name="grid" :color="buttonColors[2]" size="28" label="取件码" 
				labelPos="bottom" labelSize="26rpx"
				@click="showPickUp"></u-icon>
			</view>
			
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-icon name="car" :color="buttonColors[3]" size="28" label="收件码" 
				labelPos="bottom" labelSize="26rpx"
				@click="showValidation"></u-icon>
			</view>
		</view>
		<view>
			<u-modal :show="pickUpCode.show" :title="pickUpCode.title"
			:showConfirmButton="false"
			:showCancelButton="true"
			@cancel="() => pickUpCode.show = false">
				<myp-one v-model = "pickUpCode.code" type="box" @finish="validatePickUpCode"></myp-one>
				<!-- <u-code-input 
				v-model = "pickUpCode.code"
				:maxlength="4"
				:borderColor="pickUpCode.borderColor"
				:color="pickUpCode.borderColor"
				:focus="false"
				@finish="validatePickUpCode"></u-code-input> -->
			</u-modal>
			
			<u-modal :show="validationCode.show" :title="validationCode.title"
			:showConfirmButton="false"
			:showCancelButton="true"
			@cancel="() => validationCode.show = false">
				<myp-one v-model = "validationCode.code" type="box" @finish="validateCode"></myp-one>
				<!-- <u-code-input 
				v-model = "validationCode.code"
				:maxlength="4"
				:borderColor="validationCode.borderColor"
				:color="validationCode.borderColor"
				:focus="false"
				@finish="validateCode"></u-code-input> -->
			</u-modal>
		</view>
		
		<view class="button-sp-area" style="margin-top: 20rpx;">
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; padding-top: 35rpx; 
			padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-icon name="close-circle" color="#fc0107" size="28" label="取消订单" 
				labelPos="bottom" labelSize="26rpx" labelColor="red"
				@click="showCancelOrder"></u-icon>
			</view>
			
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-code
					ref="uCode1"
					startText="重发取件码"
					endText="重发取件码"
					uniqueKey="取件码-待修改"
					@change="codeChangePickUp"
					keep-running
					change-text="倒计时XS"
					@start="pickUpCode.disable = true"
					@end="pickUpCode.disable = false"
				></u-code>
				<u-icon name="grid" size="28" :label="pickUpCode.tips" 
				labelPos="bottom" labelSize="26rpx" 
				@click="getCode1"></u-icon>
			</view>
			
			<view class="u-border" style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; border-radius: 10rpx; -webkit-flex: 1;flex: 1;">
				<u-code
					ref="uCode2"
					startText="重发收件码"
					endText="重发收件码"
					uniqueKey="收件码-待修改"
					@change="codeChangeValidation"
					keep-running
					change-text="倒计时XS"
					@start="validationCode.disable = true"
					@end="validationCode.disable = false"
				></u-code>
				<u-icon name="car" size="28" :label="validationCode.tips" 
				labelPos="bottom" labelSize="26rpx"
				@click="getCode2"></u-icon>
			</view>
			
			<view style="margin: 10rpx; padding: 20rpx; 
			padding-top: 35rpx; padding-bottom: 35rpx; -webkit-flex: 1;flex: 1;">
			</view>
		</view>
		
		<view>
			<u-modal :show="cancelOrder.show" :title="cancelOrder.title"
			:showConfirmButton="true"
			:showCancelButton="true"
			:buttonReverse="true"
			@cancel="() => cancelOrder.show = false">
				<text>是否取消该订单</text>
			</u-modal>
		</view>
		
		
		<!-- #ifdef MP-WEIXIN -->
		<view class="prediction">
			<text user-select class="title">预计送达</text>
			<text user-select class="content">{{expectedArriveTime}}</text>
		</view>
		<view class="prediction">
			<text user-select class="title">取件点到收件点距离</text>
			<text user-select class="content">{{distance}} km</text>
		</view>
		<view class="prediction">
			<text user-select class="title">预估重量</text>
			<text user-select class="content">{{weight}} kg</text>
		</view>
		<!-- #endif -->
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="prediction">
			<text selectable class="title">预计送达</text>
			<text selectable class="content">{{expectedArriveTime}}</text>
		</view>
		<view class="prediction">
			<text selectable class="title">取件点到收件点距离</text>
			<text selectable class="content">{{distance}} km</text>
		</view>
		<view class="prediction">
			<text selectable class="title">预估重量</text>
			<text selectable class="content">{{weight}} kg</text>
		</view>
		<!-- #endif -->
		
		<!-- #ifdef MP-WEIXIN -->
		<view class="prediction">
			<text user-select class="title">物品明细</text>
			<text user-select class="content">{{goodsInfo}}</text>
		</view>
		<view class="prediction">
			<text user-select class="title">备注</text>
			<text user-select class="content">尽快送达</text>
		</view>
		<view class="prediction">
			<text user-select class="title">收入详情</text>
			<text user-select class="price">时段奖励</text>
			<view class="price-detail">${{nightfee}}</view>
		</view>
		<view class="prediction">
			<text user-select class="title"></text>
			<text user-select class="price">平台配送费</text>
			<view class="price-detail">${{totalfee}}</view>
		</view>
		<view class="prediction">
			<text user-select class="title"></text>
			<text user-select class="price">用户打赏</text>
			<view class="price-detail">${{tip}}</view>
		</view>
		<!-- #endif -->
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="prediction">
			<text selectable class="title">物品明细</text>
			<text selectable class="content">{{goodsInfo}}</text>
		</view>
		<view class="prediction">
			<text selectable class="title">备注</text>
			<text selectable class="content">尽快送达</text>
		</view>
		<view class="prediction">
			<text selectable class="title">收入详情</text>
			<text selectable class="price">时段奖励</text>
			<view class="price-detail">${{nightfee}}</view>
		</view>
		<view class="prediction">
			<text selectable class="title"></text>
			<text selectable class="price">平台配送费</text>
			<view class="price-detail">${{totalfee}}</view>
		</view>
		<view class="prediction">
			<text selectable class="title"></text>
			<text selectable class="price">用户打赏</text>
			<view class="price-detail">${{tip}}</view>
		</view>
		<!-- #endif -->
		<u-divider></u-divider>
		
		<view>
			<view style="margin-bottom: 50rpx; margin-left: 20rpx;">货物照片</view>
			<view style="display: flex; flex-direction: column; align-items: center;">
				<u--image :showLoading="true" :src="image" 
				width="250px" height="150px" mode="widthFix" >
					<template v-slot:loading>
						<u-loading-icon color="red"></u-loading-icon>
					</template>
				</u--image>
			</view>
			<view style="margin-top: 80rpx; display: flex; flex-direction: column; align-items: center;"
			v-if="image==''">暂未上传货物图片</view>
			<u-gap
				bgColor="#fff"
				height="100rpx"
			></u-gap>
		</view>
	</view>
</template>
<script>
	import {uploadPic, getSMSCode} from '../../config/utility.js'
	import {orderDetail, processOrder} from '../../config/orderAPI.js'
	import { mapState } from 'vuex'//引入mapState
	var QQMapWX = require('../../libs/qqmap-wx-jssdk.js');
	var qqmapsdk;
	var mapContext;
	
	// const _locationChangeFn = function(res) {
	// 	// this.map.longitude = res.longitude;
	// 	// this.map.latitude = res.latitude;
	// 	// mapContext.moveToLocation({
	// 	// 	latitude: res.latitude,
	// 	// 	longitude: res.longitude
	// 	// })
	// 	console.log('location change', res)
	// 	console.log(res.latitude);
	// }
	
	const sleep = time => {
		return new Promise(resolve => setTimeout(resolve, time))
	};
		
	export default {
		data() {
			return {
				expectedArriveTime: null,
				goodsInfo: null,
				weight: null,
				distance: null,
				nightfee: null,
				tip: null,
				totalfee: null,			
				loading: false,
				orderID: null,
				enableArriveButton: false,
				// orderStatus: 0,
				buttonColors: ['#aaa', '#aaa', '#aaa', '#aaa'],
				map: {
					sclae: 1,
					latitude: null,
					longitude: null,
				},
				covers: [{
					latitude: null,
					longitude: null,
					// #ifndef APP-PLUS
					iconPath: '../../static/image/pickup_small.png',
					// #endif
				}, {
					latitude: null,
					longitude: null,
					// #ifndef APP-PLUS
					iconPath: '../../static/image/destination_small.png',
					// #endif
				}],
				cancelOrder: {
					show: false,
					title: "取消订单"
				},
				pickUpCode: {
					show: false,
					code: '',
					borderColor: "#000000",
					title: '点击输入框输入取件码',
					tips: '',
					disable: false
				},
				validationCode: {
					show: false,
					code: '',
					borderColor: '#000000',
					title: '点击输入框输入收件码',
					tips: '',
					disable: false
				},
				contact: {
					senderName: "",
					receiverName: "",
					pickup: "",
					destination: ""
				},
				image: ''
			}
		},
		
		computed: {
		    ...mapState({
				orderInfo: state => state.order.orderInfo,
				orderStatus: state => state.order.orderStatus,
				orderContact: state => state.order.orderContact,
		    })
		},
		
		onLoad:function(option){
			console.log("here");
			console.log(option.orderID);
			// this.orderID = 5446;
			this.orderID = option.orderID;
		},
		// onLoad(orderID) {
		// 	console.log("here");
		// 	console.log(orderID);
		// 	// qqmapsdk = new QQMapWX({
		// 	// 	key: '66EBZ-RMTLR-6OMWT-WLIH6-UJKX7-T5F7M'
		// 	// });
			
		// },
		
		onReady() {
		},
		
		
		onPullDownRefresh() {
			console.log("pull down");
			mapContext = uni.createMapContext("map", this);
			
			orderDetail(this, this.orderID).then(res => {
				var sendInfo = JSON.parse(res.sendInfo);
				this.covers[0].latitude = sendInfo.senderLatitude;
				this.covers[0].longitude = sendInfo.senderLongitude;
				this.covers[1].latitude = sendInfo.receiverLatitude;
				this.covers[1].longitude = sendInfo.receiverLongitude;
				this.image = res.picUrl;
				var goodsInfo = JSON.parse(res.goodsInfo);
				this.expectedArriveTime = goodsInfo.expectedArriveTime;
				this.goodsInfo = goodsInfo.goodsInfo;
				this.weight = goodsInfo.weight;
				this.distance = goodsInfo.distance;
				var priceDetail = JSON.parse(goodsInfo.priceDetail)
				this.nightfee = priceDetail.nightfee/100;
				this.tip = priceDetail.tip/100;
				this.totalfee = priceDetail.totalfee/100;
				// this.orderStatus = res.driverStatus;
			}).catch(err => {
				console.log(err);
				console.log("订单详情获取出错");
			}).finally(() => {
				this.location().then(res => {
					switch(this.$store.state.order.orderStatus) {
						case 1:
							this.buttonColors = ['#aaa', '#aaa', '#aaa', '#aaa'];
							this.buttonColors[0] = '#0f80ff';
							break;
						case 2:
							this.buttonColors = ['#aaa', '#aaa', '#aaa', '#aaa'];
							this.buttonColors[1] = '#0f80ff';
							break;
						case 3:
							this.buttonColors = ['#aaa', '#aaa', '#aaa', '#aaa'];
							this.buttonColors[2] = '#0f80ff';
							break;
						case 4:
							this.buttonColors = ['#aaa', '#aaa', '#aaa', '#aaa'];
							this.buttonColors[3] = '#0f80ff';
							break;
						default:
							this.buttonColors = ['#aaa', '#aaa', '#aaa', '#aaa'];
					}
				}).finally(() => {
					uni.stopPullDownRefresh();
				})
				
			})
		},
		onShow() {
			uni.startPullDownRefresh();
			
			
			// this.checkPermission();
			// qqmapsdk.calculateDistance({
			// 	mode: 'driving',
			// 	//mode: 'driving',//可选值：'driving'（驾车）、'walking'（步行），不填默认：'walking',可不填
			// 	//from参数不填默认当前地址
			// 	//获取表单提交的经纬度并设置from和to参数（示例为string格式）
			// 	from: , //若起点有数据则采用起点坐标，若为空默认当前地址
			// 	to: [{latitude: -33.8886,longitude: 151.1873},{latitude: -33.8568,longitude: 151.2153}], //终点坐标
			// 	success: function(res) {//成功后的回调
			// 	  console.log(res);
			// 	  var res = res.result;
			// 	  var dis = [];
			// 	  for (var i = 0; i < res.elements.length; i++) {
			// 		dis.push(res.elements[i].distance); //将返回数据存入dis数组，
			// 	  }
			// 	},
			// 	fail: function(error) {
			// 	  console.error(error);
			// 	},
			// 	complete: function(res) {
			// 	  console.log(res);
			// 	}
			//     });
			
			// qqmapsdk.reverseGeocoder({
			// 	location: {
			// 		latitude: this.latitude,
			// 		longitude: this.longitude
			// 	},
			// 	success:function(res) {
			// 		console.log("测试api");
			// 		console.log(location);
			// 		console.log(res);
			// 	},
			// 	fail:function(res){
			// 		console.log(res);
			// 	},
			// 	complete:function(res){
			// 		console.log("完成1111”");
			// 	}
			// });
		},
		
		methods: {
			codeChangePickUp(text) {
				this.pickUpCode.tips = text;
			},
			codeChangeValidation(text) {
				this.validationCode.tips = text;
			},
			
			location() {
				const that = this;
				return new Promise(function(resolve, reject) {
					uni.getLocation({
						type: 'gcj02',
						success: (res) => {
							console.log("my location");
							console.log(res);
							that.map.longitude = res.longitude;
							that.map.latitude = res.latitude;
							mapContext.moveToLocation({
								latitude: res.latitude,
								longitude: res.longitude
							})
							resolve({longitude: res.longitude, latitude: res.latitude})
						},
						fail: (res) => {
							if(res.errMsg && res.errMsg.includes('onLocationChange')) {
								console.log("重复调用位置");
								mapContext.moveToLocation({
									latitude: that.map.latitude,
									longitude: that.map.longitude
								});
								resolve({longitude: that.map.longitude, latitude: that.map.latitude});
								
								
							}else {
								console.log('地理位置获取失败');
								reject({})
							}
						}
					});
				});
			},
			// location() {
			// 	uni.getLocation({
			// 		type: 'gcj02',
			// 		success: (res) => {
			// 			console.log("my location");
			// 			console.log(res);
			// 			this.map.longitude = res.longitude;
			// 			this.map.latitude = res.latitude;
			// 			mapContext.moveToLocation({
			// 				latitude: res.latitude,
			// 				longitude: res.longitude
			// 			})
			// 		},
			// 		fail: (res) => {
			// 			if(res.errMsg && res.errMsg.includes('onLocationChange')) {
			// 				console.log("重复调用位置");
			// 				mapContext.moveToLocation({
			// 					latitude: this.map.latitude,
			// 					longitude: this.map.longitude
			// 				});
							
			// 				for(let i = 0; i< 100; i++) {
			// 					const interval = setInterval(function() {
			// 						console.log(i);
			// 					 }, 10000);
			// 				}
			// 			}else {
			// 				console.log('地理位置获取失败');
			// 			}
			// 		}
			// 	});
			// },
			
			// checkPermission() {
			// 	const that = this;
			// 	wx.getSetting({
			// 		success(res) {
			// 			if(!res.authSetting['scope.userLocationBackground']) {
			// 				wx.authorize({
			// 					scope: 'scope.userLocationBackground',
			// 					success(res) {
			// 						that.backgroundLocation();
			// 					},
			// 					fail(res) {
			// 						uni.showToast({
			// 							title: '请开启后台定位以继续使用本程序'
			// 						});
			// 					}
			// 				});
			// 			}else {
			// 				that.backgroundLocation();
			// 			}
			// 		}
			// 	});
			// },
			
			// backgroundLocation() {
			// 	let that = this;
			// 	wx.startLocationUpdateBackground({
			// 		success(res) {
			// 			console.log("1号循环");
			// 			wx.onLocationChange(function(res) {
			// 				console.log("2号循环");
			// 				console.log('location change', res);
			// 				that.map.longitude = res.longitude;
			// 				that.map.latitude = res.latitude;
			// 				mapContext.moveToLocation({
			// 					latitude: res.latitude,
			// 					longitude: res.longitude
			// 				})
							
			// 				that.output();
			// 				console.log("计时结束");
						
			// 			});
			// 		},
			// 		fail(res) {
			// 			console.log("定位失败");
			// 			uni.showToast({
			// 				title: '请开启后台定位以继续使用本程序'
			// 			});
			// 		}
			// 	});
			// },
			
			
			naviPickUp() {
				uni.openLocation({
					latitude: this.covers[0].latitude,
					longitude: this.covers[0].longitude,
					success: function () {
						console.log('success');
					},
				});
			},
			
			naviDestination() {
				uni.openLocation({
					latitude: this.covers[1].latitude,
					longitude: this.covers[1].longitude,
					success: function () {
						console.log('success');
					},
				});
			},
			
			checkArrival() {
				const that = this;
				if(this.$store.state.order.orderStatus != 1) {
					return;
				}
				// await this.location1();
				// console.log("cgggggg");
				// var orderInfo = {
				// 		orderID: this.orderID, 
				// 		driverStatus: this.$store.state.order.orderStatus,
				// 		shippingCode: '',
				// 		receivingCode: '',
				// 		currentLongitude: this.map.longitude,
				// 		currentLatitude: this.map.latitude,
				// 		picUrl: ''
				// };
				// console.log(orderInfo);
				// processOrder(orderInfo);
				uni.showLoading({
                    title: '加载中'
                });
				this.location().then((res) => {
					var orderInfo = {
						orderID: this.orderID, 
						driverStatus: this.$store.state.order.orderStatus,
						shippingCode: '',
						receivingCode: '',
						currentLongitude: res.longitude,
						currentLatitude: res.latitude,
						picUrl: ''
					};
					processOrder(that, orderInfo).then(res => {
						if(res === 200) {
							uni.hideLoading();
							console.log('打卡成功');
							setTimeout(() => {
								uni.startPullDownRefresh();
							}, 1000)
						}
						
					});
				});
				
			},
			
			showPickUp() {
				if(this.$store.state.order.orderStatus != 3) {
					return;
				}
				this.pickUpCode.show = true;
			},
			
			showValidation() {
				if(this.$store.state.order.orderStatus != 4) {
					return;
				}
				this.validationCode.show = true;
			},
			showCancelOrder() {
				this.cancelOrder.show = true;
			},
			
			validatePickUpCode(e) {
				if(this.$store.state.order.orderStatus != 3) {
					return;
				}
				const that = this;
				uni.showLoading({
				    title: '加载中'
				});
				this.location().then((res) => {
					var orderInfo = {
						orderID: that.orderID, 
						driverStatus: that.$store.state.order.orderStatus,
						shippingCode: e,
						receivingCode: '',
						currentLongitude: res.longitude,
						currentLatitude: res.latitude,
						picUrl: ''
					};
					processOrder(that, orderInfo).then(res => {
						if(res === 200) {
							that.pickUpCode.show = false;
							that.pickUpCode.code = '';
							uni.hideKeyboard();
							uni.hideLoading();
							uni.showToast({
								title: "验证成功",
								duration: 1000
							});
							setTimeout(() => {
								uni.startPullDownRefresh();
							}, 1000)
						}else {
							console.log("wrong code");
							that.pickUpCode.borderColor = "#f56c6c";
							that.pickUpCode.title = '取件码错误，请重新输入';
							that.pickUpCode.code = '';
						}
					});
				});
				// if(e == '1234') {
				// 	this.pickUpCode.show = false;
				// 	this.pickUpCode.code = '';
				// 	uni.hideKeyboard();
				// 	uni.showToast({
				// 		title: "验证成功",
				// 		duration: 1000
				// 	});
				// }else {
				// 	console.log("wrong code");
				// 	this.pickUpCode.borderColor = "#f56c6c";
				// 	this.pickUpCode.title = '取件码错误，请重新输入';
				// 	this.pickUpCode.code = '';
				// }
				
			},
			
			validateCode(e) {
				if(this.$store.state.order.orderStatus != 4) {
					return;
				}
				const that = this;
				uni.showLoading({
				    title: '加载中'
				});
				this.location().then((res) => {
					var orderInfo = {
						orderID: that.orderID, 
						driverStatus: that.$store.state.order.orderStatus,
						shippingCode: '',
						receivingCode: e,
						currentLongitude: res.longitude,
						currentLatitude: res.latitude,
						picUrl: ''
					};
					processOrder(that, orderInfo).then(res => {
						if(res === 200) {
							that.validationCode.show = false;
							that.validationCode.code = '';
							uni.hideKeyboard();
							uni.hideLoading();
							uni.showToast({
								title: "订单完成",
								duration: 1000
							});
							
							try {
							    uni.setStorageSync('tabcur', 'completed');
								console.log("存储");
							} catch (e) {
							    console.log(e);
							}
							
							uni.switchTab({
								url: '../orderList/orderList'
							});
						}else {
							console.log("wrong code");
							that.validationCode.borderColor = "#f56c6c";
							that.validationCode.title = '收件码错误，请重新输入';
							that.validationCode.code = '';
						}
					});
				});
			},
			
			call(phone) {
				uni.makePhoneCall({
					phoneNumber: phone,
					success: (res) => {
						console.log(res);
					},
					fail: (err) => {
						console.log(err);
					}
				})
			},
			
			photo() {
				if(this.$store.state.order.orderStatus != 2) {
					return;
				}
				const that = this;
				uni.chooseImage({
					count: 1,
					sizeType: ['original, compressed'],
					sourceType: ['camera'],
					success: (res) => {
						console.log("拍照");
						console.log(res);
						// this.image = res.tempFilePaths[0];
						//从path改成jpg
						uni.showLoading({
						    title: '加载中'
						});
						uploadPic(res.tempFilePaths[0]).then(res => {
							console.log(res);
							var orderInfo = {
								orderID: that.orderID, 
								driverStatus: that.$store.state.order.orderStatus,
								shippingCode: '',
								receivingCode: '',
								currentLongitude: that.map.longitude,
								currentLatitude: that.map.latitude,
								picUrl: res
							};
							processOrder(that, orderInfo).then(res => {
								if(res === 200) {
									uni.hideLoading();
									uni.showToast({
										title: "成功",
										duration: 1000
									});
									uni.startPullDownRefresh();
								}
							});
						})
					},
					fail: (err) => {
						uni.showToast({
							title: err,
							duration: 2000
						});
					}
				})
			},
			
			getCode1() {
				const that = this;
				if (that.$refs.uCode1.canGetCode) {
					that.location().then((res) => {
						getSMSCode(that.$store.state.order.orderContact.senderphone, 
						res.longitude, res.latitude, 1)
					});
					// 模拟向后端请求验证码
					console.log("可以发送”");
					uni.showLoading({
						title: '正在发送取件码至寄件人短信'
					})
					setTimeout(() => {
						uni.hideLoading();
						// 这里此提示会被this.start()方法中的提示覆盖
						uni.$u.toast('取件码已发送至寄件人短信');
						// 通知验证码组件内部开始倒计时
						that.$refs.uCode1.start();
					}, 2000);
				} else {
					uni.$u.toast('倒计时结束后再发送');
				}
			},
			getCode2() {
				const that = this;
				if (that.$refs.uCode2.canGetCode) {
					that.location().then((res) => {
						getSMSCode(that.$store.state.order.orderContact.receiverphone, 
						res.longitude, res.latitude, 2)
					});
					// 模拟向后端请求验证码
					uni.showLoading({
						title: '正在发送收件码至收件人短信'
					})
					setTimeout(() => {
						uni.hideLoading();
						// 这里此提示会被this.start()方法中的提示覆盖
						uni.$u.toast('收件码已发送至收件人短信');
						// 通知验证码组件内部开始倒计时
						that.$refs.uCode2.start();
					}, 2000);
				} else {
					uni.$u.toast('倒计时结束后再发送');
				}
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

<style lang="scss" scoped>
	map {
		width: 100%;
		height: 600rpx;
	}
	
	.map {
		display: flex;
		align-items: center;
		flex-direction: column;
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
	
	.prediction {
		display: flex;
		flex-direction: row;
		margin-top: 20rpx;
		.title {
			color:grey;
			margin-left: 20rpx;
			width:30%;
		}
		.price {
			width: 50%;
		}
		.price-detail {
			display: inline-block;
			text-align: right;
			padding-right: 10rpx;
		}
		
	}
	
	.divider{
		 background-color: #E0E3DA;
		 width: 100%;
		 height: 20rpx;
	}

</style>
