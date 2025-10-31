<template>
	<view class="show_main_box">
		<view class="show_tab_main_box">
			<view class="show_tab_item_box" v-for="(item,index) in tabList" :key="index"
				@click="editTabIndex(index,item)">
				<view class="show_tab_item_text" :class="item.flag?'active_tab_item_text':''">
					{{item.name}}
				</view>
				<view v-if="item.flag" class="show_tab_item_shu"></view>
			</view>
		</view>
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_main_body_box" v-for="(item,index) in list" :key="index">
				<view class="show_main_item_box">
					<view class="show_main_header_box">
						<view class="show_main_order_box">
							订单编号：{{item.order_num}}
						</view>
						<view class="show_main_status_box">
							{{item.status == 1?'待支付':item.status == 2?"已支付":item.status == 3?'已核销':item.status == 4?'已申请未审批':item.status == 5?'已退款':item.status == 6?"退款成功":item.status == 7?"退款失败":'已取消'}}
							<!-- 1待支付2已支付3已核销4申请退款5退款中6退款成功7退款失败8已取消 -->
						</view>
					</view>
					<view class="show_item_main_box" v-for="(its,idx) in item.cartlist" :key="idx"
						@click="orderDetail(item)">
						<image :src="its.goods_info.image" mode=""></image>
						<view class="show_item_body_box">
							<view class="show_item_body_top">
								<view class="show_goods_name_box">
									{{its.goods_info.name}}
								</view>
								<view class="show_norms_name_box">
									规格：{{its.norms_info.name}}
								</view>
							</view>
							<view class="show_item_body_btm">
								<view class="show_item_price_box">
									<text>￥</text>{{its.norms_info.price}}
								</view>
								<view class="show_item_num_box">
									x{{its.num}}
								</view>
							</view>
						</view>
					</view>
					<view class="show_item_btm_box">
						<view class="show_item_time_box">
							下单时间：{{item.createtime}}
						</view>
						<view class="show_btn_body_box">
							<view class="show_btn_text_box">
								共{{item.num}}件
							</view>
							<view class="show_btn_main_box">
								<view class="show_btn_item_box" v-if="item.status == 1" @click="cancle(item,index)">
									取消订单
								</view>
								<view class="show_btn_item_box" v-if="item.status == 3 || item.status == 6" @click="del(item,index)">
									删除订单
								</view>
								<view class="show_btn_item_box active_btn_item_box" v-if="item.status == 1"
									@click="pay(item)">
									立即支付
								</view>
								<view class="show_btn_item_box" v-if="item.status == 2" @click="refund(item,index)">
									退单
								</view>
								<view class="show_btn_item_box" v-if="item.status == 4"
									@click="cancleRefund(item,index)">
									取消退单
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box show_main_empty_box" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据" />
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tabList: [{
					name: "全部",
					flag: true,
					status: ""
				}, {
					name: "未付款",
					flag: false,
					status: 1
				}, {
					name: "已付款",
					flag: false,
					status: 2
				}, {
					name: "已完成",
					flag: false,
					status: 3
				}, {
					name: "售后",
					flag: false,
					status: 4
				}],
				param: {
					page: 1,
					pagesize: 4,
					status: ""
				},
				list: [],
				status: "loadmore",
			}
		},
		onLoad(options) {
			let that = this;
			if (options.status) {
				that.param.status = options.status;
				for (let i in that.tabList) {
					if (parseInt(options.status) == parseInt(that.tabList[i].status)) {
						that.tabList[i].flag = true
					} else {
						that.tabList[i].flag = false
					}
				}
			}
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
				that.$api.order_get_order_list(that.param).then(res => {
					if (res && res.code == 1) {
						let list = res.data.list.data;
						if (that.param.page == 1) {
							that.list = list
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
			editTabIndex(index, item) {
				let that = this;
				that.param.status = item.status;
				for (let i in that.tabList) {
					if (i == index) {
						that.tabList[i].flag = true
					} else {
						that.tabList[i].flag = false
					}
				}
				that.param.page = 1;
				that.getList();
			},
			cancle(item, index) {
				let that = this;
				that.$until.modelShow("温馨提示", "确认要执行该操作吗?", res => {
					that.$api.order_update_cancle_order({
						oid: item.id,
						type: 1, //取消订单
					}).then(res => {
						if (res && res.code == 1) {
							that.$until.error(res.msg, res => {
								that.list.splice(index,1);
							})

						}
					})
				})
			},
			del(item, index){
				let that = this;
				that.$until.modelShow("温馨提示", "删除后不可恢复，确认要执行该操作吗?", res => {
					that.$api.order_update_cancle_order({
						oid: item.id,
						type: 3, //删除订单
					}).then(res => {
						if (res && res.code == 1) {
							that.$until.error(res.msg, res => {
								that.list.splice(index,1);
							})
				
						}
					})
				})
			},
			refund(item) {
				let that = this;
				uni.navigateTo({
					url: "/pagesA/pages/order/refund?id=" + item.id
				})
			},
			cancleRefund(item,index) {
				let that = this;
				that.$api.order_update_cancle_order({
					oid: item.id,
					type: 2 //取消退款
				}).then(res => {
					if (res && res.code == 1) {
						that.$until.error(res.msg, res => {
							that.param.status = 2;
							that.param.page = 1;
							that.getList();
						})
					}
				})
			},
			pay(item) {
				let that = this;
				uni.navigateTo({
					url: "/pagesA/pages/store/confirm?cid=" + item.cart_id + "&oid=" + item.id
				})
			},
			orderDetail(item) {
				if (item.status == 1) {
					uni.navigateTo({
						url: "/pagesA/pages/store/confirm?cid=" + item.cart_id + "&oid=" + item.id
					})
				} else {
					uni.navigateTo({
						url: "/pagesA/pages/order/detail?id=" + item.id
					})
				}

			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/order/list.css');
</style>