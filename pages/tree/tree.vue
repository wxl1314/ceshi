<template>
	<view class="page">
		<view class="canvas" :style="{backgroundImage:'url('+this.$until.getIcon('pages/tree/detail-bg.jpg')+')'}">
			<!-- 云朵位移 -->
			<view class="cloud">
				<view class="fly-1"></view>
				<view class="fly-2"></view>
				<view class="fly-3"></view>
			</view>

			<!-- 树、水滴值 -->
			<view class="tree">
				<view v-for="(o, i) in rainArr" :key="i" :class="['rain rain-'+ stages]" @click="rainFun(i, o)">
					{{o}}<text>g</text>
				</view>
				<image :src="'../../static/img/tree-'+ stages +'.png'"
					:class="['tree-'+ stages, treemove ? 'move-'+ stages : '']" hover-class="none" @click="tree">
				</image>
			</view>

			<!-- 水壶、浇水动画 -->
			<view class="kettle">
				<view class="kettls" @click="water" hover-class="none"></view>
				<view class="flasks" v-show="watercss" :class="{'water': watercss}"></view>
				<view class="flasms" v-show="!watercss" @click="water" hover-class="none"></view>
				<view class="waters" v-show="waterdom"></view>
			</view>

			<!-- 用户信息、水滴值 -->
			<view class="sumup">
				<view class="user">
					<view class="cover">
						<image :src="info.avatar?info.avatar:moren" @click="zoom(info.avatar?info.avatar:moren)"
							hover-class="none"></image>
					</view>
					<view class="info">
						<view class="name">
							<text class="name" v-text="info.name"></text>
							<view :class="'sex-'+ info.sex"></view>
						</view>
						<view class="drop" hover-class="none">
							<text v-text="info.votes + ' 能量'"></text>
							<view class="icon">
								<text class="plus" :class="{'pluss': pluss}">+{{plussNum}}</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 树成长进度 -->
				<view class="speed">
					<view class="progress">
						<image class="speed-1" :src="'/static/img/speed-1'+ [1 == stages ? '-h' : ''] +'.png'">
						</image>
						<image class="speed-2" :src="'/static/img/speed-2'+ [2 == stages ? '-h' : ''] +'.png'">
						</image>
						<image class="speed-3" :src="'/static/img/speed-3'+ [3 == stages ? '-h' : ''] +'.png'">
						</image>
					</view>
				</view>
			</view>
		</view>
		<view class="show_main_body_box">
			<image :src="this.$until.getIcon('pages/tree/tb02.png')" mode="widthFix"></image>
			<view class="show_list_header_box">
				<view class="show_header_title_box">
					能量记录
				</view>
			</view>
			<view class="show_main_total_box">
				{{total}}
			</view>
		</view>
		<view class="show_main_list_box" v-if="list.length > 0">
			<scroll-view class="show_scroll_list_box" @scrolltolower="loadMore" :scroll-y="true">
				<view class="show_list_body_box">
					<view class="show_item_main_box" v-for="(item,index) in list" :key="index">
						<view class="show_item_top_box">
							<view class="show_item_title_box">
								浇水
							</view>
							<view class="show_item_text_box">
								+{{item.energy}}
							</view>
						</view>
						<view class="show_item_btm_box">
							时间：{{item.createtime}}
						</view>
					</view>
					<u-loadmore :status="status" />
				</view>
			</scroll-view>
		</view>
		<view class="show_main_list_box" style="margin-top: 140rpx;" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据" />
		</view>
		<!-- <view class="explain">
			<view>功能概述：</view>
			<view class="text">该插件样式主要是模仿蚂蚁森林，其中的数据都是可配的（完全可以自义定 或 从后端API获取），根据不同的数据(如用户信息、水滴值等)显示对应的动效。</view>
			<view>操作说明：</view>
			<view class="text">1、用水壶每浇水1次，水滴值向上+1。</view>
			<view class="text">2、点击树上面的雨滴，水滴值 + 收取到的雨滴值。</view>
			<view>成长说明：</view>
			<view class="text">1、树的成长过程分为小树、中树、大树3个阶段。</view>
			<view class="text">2、现默认值: 小树(水滴值在100以下)， 中树(水滴值在100 到 1000)， 大树(水滴值在1000以上)。</view>
			<view class="text">3、树苗会在水滴值变化时会展示对应的动效 和 树的动效、大小等。</view>
		</view> -->
		<u-tabbar :value="value6" @change="bindChangeTab" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
			activeColor="#00A2E9" inactiveColor="#666666">
			<u-tabbar-item text="首页" icon="/static/icon/tb1.png"></u-tabbar-item>
			<u-tabbar-item text="礼品" icon="/static/icon/tb5.png"></u-tabbar-item>
			<u-tabbar-item text="商城" icon="/static/icon/tb2.png"></u-tabbar-item>
			<u-tabbar-item text="打卡" icon="/static/icon/tb03.png"></u-tabbar-item>
			<u-tabbar-item text="我的" icon="/static/icon/tb4.png"></u-tabbar-item>
		</u-tabbar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value6: 3,
				info: {
					name: '', // 用户姓名
					sex: 1, // 用户姓别 1男， 2女
					votes: 0, // 水滴值 默认为8
					isJiao: true, //是否可以再浇水
					avatar: this.$until.getIcon('pages/my/tb02.png') //用户头像
				},
				rainArr: [], // 雨滴值 点击收取

				stages: 1, // 成长阶段 1(小树[默认])，中2(中树) ，大3(大树)
				during: 100, // 阶段阈值 1、小树[100以下](during > votes ) ，2、中树[100及以上 并且小于1000](during <= votes && oldest > votes)
				oldest: 1000, // 阶段阈值 3、大树[1000及以上](oldest <= votes )
				plussNum: 1, // 加值数量（默认1）

				pluss: false, // 水滴值+1动画开关
				movetree: true, // 树动画开关
				treemove: false, // 树大小动画类型开关
				wateroff: false, // 浇水动画开关
				watercss: false, // 水壶动画开关
				waterdom: false, // 水滴动画开关
				param: {
					page: 1,
					pagesize: 10,
				},
				list: [],
				status: "loadmore",
				total:0,//本年份总能量值
				moren: this.$until.getIcon('pages/my/tb02.png')
			};

		},
		onLoad() {
			uni.hideTabBar();
		},
		onShow() {
			let that = this;
			that.getInfo();
			that.param.page = 1;
			that.getList();
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.user_get_user_energy().then(res => {
					if (res && res.code == 1) {
						that.info = res.data.info;
						that.total = res.data.total;
						if (that.info.status) {
							that.wateroff = true;
						}
					}
				})
			},
			loadMore() {
				if (this.status == 'nomore') return;
				this.status = 'loading';
				this.param.page = ++this.param.page;
				setTimeout(() => {
					this.getList();
				}, 1500)
			},
			getList() {
				let that = this;
				that.$api.user_get_energy_list(that.param).then(res => {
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
			bindChangeTab(e) {
				let that = this;
				if (e == 0) {
					uni.switchTab({
						url: "/pages/index/index"
					})
				} else if (e == 1) {
					that.$api.goods_check_user_login().then(res => {
						if (res && res.code == 1) {
							uni.navigateTo({
								url: "/pagesA/pages/exchange/list"
							})
						}
					})
				} else if (e == 2) {
					uni.switchTab({
						url: "/pages/store/store"
					})
				} else if (e == 4) {
					uni.switchTab({
						url: "/pages/my/my"
					})
				}
			},
			// 设置树的大小，恢复动画
			setTree(time = 4000) {
				setTimeout(() => {
					this.plussNum = 1;
					this.pluss = false;
					this.wateroff = false;
					this.watercss = false;
					this.treemove = false;
					// 小树阶段
					if (this.during > this.info.vote) {
						this.stages = 1;
					};
					// 中树阶段
					if (this.during <= this.info.votes && this.oldest > this.info.votes) {
						this.stages = 2;
					};
					// 大树阶段
					if (this.oldest <= this.info.votes) {
						this.stages = 3;
					};
					this.param.page = 1;
					this.getInfo();
					this.getList();
				}, time);
			},

			// 点击用户头像放大
			zoom(o) {
				uni.previewImage({
					'urls': [o]
				});
			},

			// 收取雨滴的动画
			rainFun(i, o) {
				this.plussNum = o;
				this.info.votes = Number(this.info.votes) + (o - 0);
				this.pluss = true;
				this.treemove = true;
				setTimeout(() => {
					this.rainArr.splice(i, 1);
				}, 1000);
				this.setTree(2000);
			},

			// 点击树的动画
			tree() {
				if (this.movetree) {
					this.treemove = true;
					this.movetree = false;
					setTimeout(() => {
						this.movetree = true;
						this.treemove = false;
					}, 1000);
				};
			},

			// 水壶浇水动画
			water() {
				console.log(this.wateroff)
				if (this.wateroff) {
					this.watercss = true;
					this.wateroff = false;

					setTimeout(() => {
						this.waterdom = true;
					}, 1500);

					setTimeout(() => {
						this.info.votes++;
						this.pluss = true;
						this.treemove = true;
						this.movetree = false;
					}, 2000);

					setTimeout(() => {
						this.waterdom = false;
						this.movetree = true;
					}, 3500);

					this.setTree();
					this.info.isJiao = false;
					this.$api.user_add_user_energy().then(res => {})
					// this.wateroff = false;
				} else {
					this.$until.error("浇水次数已用完");
				}
			}
		}
	};
</script>

<style>
	@import url('/static/css/tree.css');
</style>