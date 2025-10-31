// 自己封装的 uni.request 工具类
import config from './config.js'
// import jweixin from './index.js'
// var jweixin = require('http://res.wx.qq.com/open/js/jweixin-1.6.0.js');
// console.log(jweixin)
export default {
    //判断是否在微信中  
    isWechat: function() {
        var ua = window.navigator.userAgent.toLowerCase();
        if (ua.match(/micromessenger/i) == 'micromessenger') {
            // console.log('是微信客户端')
            return true;
        } else {
            return false;
        }
    },
    //初始化sdk配置  
    initJssdkShare: function(callback, url) {
        // 这是我这边封装的 request 请求工具，实际就是 uni.request 方法。
		uni.request({
		    url: config.apiUrl+'/hf/jssdk', //仅为示例，并非真实接口地址。
		    data: {
		        url: url
		    },
		    success: (res) => {
		        jweixin.config({
		            debug: res.data.data.info.debug,
		            appId: res.data.data.info.appId,
		            timestamp: res.data.data.info.timestamp,
		            nonceStr: res.data.data.info.nonceStr,
		            signature: res.data.data.info.signature,
		            jsApiList: res.data.data.info.jsApiList
		        });
		        //配置完成后，再执行分享等功能  
		        if (callback) {
		            callback(res.data);
		        }
		    }
		});
		
		
    },
    //在需要自定义分享的页面中调用  
    share: function(data, url) {
        url = url ? url : window.location.href;
        if (!this.isWechat()) {
            return;
        }
        //每次都需要重新初始化配置，才可以进行分享  
        this.initJssdkShare(function(signData) {
            jweixin.ready(function() {
                var shareData = {
                    title: data && data.title ? data.title : signData.site_name,
                    desc: data && data.desc ? data.desc : signData.site_description,
                    link: url,
                    imgUrl: data && data.img ? data.img : signData.site_logo,
                    success: function(res) {
                        // 分享后的一些操作,比如分享统计等等
                    },
                    cancel: function(res) {}
                };
                //分享给朋友接口  
                jweixin.onMenuShareAppMessage(shareData);
                //分享到朋友圈接口  
                jweixin.onMenuShareTimeline(shareData);
            });
        }, url);
    },
}