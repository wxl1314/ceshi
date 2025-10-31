<template>
	<view class="show_main_box">
		<image class="show_icon_box" :src="this.$until.getIcon('pagesA/pages/login/tb01.png')" mode="widthFix"></image>
		<button class="show_btn_box" hover-class="none" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber"
			:style="{backgroundImage:'url('+this.$until.getIcon('pagesA/pages/login/tb02.png')+')'}"></button>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			}
		},
		onShow() {
			let that = this;
			// #ifdef MP-WEIXIN
			that.getwxLoginCode();
			//#endif
		},
		methods: {
			getPhoneNumber(e) {
				let that = this;
				// #ifdef MP-WEIXIN
				that.getWxPhoneNumber(e);
				//#endif
				// #ifdef MP-BAIDU
				that.getWxPhoneNumber(e);
				//#endif
				// #ifdef MP-ALIPAY
				that.getWxPhoneNumber(e);
				//#endif
			},
			// #ifdef MP-WEIXIN
			getwxLoginCode() {
				var that = this;
				uni.login({
					provider: 'weixin',
					success(resa) {
						that.wxcode = resa.code;
					}
				});
			},
			//#endif
			getWxPhoneNumber(e) {
				let that = this;
				let code = "";
				let type = "";
				// #ifdef MP-BAIDU
				code = that.bdcode;
				type = "baidu";
				//#endif
				// #ifdef MP-WEIXIN
				code = that.wxcode;
				type = "weixin";
				//#endif
				// #ifdef MP-TOUTIAO
				code = that.wxcode;
				type = "toutiao";
				//#endif
				// #ifdef MP-ALIPAY
				code = that.alipaycode;
				type = "alipay";
				//#endif
				if (e.detail.errMsg == 'getPhoneNumber:ok') {
					//调用接口利用 e.detail.encryptedData, e.detail.iv 信息来解密手机号
					var encryptedData = e.detail.encryptedData;
					var iv = e.detail.iv;
					var datas = {
						encryptedData: encryptedData,
						iv: iv,
						code: code,
						type: type,
						appid: uni.getAccountInfoSync().miniProgram.appId
					};
					that.$api.user_getPatientWxPhone(datas).then(res => {
						if (res && res.code == 1) {
							that.$until.error("登录成功", function() {
								uni.setStorageSync("token", res.data.token);
								uni.navigateBack({
									delta: 1
								})
							}, 1500);
						}
					})

					// 拒绝授权
				} else if (e.detail.errMsg == 'getPhoneNumber:fail user deny') {
					// #ifdef MP-BAIDU
					that.getbaiduLoginCode();
					//#endif
					// #ifdef MP-WEIXIN
					that.getwxLoginCode();
					//#endif
					// #ifdef MP-TOUTIAO
					that.getwxLoginCode();
					//#endif
					// #ifdef MP-ALIPAY
					that.getAlipayLoginCode();
					//#endif
					uni.showModal({
						title: '提示',
						content: '您已拒绝授权,请重新点击并授权',
						showCancel: false,
						confirmText: '确定'
					});
				}
			},
		}
	}
</script>

<style>
	@import url('/static/css/login.css');
</style>