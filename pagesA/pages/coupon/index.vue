<template>
	<view class="show_main_box">
		<view class="show_main_tab_box">
			<view class="show_item_tab_box" v-for="(item,index) in tabList" :key="index" @click="editTabIndex(item,index)">
				<view class="show_item_text_box active_item_text_box">
					{{item.name}}
				</view>
				<view class="show_item_line_box" :class="item.flag?'active_item_line_box':''"></view>
			</view>
		</view>
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_main_item_box" v-for="(item,index) in list" :key="index"
				:style="{backgroundImage:item.mold == 1 ?'url('+back +')':'url('+useBack +')'}">
				<view class="show_item_left_box">
					<view class="show_item_title_box">
						{{item.jian}}<text>元</text>
					</view>
					<view class="show_item_type_box">
						{{item.type == 1?'通用券':item.type == 2?'单品券':'活动券'}}
					</view>
				</view>
				<view class="show_item_right_box">
					<view class="show_item_body_box">
						<view class="show_item_intro_box">
							{{item.type != 2 ? item.title:item.goods_name}}
						</view>
						<view class="show_item_date_box">
							有效期至 {{item.expiretime}}
						</view>
					</view>
					<view class="show_item_btn_box" v-if="item.mold == 1" @click="toUseStore(item)">
						立即使用
					</view>
					<image class="show_guoqi_box" v-else :src="item.mold == 2?useIcon:sxIcon" mode=""></image>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box show_main_empty_box" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据"/>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				param: {
					page: 1,
					pagesize: 10,
					type: ""
				},
				tabList: [{
					name: "全部",
					flag: true,
					type: ""
				}, {
					name: "未使用",
					flag: false,
					type: 1
				}, {
					name: "已使用",
					flag: false,
					type: 2
				}, {
					name: "已失效",
					flag: false,
					type: 3
				}],
				list: [],
				status: "loadmore",
				back: this.$until.getIcon('pagesA/pages/coupon/index/tb01.png'),
				useBack: this.$until.getIcon('pagesA/pages/coupon/index/tb02.png'),
				useIcon: this.$until.getIcon('pagesA/pages/coupon/index/tb03.png'),
				sxIcon: this.$until.getIcon('pagesA/pages/coupon/index/tb04.png'),
			}
		},
		onLoad() {
			let that = this;
			that.getList();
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
			getList() {
				let that = this;
				that.$api.user_get_coupon_list(that.param).then(res => {
					if (res && res.code == 1) {
						let list = res.data.list.data;
						if (that.param.page == 1) {
							that.list = list;
						} else {
							that.list = that.list.concat(list);
						}
						if (list.length >= that.param.pagesize) {
							that.status = 'loadmore'
						} else {
							that.status = 'nomore'
						}
					}
				})
			},
			editTabIndex(item,index){
				let that = this;
				for(let i in that.tabList){
					if(index == i){
						that.tabList[i].flag = true
					}else{
						that.tabList[i].flag = false
					}
				}
				that.param.type = item.type;
				that.param.page = 1;
				that.getList();
			},
			toUseStore(item){
				uni.switchTab({
					url:"/pages/store/store"
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/coupon/index.css');
</style>