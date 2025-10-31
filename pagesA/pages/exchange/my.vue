<template>
	<view class="show_main_box">
		<u-navbar title="能量兑换" style="z-index: 999;" :bgColor="bgColor" :autoBack="true">
		</u-navbar>
		<view class="show_main_header_box">
			<view class="show_header_body_box">
				<view class="show_header_area_box">
					<view class="show_header_line_box">
						<view class="show_header_line_left">
							<image :src="this.$until.getIcon('pagesA/pages/exchange/list/tb01.png')" mode=""></image>
							<view class="show_header_line_title">
								当前可用
							</view>
						</view>
						<image @click="toList" :src="this.$until.getIcon('pagesA/pages/exchange/list/tb02.png')" mode=""></image>
					</view>
					<view class="show_header_num_box">
						{{info.energy}}
					</view>
					<view class="show_header_btm_box">
						<view class="show_header_btm_item">
							总获得<text>{{info.huode}}</text>
						</view>
						<view class="show_header_btm_item">
							已使用<text>{{info.duihuan}}</text>
						</view>
						<view class="show_header_btm_item">
							已失效<text>{{info.shixiao}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="show_main_list_box">
			<view class="show_list_header_box">
				<view class="show_list_title_box">
					能量记录
				</view>
				<view class="show_list_more_box" @click="duihuan">
					<view class="show_list_more_text">
						能量兑换
					</view>
					<image :src="this.$until.getIcon('pagesA/pages/exchange/my/tb01.png')" mode=""></image>
				</view>
			</view>
			<view class="show_body_main_box" v-if="list.length > 0">
				<view class="show_item_main_box" v-for="(item,index) in list" :key="index">
					<view class="show_item_line_box">
						<view class="show_item_title_box">
							浇水
						</view>
						<view class="show_item_num_box">
							+{{item.energy}}
						</view>
					</view>
					<view class="show_item_time_box">
						时间：{{item.createtime}}
					</view>
				</view>
				<u-loadmore :status="status" />
			</view>
			<view class="show_body_main_box" style="margin-top: 140rpx;" v-else>
				<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据" />
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bgColor: 'transparent',
				info: {
					energy: 0,
					huode: 0,
					duihuan: 0,
					shixiao:0
				},
				param: {
					page: 1,
					pagesize: 10,
				},
				list: [],
				status: "loadmore",
			}
		},
		onLoad() {
			let that = this;
			that.getList();
		},
		onShow() {
			let that = this;
			that.getInfo();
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
			getInfo() {
				let that = this;
				that.$api.user_get_my_energy().then(res => {
					if (res && res.code == 1) {
						that.info = res.data
					}
				})
			},
			getList() {
				let that = this;
				that.$api.user_get_energy_list(that.param).then(res => {
					console.log(res)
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
			toList(){
				uni.navigateTo({
					url:"/pagesA/pages/exchange/record"
				})
			},
			duihuan(){
				uni.navigateTo({
					url:"/pagesA/pages/exchange/list"
				})
			},
			onPageScroll(e) {
				if (parseInt(e.scrollTop) > 44) {
					this.bgColor = "#CCE1B5";
				} else {
					this.bgColor = "transparent";
				}
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/exchange/my.css');
</style>