<template>
	<view class="show_main_box">
		<view class="show_area_main_box">
			<view class="show_item_box">
				<view class="show_item_title">
					订单编号
				</view>
				<view class="show_item_text">
					{{info.order_num}}
				</view>
			</view>
			<view class="show_item_box">
				<view class="show_item_title">
					下单时间
				</view>
				<view class="show_item_text">
					{{info.createtime}}
				</view>
			</view>
			<view class="show_item_box">
				<view class="show_item_title">
					商品金额
				</view>
				<view class="show_item_text">
					￥{{info.total}}
				</view>
			</view>
		</view>
		<view class="show_area_main_box">
			<view class="show_item_box">
				<view class="show_item_title">
					佣金
				</view>
				<view class="show_item_text active_item_text">
					+ ￥{{info.amount}}
				</view>
			</view>
			<view class="show_item_box">
				<view class="show_item_title">
					发生时间
				</view>
				<view class="show_item_text">
					{{info.cxtime}}
				</view>
			</view>
			<view class="show_item_box">
				<view class="show_item_title">
					佣金状态
				</view>
				<view class="show_item_text">
					{{info.status==1?'待到账':info.status==2?'已到账':"已退单"}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				param: {
					id: ""
				},
				info: {

				}
			}
		},
		onLoad(options) {
			if (options.id) {
				this.param.id = options.id;
				this.getInfo();
			}
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.user_get_commission_detail(that.param).then(res => {
					if (res && res.code == 1) {
						that.info = res.data;
					}
				})
			},
		}
	}
</script>

<style>
	@import url('/pagesA/static/my/details.css');
</style>