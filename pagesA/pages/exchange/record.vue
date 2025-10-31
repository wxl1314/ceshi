<template>
	<view class="show_main_box">
		<u-navbar title="兑换记录" style="z-index: 3;" :bgColor="bgColor" @leftClick="leftClick">
		</u-navbar>
		<view class="show_header_main_box"></view>
		<view class="show_main_area_box">
			<image :src="this.$until.getIcon('pagesA/pages/exchange/record/tb01.png')" mode="widthFix"></image>
			<view class="show_main_list_box" v-for="(item,index) in list" :key="index" @click="toDetail(item)">
				<view class="show_main_item_box">
					<view class="show_item_header_box">
						<view class="show_item_order_num">
							兑换编号：{{item.order_num}}
						</view>
						<view class="show_item_order_status">
							{{item.status == 1?'已兑换':item.status == 2?'已核销':'已核销'}}
						</view>
					</view>
					<view class="show_goods_main_box">
						<image :src="item.goods_info.image" mode=""></image>
						<view class="show_goods_info_box">
							<view class="show_goods_info_top">
								<view class="show_goods_name_box">
									{{item.goods_info.name}}
								</view>
								<view class="show_goods_price_box">
									规格：{{item.norms_info.name}}
								</view>
							</view>
							<view class="show_goods_info_btm">
								消耗能量：<text>{{item.score}}</text>
							</view>
						</view>
					</view>
					<view class="show_order_time_box">
						<view class="show_order_time_left">
							兑换时间：{{item.createtime}}
						</view>
						<view class="show_order_time_left show_order_time_right" v-if="item.status == 2 && item.confirm_time">
							核销时间：{{item.confirm_time}}
						</view>
					</view>
				</view>
			</view>
			
			
		</view>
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
					pagesize: 10,
				},
				list:[],
				status: "loadmore",
				type:1
			}
		},
		onLoad(options) {
			if(options.type){
				this.type = options.type;
			}
			this.getList();
		},
		methods: {
			leftClick(){
				console.log("222")
				if(this.type == 1){
					uni.navigateBack({
						delta:1
					})
				}else{
					uni.switchTab({
						url:"/pages/index/index"
					})
				}
			},
			getList() {
				let that = this;
				that.$api.user_get_energy_order(that.param).then(res => {
					if (res && res.code == 1) {
						if (that.param.page == 1) {
							that.list = res.data.list.data;
						} else {
							that.list = that.list.concat(res.data.list.data);
						}
						if (res.data.list.data.length >= that.param.pagesize) {
							that.status = 'loadmore'
						} else {
							that.status = 'nomore'
						}
					}
				})
			},
			toDetail(item){
				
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
	@import url('/pagesA/static/exchange/record.css');
</style>