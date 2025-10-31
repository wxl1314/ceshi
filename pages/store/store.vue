<template>
	<view class="show_main_box">
		<view class="show_search_main_box">
			<view class="show_search_left_box">
				<image :src="this.$until.getIcon('pages/store/tb01.png')" mode=""></image>
				<input type="text" v-model="param.keyword" placeholder="请输入商品名称" />
			</view>
			<view class="show_search_btn_box" @click="search">
				搜索
			</view>
		</view>
		<swiper class="show_main_swiper_box" :circular="true" :indicator-dots="false">
			<swiper-item class="show_item_swiper_box" v-for="(item,index) in advlist" :key="index"
				@click="toArticle(item)">
				<view class="swiper-item">
					<image class="show_main_icon_box" :src="item.image" mode="">
					</image>
				</view>
			</swiper-item>
		</swiper>
		<view class="show_cate_area_box">
			<view class="show_cate_line_box">
				<view class="show_cate_item_box" v-for="(item,index) in catelist" :key="index" @click="chooseCate(item)"
					:style="{backgroundImage:'url(' + item.back + ')'}">
					<view class="show_cate_name_box">
						{{item.name}}
					</view>
					<view class="show_cate_text_box">
						{{item.child}}
					</view>
				</view>
			</view>
		</view>
		<view class="show_coupon_box" @click="toCoupon">
			<image :src="this.$until.getIcon('pages/store/tb09.png')" mode="widthFix"></image>
		</view>
		<view class="show_goods_main_box">
			<view class="show_goods_body_box">
				<view class="show_goods_item_box" v-for="(item,index) in list" :key="index" @click="toSkip(1,item)">
					<image :src="item.main_pic" mode=""></image>
					<view class="show_goods_name_box">
						{{item.name}}
					</view>
					<view class="show_goods_price_box">
						<text>￥</text>{{item.price}}
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_cart_box" @click="toSkip(2)">
			<view class="show_cart_item">
				<image :src="this.$until.getIcon('pages/store/tb08.png')" mode=""></image>
				<view class="show_cart_num" v-if="num > 0">
					{{num}}
				</view>
			</view>
		</view>
		<u-tabbar :value="value6" @change="bindChangeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
			activeColor="#00A2E9" inactiveColor="#666666">
			<u-tabbar-item text="首页" icon="/static/icon/tb1.png"></u-tabbar-item>
			<u-tabbar-item text="礼品" icon="/static/icon/tb5.png"></u-tabbar-item>
			<u-tabbar-item text="商城" icon="/static/icon/tb02.png"></u-tabbar-item>
			<u-tabbar-item text="打卡" icon="/static/icon/tb3.png"></u-tabbar-item>
			<u-tabbar-item text="我的" icon="/static/icon/tb4.png"></u-tabbar-item>
		</u-tabbar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value6: 2,
				param: {
					keyword: "",
					page: 1,
					pagesize: 6
				},
				catelist: [],
				list: [],
				advlist: [],
				status: "loadmore",
				num: 0
			}
		},
		onLoad() {
			this.getList();
			uni.hideTabBar();
		},
		onShow() {
			this.getNum();
		},
		onReachBottom() {
			if (this.status == 'nomore') return;
			this.status = 'loading';
			this.param.page = ++this.param.page;
			setTimeout(() => {
				this.getList();
			}, 1500)
		},
		methods: {
			toArticle(item) {
				let that = this;
				that.$api.index_check_article_info({
					id: item.value
				}).then(res => {
					if (res && res.code == 1) {
						if (res.data.status) {
							uni.navigateTo({
								url: "/pagesA/pages/article/detail?id=" + item.value
							})
						}
					}
				})
			},
			bindChangeTab(e) {
				let that = this;
				if (e == 0) {
					uni.switchTab({
						url: "/pages/index/index"
					})
				} else if (e == 1 || e == 3) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							if(e == 1){
								uni.navigateTo({
									url: "/pagesA/pages/exchange/list"
								})
							}else{
								uni.switchTab({
									url: "/pages/tree/tree"
								})
							}
						}
					})
				} else if (e == 4) {
					uni.switchTab({
						url: "/pages/my/my"
					})
				}
			},
			getNum() {
				let that = this;
				that.$api.goods_get_cart_num().then(res => {
					if (res && res.code == 1) {
						that.num = res.data.num
					}
				})
			},
			toSkip(type, item) {
				let that = this;
				if (type == 1) {
					uni.navigateTo({
						url: "/pagesA/pages/store/detail?id=" + item.id
					})
				} else if (type == 2) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							uni.navigateTo({
								url: "/pagesA/pages/store/cart"
							})
						}
					})
				}


			},
			toCoupon() {
				let that = this;
				that.$api.goods_check_user_login().then(res => {
					if (res && res.code == 1) {
						uni.navigateTo({
							url: "/pagesA/pages/coupon/receive"
						})
					}
				})

			},
			getList() {
				let that = this;
				that.$api.index_get_store_data(that.param).then(res => {
					if (res && res.code == 1) {
						if (that.param.page == 1) {
							that.list = res.data.list;
						} else {
							that.list = that.list.concat(res.data.list);
						}
						if (res.data.list.length >= that.param.pagesize) {
							that.status = 'loadmore'
						} else {
							that.status = 'nomore'
						}
						let cate = res.data.cate;
						for (let i in cate) {
							if (i == 0) {
								cate[i].back = this.$until.getIcon('pages/store/tb03.png')
							} else if (i == 1) {
								cate[i].back = this.$until.getIcon('pages/store/tb04.png')
							} else if (i == 2) {
								cate[i].back = this.$until.getIcon('pages/store/tb05.png')
							} else if (i == 3) {
								cate[i].back = this.$until.getIcon('pages/store/tb06.png')
							}
						}
						that.advlist = res.data.adv;
						that.catelist = res.data.cate;
					}
				})
			},
			chooseCate(item) {
				uni.navigateTo({
					url: "/pagesA/pages/store/cate?type=" + item.type
				})
			},
			search() {
				let that = this;
				that.param.page = 1;
				that.getList();
			}
		}
	}
</script>

<style>
	@import url('/static/css/store.css');
</style>