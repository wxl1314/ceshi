<template>
	<view class="show_main_box">
		<swiper class="show_main_swiper_box" :indicator-dots="true" circular="true">
			<swiper-item class="show_item_swiper_box" v-for="(item,index) in banner" :key="index">
				<view class="swiper-item">
					<image class="show_img_swiper_box" :src="item" mode=""></image>
				</view>
			</swiper-item>
			<!-- <swiper-item class="show_item_swiper_box">
				<view class="swiper-item">
					<image class="show_img_swiper_box" :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')"
						mode=""></image>
				</view>
			</swiper-item> -->
		</swiper>
		<view class="show_goods_info_box">
			<view class="show_goods_line_box">
				<view class="show_goods_intro_box">
					{{info.name}}
				</view>
				<view class="show_goods_icon_box" @click="sendShare">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb04.png')" mode=""></image>
				</view>
				<view class="show_goods_rebate_main" @click="sendShare">
					<view class="show_goods_rebate_box" v-if="info.rebate > 0">
						<view class="show_goods_rebate_text">
							赚￥{{info.rebate}}
						</view>
						<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb11.png')" mode="widthFix"></image>
					</view>
				</view>
			</view>
			<view class="show_goods_price_box">
				<text>￥</text>{{info.price}}
			</view>
		</view>
		<view class="show_content_box">
			<rich-text :nodes="info.content"></rich-text>
		</view>
		<view class="show_btm_main_box">
			<view class="show_share_main_box" @click="sendShare">
				<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb05.png')" mode=""></image>
				<view class="show_share_text_box">
					分享赚佣金
				</view>
			</view>
			<view class="show_btm_body_box">
				<view class="show_btm_item_box" @click="chooseType(1)">
					加入购物车
				</view>
				<view class="show_btm_item_box" @click="chooseType(2)">
					立即购买
				</view>
			</view>
		</view>
		<u-popup :show="show" @close="show = false" round="10">
			<view class="show_norms_main_box">
				<view class="show_norms_info_box">
					<image :src="normsinfo.image" mode=""></image>
					<view class="show_norms_body_box">
						<view class="show_norms_goods_box">
							{{normsinfo.name}}
						</view>
						<view class="show_norms_price_box">
							<text>￥</text>{{normsinfo.price}}
						</view>
					</view>
				</view>
				<image class="show_norms_close_box" @click="show = false"
					:src="this.$until.getIcon('pagesA/pages/store/detail/tb06.png')" mode=""></image>
				<view class="show_norms_area_box">
					<view class="show_norms_title_box">
						规格
					</view>
					<view class="show_norms_list_box">
						<view class="show_norms_item_box" :class="item.flag?'active_norms_item_box':''"
							v-for="(item,index) in normsList" :key="index" @click="chooseNorms(item,index)">
							{{item.name}}
						</view>
					</view>
				</view>
				<view class="show_norms_area_box show_norms_num_box">
					<view class="show_norms_title_box">
						数量
					</view>
					<view class="show_num_body_box">
						<image @click="editNum(1)" :src="this.$until.getIcon('pagesA/pages/store/detail/tb07.png')"
							mode=""></image>
						<view class="show_norms_num_text">
							{{form.num}}
						</view>
						<image @click="editNum(2)" :src="this.$until.getIcon('pagesA/pages/store/detail/tb08.png')"
							mode=""></image>
					</view>
				</view>
				<view class="show_norms_btn_box" @click="submit">
					确认
				</view>
			</view>
		</u-popup>
		<u-popup :show="share" @close="share = false" round="10">
			<view class="show_share_show_box">
				<view class="show_share_top_box">
					<view class="show_share_title_box" v-if="info.rebate > 0">
						分享链接或海报可赚佣金<text>￥<text class="show_share_price_box">{{info.rebate}}</text></text>
					</view>
					<view class="show_share_body_box">
						<button class="show_share_item_box show_sh_item_box" open-type="share">
							<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb09.png')" mode=""></image>
							<view class="show_share_item_text">
								链接分享
							</view>
						</button>
						<view class="show_share_item_box" @click="shareQrcode">
							<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb10.png')" mode=""></image>
							<view class="show_share_item_text">
								商品二维码
							</view>
						</view>
					</view>
				</view>
				<view class="show_share_btm_box" @click="share = false">
					取消
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" @close="show1 = false" mode="center" :round="10">
			<view class="show_qrcode_main_box">
				<image class="show_qrcode_close_box" @click="show1 = false"
					:src="this.$until.getIcon('pagesA/pages/activity/detail/tb06.png')" mode=""></image>
				<view class="show_qrcode_one_line">
					牙学苑商品二维码
				</view>
				<view class="show_qrcode_two_line">
					扫码直接下单
				</view>
				<image class="show_qrcode_box" :src="qrcodeUrl" mode=""></image>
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
				share: false,
				param: {
					id: "",
					share_uid: 0
				},
				info: {},
				banner: [],
				form: {
					id: "", //规格id
					type: 1, //1添加到购物车2立即购买
					num: 1,
					sid: "",
				},
				qrcodeUrl: "",
				normsList: [],
				normsinfo: {}
			}
		},
		onLoad(options) {
			if (options.id) {
				if (options.sid) {
					this.form.sid = options.sid;
				}
				this.param.id = options.id
			} else if (options.scene) {
				let scene = decodeURIComponent(options.scene);
				let arr = scene.split("&");
				let idArr = arr[0].split("=");
				this.param.id = idArr[1];
				let sidArr = arr[1].split("=");
				if (sidArr[1]) {
					this.form.sid = sidArr[1];
				}
			}
			this.getInfo();
		},
		onShow() {
			let that = this;
			that.updateShare();
		},
		onShareAppMessage() {
			let that = this;
			let share_uid = that.param.share_uid ? that.param.share_uid : 0;
			return {
				title: that.info.name, //转发标题
				path: '/pagesA/pages/store/detail?id=' + that.info.id + "&sid=" + share_uid, //转发路径
				imageUrl: that.banner[0], //使用默认截图
			}
		},

		methods: {
			getInfo() {
				let that = this;
				that.$api.goods_get_goods_detail(that.param).then(res => {
					if (res && res.code == 1) {
						that.info = res.data.goodsInfo;
						that.param.share_uid = res.data.share_uid;
						that.banner = res.data.goodsInfo.image;
						that.normsinfo.image = res.data.goodsInfo.image[0];
						that.info.content = that.UnchangeContent(that.info.content);
						// that.info.content=that.info.content.replaceAll('<img','<img style="max-width:100%";display:block;height:auto;')

					}
				})
			},
			UnchangeContent(str) {
				return str ? str.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/quot;/g, '"').replace(/<img/g,
					'<img style="max-width: 100%;"') : ''
			},
			chooseType(type) {
				let that = this;
				that.$api.goods_get_norms_list({
					id: that.info.id
				}).then(res => {
					if (res && res.code == 1) {
						that.form.type = type;
						that.show = true;
						let norms = res.data.norms;
						that.normsList = norms;
						if (res.data.norms.length > 0) {
							that.normsinfo.name = norms[0].name;
							that.normsinfo.price = norms[0].price;
							that.normsinfo.image = norms[0].image;
						}
					}
				})
			},
			editNum(type) {
				let that = this;
				if (type == 1) {
					if (that.form.num > 1) {
						that.form.num--
					}
				} else {
					that.form.num++
				}
			},
			shareQrcode() {
				let that = this;
				that.$api.goods_get_goods_qrcode({
					id: that.param.id
				}).then(res => {
					if (res && res.code == 1) {
						that.qrcodeUrl = res.data.qrcode;
						that.share = false;
						that.show1 = true;
					}
				})
			},
			chooseNorms(item, index) {
				let that = this;
				that.normsinfo.name = item.name;
				that.normsinfo.price = item.price;
				if (item.image) {
					that.normsinfo.image = item.image;
				}
				for (let i in that.normsList) {
					if (i == index) {
						that.normsList[i].flag = true
					} else {
						that.normsList[i].flag = false
					}
				}
			},
			updateShare(){
				let that = this;
				that.$api.user_check_user_login().then(res=>{
					if (res && res.code == 1) {
						this.param.share_uid = res.data.uid;
					}
				})
			},
			sendShare() {
				let that = this;
				that.$api.goods_check_user_login().then(res => {
					if (res && res.code == 1) {
						this.param.share_uid = res.data.uid;
						this.share = true;
					}
				})
			},
			submit() {
				let that = this;
				for (let i in that.normsList) {
					if (that.normsList[i].flag) {
						that.form.id = that.normsList[i].id;
						break;
					}
				}
				that.show = false;
				that.$api.goods_add_cart_info(that.form).then(res => {
					if (res && res.code == 1) {
						that.$until.error(res.msg, function() {
							if (that.form.type == 1) {
								uni.navigateTo({
									url: "/pagesA/pages/store/cart"
								})
							} else {
								uni.navigateTo({
									url: "/pagesA/pages/store/confirm?cid=" + res.data.id
								})
							}
						})
					}
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/store/detail.css');
</style>