<template>
	<view class="u-page">
		<view class="u-demo-block">
	
			<view class="identification-form">
				<!-- 注意，如果需要兼容微信小程序，最好通过setRules方法设置rules规则 -->
				<u--form
					labelPosition="left"
					:model="userModel"
					ref="form1"
					labelWidth="100rpx"
					labelAlign="left"
				>
					<u-form-item
						label="姓名"
						prop="userInfo.name"
						borderBottom
						ref="item1"		
					>
						<u--input
							v-model="userModel.userInfo.name"
							border="none"
							placeholder="姓名"
						></u--input>
					</u-form-item>
					<u-form-item
						label="性别"
						prop="userInfo.gender"
						borderBottom
						@click="showgender = true; hideKeyboard()"
						ref="item1"
					>
						<u--input
							v-model="userModel.userInfo.gender"
							disabled
							disabledColor="#ffffff"
							placeholder="请选择性别"
							border="none"
						></u--input>
						<u-icon
							slot="right"
							name="arrow-right"
						></u-icon>
					</u-form-item>
					<u-form-item
						label="护照号"
						prop="userInfo.passportNum"
						borderBottom
						ref="item1"
					>
						<u--input
							v-model="userModel.userInfo.passportNum"
							border="none"
							placeholder="请输入护照号"
						></u--input>
					</u-form-item>
					<u-form-item
						label="车牌号"
						prop="userInfo.plateNum"
						ref="item1"
					>
						<u--input
							v-model="userModel.userInfo.plateNum"
							border="none"
							placeholder="请输入车牌号"
						></u--input>
					</u-form-item>
				</u--form>
				<u-action-sheet
					:show="showgender"
					:actions="actions"
					title="请选择性别"
					@close="showgender = false"
					@select="genderSelect"
				>
				</u-action-sheet>
			</view>
			<view class="divider"/>
			
			<view class="uploading-section">
				<u-upload
					:fileList="fileList1"
					@afterRead="afterRead"
					@delete="deletePic"
					name="1"
					multiple
					:maxCount="1"
					:previewFullImage="true"
					width="250"
					height="150"
				>
					<image src="../../static/image/positive-tobe-deleted.png" 
					mode="widthFix" style="width: 250px;height: 150px;"></image>
				</u-upload>
			</view>
			
			<view class="uploading-section">
				<u-upload
					:fileList="fileList1"
					@afterRead="afterRead"
					@delete="deletePic"
					name="1"
					multiple
					:maxCount="1"
					:previewFullImage="true"
					width="250"
					height="150"
				>
					<image src="../../static/image/positive-tobe-deleted.png" 
					mode="widthFix" style="width: 250px;height: 150px;"></image>
				</u-upload>
			</view>
			
			<view class="uploading-section">
				<u-upload
						:fileList="fileList1"
						@afterRead="afterRead"
						@delete="deletePic"
						name="1"
						multiple
						:maxCount="10"
					>
				</u-upload>
			</view>
				
			<u-button
				type="primary"
				text="提交"
				customStyle="margin-top: 50px"
				@click="submit"
			></u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				fileList1: [],
				disabled1: false,
				tips: '',
				value: '',
				userModel: {
					userInfo: {
						name: '',
						gender: '',
						passportNum: '',
						plateNum: ''
					},
					radiovalue1: '苹果',
					checkboxValue1: [],
					intro: '',
					code: ''
				},
				showgender: false,
				actions: [{
						name: '男',
					},
					{
						name: '女',
					},
					{
						name: '跨性别',
					},
				],
				rules: {
					'userInfo.name': {
						type: 'string',
						required: true,
						message: '请填写姓名',
						trigger: ['blur', 'change']
					},
					'userInfo.gender': {
						type: 'string',
						required: true,
						message: '请选择性别',
						trigger: ['blur', 'change']
					},
					'userInfo.passportNum': {
						type: 'string',
						required: true,
						message: '请输入护照号',
						trigger: ['blur', 'change']
					},
					'userInfo.plateNum': {
						type: 'string',
						required: true,
						message: '请输入车牌号',
						trigger: ['blur', 'change']
					},
				},
			}
		},
		onReady() {
			// 如果需要兼容微信小程序，并且校验规则中含有方法等，只能通过setRules方法设置规则
			this.$refs.form1.setRules(this.rules)
		},
		methods: {
			genderSelect(e) {
				this.userModel.userInfo.gender = e.name
				this.$refs.form1.validateField('userInfo.gender')
			},
			submit() {
				// 如果有错误，会在catch中返回报错信息数组，校验通过则在then中返回true
				this.$refs.form1.validate().then(res => {
					uni.$u.toast('校验通过')
				}).catch(errors => {
					uni.$u.toast('校验失败')
				})
			},
			hideKeyboard() {
				uni.hideKeyboard()
			},
			
			deletePic(event) {
				this[`fileList${event.name}`].splice(event.index, 1)
			},
			// 新增图片
			async afterRead(event) {
				// 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
				let lists = [].concat(event.file)
				console.log(`fileList${event.name}`);
				console.log(event.file);
				let fileListLen = this[`fileList${event.name}`].length
				lists.map((item) => {
					this[`fileList${event.name}`].push({
						...item,
						status: 'uploading',
						message: '上传中'
					})
				})
				for (let i = 0; i < lists.length; i++) {
					const result = await this.uploadFilePromise(lists[i].thumb)
					console.log('herere');
					console.log(result);
					let item = this[`fileList${event.name}`][fileListLen]
					this[`fileList${event.name}`].splice(fileListLen, 1, Object.assign(item, {
						status: 'success',
						message: '',
						url: result
					}))
					fileListLen++
				}
			},
			uploadFilePromise(url) {
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: 'http://192.168.2.21:7001/upload', // 仅为示例，非真实的接口地址
						filePath: url,
						name: 'file',
						formData: {
							user: 'test'
						},
						success: (res) => {
							setTimeout(() => {
								resolve(res.data.data)
							}, 1000)
						}
					});
				})
			}
		},
	}
</script>

<style lang="scss" scoped>
	.identification-form {
		margin: 20rpx;
	}
	.form-label {
		text-align: justify;
		text-align-last: justify;
	}
	
	.divider{
		 background-color: #E0E3DA;
		 width: 100%;
		 height: 20rpx;
	}
	.uploading-section {
		display: flex;
		align-items: center;
		flex-direction: column;
	}
</style>