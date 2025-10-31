<template>
	<view class="show_main_box">
		<u-navbar title="能量兑换"  :bgColor="bgColor" :autoBack="true">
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
		<view class="show_main_area_box">
			<image :src="this.$until.getIcon('pagesA/pages/exchange/list/tb04.png')" mode="widthFix"></image>
			<view class="show_body_list_box" v-if="list.length > 0">
				<view class="show_main_list_box">
					<view class="show_main_item_box" v-for="(item,index) in list" :key="index" @click="toDetail(item)">
						<image :src="item.main_pic" mode=""></image>
						<view class="show_goods_name_box">
							{{item.name}}
						</view>
						<view class="show_goods_price_box">
							￥{{item.price}}
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_btm_left">
								<view class="show_goods_btm_num">
									{{item.score}}
								</view>
								<view class="show_goods_btm_text">
									能量
								</view>
							</view>
							<view class="show_goods_btm_btn">
								兑换
							</view>
						</view>
					</view>
				</view>
				<u-loadmore :status="status" />
			</view>
			<view class="show_body_list_box" style="margin-top: 140rpx;" v-else>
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
				list:[],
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
				that.$api.user_get_energy_goods(that.param).then(res => {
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
			toDetail(item){
				uni.navigateTo({
					url:"/pagesA/pages/exchange/goods?id="+item.id
				})
			},
			onPageScroll(e){
				if(parseInt(e.scrollTop) > 44){
					this.bgColor ="#99CB65";
				}else{
					this.bgColor ="transparent";
				}
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/exchange/list.css');
</style>