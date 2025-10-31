<template>
	<view class="show_main_box">
		<view class="show_banner_box">
			<image class="show_img_box" :src="info.image" mode="widthFix">
			</image>
			<!-- <image class="show_icon_box" :src="this.$until.getIcon('pagesA/pages/activity/index/tb03.png')" mode="">
			</image> -->
		</view>
		<view class="show_info_main_box">
			<view class="show_time_box">
				<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb02.png')" mode=""></image>
				<view class="show_time_text">
					活动日期：{{info.act_start}} 至 {{info.act_end}}
				</view>
			</view>
			<view class="show_date_box">
				<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb03.png')" mode=""></image>
				<view class="show_date_text">
					报名时间：{{info.sign_start}} 至 {{info.sign_end}}
				</view>
			</view>
		</view>
		<view class="show_content_main_box">
			<view class="show_tj_main_box">
				<view class="show_tj_header_box">
					<view class="show_shu_box"></view>
					<view class="show_header_text_box">
						报名条件
					</view>
				</view>
				<view class="show_tj_text_box">
					{{info.condition}}
				</view>
			</view>
			<view class="show_tj_main_box">
				<view class="show_tj_header_box">
					<view class="show_shu_box"></view>
					<view class="show_header_text_box">
						活动介绍
					</view>
				</view>
				<view class="show_js_text_box">
					<rich-text class="show_intro_box" :nodes="info.intro"></rich-text>
				</view>
			</view>
			<view class="show_tj_main_box" v-if="info.content">
				<view class="show_tj_header_box">
					<view class="show_shu_box"></view>
					<view class="show_header_text_box">
						完结记录
					</view>
				</view>
				<view class="show_js_text_box">
					<rich-text class="show_intro_box" :nodes="info.content"></rich-text>
				</view>
			</view>
		</view>
		<view class="show_main_btm_box">
			<view class="show_btm_left_box">
				<view class="show_btm_sy_box" @click="toIndex">
					<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb04.png')" mode=""></image>
					<view class="show_btm_sy_text">
						首页
					</view>
				</view>
				<view class="show_btm_sy_box" @click="share">
					<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb05.png')" mode=""></image>
					<view class="show_btm_sy_text">
						分享
					</view>
				</view>
			</view>
			<view class="show_btm_right_box" :class="info.signup?'active_btm_right_box':''" @click="write">
				{{info.signup?'已报名':'我要报名'}}
			</view>
		</view>
		<u-popup :show="show" @close="show = false" :round="10">
			<view class="show_popup_main_box">
				<view class="show_popup_body_box">
					<button class="show_popup_item_box" open-type="share">
						<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb07.png')" mode=""></image>
						<view class="show_popup_text_box">
							链接分享
						</view>
					</button>
					<view class="show_popup_item_box" @click="createQrcode">
						<image :src="this.$until.getIcon('pagesA/pages/activity/detail/tb08.png')" mode=""></image>
						<view class="show_popup_text_box">
							活动二维码
						</view>
					</view>
				</view>
				<view class="show_cancel_box" @click="show = false">
					取消
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" @close="show1 = false" mode="center" :round="10">
			<view class="show_qrcode_main_box">
				<image class="show_qrcode_close_box" @click="show1 = false" :src="this.$until.getIcon('pagesA/pages/activity/detail/tb06.png')"
					mode=""></image>
				<view class="show_qrcode_one_line">
					牙学苑活动二维码
				</view>
				<view class="show_qrcode_two_line">
					扫码直接报名
				</view>
				<image class="show_qrcode_box" :src="qrcodeUrl"
					mode=""></image>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				show1: false,
				param: {
					id: ""
				},
				info: {},
				qrcodeUrl:""
			}
		},
		onLoad(options) {
			if (options.scene) {
				const decodedScene = decodeURIComponent(options.scene);
				let arr = decodedScene.split("=");
				
				// console.log(arr)
				// 假设参数格式为 "cardNumber=202020230103225568"
				// const params = new URLSearchParams(decodedScene);
				// const id = params.get('id');
				this.param.id = arr[1];
				this.getInfo();
				// console.log(cardNumber); // 获取解码后的cardNumber参数
			} else if (options.id) {
				this.param.id = options.id;
				this.getInfo();
			}
		},
		onShareAppMessage() {
			return {
				title: this.info.name,
				imageUrl: this.info.image,
				success(res) {
					uni.showToast({
						title: '分享成功'
					})
				},
				fail(res) {
					uni.showToast({
						title: '分享失败',
						icon: 'none'
					})
				}
			}
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.activity_get_activity_info(that.param).then(res => {
					if (res && res.code == 1) {
						that.info = res.data;
						that.info.intro = that.UnchangeContent(that.info.intro);
						that.info.content = that.UnchangeContent(that.info.content);
					}
				})
			},
			UnchangeContent(str) {
				return str ? str.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/quot;/g, '"').replace(/<img/g,
					'<img style="max-width: 100%;"') : ''
			},
			write() {
				let that = this;
				if (that.info.signup) {
					return false;
				}
				that.$api.activity_get_activity_info(that.param).then(res => {
					if (res && res.code == 1) {
						if (res.data.mane) {
							that.$until.error("该活动报名已满");
							return false;
						} else if (res.data.expire) {
							that.$until.error("已超出报名时间");
							return false;
						} else {
							uni.navigateTo({
								url: "/pagesA/pages/activity/write?pid=" + that.param.id

							})
						}
					}
				})
			},
			toIndex() {
				uni.switchTab({
					url: "/pages/index/index"
				})
			},
			share() {
				this.show = true;
			},
			createQrcode(){
				let that=this;
				that.show = false;
				that.$api.activity_get_activity_qrcode({id:that.param.id}).then(res=>{
					if(res && res.code == 1){
						that.qrcodeUrl = res.data.qrcode;
						that.show1 = true;
					}
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/activity/detail.css');
</style>