import {
	myRequest
} from '@/untils/request.js' // 分享接口后台提供，用于获取appid，timestamp，nonceStr，signature
//var jweixin = require('../components/jweixin-module/index.js');
var Scans = {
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
			// console.log('get_jssdk', res);
			// return false;
			jweixin.config({
				debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
				appId: res.data.data.info.appId, // 必填，公众号的唯一标识
				timestamp: res.data.data.info.timestamp, // 必填，生成签名的时间戳
				nonceStr: res.data.data.info.nonceStr, // 必填，生成签名的随机串
				signature: res.data.data.info.signature, // 必填，签名
				jsApiList: ["scanQRCode"] // 必填，需要使用的JS接口列表
			})
			jweixin.error(function(res) {
				// console.log(res, '错误')
			});
			// console.log('分享了', res.jssdk.signature);
			jweixin.ready(function() {
				jweixin.scanQRCode({
					desc: 'scanQRCode desc',
					needResult: 0, // 默认为0，扫描结果由微信处理，1则直接返回扫描结果，
					scanType: ["qrCode", "barCode"], // 可以指定扫二维码还是一维码，默认二者都有
					success: function(res) {
						// console.log("调用扫描成功", res);
						//var result = res.resultStr; // 当needResult 为 1 时，扫码返回的结果
						// $("#codeValue").val(result); //显示结果
						//alert("扫码结果为：" + result);
					},
					error: function(res) {
						// console.log(res)
					},
				})
				//分享给朋友
				// jweixin.onMenuShareAppMessage({
				// 	title: title, // 分享标题
				// 	link: shareUrl, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				// 	desc: desc,
				// 	imgUrl: imgUrl, // 分享图标
				// 	success: function() {
				// 		// 用户点击了分享后执行的回调函数
				// 		console.log('设置分享给朋友成功')
				// 	},
				// 	cancel: function(res) {
				// 		console.log('取消分享')
				// 	}
				// });
				// jweixin.updateAppMessageShareData({
				// 	title: title, // 分享标题
				// 	link: shareUrl, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				// 	desc: desc,
				// 	imgUrl: imgUrl, // 分享图标
				// 	success: function() {
				// 		console.log('设置分享给朋友成功')
				// 	},
				// 	cancel: function(res) {
				// 		console.log('取消分享')
				// 	}
				// });
				// //分享到朋友圈
				// jweixin.onMenuShareTimeline({
				// 	title: title, // 分享标题
				// 	link: shareUrl, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				// 	desc: desc,
				// 	imgUrl: imgUrl, // 分享图标
				// 	success: function() {
				// 		// 用户点击了分享后执行的回调函数
				// 		console.log('设置分享给朋友成功')
				// 	},
				// 	cancel: function(res) {
				// 		console.log('取消分享')
				// 	}
				// });
				// jweixin.updateTimelineShareData({
				// 	title: title, // 分享标题
				// 	link: shareUrl, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
				// 	desc: desc,
				// 	imgUrl: imgUrl, // 分享图标
				// 	success: function() {
				// 		console.log('设置分享到朋友圈成功')
				// 	},
				// 	cancel: function(res) {
				// 		console.log('取消分享')
				// 	}
				// });
			});
			// 保存数据
		} catch (err) {
			uni.showToast({
				title: err,
				icon: 'none'
			})
			console.log('get_jssdk', err)
		}
	}

}
//抛出
export {
	Scans
}
