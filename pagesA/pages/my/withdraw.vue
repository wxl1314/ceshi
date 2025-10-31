<template>
	<view class="show_main_box">
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_main_item_box" v-for="(item,index) in list" :key="index">
				<view class="show_item_header_box">
					<view class="show_item_header_left">
						<image :src="item.type == 1?txIcon:xfIcon" mode=""></image>
						<view class="show_item_header_body">
							<view class="show_item_header_body_top">
								{{item.type == 1?'提现':"消费"}}
							</view>
							<view class="show_item_header_body_btm">
								剩余金额:{{item.after}}
							</view>
						</view>
					</view>
					<view class="show_item_header_right">
						<view class="show_item_header_amount">
							- ￥{{item.amount}}
						</view>
						<view class="show_item_header_status">
							<!-- 1提现待到账2提现成功3提现失败 -->
							{{item.type == 2?'已完成':item.status == "ACCEPTED"?'转账已受理':item.status == "PROCESSING"?'转账锁定资金中':item.status=="WAIT_USER_CONFIRM"?'待收款用户确认':item.status=="TRANSFERING"?"转账中":item.status=="SUCCESS"?"转账成功":item.status == "FAIL"?'转账失败':item.status=="CANCELING"?"转账撤销中":'撤销完成'}}
						</view>
					</view>
				</view>
				<view class="show_item_btm_box">
					<view class="show_item_date_box">
						{{item.type==1?'提现':'消费'}}：{{item.createtime}}
					</view>
					<view class="show_item_date_box" v-if="item.status == 'SUCCESS' && item.payment_time && item.type == 1">
						到账：{{item.payment_time}}
					</view>
					<view class="show_item_btn_box"
						v-else-if="item.status == 'WAIT_USER_CONFIRM' || item.status=='TRANSFERING'"
						@click="doWidthInfo(item,index)">
						确认收款
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box" style="margin-top: 200rpx;" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据" />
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
				},
				status: "loadmore",
				list: [],
				xfIcon: this.$until.getIcon('pagesA/pages/my/withdraw/tb02.png'),
				txIcon: this.$until.getIcon('pagesA/pages/my/withdraw/tb01.png')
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
				that.$api.user_get_usewithdrawal_list(that.param).then(res => {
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
			doWidthInfo(item, index) {
				let that = this;
				that.$api.user_get_usewithdrawal_info({
					id: item.id
				}).then(res => {
					if (res && res.code == 1) {
						if (res.data.status == 'WAIT_USER_CONFIRM' || res.data.status == 'TRANSFERING') {
							if (uni.canIUse('requestMerchantTransfer')) {
								uni.requestMerchantTransfer({
									mchId: res.data.mchId,
									appId: uni.getAccountInfoSync().miniProgram.appId,
									package: res.data.package_info,
									success: (res) => {
										// res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
										console.log('success:', res);
									},
									fail: (res) => {
										console.log('fail:', res);
									},
								});
							} else {
								wx.showModal({
									content: '你的微信版本过低，请更新至最新版本。',
									showCancel: false,
								});
							}
						} else {
							that.$api.user_update_usewithdrawal_info({
								id: item.id
							}).then(res => {
								if (res && res.code == 1) {
									that.list[index] = res.data.info;
									that.$forceUpdate();
								}
							})
						}
					}
				})

			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/my/withdraw.css');
</style>