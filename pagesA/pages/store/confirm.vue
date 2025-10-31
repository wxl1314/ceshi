<template>
	<view class="show_main_box">
		<view class="show_main_list_box">
			<view class="show_main_item_box" v-for="(item,index) in cartlist" :key="index">
				<image :src="item.main_pic" mode=""></image>
				<view class="show_body_main_box">
					<view class="show_goods_top_box">
						<view class="show_goods_name_box">
							{{item.name}}
						</view>
						<view class="show_norms_name_box">
							规格：{{item.norms_name}}
						</view>
					</view>
					<view class="show_goods_price_box">
						<view class="show_goods_num_text">
							x{{item.num}}
						</view>
						<view class="show_goods_price_text">
							<text>￥</text>{{item.price}}
						</view>
					</view>
				</view>
			</view>
			<!-- <view class="show_main_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
				<view class="show_body_main_box">
					<view class="show_goods_top_box">
						<view class="show_goods_name_box">
							bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线洗牙器神器家用便携式冲牙器正畸牙齿专用热销口腔水牙线洗牙器神器
						</view>
						<view class="show_norms_name_box">
							规格：白色
						</view>
					</view>
					<view class="show_goods_price_box">
						<view class="show_goods_num_text">
							x1
						</view>
						<view class="show_goods_price_text">
							<text>￥</text>140.00
						</view>
					</view>
				</view>
			</view> -->

			<view class="show_total_main_box">
				<view class="show_total_title_box">
					小计
				</view>
				<view class="show_total_text_box">
					<text>￥</text>{{total}}
				</view>
			</view>
		</view>
		<view class="show_coupon_main_box" v-if="dikou" @click="getCoupon">
			<view class="show_coupon_item_box">
				<view class="show_coupon_item_left">
					优惠券
				</view>
				<view class="show_coupon_item_right">
					- ￥{{dikou.jian}}
				</view>
			</view>
			<view class="show_coupon_item_box">
				<view class="active_coupon_item_left">
					{{dikou.title}}
				</view>
				<image :src="this.$until.getIcon('pagesA/pages/store/confirm/tb01.png')" mode=""></image>
			</view>
		</view>
		<view class="show_yue_main_box">
			<view class="show_coupon_item_box">
				<view class="show_coupon_item_left">
					佣金
				</view>
			</view>
			<view class="show_coupon_item_box yue_coupon_item_box">
				<view class="yue_title_box">
					￥{{freeze}}
				</view>
				<view class="yue_body_box">
					<view class="yue_body_text">
						使佣金余额支付
					</view>
					<image :src="param.status == 2?wei:xuan" @click="sendRebate" mode=""></image>
				</view>

			</view>
		</view>
		<view class="show_main_btm_box">
			<view class="show_btm_left_box">
				<text>合计：</text>¥{{amount}}
			</view>
			<view class="show_btm_btn_box" @click="submit">
				{{param.oid?'确认支付':'提交订单'}}
			</view>
		</view>
		<u-popup :show="show" @close="show = false" :round="10">
			<view class="show_coupon_popup_box">
				<view class="show_coupon_header_box">
					<view class="show_coupon_title_box">
						选择优惠券（仅显示可抵用优惠券）
					</view>
					<image @click="show = false" :src="this.$until.getIcon('pagesA/pages/store/confirm/tb04.png')"
						mode=""></image>
				</view>
				<scroll-view :scroll-y="true" class="show_coupon_body_box">
					<view class="show_coupon_list_box">
						<view class="show_item_box" v-for="(item,index) in coupon" :key="index"
							:style="{backgroundImage:'url('+back+')'}" @click="chooseCoupon(index)">
							<view class="show_item_left_box">
								<view class="show_item_left_top">
									<view class="show_item_amount_box">
										{{item.jian}}
									</view>
									<view class="show_item_amount_unit">
										元
									</view>
								</view>
								<view class="show_item_left_btm">
									{{item.type == 1?'通用券':item.type == 2?'单品券':'活动券'}}
								</view>
							</view>
							<view class="show_item_right_box">
								<view class="show_item_body_box">
									<view class="show_item_title_box">
										{{item.title}}
									</view>
									<view class="show_item_date_box">
										有效期至 {{item.ctime}}
									</view>
								</view>
								<image :src="item.flag?xuan:wei" mode="">
								</image>
							</view>
						</view>
					</view>
				</scroll-view>
				<view class="show_coupon_btn_box" @click="confirmCoupon">
					确认
				</view>
			</view>
		</u-popup>
		<u-popup :show="show1" @close="exitorder" :round="10">
			<view class="show_pay_main_box">
				<view class="show_pay_header_box">
					<image @click="exitorder" :src="this.$until.getIcon('pagesA/pages/store/confirm/tb07.png')" mode="">
					</image>
					<view class="show_pay_title_box">
						还需支付
					</view>
				</view>
				<view class="show_pay_body_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/confirm/tb08.png')" mode=""></image>
					<view class="show_pay_text_box">
						应付金额<text>{{amount}}</text>元
					</view>
				</view>
				<view class="show_pay_btn_box" @click="confirm">
					点击支付
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import md5 from "@/untils/md5.js"
	export default {
		data() {
			return {
				show: false,
				show1: false,
				param: {
					oid: "",
					cid: [],
					status: 1,
					coupon_id: ""
				},
				cartlist: [],
				amount: 0,
				dikou: {},
				freeze: 0,
				total: "",
				coupon: [],
				xuan: this.$until.getIcon('pagesA/pages/store/confirm/tb02.png'),
				wei: this.$until.getIcon('pagesA/pages/store/cart/tb06.png'),
				back: this.$until.getIcon('pagesA/pages/store/confirm/tb06.png')
			}
		},
		onLoad(options) {
			let that = this;
			if (options.cid) {
				that.param.cid = options.cid;
				if (options.oid) {
					that.param.oid = options.oid;
				}
				that.getInfo();
			}
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.goods_get_confirm_data(that.param).then(res => {
					if (res && res.code == 1) {
						that.cartlist = res.data.cartlist;
						that.amount = res.data.amount;
						that.dikou = res.data.dikou;
						that.freeze = res.data.freeze;
						that.total = res.data.total;
						if (res.data.dikou) {
							that.param.coupon_id = res.data.dikou.id;
						}
					}
				})
			},
			sendRebate() {
				let that = this;
				if (that.param.status == 1) {
					that.param.status = 2
				} else {
					that.param.status = 1
				}
				that.getInfo();
			},
			chooseCoupon(index) {
				let that = this;
				for (let i in that.coupon) {
					if (i == index) {
						that.coupon[i].flag = true;
					} else {
						that.coupon[i].flag = false;
					}
				}
				that.$forceUpdate();
			},
			getCoupon() {
				let that = this;
				that.$api.goods_get_user_coupon({
					cid: that.param.cid
				}).then(res => {
					if (res && res.code == 1) {
						that.coupon = res.data.list;
						for (let i in that.coupon) {
							if (that.coupon[i].id == that.param.coupon_id) {
								that.coupon[i].flag = true;
							} else {
								that.coupon[i].flag = false;
							}

						}
						that.show = true;
					}
				})
			},
			confirmCoupon() {
				let that = this;
				for (let i in that.coupon) {
					if (that.coupon[i].flag) {
						that.param.coupon_id = that.coupon[i].id;
						break;
					}
				}
				that.show = false;
				that.getInfo();
			},
			submit() {
				let that = this;
				that.$api.goods_submit_order_info(that.param).then(res => {
					if (res && res.code == 1) {
						that.param.oid = res.data.oid;
						that.$until.error(res.msg, function() {
							that.show1 = true;
							that.amount = res.data.amount;
						})
					}
				})
			},
			//退出支付
			exitorder() {
				let that = this;
				uni.reLaunch({
					url: "/pagesA/pages/order/list"
				})
			},
			confirm() {
				let that = this;
				that.$api.pay_get_pay_info(that.param).then(res => {
					if (res && res.code == 1) {
						uni.requestPayment({
							provider: "wxpay",
							timeStamp: JSON.stringify(res.data.info.timeStamp),
							appId: res.data.info.appid,
							nonceStr: res.data.info.nonce_str,
							package: res.data.info.package,
							signType: res.data.info.signType,
							paySign: md5.hexMD5(res.data.info.paySign).toUpperCase(),
							success(resData) {
								uni.reLaunch({
									url: "/pagesA/pages/order/list??status=2"
								})
							},
							fail(err) {
								that.$until.error("支付失败", function() {
									uni.reLaunch({
										url: "/pagesA/pages/order/list??status=1"
									})
								});
							}
						})
					} else if (res && res.code == 2) {
						that.$until.error("支付成功", function() {
							uni.reLaunch({
								url: "/pagesA/pages/order/list?status=2"
							})
						})
					}
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/store/confirm.css');
</style>