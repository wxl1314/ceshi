<template>
	<view class="show_main_box">
		<u-navbar title="预约记录" style="z-index: 33;" :bgColor="bgColor" :autoBack="true">
		</u-navbar>
		<view class="show_header_main_box"></view>
		<view class="show_main_area_box" v-if="list.length > 0">
			<view class="show_main_item_box" v-for="(item,index) in list" :key="index" @click="toDetail(item)">
				<view class="show_item_header_box">
					<view class="show_item_header_left">
						<image :src="item.type == 1?geren:tuandui" mode="">
						</image>
						<view class="show_item_header_title">
							{{item.type==1?'个人':'团队'}}访客预约
						</view>
					</view>
					<view class="show_item_header_status"
						:class="item.status == 2?'bule_item_header_status':item.status == 3?'orange_item_header_status':''">
						{{item.status==1?'预约中':item.status==2?'已同意':item.status==3?'已拒绝':'已参观'}}
					</view>
				</view>
				<view class="show_item_body_box">
					<view class="show_item_info_box">
						<view class="show_item_title_box">
							{{item.name}}
						</view>
						<view class="show_item_text_box">
							{{item.idcard}}
						</view>
					</view>
					<view class="show_item_info_box">
						<view class="show_item_title_box">
							{{item.mobile}}
						</view>
						<view class="show_item_text_box">
							{{item.number}}人
						</view>
					</view>
				</view>
				<view class="show_item_btm_box">
					<view class="show_item_time_box">
						时间：{{item.createtime}}
					</view>
					<view class="show_item_btn_box" @click="delinfo(item,index)" v-if="item.status == 3 || item.status == 4">
						删除
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_area_box" v-else>
			<u-empty style="margin-top: 200rpx;" :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据"/>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bgColor: 'transparent',
				param: {
					page: 1,
					pagesize: 4,
				},
				list: [],
				geren: this.$until.getIcon('pagesA/pages/exchange/subscribe/list/tb01.png'),
				tuandui: this.$until.getIcon('pagesA/pages/exchange/subscribe/list/tb02.png'),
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
				that.$api.visit_get_visit_list(that.param).then(res => {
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
			delinfo(item,index){
				let that = this;
				that.$until.modelShow("温馨提示", "确认要执行该操作吗?", res => {
					that.$api.visit_del_visit_info({
						id: item.id,
					}).then(res => {
						if (res && res.code == 1) {
							that.$until.error(res.msg, res => {
								that.list.splice(index,1);
							})
						}
					})
				})
			},
			onPageScroll(e) {
				if (parseInt(e.scrollTop) > 44) {
					this.bgColor = "#E6F0F9";
				} else {
					this.bgColor = "transparent";
				}
			},
			toDetail(item){
				let that = this;
				if(item.status == 4){
					uni.navigateTo({
						url:"/pagesA/pages/subscribe/detail?id="+item.id
					})
				}
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/subscribe/list.css');
</style>