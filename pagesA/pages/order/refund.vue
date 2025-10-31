<template>
	<view class="show_main_box">
		<view class="show_header_box">
			退款商品
		</view>
		<view class="show_goods_main_box">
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
						<view class="show_item_price_box">
							<text>￥</text>{{item.norms_info.price}}
						</view>
						<view class="show_item_num_box">
							x{{item.num}}
						</view>
					</view>
				</view>
			</view>
			<!-- 	<view class="show_item_main_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
				<view class="show_item_body_box">
					<view class="show_item_body_top">
						<view class="show_goods_name_box">
							U型美牙仪冷光凝胶超声波震动口含牙刷带座美牙仪器型美牙仪冷光凝胶超声波震动口含牙刷带座美牙仪器
						</view>
						<view class="show_norms_name_box">
							规格：粉色
						</view>
					</view>
					<view class="show_item_body_btm">
						<view class="show_item_price_box">
							<text>￥</text>128.00
						</view>
						<view class="show_item_num_box">
							x1
						</view>
					</view>
				</view>
			</view> -->
		</view>
		<view class="show_main_list_box">
			<view class="show_main_item_box" @click="chooseBecause">
				<view class="show_item_title_box">
					退款原因
				</view>
				<view class="show_item_area_box">
					<input type="text" v-model="param.because" :disabled="true" placeholder="请选择" />
					<image :src="this.$until.getIcon('pagesA/pages/store/refund/tb01.png')" mode=""></image>
				</view>
			</view>
			<view class="show_main_item_box">
				<view class="show_item_title_box">
					退款金额
				</view>
				<view class="show_item_text_box">
					￥{{info.amount}}
				</view>
			</view>
			<view class="show_main_btm_box">
				<view class="show_main_btm_title">
					上传凭证
				</view>
				<view class="show_main_icon_box">
					<view class="show_item_icon_box" @click="chooseImg">
						<image class="show_item_img_box"
							:src="this.$until.getIcon('pagesA/pages/store/refund/tb03.png')" mode=""></image>
					</view>
					<view class="show_item_icon_box" v-for="(item,index) in param.voucher" :key="index">
						<image class="show_item_img_box" :src="item" mode=""></image>
						<image class="show_item_close_box" :src="closeIcon" @click="doclose(index)" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<view class="show_area_btm_box">
			<view class="show_area_btn_box" @click="submit">
				提交
			</view>
		</view>
		<u-popup :show="show" @close="show = false" :round="10">
			<view class="show_main_popup_box">
				<view class="show_popup_title_box">
					退款原因
				</view>
				<image class="show_popup_close_box" @click="show = false"
					:src="this.$until.getIcon('pagesA/pages/store/refund/tb04.png')" mode=""></image>
				<view class="show_popup_main_box">
					<view class="show_popup_item_box" v-for="(item,index) in because" :key="index"
						@click="choose(index)">
						<view class="show_popup_item_title">
							{{item.name}}
						</view>
						<image :src="item.flag?xuan:wei" mode=""></image>
					</view>
				</view>
				<view class="show_popup_btn_box" @click="confirm">
					确认
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import conf from '@/untils/config.js';
	const uploadPath = conf.apiUrl;
	export default {
		data() {
			return {
				show: false,
				param: {
					oid: "",
					because: "",
					voucher: []
				},
				info: {},
				because: [{
					name: "描述与商品不符",
					flag: false
				}, {
					name: "不想要了",
					flag: false
				}, {
					name: "地址填错",
					flag: false
				}, {
					name: "多拍，错拍",
					flag: false
				}, {
					name: "未发货",
					flag: false
				}],
				closeIcon: this.$until.getIcon('pagesA/pages/store/refund/tb02.png'),
				xuan: this.$until.getIcon('pagesA/pages/store/refund/tb05.png'),
				wei: this.$until.getIcon('pagesA/pages/store/refund/tb06.png')
			}
		},
		onLoad(options) {
			let that = this;
			if (options.id) {
				that.param.oid = options.id;
				that.getInfo();
			}
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.order_get_order_detail(that.param).then(res => {
					if (res && res.code == 1) {
						that.info = res.data.info;
					}
				})
			},
			chooseImg() {
				let that = this;
				uni.chooseImage({
					count: 9, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					success: function(res) {
						let tempFilePaths = res.tempFilePaths
						for (let i in tempFilePaths) {
							uni.uploadFile({
								url: uploadPath + 'common/upload',
								filePath: tempFilePaths[i],
								name: 'file',
								success: uploadFileRes => {
									let newData = JSON.parse(uploadFileRes.data);
									let url = newData.data.fullurl;
									that.param.voucher.push(url);
								}
							});
						}
					}
				})
			},
			doclose(index) {
				let that = this;
				that.param.voucher.splice(index, 1);
			},
			chooseBecause() {
				let that = this;
				that.show = true;
			},
			choose(index) {
				let that = this;
				for (let i in that.because) {
					if (i == index) {
						that.because[i].flag = true
					} else {
						that.because[i].flag = false
					}
				}
			},
			confirm() {
				let that = this;
				let flag = false;
				for (let i in that.because) {
					if (that.because[i].flag) {
						flag = true
						that.param.because = that.because[i].name
						break;
					}
				}
				if (flag) {
					that.show = false;
				} else {
					that.$until.error("请选择退款原因");
				}
			},
			submit(){
				let that = this;
				if(!that.param.because){
					that.$until.error("请选择退款原因");
					return false;
				}else if(that.param.voucher.length == 0){
					that.$until.error("请上传凭证");
					return false;
				}
				that.$api.order_update_order_refund(that.param).then(res=>{
					if(res && res.code == 1){
						that.$until.error(res.msg,function(){
							uni.reLaunch({
								url:"/pagesA/pages/order/list?status=4"
							})
						})
					}
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/order/refund.css');
</style>