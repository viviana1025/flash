<template>
	<view class="center">
		<view class="logo" @click="goLogin" :hover-class="!login ? 'logo-hover' : ''">
			<view class="user-info">
				<view class="title">{{userInfo.nickName}}</view>
				<view class="summary">
					<view class="summary-section">
						<view class="analysis-head">{{dailyStatic.orderAmount/100}}元</view>
						<view class="sub-title">今日收入</view>
					</view>
					<view class="summary-section">
						<view class="analysis">{{dailyStatic.orderNumber}}单</view>
						<view class="sub-title">今日完成</view>
					</view>
					<view class="summary-section">
						<view class="analysis">{{dailyStatic.orderReject}}次</view>
						<view class="sub-title">今日拒单</view>
					</view>
				</view>
			</view>
			<image class="logo-img" :src="userInfo.avatarUrl"></image>
			<!-- <image class="logo-img" :src="login ? uerInfo.avatarUrl :avatarUrl"></image> -->
		</view>
		<view style="margin-top: 50rpx;">
			<u-cell-group>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="账号管理"
					icon="account"
				    :isLink="true"
					:clickable="true"
				></u-cell>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="在线客服"
					icon="kefu-ermai"
				    :isLink="true"
					:clickable="true"
				></u-cell>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="余额"
					icon="rmb-circle"
				    :isLink="true"
					:clickable="true"
					@click="navBalance"
				></u-cell>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="保证金"
					icon="lock-fill"
				    :isLink="true"
					:clickable="true"
					@click="navBond"
				></u-cell>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="账单"
					icon="file-text"
				    :isLink="true"
					:clickable="true"
					@click="navStatement"
				></u-cell>
				<u-cell
					:iconStyle="iconStyle"
					size="large"
				    title="关于应用"
					icon="more-circle"
				    :isLink="true"
					:clickable="true"
					@click="identify"
				></u-cell>
			</u-cell-group>
		</view>
		<button open-type='contact'>联系客服</button>
	</view>
</template>

<script>
	import { mapState } from 'vuex'//引入mapState
	import {getUserInfo} from '../../config/utility.js'
	import {dailyStat} from '../../config/userInfo.js'
	export default {
		data() {
			return {
				iconStyle: {
					height: "80rpx",
					width: "70rpx",
				},
				login: false,
				avatarUrl: "../../static/image/avatar.png",
				uerInfo: {}
			}
		},
		
		computed: {
		    ...mapState({
				dailyStatic: state => state.dailyStatic,
				userInfo: state => state.userInfo
		    })
		},
		
		onLoad() {
			getUserInfo(this);
			dailyStat(this);
			
		},
		methods: {
			goLogin() {
				if (!this.login) {
					console.log("点击前往登录")
				}
			},
			
			identify() {
				console.log("clicked");
				uni.navigateTo({
					url: '../identification/identification'
				});
			},
			
			navBalance() {
				uni.navigateTo({
					url: '../balance/balance'
				});
			},
			
			navStatement() {
				uni.navigateTo({
					url: '../accountStatement/accountStatement'
				});
			},
			
			navBond() {
				uni.navigateTo({
					url: '../bond/bond'
				})
			}
			
		}
	}
</script>

<style lang="scss" scoped>
	view {
		display: flex;
	}

	page {
		background-color: #f8f8f8;
	}

	.center {
		flex-direction: column;
	}

	.logo {
		width: 750rpx;
		height: 240rpx;
		padding: 20rpx;
		box-sizing: border-box;
		/* background: linear-gradient(90deg, #66ccff 0%, #0f80ff 49%); */
		/* background-color: #003bdb; */
		flex-direction: row;
	}

	.logo-hover {
		opacity: 0.8;
	}

	.logo-img {
		width: 150upx;
		height: 150upx;
		border-radius: 150upx;
		display: block;
		margin-left: 100rpx;
		float: right;
		clear: right;	
	}
	
	.user-info {
		flex-direction: column;
		color: black;
	}
	
	.title {
		font-size: 60rpx;
		margin-left: 30rpx;
		margin-bottom: 40rpx;
	}
	
	.summary {
		flex-direction: row;
		.summary-section {
			flex-direction: column;
			margin-left: 30rpx;
			.sub-title {
				color: grey;
				font-size: 30rpx;
			}
			.analysis {
				margin-left: 25rpx;
				color: black;
			}
			.analysis-head {
				color: black;
			}
		}
	}

	.logo-title {
		height: 150upx;
		flex: 1;
		align-items: center;
		justify-content: space-between;
		flex-direction: row;
		margin-left: 20upx;
	}

	.uer-name {
		height: 60upx;
		line-height: 60upx;
		font-size: 38upx;
		color: #FFFFFF;
	}

	.go-login.navigat-arrow {
		font-size: 38upx;
		color: #FFFFFF;
	}

	.login-title {
		height: 150upx;
		align-items: self-start;
		justify-content: center;
		flex-direction: column;
		margin-left: 20upx;
	}
</style>