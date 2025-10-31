<template>
	<view class="show_main_box">
		<swiper class="show_main_swiper_box" :indicator-dots="false" indicator-color="#414141" :circular="true"
			indicator-active-color="#FFFFFF">
			<!-- <swiper-item class="show_item_swiper_box" v-for="(item,index) in advlist" :key="index">
				<view class="swiper-item">
					<image :src="item.image" mode=""></image>
				</view>
			</swiper-item> -->
			<swiper-item class="show_item_swiper_box" v-for="(item,index) in advlist" :key="index" @click="toArticle(item)">
				<view class="swiper-item">
					<image :src="item.image" mode=""></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="show_article_main_box">
			<view class="show_article_body_box">
				<view class="show_article_item_box" v-for="(item,index) in list" :key="index" @click="toDetail(item.id)">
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
	</view>
</template>

<script>
	export default {
		data() {
			return {
				advlist:[],
				list: [],
				param: {
					pid: "",
					page: 1,
					pagesize: 10
				},
				status: "loadmore",
			}
		},
		onLoad(options) {
			if(options.pid){
				this.param.pid = options.pid;
			}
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
			toDetail(id){
				uni.navigateTo({
					url:"/pagesA/pages/article/detail?id="+id
				})
			},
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
			getList() {
				let that = this;
				that.$api.index_get_article_list(that.param).then(res => {
					if (res && res.code == 1) {
						if (that.param.page == 1) {
							that.advlist = res.data.adv;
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
		}
	}
</script>

<style>
	@import url('/static/css/index.css');
</style>