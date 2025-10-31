<template>
	<view class="show_main_box">
		<view class="show_main_list_box" v-if="list.length > 0">
			<view class="show_item_box" v-for="(item,index) in list" :key="index">
				<view class="show_item_left_box">
					<view class="show_item_title_box">
						口腔健康报告pdf文件
					</view>
					<view class="show_item_text_box">
						上传时间：{{item.createtime}}
					</view>
				</view>
				<view class="show_item_right_box" @click="downLoad(item)">
					<image :src="icon" mode=""></image>
					<view class="show_item_right_text">
						点击下载
					</view>
				</view>
			</view>
			<u-loadmore :status="status" />
		</view>
		<view class="show_main_list_box" style="margin-top: 200rpx;" v-else>
			<u-empty :icon="this.$until.getIcon('pages/empty.jpg')" mode="list" text="暂无数据"/>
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
				icon: this.$until.getIcon('pagesA/pages/report/index/tb01.png')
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
				that.$api.report_get_report_list(that.param).then(res => {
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
			downLoad(item) {
				let that = this;
				that.checkAuth(item.url);
			},
			// 检查权限
			checkAuth(url) {
				let that=this;
				uni.getSetting({
					success: (res) => {
						console.log(res)
						if (!res.authSetting['scope.writePhotosAlbum']) {
							uni.authorize({
								scope: 'scope.writePhotosAlbum',
								success: () => {
									that.downloadPdf(url);
								},
								fail: () => {
									uni.showModal({
										title: '提示',
										content: '需要文件存储权限才能保存PDF',
										confirmText: '去设置',
										success: (res) => {
											if (res.confirm) {
												uni.openSetting();
											}
										}
									});
								}
							});
						} else {
							that.downloadPdf(url);
						}
					}
				});
			},

			// 下载PDF
			downloadPdf(pdfUrl) {
				uni.showLoading({
					title: '下载中...'
				});
				uni.downloadFile({
					url: pdfUrl,
					success: (res) => {
						if (res.statusCode === 200) {
							this.previewOrSave(res.tempFilePath);
						} else {
							this.$until.error("下载失败");
						}
					},
					fail: (err) => {
						this.$until.error("下载失败");
						console.error(err);
					},
					complete: () => {
						uni.hideLoading();
					}
				});
			},

			// 提供预览或保存选项
			previewOrSave(tempFilePath) {
				uni.showActionSheet({
					itemList: ['预览PDF', '保存到本地'],
					success: (res) => {
						if (res.tapIndex === 0) {
							this.previewPdf(tempFilePath);
						} else if (res.tapIndex === 1) {
							this.saveFile(tempFilePath);
						}
					},
					fail: (res) => {
						console.log(res.errMsg);
					}
				});
			},

			// 预览PDF
			previewPdf(filePath) {
				uni.openDocument({
					filePath: filePath,
					fileType: 'pdf',
					success: (res) => {
						console.log('打开文档成功');
					},
					fail: (err) => {
						this.$until.error("预览失败");
						console.error(err);
					}
				});
			},

			// 保存文件
			saveFile(tempFilePath) {
				uni.saveFile({
					tempFilePath: tempFilePath,
					success: (res) => {
						this.$until.error("保存成功");
						// 保存成功后自动预览
						// this.previewPdf(res.savedFilePath);
					},
					fail: (err) => {
						this.$until.error("保存失败");
						console.error(err);
					}
				});
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/report/index.css');
</style>