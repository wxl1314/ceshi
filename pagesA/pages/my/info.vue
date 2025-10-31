<template>
	<view class="show_main_box">
		<view class="show_main_list_box">
			<view class="show_main_item_box">
				<view class="show_item_title_box">
					头像
				</view>
				<button class="show_item_body_box" open-type="chooseAvatar" @chooseavatar="chooseavatar">
					<image class="show_header_pic" :src="form.avatar?form.avatar: moren" mode=""></image>
					<image class="show_jian_pic" :src="this.$until.getIcon('pagesA/pages/exchange/my/tb01.png')"
						mode=""></image>
				</button>
			</view>
			<view class="show_main_item_box">
				<view class="show_item_title_box">
					昵称
				</view>
				<view class="show_item_body_box">
					<input type="nickname" v-model="form.nickname" placeholder="请输入微信昵称" />
				</view>
			</view>
			<view class="show_main_item_box">
				<view class="show_item_title_box">
					手机号
				</view>
				<view class="show_item_body_box">
					<input type="text" v-model="form.mobile" :disabled="true" placeholder="请输入手机号" />
				</view>
			</view>
			<view class="show_main_item_box">
				<view class="show_item_title_box">
					真实姓名
				</view>
				<view class="show_item_body_box">
					<input type="text" v-model="form.name" placeholder="请输入真实姓名" />
				</view>
			</view>
			<picker :range="array" @change="bindPickerChange" :value="index">
				<view class="show_main_item_box">
					<view class="show_item_title_box">
						性别
					</view>
					<view class="show_item_body_box">
						<input type="text" :value="form.gender==1?'男':'女'" :disabled="true" placeholder="请选择性别" />
						<image class="show_jian_pic" :src="this.$until.getIcon('pagesA/pages/exchange/my/tb01.png')"
							mode=""></image>
					</view>
				</view>
			</picker>
			<picker mode="date" :value="date" :end="endDate" @change="bindDateChange">
				<view class="show_main_item_box">
					<view class="show_item_title_box">
						出生日期
					</view>
					<view class="show_item_body_box">
						<input type="text" :value="form.brith" :disabled="true" placeholder="请选择出生日期" />
						<image class="show_jian_pic" :src="this.$until.getIcon('pagesA/pages/exchange/my/tb01.png')"
							mode=""></image>
					</view>
				</view>
			</picker>
		</view>
		<view class="show_btn_box" @click="submit">
			确认设置
		</view>
	</view>
</template>

<script>
	import conf from '@/untils/config.js';
	const uploadPath = conf.apiUrl;
	export default {
		data() {
			return {
				form: {
					avatar: "",
					nickname: "",
					mobile: "",
					name: "",
					brith: "",
					gender: 1
				},
				array: ["男", "女"],
				index: 0,
				moren: this.$until.getIcon('pages/my/tb02.png'),
				date: "2025-06-29",
				endDate: ""
			}
		},
		onLoad() {
			this.getInfo();
			this.getYesterdayDate();
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.user_get_user_info().then(res => {
					if (res && res.code == 1) {
						that.form = {
							avatar: res.data.info.avatar,
							nickname: res.data.info.nickname,
							mobile: res.data.info.mobile,
							name: res.data.info.name,
							brith: res.data.info.brith,
							gender: res.data.info.gender
						}
						if (res.data.info.brith) {
							that.date = res.data.info.brith;
						} else {
							that.getDate20YearsAgo();
						}
					}
				})
			},
			getDate20YearsAgo() {
				let currentDate = new Date();
				// 获取20年前的日期
				currentDate.setFullYear(currentDate.getFullYear() - 20);
				// 格式化为年月日
				const year = currentDate.getFullYear();
				const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要+1
				const day = String(currentDate.getDate()).padStart(2, '0');
				
				const date20YearsAgo = `${year}-${month}-${day}`;
				// console.log(date20YearsAgo)
				this.date = date20YearsAgo;
			},
			// 获取昨天的日期
			getYesterdayDate() {
			  const today = new Date();
			  const yesterday = new Date(today);
			  yesterday.setDate(yesterday.getDate() - 1);
			  
			  const year = yesterday.getFullYear();
			  const month = String(yesterday.getMonth() + 1).padStart(2, '0');
			  const day = String(yesterday.getDate()).padStart(2, '0');
			  
			  this.endDate = `${year}-${month}-${day}`;
			},
			bindDateChange(e) {
				this.form.brith = e.detail.value;
				// console.log(e)
			},
			bindPickerChange(e) {
				this.form.gender = parseInt(e.detail.value) + 1;
			},
			chooseavatar(e) {
				let that = this;
				uni.uploadFile({
					url: uploadPath + 'common/upload',
					filePath: e.detail.avatarUrl,
					name: 'file',
					success: uploadFileRes => {
						let newData = JSON.parse(uploadFileRes.data);
						let url = newData.data.fullurl;
						that.form.avatar = url;
					}
				});
			},
			submit(){
				let that = this;
				that.$api.user_update_user_info(that.form).then(res=>{
					if(res && res.code == 1){
						that.$until.error(res.msg,function(){
							uni.navigateBack({
								delta:1
							})
						})
					}
				})
			},
		}
	}
</script>

<style>
	@import url('/pagesA/static/my/info.css');
</style>