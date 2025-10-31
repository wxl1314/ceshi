<template>
	<view class="show_main_box">
		<view class="show_title_box">
			{{info.title}}
		</view>
		<view class="show_time_box">
			{{info.createtime}}
		</view>
		<view class="show_video_box" v-if="info.video">
			<video class="show_video_body_box" controls :src="info.video"></video>
		</view>
		<view class="show_intro_box">
			<rich-text :nodes="content"></rich-text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content: "",
				param: {
					id: ""
				},
				info: {}
			}
		},
		onLoad(options) {
			if (options.id) {
				this.param.id = options.id
				this.getInfo();
			}
		},
		methods: {
			getInfo() {
				let that = this;
				that.$api.index_get_article_info(that.param).then(res => {
					if (res && res.code == 1) {
						that.info = res.data.info
						that.content = that.formatHtml(res.data.info.content);
					}
				})
			},
			formatHtml(html) {
				// 使用正则给所有img标签添加样式
				return html.replace(/<img[^>]*>/gi, match => {
					return match.replace(/<img/, '<img style="width:100%;height:auto;display:block;"')
				})
			}
		}
	}
</script>

<style>
	@import url('/pagesA/static/article/detail.css');
</style>