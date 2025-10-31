<template>
	<view class="show_main_box">
		<view class="show_header_main_box"
			:style="{backgroundImage:'url('+this.$until.getIcon('pagesA/pages/my/commission/tb01.png')+')'}">
			<view class="show_header_top_box">
				<view class="show_header_top_left">
					<view class="show_header_top_left_title">
						当前佣金（元）
					</view>
					<view class="show_header_top_left_text">
						{{info.amount}}
					</view>
				</view>
				<view class="show_header_top_right">
					<view class="show_header_top_right_btn" @click="toWidthdraw(1)">
						提现
					</view>
					<view class="show_header_top_right_box" @click="toWidthdraw(2)">
						<view class="show_header_top_right_text">
							提现/消费记录
						</view>
						<image :src="this.$until.getIcon('pagesA/pages/my/commission/tb02.png')" mode=""></image>
					</view>
				</view>
			</view>
			<view class="show_header_btm_box">
				<view class="show_header_item_box">
					<view class="show_header_item_title">
						佣金总金额（元）
					</view>
					<view class="show_header_item_text">
						{{info.total}}
					</view>
				</view>
				<view class="show_header_item_box">
					<view class="show_header_item_title">
						冻结佣金（元）
					</view>
					<view class="show_header_item_text">
						{{info.freeze}}
					</view>
				</view>
			</view>
		</view>
		<view class="show_main_title_box">
			佣金记录
		</view>
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_main_item_box" v-for="(item,index) in list" :key="index" @click="toRebate(item)">
				<view class="show_item_line_box">
					<view class="show_item_left_box">
						<image :src="item.avatar?item.avatar:moren" mode=""></image>
						<view class="show_item_nick_box">
							{{item.nickname}}
						</view>
						（下单）
					</view>
					<view class="show_item_rebate_box" :class="item.status != 3?'active_item_text':''">
						{{item.status==1 || item.status == 2 ? '+￥'+item.amount :'￥'+item.amount}}
					</view>
				</view>
				<view class="show_item_line_box">
					<view class="show_item_time_box">
						发生时间：{{item.createtime}}
					</view>
					<view class="show_item_status_box">
						<view class="show_item_status_text" :class="item.status != 3?'active_item_text':''">
							{{item.status==1?'待到账':item.status==2?'已到账':"已退单"}}
						</view>
						<image :src="jianIcon" mode=""></image>
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box" style="margin-top: 160rpx;" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据" />
		</view>
		<u-popup :show="show" @close="show = false" :round="10">
			<view class="show_popup_main_box">
				<image @click="show = false" :src="this.$until.getIcon('pagesA/pages/my/commission/tb04.png')" mode="">
				</image>
				<view class="show_popup_title_box">
					提现
				</view>
				<view class="show_popup_amount_box">
					可提金额<text>{{info.amount}}</text>元
				</view>
				<input class="show_popup_write_box" v-model="form.amount" type="text" placeholder="请输入提现金额" />
				<view class="show_popup_btn_box" @click="submit">
					确认
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				info: {
					total: 0,
					freeze: 0,
					withdraw: 0,
					amount: 0,
				},
				list: [],
				status: "loadmore",
				param: {
					page: 1,
					pagesize: 10,
				},
				form: {
					amount: ""
				},
				jianIcon: this.$until.getIcon('pagesA/pages/my/commission/tb03.png'),
				moren: this.$until.getIcon('pages/my/tb02.png'),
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
				that.$api.user_get_commission_info().then(res => {
					if (res && res.code == 1) {
						that.info = res.data;
					}
				})
			},
			getList() {
				let that = this;
				that.$api.user_get_commission_list(that.param).then(res => {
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
			toWidthdraw(type) {
				let that = this;
				if (type == 1) {
					that.show = true;
				} else {
					uni.navigateTo({
						url: "/pagesA/pages/my/withdraw"
					})
				}

			},
			toRebate(item) {
				let that = this;
				uni.navigateTo({
					url: "/pagesA/pages/my/details?id=" + item.id
				})
			},
			submit() {
				let that = this;
				if (!that.form.amount) {
					this.$until.error("请输入提现金额");
					return false;
				}
				that.$api.user_submit_commission_info(that.form).then(res => {
					if (res && res.code == 1) {
						that.form.amount = "";
						that.show = false;
						that.$until.error(res.msg, function() {
							if (res.data.status) {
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
							}
						})
					}
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/my/commission.css');
</style>