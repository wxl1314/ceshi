<template>
	<view class="show_main_box">
		<u-navbar title="预约" style="z-index: 33;" :bgColor="bgColor" :autoBack="true">
		</u-navbar>
		<view class="show_header_main_box"></view>
		<view class="show_main_area_box">
			<view class="show_top_main_box">
				<view class="show_area_swiper_box">
					<swiper class="show_main_swiper_box" :circular="true">
						<swiper-item class="show_swiper_item_box" v-for="(item,index) in list" :key="index" @click="toArticle(item)">
							<view class="swiper-item">
								<image class="show_swiper_icon_box" :src="item.image" mode="">
								</image>
							</view>
						</swiper-item>
					</swiper>
					<view class="show_swiper_content_box">
						{{list.length}}张展馆照片
					</view>
				</view>
				<view class="show_zhan_main_box">
					<view class="show_zhan_name_box">
						{{info.hall_name}}
					</view>
					<view class="show_zhan_intro_box">
						<view class="show_zhan_info_box">
							<view class="show_zhan_item_box">
								开放时间：{{info.hall_time}}
							</view>
							<view class="show_zhan_item_box">
								门诊电话：{{info.hall_mobile}}
							</view>
						</view>
						<image @click="makePhoto" :src="this.$until.getIcon('pagesA/pages/exchange/subscribe/index/tb02.png')" mode="">
						</image>
					</view>
				</view>
			</view>
			<view class="show_main_list_box">
				<view class="show_title_box">
					<view class="show_shu_box"></view>
					<view class="show_title_text">填写预约信息</view>
				</view>
				<image :src="this.$until.getIcon('pagesA/pages/exchange/subscribe/index/tb03.png')" mode=""></image>
				<view class="show_item_main_box">
					<picker @change="bindPickerChange" :value="index" :range="array">
						<view class="show_item_area_box">
							<view class="show_item_title_box">
								个人/团队
							</view>
							<view class="show_item_body_box">
								<input type="text" :disabled="true" :value="array[index]" placeholder="请选择预约类型" />
								<image :src="this.$until.getIcon('pagesA/pages/exchange/subscribe/index/tb04.png')"
									mode="">
								</image>
							</view>
						</view>
					</picker>
					<view class="show_item_area_box" @click="show = true">
						<view class="show_item_title_box">
							预约时间
						</view>
						<view class="show_item_body_box">
							<input type="text" :disabled="true" v-model="form.date" placeholder="请选择预约时间" />
							<image :src="this.$until.getIcon('pagesA/pages/exchange/subscribe/index/tb04.png')" mode="">
							</image>
						</view>
					</view>
					<view class="show_item_area_box">
						<view class="show_item_title_box">
							预约人数
						</view>
						<view class="show_item_body_box">
							<input type="number" v-model="form.number" placeholder="请输入预约人数" />
						</view>
					</view>
					<view class="show_item_area_box">
						<view class="show_item_title_box">
							预约人姓名
						</view>
						<view class="show_item_body_box">
							<input type="text" v-model="form.name" placeholder="请输入预约人姓名" />
						</view>
					</view>
					<view class="show_item_area_box">
						<view class="show_item_title_box">
							联系电话
						</view>
						<view class="show_item_body_box">
							<input type="number" v-model="form.mobile" maxlength="11" placeholder="请输入联系电话" />
						</view>
					</view>
					<view class="show_item_area_box">
						<view class="show_item_title_box">
							身份证号
						</view>
						<view class="show_item_body_box">
							<input type="text" v-model="form.idcard" maxlength="18" placeholder="请输入身份证号" />
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="show_main_btm_box">
			<view class="show_btm_left_box" @click="tolist">
				<image :src="this.$until.getIcon('pagesA/pages/exchange/subscribe/index/tb05.png')" mode=""></image>
				<view class="show_btm_left_text">
					预约记录
				</view>
			</view>
			<view class="show_btm_btn_box" @click="submit">
				提交预约
			</view>
		</view>
		<u-datetime-picker :show="show" :minDate="minDate" v-model="datetimeValue" mode="datetime" @confirm="confirm"
			@cancel="cancel"></u-datetime-picker>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bgColor: 'transparent',
				list: [],
				info: {},
				array: ["个人", "团队"],
				index: 0,
				minDate: this.getMinDate(),
				datetimeValue: Number(new Date()), // 默认当前时间
				show: false,
				form: {
					type: 1,
					date: "",
					number: "",
					name: "",
					mobile: "",
					idcard: "",
				}
			}
		},
		onLoad() {
			this.getInfo();
		},
		mounted() {
			// 初始化格式化显示
			this.formatDatetime(this.datetimeValue)
		},
		methods: {
			onPageScroll(e) {
				if (parseInt(e.scrollTop) > 44) {
					this.bgColor = "#E6F0F9";
				} else {
					this.bgColor = "transparent";
				}
			},
			formatDatetime(timestamp) {
				const date = new Date(timestamp)
				const year = date.getFullYear()
				const month = ('0' + (date.getMonth() + 1)).slice(-2)
				const day = ('0' + date.getDate()).slice(-2)
				const hours = ('0' + date.getHours()).slice(-2)
				const minutes = ('0' + date.getMinutes()).slice(-2)
				this.formattedDatetime = `${year}-${month}-${day} ${hours}:${minutes}`
			},
			formatTimestamp(timestamp) {
				const date = new Date(timestamp)
				const year = date.getFullYear()
				const month = ('0' + (date.getMonth() + 1)).slice(-2)
				const day = ('0' + date.getDate()).slice(-2)
				const hours = ('0' + date.getHours()).slice(-2)
				const minutes = ('0' + date.getMinutes()).slice(-2)
				this.form.date = `${year}-${month}-${day} ${hours}:${minutes}`
			},
			getInfo() {
				let that = this
				that.$api.index_get_visit_info().then(res => {
					if (res && res.code == 1) {
						that.info = res.data;
						that.list = res.data.adv;
					}
				})
			},
			toArticle(item) {
				let that = this;
				that.$api.index_check_article_info({
					id: item.value
				}).then(res => {
					if (res && res.code == 1) {
						if (res.data.status) {
							uni.navigateTo({
								url: "/pagesA/pages/article/detail?id=" + item.value
							})
						}
					}
				})
			},
			bindPickerChange(e) {
				console.log(e)
				let val = e.detail.value;
				this.form.type = parseInt(val) + 1;
				this.index = val;
			},
			confirm(e) {
				console.log(e)
				this.formatTimestamp(e.value)
				this.show = false
			},
			cancel() {
				this.show = false
			},
			getMinDate() {
				const today = new Date();
				const timestamp = today.getTime(); // 获取毫秒时间戳
				return timestamp;
			},
			submit() {
				let that = this
				if (!that.form.date) {
					that.$until.error("请选择预约时间");
					return false;
				} else if (!that.form.number) {
					that.$until.error("请输入预约人数");
					return false;
				} else if (!that.form.name) {
					that.$until.error("请输入预约人姓名");
					return false;
				} else if (!that.form.mobile) {
					that.$until.error("请输入联系电话");
					return false;
				} else if (!that.form.idcard) {
					that.$until.error("请输入身份证号");
					return false;
				}
				that.$api.visit_submit_visit_info(that.form).then(res => {
					if (res && res.code == 1) {
						that.$until.error(res.msg, function() {
							uni.navigateTo({
								url: "/pagesA/pages/subscribe/list"
							})
						})
					}
				})
			},
			tolist() {
				uni.navigateTo({
					url: "/pagesA/pages/subscribe/list"
				})
			},
			makePhoto(){
				uni.makePhoneCall({
					phoneNumber:this.info.hall_mobile
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/subscribe/index.css');
</style>