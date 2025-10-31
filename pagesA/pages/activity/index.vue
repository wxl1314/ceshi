<template>
	<view class="show_main_box">
		<swiper class="show_main_swiper_box" :indicator-dots="false" indicator-color="#414141" :circular="true"
			indicator-active-color="#FFFFFF">
			<swiper-item class="show_item_swiper_box" v-for="(item,index) in banner" :key="index" @click="toArticle(item)">
				<view class="swiper-item">
					<image :src="item.image" mode=""></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="show_tab_main_box">
			<view class="show_tab_item_box" v-for="(item,index) in tabList" :key="index" @click="chooseTabIndex(index)">
				<view class="show_tab_item_text" :class="item.flag?'active_tab_item_text':''">
					{{item.name}}
				</view>
				<view class="show_tab_line_box" :class="item.flag?'active_tab_line_box':''"></view>
			</view>
		</view>
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_item_list_box" v-for="(item,index) in list" :key="index" @click="detail(item.id)">
				<image class="show_icon_box" :src="item.status == 1?baomingzhong:item.status == 2?yibaoming:yijieshu"
					mode="">
				</image>
				<image class="show_img_box" :src="item.image" mode="">
				</image>
				<view class="show_item_info_box">
					<view class="show_item_time_box">
						活动日期：{{item.act_start}} 至 {{item.act_end}}
					</view>
					<view class="show_item_body_box">
						<view class="show_item_date_box">
							报名时间：{{item.sign_start}} 至 {{item.sign_end}}
						</view>
						<view class="show_item_status_box" v-if="item.remain">
							名额已满
						</view>
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box" v-else>
			<u-empty style="margin-top: 200rpx;" :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据"/>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tabList: [{
					name: "全部",
					flag: true
				}, {
					name: "报名中",
					flag: false
				}, {
					name: "已报名",
					flag: false
				}, {
					name: "已结束",
					flag: false
				}],
				param: {
					page: 1,
					pagesize: 10,
					type: "" ////1报名中2已报名3已结束
				},
				status: "loadmore",
				list: [],
				banner: [],
				baomingzhong: this.$until.getIcon('pagesA/pages/activity/index/tb03.png'),
				yibaoming: this.$until.getIcon('pagesA/pages/activity/index/tb04.png'),
				yijieshu: this.$until.getIcon('pagesA/pages/activity/index/tb05.png'),
			}
		},
		onLoad() {
			let that = this;
			that.getList();
			that.getBanner();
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
			getBanner() {
				let that = this;
				that.$api.activity_get_banner_list({
					type: 4
				}).then(res => {
					if (res && res.code == 1) {
						that.banner = res.data;
					}
				})
			},
			getList() {
				let that = this;
				that.$api.activity_get_activity_list(that.param).then(res => {
					if (res && res.code == 1) {
						if (that.param.page == 1) {
							that.list = res.data.data;
						} else {
							that.list = that.list.concat(res.data.data);
						}
						if (res.data.data.length >= that.param.pagesize) {
							that.status = 'loadmore'
						} else {
							that.status = 'nomore'
						}
					}
				})
			},
			chooseTabIndex(index) {
				let that = this;
				for (let i in that.tabList) {
					if (i == index) {
						that.tabList[i].flag = true
					} else {
						that.tabList[i].flag = false
					}
				}
				if (parseInt(index) > 0) {
					that.param.type = index;
				} else {
					that.param.type = "";
				}
				that.param.page = 1;
				that.getList();
			},
			detail(id) {
				uni.navigateTo({
					url: "/pagesA/pages/activity/detail?id=" + id
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/activity/index.css');
</style>