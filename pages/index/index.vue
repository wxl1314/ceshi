<template>
	<view class="show_main_box">
		<swiper class="show_main_swiper_box" :indicator-dots="false" indicator-color="#414141" :circular="true"
			indicator-active-color="#FFFFFF">
			<swiper-item class="show_item_swiper_box" v-for="(item,index) in advlist" :key="index"
				@click="toArticle(item)">
				<view class="swiper-item">
					<image :src="item.image" mode=""></image>
				</view>
			</swiper-item>
		</swiper>
		<scroll-view :scroll-x="true" class="show_area_main_box">
			<view class="show_area_body_box">
				<view class="show_area_line_box">
					<image class="show_area_icon_box" @click="toSkip(1)"
						:src="this.$until.getIcon('pages/index/tb02.png')" mode="">
					</image>
					<button open-type="contact" class="show_contact_box">
						<image class="show_area_icon_box" :src="this.$until.getIcon('pages/index/tb11.png')" mode="">
						</image>
					</button>
					<image class="show_area_icon_box" @click="toSkip(3)"
						:src="this.$until.getIcon('pages/index/tb04.png')" mode="">
					</image>

					<image class="show_area_icon_box" @click="toSkip(4)"
						:src="this.$until.getIcon('pages/index/tb05.png')" mode="">
					</image>
				</view>
				<view class="show_area_line_box">
					<image class="show_area_icon_box" @click="toSkip(5)"
						:src="this.$until.getIcon('pages/index/tb06.png')" mode="">
					</image>
					<image class="show_area_icon_box" @click="toSkip(6)"
						:src="this.$until.getIcon('pages/index/tb12.png')" mode="">
					</image>
					<image class="show_area_icon_box" @click="toSkip(7)"
						:src="this.$until.getIcon('pages/index/tb08.png')" mode="">
					</image>
					<view class="show_area_icon_box"></view>
				</view>
			</view>
		</scroll-view>
		<view class="show_catename_box">
			<view class="show_catename_item" :class="item.flag?'active_catename_item':''"
				v-for="(item,index) in tabList" :key="index" @click="editTab(item,index)">
				{{item.name}}
			</view>
		</view>
		<view class="show_article_main_box">
			<view class="show_article_body_box">
				<view class="show_article_item_box" v-for="(item,index) in list" :key="index"
					@click="toDetail(item.id)">
					<image :class="index % 2 == 1 ?'show_icon_box':''" :src="item.image" mode=""></image>
					<view class="show_article_info_box"
						:class="index % 2 == 0 ? 'show_article_info_box_left':'show_article_info_box_right'">
						<view class="show_article_name_box">
							{{item.title}}
						</view>
						<view class="show_article_time_box">
							{{item.ctime}}
						</view>
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<u-tabbar :value="value6" @change="bindChangeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
			activeColor="#00A2E9" inactiveColor="#666666">
			<u-tabbar-item text="首页" icon="/static/icon/tb01.png"></u-tabbar-item>
			<u-tabbar-item text="礼品" icon="/static/icon/tb5.png"></u-tabbar-item>
			<u-tabbar-item text="商城" icon="/static/icon/tb2.png"></u-tabbar-item>
			<u-tabbar-item text="打卡" icon="/static/icon/tb3.png"></u-tabbar-item>
			<u-tabbar-item text="我的" icon="/static/icon/tb4.png"></u-tabbar-item>
		</u-tabbar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value6: 0,
				param: {
					pid: "",
					page: 1,
					pagesize: 10
				},
				tabList: [{
					name: "精选新闻",
					flag: true,
					type: ""
				}, {
					name: "科普专栏",
					flag: false,
					type: 2
				}, {
					name: "活动记录",
					flag: false,
					type: 3
				}, {
					name: "科普馆新闻",
					flag: false,
					type: 1
				}],
				advlist: [],
				list: [],
				status: "loadmore",
			}
		},
		onLoad() {
			uni.hideTabBar();
			this.getList();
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
					id: item.id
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
				if (e == 1) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							uni.navigateTo({
								url: "/pagesA/pages/exchange/list"
							})
						}
					})
				} else if (e == 2) {
					uni.switchTab({
						url: "/pages/store/store"
					})
				} else if (e == 3) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							uni.switchTab({
								url: "/pages/tree/tree"
							})
						}
					})
				} else if (e == 4) {
					uni.switchTab({
						url: "/pages/my/my"
					})
				}
			},
			getList() {
				let that = this;
				that.$api.index_get_index_data(that.param).then(res => {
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
						that.advlist = res.data.adv;
					}
				})
			},
			editTab(item, index) {
				let that = this;
				if (item.type != 3) {
					for (let i in that.tabList) {
						if (i == index) {
							that.tabList[i].flag = true
						} else {
							that.tabList[i].flag = false
						}
					}
					that.param.pid = item.type;
					that.param.page = 1;
					console.log(that.param)
					that.getList();
				} else {
					uni.navigateTo({
						url: "/pagesA/pages/activity/index"
					})
				}

			},
			toDetail(id) {
				uni.navigateTo({
					url: "/pagesA/pages/article/detail?id=" + id
				})
			},
			toSkip(type) {
				let that = this;
				if (type == 1) {
					uni.switchTab({
						url: "/pages/store/store"
					})
				} else if (type == 6) {
					uni.navigateTo({
						url: "/pagesA/pages/activity/index"
					})
				} else if (type == 4) {
					uni.navigateTo({
						url: "/pagesA/pages/article/list?pid=2"
					})
				} else if (type == 7) {
					uni.navigateTo({
						url: "/pagesA/pages/article/list?pid=1"
					})
				} else if (type == 3) {
					uni.navigateTo({
						url: "/pagesA/pages/subscribe/index"
					})
				} else if (type == 5) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							uni.navigateTo({
								url: "/pagesA/pages/exchange/list"
							})
						}
					})
				}

			}
		}
	}
</script>

<style>
	@import url('/static/css/index.css');
</style>