<template>
	<view class="show_main_box">
		<view class="show_goods_list_box">
			<view class="show_main_list_box">
				<view class="show_main_body_box">
					<view class="show_item_main_box" v-for="(item,index) in info.cartlist" :key="index">
						<image :src="item.goods_info.image" mode=""></image>
						<view class="show_item_body_box">
							<view class="show_item_body_top">
								<view class="show_goods_name_box">
									{{item.goods_info.name}}
								</view>
								<view class="show_norms_name_box">
									规格：{{item.norms_info.name}}
								</view>
							</view>
							<view class="show_item_body_btm">
								<view class="show_item_num_box">
									x{{item.num}}
								</view>
								<view class="show_item_price_box">
									<text>￥</text>{{item.norms_info.price}}
								</view>

							</view>
						</view>
					</view>
					<view class="show_item_btm_box">
						<view class="show_item_time_box">
							小计
						</view>
						<view class="show_btn_body_box">
							<text>￥</text>{{info.total}}
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="show_area_list_box">
			<view class="show_area_item_box">
				<view class="show_area_title_box">
					订单编号
				</view>
				<view class="show_area_text_box">
					{{info.order_num}}
				</view>
			</view>
			<view class="show_area_item_box">
				<view class="show_area_title_box">
					下单时间
				</view>
				<view class="show_area_text_box">
					{{info.createtime}}
				</view>
			</view>
			<view class="show_area_item_box" v-if="info.cid > 0">
				<view class="show_area_title_box">
					优惠券
				</view>
				<view class="show_area_text_box">
					-{{info.c_dikou}}
				</view>
			</view>
			<view class="show_area_item_box">
				<view class="show_area_title_box">
					佣金支付
				</view>
				<view class="show_area_text_box">
					{{info.r_dikou}}
				</view>
			</view>
			<view class="show_area_item_box">
				<view class="show_area_title_box">
					微信支付
				</view>
				<view class="show_area_text_box">
					{{info.amount}}
				</view>
			</view>
			<view class="show_area_item_box">
				<view class="show_area_title_box">
					订单状态
				</view>
				<view class="show_area_text_box">
					{{info.status == 1?'待支付':info.status == 2?"已支付":info.status == 3?'已核销':info.status == 4?'已申请未审批':info.status == 5?'已退款':info.status == 6?"退款成功":info.status == 7?"退款失败":'已取消'}}
				</view>
			</view>
		</view>
		<view class="show_total_main_box">
			<view class="show_total_line_box">
				<view class="show_total_title_box">
					商品金额
				</view>
				<view class="show_total_text_box">
					￥{{info.total}}
				</view>
			</view>
			<view class="show_total_btm_box">
				实付款：<text>￥{{info.amount}}</text>
			</view>
		</view>
		<button v-if="info.status == 4" class="show_kefu_box" open-type="contact">
			<view class="show_kefu_btn">
				联系商家
			</view>
		</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				param:{
					oid:"",
				},
				info:{}
			}
		},
		onLoad(options) {
			let that=this;
			if(options.id){
				that.param.oid = options.id;
				that.getInfo();
			}
		},
		methods: {
			getInfo(){
				let that=this;
				that.$api.order_get_order_detail(that.param).then(res=>{
					if(res && res.code == 1){
						that.info = res.data.info;
					}
				})
			}
		}
	}
</script>

<style>
	@import url("/pagesA/static/order/detail.css");
</style>