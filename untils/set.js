import {
	myRequest
} from '@/untils/request.js' // 分享接口后台提供，用于获取appid，timestamp，nonceStr，signature
//var jweixin = require('../components/jweixin-module/index.js');
var Sets = {
	//其他页面调用的时候传分享的标题，地址链接，还可以传分享的图
	async get_jssdk(href) {
		// console.log(title, href, desc, '页面数据')
		let that = this;
		// var jweixin = that.$jweixin;
		// console.log(href)
		try {
			const res = await myRequest({
				//调用封装好的API请求函数
				url: 'hf/jssdk', //把接口传过去
				method: 'post',
				data: {
					url: href
				}
			});
			jweixin.config({
				debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
				appId: res.data.data.info.appId, // 必填，公众号的唯一标识
				timestamp: res.data.data.info.timestamp, // 必填，生成签名的时间戳
				nonceStr: res.data.data.info.nonceStr, // 必填，生成签名的随机串
				signature: res.data.data.info.signature, // 必填，签名
				jsApiList: ["hideMenuItems"] // 必填，需要使用的JS接口列表
			})
			jweixin.error(function(res) {
				// console.log(res, '错误')
			});
			// console.log('分享了', res.jssdk.signature);
			jweixin.ready(function() {
				jweixin.hideMenuItems({
					menuList: ["menuItem:copyUrl", "menuItem:share:appMessage",
						"menuItem:share:timeline", "menuItem:share:qq",
						"menuItem:share:weiboApp", "menuItem:favorite",
						"menuItem:share:facebook", "menuItem:share:QZone",
						"menuItem:editTag", "menuItem:delete", "menuItem:originPage",
						"menuItem:readMode", "menuItem:openWithQQBrowser",
						"menuItem:openWithSafari", "menuItem:share:email",
						"menuItem:share:brand","menuItem:exposeArticle"
					]
				})
			});
			// 保存数据
		} catch (err) {
			uni.showToast({
				title: err,
				icon: 'none'
			})
			// console.log('get_jssdk', err)
		}
	}

}
//抛出
export {
	Sets
}
