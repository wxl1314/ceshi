<template>
	<view class="show_main_box">
		<view class="show_heighter_header_box">
			<view class="show_main_header_box"
				:style="{backgroundImage:'url('+this.$until.getIcon('pages/my/tb16.png') +')'}">
				<view class="show_main_body_box">
					<image :src="data.touxiang?data.touxiang:moren" @click="toLogin" mode=""></image>
					<view class="show_main_info_box">
						<view class="show_main_top_box" @click="toLogin">
							{{data.nicheng?data.nicheng:'未登录'}}
						</view>
						<view class="show_main_btm_box">
							<image :src="this.$until.getIcon('pages/my/tb03.png')" mode=""></image>
							<view class="show_main_btm_text">
								{{data.energy}}
							</view>
						</view>
					</view>
				</view>
				<view class="show_order_main_box">
					<view class="show_order_list_box">
						<view class="show_order_title_box">
							我的订单
						</view>
						<view class="show_order_body_box">
							<view class="show_order_item_box" @click="toOrder(1)">
								<image :src="this.$until.getIcon('pages/my/tb04.png')" mode=""></image>
								<view class="show_order_item_text">
									未付款
								</view>
								<view class="show_order_item_num" v-if="data.daizhifu > 0">
									{{data.daizhifu}}
								</view>
							</view>
							<view class="show_order_item_box" @click="toOrder(2)">
								<image :src="this.$until.getIcon('pages/my/tb05.png')" mode=""></image>
								<view class="show_order_item_text">
									已付款
								</view>
								<view class="show_order_item_num" v-if="data.yizhifu > 0">
									{{data.yizhifu}}
								</view>
							</view>
							<view class="show_order_item_box" @click="toOrder(3)">
								<image :src="this.$until.getIcon('pages/my/tb06.png')" mode=""></image>
								<view class="show_order_item_text">
									已完成
								</view>
								<view class="show_order_item_num" v-if="data.yiwancheng > 0">
									{{data.yiwancheng}}
								</view>
							</view>
							<view class="show_order_item_box" @click="toOrder(4)">
								<image :src="this.$until.getIcon('pages/my/tb07.png')" mode=""></image>
								<view class="show_order_item_text">
									售后
								</view>
								<view class="show_order_item_num" v-if="data.shouhou > 0">
									{{data.shouhou}}
								</view>
							</view>
						</view>
					</view>
					<view class="show_main_list_box">
						<view class="show_hide_item_box" v-for="(item,index) in list" :key="index"
							@click="toSkip(index)">
							<view class="show_main_item_box" v-if="item.name != '客服咨询'">
								<view class="show_item_body_box">
									<image :src="item.image" mode=""></image>
									<view class="show_item_title_box">
										{{item.name}}
									</view>
								</view>
								<image :src="jianIcon" mode=""></image>
							</view>
							<button class="show_main_item_box show_main_kefu_box" open-type="contact" v-else>
								<view class="show_item_body_box">
									<image :src="item.image" mode=""></image>
									<view class="show_item_title_box">
										{{item.name}}
									</view>
								</view>
								<image :src="jianIcon" mode=""></image>
							</button>
						</view>
					</view>
				</view>

			</view>


		</view>
		<u-tabbar :value="value6" @change="bindChangeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
			activeColor="#00A2E9" inactiveColor="#666666">
			<u-tabbar-item text="首页" icon="/static/icon/tb1.png"></u-tabbar-item>
			<u-tabbar-item text="礼品" icon="/static/icon/tb5.png"></u-tabbar-item>
			<u-tabbar-item text="商城" icon="/static/icon/tb2.png"></u-tabbar-item>
			<u-tabbar-item text="打卡" icon="/static/icon/tb3.png"></u-tabbar-item>
			<u-tabbar-item text="我的" icon="/static/icon/tb04.png"></u-tabbar-item>
		</u-tabbar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value6: 4,
				list: [{
					name: "口腔健康报告",
					image: this.$until.getIcon('pages/my/tb08.png')
				}, {
					name: "我的能量",
					image: this.$until.getIcon('pages/my/tb09.png')
				}, {
					name: "我的佣金",
					image: this.$until.getIcon('pages/my/tb10.png')
				}, {
					name: "我的优惠券",
					image: this.$until.getIcon('pages/my/tb11.png')
				}, {
					name: "我的退货",
					image: this.$until.getIcon('pages/my/tb12.png')
				}, {
					name: "客服咨询",
					image: this.$until.getIcon('pages/my/tb13.png')
				}, {
					name: "会员信息管理",
					image: this.$until.getIcon('pages/my/tb14.png')
				}],
				jianIcon: this.$until.getIcon('pages/my/tb15.png'),
				data: {
					'daizhifu': 0,
					'yizhifu': 0,
					'yiwancheng': 0,
					'shouhou': 0,
					'energy': 0,
					"nicheng": "",
					"touxiang": "",
					"status": false,
				},
				moren: this.$until.getIcon('pages/my/tb02.png'),

			}
		},
		onLoad() {
			uni.hideTabBar();
		},
		onShow() {
			let that = this;
			that.getInfo();
		},
		methods: {
			bindChangeTab(e) {
				let that = this;
				if (e == 0) {
					uni.switchTab({
						url: "/pages/index/index"
					})
				} else if (e == 2) {
					uni.switchTab({
						url: "/pages/store/store"
					})
				} else if (e == 1 || e == 3) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							if (e == 1) {
								uni.navigateTo({
									url: "/pagesA/pages/exchange/list"
								})
							} else {
								uni.switchTab({
									url: "/pages/tree/tree"
								})
							}
						}
					})
				}
			},
			toSkip(index) {
				let that = this;
				if (!that.data.status) {
					that.$until.error("请先登录", function() {
						uni.navigateTo({
							url: "/pages/login/login"
						})
					})
					return false;
				}
				if (index == 0) {
					uni.navigateTo({
						url: "/pagesA/pages/report/index"
					})
				} else if (index == 1) {
					uni.navigateTo({
						url: "/pagesA/pages/exchange/my"
					})
				} else if (index == 2) {
					uni.navigateTo({
						url: "/pagesA/pages/my/commission"
					})
				} else if (index == 3) {
					uni.navigateTo({
						url: "/pagesA/pages/coupon/index"
					})
				} else if (index == 4) {
					uni.navigateTo({
						url: "/pagesA/pages/order/list?status=4"
					})
				} else if (index == 6) {
					uni.navigateTo({
						url: "/pagesA/pages/my/info"
					})
				}
			},
			getInfo() {
				let that = this;
				that.$api.user_check_user_login().then(res => {
					if (res && res.code == 1) {
						that.data = res.data;
					}
				})
			},
			toOrder(type) {
				let that = this;
				if (!that.data.status) {
					that.$until.error("请先登录", function() {
						uni.navigateTo({
							url: "/pages/login/login"
						})
					})
					return false;
				}
				uni.navigateTo({
					url: "/pagesA/pages/order/list?status=" + type
				})

			},
			toLogin() {
				let that = this;
				if (!that.data.status) {
					that.$until.error("请先登录", function() {
						uni.navigateTo({
							url: "/pages/login/login"
						})
					})
					return false;
				}
				uni.navigateTo({
					url: "/pagesA/pages/my/info"
				})
			}
		}
	}
</script>

<style>
	@import url("/static/css/my.css");
</style>