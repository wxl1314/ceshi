<template>
	<view class="show_main_box">
		<scroll-view class="show_main_left_box" :scroll-y="true">
			<view class="show_body_left_box">
				<view class="show_label_item_box" :class="item.flag?'active_label_item_box':''"
					v-for="(item,index) in catelist" :key="index" @click="chooseCate(item,index)">
					<view class="show_label_item_text">
						{{item.name}}
					</view>
				</view>
			</view>
		</scroll-view>
		<scroll-view class="show_main_right_box" :scroll-y="true" @scrolltolower="loadMoreDate" :scroll-top="scTop">
			<view class="show_body_right_box">
				<view class="show_goods_list_box" v-if="list.length > 0">
					<view class="show_goods_item_box" v-for="(item,index) in list" :key="index" @click="detail(item)">
						<image :src="item.main_pic" mode=""></image>
						<view class="show_goods_body_box">
							<view class="show_goods_name_box">
								{{item.name}}
							</view>
							<view class="show_goods_btm_box">
								<view class="show_goods_price_box">
									<text>￥</text>{{item.price}}
								</view>
								<image :src="detailIcon" mode=""></image>
							</view>
						</view>
					</view>
					<u-loadmore :status="status" />
				</view>
				<view class="show_main_list_box show_main_empty_box" v-else>
					<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据"/>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				param: {
					type: "",
					page: 1,
					pagesize: 10,
					pid: ""
				},
				catelist: [],
				list: [],
				status: "loadmore",
				scTop:0,
				detailIcon: this.$until.getIcon('pagesA/pages/store/tb03.png')
			}
		},
		onLoad(options) {
			let that = this;
			if (options.type) {
				that.param.type = options.type;
				that.getCate();
			}
		},
		methods: {
			getCate() {
				let that = this;
				that.$api.goods_get_cate_list(that.param).then(res => {
					if (res && res.code == 1) {
						let catelist = res.data.catelist;
						for (let i in catelist) {
							if (i == 0) {
								catelist[i].flag = true;
							} else {
								catelist[i].flag = false;
							}
						}
						that.catelist = catelist;
						that.param.pid = "";
						that.getList();
					}
				})
			},
			getList() {
				let that = this;
				that.$api.goods_get_goods_list(that.param).then(res => {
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
					}
				})
			},
			loadMoreDate() {
				if (this.status == 'nomore') return;
				this.status = 'loading';
				this.param.page = ++this.param.page;
				setTimeout(() => {
					this.getList();
				}, 1500)
			},
			chooseCate(item, index) {
				let that = this;
				for (let i in that.catelist) {
					if (i == index) {
						that.catelist[i].flag = true;
					} else {
						that.catelist[i].flag = false;
					}
				}
				that.param.pid = item.id;
				that.param.page = 1;
				that.scTop = 0;
				that.getList();
			},
			detail(item){
				uni.navigateTo({
					url:"/pagesA/pages/store/detail?id="+item.id
				})
			}

		}
	}
</script>

<style>
	@import url('/pagesA/static/store/cate.css');
</style>