<template>
	<view class="show_main_box">
		<view class="show_name_main_box">
			<view class="show_name_title_box">
				姓名<text>*</text>
			</view>
			<input class="show_name_content_box" v-model="form.name" maxlength="10" type="text" placeholder="点此输入姓名" />
		</view>
		<view class="show_name_main_box">
			<view class="show_name_title_box">
				性别<text>*</text>
			</view>
			<view class="show_gender_main_box">
				<view class="show_gender_item_box" @click="editGender(1)">
					<image :src="form.gender==1?xuanzhong: weixuan" mode=""></image>
					<view class="show_gender_title_box">
						男
					</view>
				</view>
				<view class="show_gender_item_box" @click="editGender(2)">
					<image :src="form.gender==2?xuanzhong: weixuan" mode=""></image>
					<view class="show_gender_title_box">
						女
					</view>
				</view>
			</view>
		</view>
		<view class="show_name_main_box">
			<view class="show_name_title_box">
				出生日期<text>*</text>
			</view>
			<view class="show_birth_main_box">
				<input :disabled="true" v-model="form.birth" class="show_name_content_box" type="text" @click="open"
					placeholder="请选择出生日期" />
			</view>
			<u-datetime-picker :show="show" :minDate="minDate" :maxDate="maxDate" v-model="form.birthtime"
				@close="show = false" @cancel="cancel" @confirm="confirm" mode="date"></u-datetime-picker>
			<!-- <input class="show_name_content_box" type="text" placeholder="点此输入姓名" /> -->
		</view>
		<view class="show_name_main_box">
			<view class="show_name_title_box">
				手机号<text>*</text>
			</view>
			<input class="show_name_content_box" v-model="form.phone" maxlength="11" type="number"
				placeholder="请输入联系电话" />
		</view>
		<view class="show_main_btm_box">
			<view class="show_item_btm_box" @click="submit">
				确认
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				value1: Number(new Date()),
				form: {
					pid: "",
					name: "",
					gender: 1,
					birth: "",
					phone: "",
					birthtime: ""
				},
				minDate: this.getMinDate(),
				maxDate: this.getMaxDate(),
				weixuan: this.$until.getIcon('pagesA/pages/activity/write/tb01.png'),
				xuanzhong: this.$until.getIcon('pagesA/pages/activity/write/tb02.png')
			}
		},
		onLoad(options) {
			let that = this;
			if (options.pid) {
				that.form.pid = options.pid;
				const date = new Date(`1995-01-01`); // 创建Date对象
				const timestamp = date.getTime(); // 获取毫秒时间戳
				console.log(timestamp)
				that.form.birthtime = timestamp;
			}
		},
		methods: {
			open() {
				this.show = true
			},
			confirm(e) {
				console.log(e)
				this.formatTimestamp(e.value)
				this.show = false
			},
			cancel() {
				this.show = false
			},
			editGender(type) {
				this.form.gender = type;
			},
			formatTimestamp(timestamp) {
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = ('0' + (date.getMonth() + 1)).slice(-2); // 月份是从0开始的，所以+1
				const day = ('0' + date.getDate()).slice(-2);
				this.form.birth = `${year}-${month}-${day}`;
			},
			submit() {
				let that = this;
				if (!that.form.name) {
					this.$until.error("请填写姓名");
					return false;
				} else if (!that.form.birth) {
					this.$until.error("请选择出生日期");
					return false;
				} else if (!that.form.phone) {
					this.$until.error("请输入联系电话");
					return false;
				} else if (that.form.phone.length != 11) {
					this.$until.error("请输入11位的手机号");
					return false;
				}
				that.$api.activity_submit_activity_signup(that.form).then(res => {
					if (res && res.code == 1) {
						that.$until.error(res.msg, function() {
							uni.reLaunch({
								url: "/pagesA/pages/activity/index"
							})
						})
					}
				})
			},
			getMaxDate() {
				const today = new Date();
				const year = today.getFullYear();
				const month = today.getMonth() + 1; // 月份从0开始，所以+1
				const day = today.getDate();
				const date = new Date(
				`${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`); // 创建Date对象
				const timestamp = date.getTime(); // 获取毫秒时间戳
				return timestamp;
				// 格式化成YYYY-MM-DD，注意补零
				// console.log(`${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`)
				// return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
			},

			getMinDate() {
				const today = new Date();
				const year = today.getFullYear() - 120;
				const date = new Date(`${year}-01-01`); // 创建Date对象
				const timestamp = date.getTime(); // 获取毫秒时间戳
				return timestamp;
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/activity/write.css');
</style>