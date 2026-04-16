<template>
	<view>
		<view class="month-selection">
			<!-- <u-sticky>
				<view style="background-color: #F8F8F8;">
					<u-cell-group style="height: 500rpx;">
						<u-cell
							size="large"
							@click="showDatetimePicker"
							:title="dataSelection.titleYear + '年' + dataSelection.titleMonth + '月'"
							isLink
							arrowDirection="down"
						>
						</u-cell>
					</u-cell-group>
				</view>
				<u-datetime-picker
					:show="dataSelection.show"
					v-model="dataSelection.currDate"
					mode="year-month"
					closeOnClickOverlay
					:maxDate="dataSelection.currDate"
					@confirm="confirmSelection"
					@cancel="cancelSelection"
					@change="changeSelection"
					@close="closeSelection"
				></u-datetime-picker>
			</u-sticky> -->
			
			<view class="statement" v-for="(item, index) in payList" :key="index">
				<view class="avatar-statement">
					<u-avatar text="user"></u-avatar>
				</view>
				<u-cell-group :border="false">
				<!-- 	<u-cell
						size="large"
						:title="category[item.type] + ' ' + statusType[item.status-1]"
						:label="formatDate(item.createTime)"
					> -->
					<u-cell>
						<view slot="title">
							<view>{{category[item.type]}}</view>
							<view>状态:{{statusType[item.status]}}</view>
							<view style="color: gray; font-size: 25rpx; margin-top: 10rpx;">{{formatDate(item.createTime)}}</view>
						</view>
						<view slot="value">
							<view>
								<text v-if="item.pm == 1" class='u-slot-value-income'> 
									+{{item.price/100}}
								</text>
								<text v-if="item.pm == 0" class='u-slot-value-expenditure'>
									-{{item.price/100}}
								</text>
							</view>
							<!-- <view v-if="item.withDrawType > 0" style="color: gray; font-size: 25rpx; margin-top: 10rpx;">
								提现到{{withdrawType[item.withDrawType-1]}}
							</view> -->
							<view style="color: gray; font-size: 25rpx; margin-top: 10rpx;">
								零钱余额{{item.blance/100}}
							</view>
							
						</view>
					</u-cell>
				</u-cell-group>
			</view>
			<u-divider text="已到底部"></u-divider>
		</view>
	</view>
</template>

<script>
	import { mapState } from 'vuex'//引入mapState
	import {payList} from '../../config/balanceAPI.js'
	export default {
		data() {
			const d = new Date();
			const currYear = d.getFullYear();
			const currMonth = d.getMonth() + 1;
			return {
				category: ['全部', '消费', '退款', '充值', '提现', '佣金', '占位符', '平台调整'],
				withdrawType: ['银行卡','微信','支付宝'],
				statusType: ['未知','处理中','完成','拒绝']
				// dataSelection: {
				// 	show: false,
				// 	mode: 'year-month',
				// 	titleYear: currYear,
				// 	titleMonth: currMonth,
				// 	currDate: Number(new Date()),
				// },	
			}
		},
		
		computed: {
		    ...mapState({
				listEmpty: state => state.payList.empty,
				payList: state => state.payList.payList
		    })
		},
		
		onLoad() {
			console.log("debug here");
			uni.startPullDownRefresh();
		},
		onPullDownRefresh() {
			payList(this, 1, true).then(res => {
				uni.stopPullDownRefresh();
			});
		},
		onReachBottom() {
			if(this.$store.state.payList.currentPage >= this.$store.state.payList.totalPage) {
				console.log("没有更多");
				return;
			}
			payList(this, this.$store.state.payList.currentPage+1, false);
		},
		
		methods: {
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
			},
			
			showDatetimePicker() {
				this.dataSelection.show = true;
			},
			closeSelection() {
				this.dataSelection.show = false;
			},
			cancelSelection() {
				this.dataSelection.show = false;
			},
			changeSelection(e) {
				console.log('change', e)
			},
			confirmSelection() {
				this.dataSelection.show = false;
				console.log(this.dataSelection.titleMonth);
				console.log(this.dataSelection.titleYear);
			}
			
		}
	}
</script>

<style lang="scss" scoped>
	.statement {
		margin-top: 20rpx;
		margin-left: 20rpx;
		display: flex;
		flex-direction: row;
		.avatar-statement {
			margin-top: 20rpx;
		}
	}
	
	.u-slot-value-income {
		display: flex;
		flex-direction: column;
		text-align: right;
		font-weight: bold;
		color: #ff4800;
	}
	
	.u-slot-value-expenditure {
		display: flex;
		flex-direction: column;
		text-align: right;
		font-weight: bold;
		color: black;
	}
	

</style>
