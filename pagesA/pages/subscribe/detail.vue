<template>
	<view class="show_main_box">
		<rich-text class="show_intro_box" :nodes="content"></rich-text>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				param:{
					id:""
				},
				content:""
			}
		},
		onLoad(options) {
			if(options.id){
				this.param.id = options.id;
				this.getInfo();
			}
		},
		methods: {
			getInfo(){
				let that=this;
				that.$api.visit_get_visit_info(that.param).then(res=>{
					if(res && res.code == 1){
						that.content = that.UnchangeContent(res.data.info.content);
					}
				})
			},
			UnchangeContent(str) {
				return str ? str.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/quot;/g, '"').replace(/<img/g,
					'<img style="max-width: 100%;"') : ''
			},
		}
	}
</script>

<style>
@import url('/pagesA/static/subscribe/detail.css');
</style>
