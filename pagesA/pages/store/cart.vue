<template>
	<view class="show_main_box">
		<view class="show_header_main_box" v-if="list.length > 0">
			<view class="show_header_left_box">
				购物车
			</view>
			<view class="show_header_right_box" @click="chooseBianJi">
				{{bianji?'取消':'编辑'}}
			</view>
		</view>
		<view class="show_page_back_box"></view>
		<view class="show_main_list_box" v-if="list.length>0">
			<view class="show_list_item_box" v-for="(item,index) in list" :key="index">
				<image :src="item.flag?xuan:wei" mode="" @click="chooseXuan(item,index)"></image>
				<view class="show_goods_info_box">
					<image :src="item.main_pic" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								{{item.name}}
							</view>
							<view class="show_goods_norms_text">
								规格：{{item.norms_name}}
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>{{item.price}}
							</view>
							<view class="show_goods_num_box">
								<image @click="editNum(1,index)" :src="jian" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" :value="item.num" />
								<image @click="editNum(2,index)" :src="jia" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			<!-- <view class="show_list_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb05.png')" mode=""></image>
				<view class="show_goods_info_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线家用便携式冲牙器正畸牙齿专用热销口腔水牙线..
							</view>
							<view class="show_goods_norms_text">
								规格：白色
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>129.00
							</view>
							<view class="show_goods_num_box">
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb03.png')" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" value="1" />
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb04.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="show_list_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb05.png')" mode=""></image>
				<view class="show_goods_info_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线家用便携式冲牙器正畸牙齿专用热销口腔水牙线..
							</view>
							<view class="show_goods_norms_text">
								规格：白色
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>129.00
							</view>
							<view class="show_goods_num_box">
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb03.png')" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" value="1" />
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb04.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="show_list_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb05.png')" mode=""></image>
				<view class="show_goods_info_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线家用便携式冲牙器正畸牙齿专用热销口腔水牙线..
							</view>
							<view class="show_goods_norms_text">
								规格：白色
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>129.00
							</view>
							<view class="show_goods_num_box">
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb03.png')" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" value="1" />
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb04.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="show_list_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb05.png')" mode=""></image>
				<view class="show_goods_info_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线家用便携式冲牙器正畸牙齿专用热销口腔水牙线..
							</view>
							<view class="show_goods_norms_text">
								规格：白色
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>129.00
							</view>
							<view class="show_goods_num_box">
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb03.png')" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" value="1" />
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb04.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="show_list_item_box">
				<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb05.png')" mode=""></image>
				<view class="show_goods_info_box">
					<image :src="this.$until.getIcon('pagesA/pages/store/detail/tb01.png')" mode=""></image>
					<view class="show_goods_body_box">
						<view class="show_goods_name_box">
							<view class="show_goods_name_text">
								bravbrav家用便携式冲牙器正畸牙齿专用热销口腔水牙线家用便携式冲牙器正畸牙齿专用热销口腔水牙线..
							</view>
							<view class="show_goods_norms_text">
								规格：白色
							</view>
						</view>
						<view class="show_goods_btm_box">
							<view class="show_goods_price_box">
								<text>￥</text>129.00
							</view>
							<view class="show_goods_num_box">
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb03.png')" mode=""></image>
								<input class="show_goods_text_box" :disabled="true" type="text" value="1" />
								<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb04.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view> -->
		</view>
		<view v-else class="show_empty_main_box">
			<image :src="this.$until.getIcon('pagesA/pages/store/cart/tb07.png')" mode="widthFix"></image>
			<view class="show_empty_text_box" @click="toIndex">
				马上抢购
			</view>
		</view>
		<view class="show_main_btm_box">
			<view class="show_btm_left_box" @click="chooseAll">
				<image :src="quanxuan?xuan:wei" mode=""></image>
				<view class="show_btm_left_text">
					全选
				</view>
			</view>
			<view class="show_btm_right_box" v-if="!bianji">
				<view class="show_btm_tishi_box">
					<text>合计：</text>¥{{amount}}
				</view>
				<view class="show_btm_btn_box" @click="submit">
					去结算({{num}})
				</view>
			</view>
			<view class="show_btm_right_box" v-else>
				<view class="show_btm_del_box" @click="del">
					删除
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
					page: 1,
					pagesize: 10
				},
				list: [],
				xuan: this.$until.getIcon('pagesA/pages/store/cart/tb05.png'),
				wei: this.$until.getIcon('pagesA/pages/store/cart/tb06.png'),
				jian: this.$until.getIcon('pagesA/pages/store/cart/tb03.png'),
				jia: this.$until.getIcon('pagesA/pages/store/cart/tb04.png'),
				quanxuan: false,
				amount: 0,
				num: 0,
				bianji: false,
			}
		},
		onShow() {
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
				that.$api.goods_get_cart_list(that.param).then(res => {
					if (res && res.code == 1) {
						let list = res.data.list;
						that.list = list;
						if (list.length > 0) {
							that.quanxuan = true;
						} else {
							that.quanxuan = false;
						}
						that.updateData();
					}
				})
			},
			chooseXuan(item, index) {
				let that = this;
				that.list[index].flag = !that.list[index].flag;
				let quanxuan = true;
				for (let i in that.list) {
					if (!that.list[i].flag) {
						quanxuan = false;
						break;
					}
				}
				that.quanxuan = quanxuan;
				that.updateData();
			},
			updateData() {
				let that = this;
				let amount = 0;
				let num = 0;
				for (let i in that.list) {
					if (that.list[i].flag) {
						amount = parseFloat(amount) + parseFloat(that.list[i].price) * parseFloat(that.list[i].num);
						num = parseInt(num) + parseInt(that.list[i].num)
					}
				}
				that.amount = amount.toFixed(2);
				that.num = num;
			},
			chooseAll() {
				let that = this;
				let flag = true;
				if (that.quanxuan) {
					flag = false;
				}
				for (let i in that.list) {
					that.list[i].flag = flag;
				}
				that.quanxuan = !that.quanxuan
				that.updateData();
			},
			chooseBianJi() {
				let that = this;
				let choose = false;
				that.bianji = !that.bianji;
			},
			toIndex(){
				uni.switchTab({
					url:"/pages/store/store"
				})
			},
			del() {
				let that = this;
				that.$until.modelShow("温馨提示", "确认执行此操作吗?", res => {
					let cartid = [];
					for (let i in that.list) {
						if (that.list[i].flag) {
							cartid.push(that.list[i].id);
						}
					}
					if (cartid.length == 0) {
						that.$until.error("请选择要删除的商品");
					} else {
						let id = cartid.join(",");
						that.$api.goods_del_cart_info({
							id: id
						}).then(res => {
							if (res && res.code == 1) {
								that.$until.error(res.msg, function() {
									that.getList();
									that.bianji = false;
								})
							}
						})
					}
				})
			},
			editNum(type, index) {
				let that = this;
				if (type == 1) {
					if (parseInt(that.list[index].num) == 1) {
						that.$until.modelShow("温馨提示", "确认删除该商品吗?", res => {
							that.$api.goods_update_cart_num({
								type: type,
								id: that.list[index].id
							}).then(res => {
								that.list.splice(index,1);
								that.updateData();
							})
						})
					} else {
						that.list[index].num = parseInt(that.list[index].num) - 1
						that.$api.goods_update_cart_num({
							type: type,
							id: that.list[index].id
						}).then(res => {
							
						})
					}
				} else {
					that.list[index].num = parseInt(that.list[index].num) + 1
					that.$api.goods_update_cart_num({
						type: type,
						id: that.list[index].id
					}).then(res => {})
				}
				that.updateData();
			},
			submit(){
				let that = this;
				let cartid = [];
				for (let i in that.list) {
					if (that.list[i].flag) {
						cartid.push(that.list[i].id);
					}
				}
				if(cartid.length > 0){
					let str = cartid.join(",");
					uni.navigateTo({
						url:"/pagesA/pages/store/confirm?cid="+str
					})
				}else{
					that.$until.error("请选择要结算的商品");
				}
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/store/cart.css');
</style>