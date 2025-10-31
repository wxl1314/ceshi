import conf from './config.js'

function getIcon(path) {
	let url = ('assets/image/static/' + path).replace('//', '/')
	return conf.imgHost + url
}

function jumpPatientWx(url, cb) {
	uni.navigateToMiniProgram({
		appId: 'wx3943a25d2208fa14',
		path: url,
		// envVersion: 'develop',//开发版
		// envVersion: 'trial',//体验版
		envVersion: 'release', //正式版
		success() {
			if (cb) {
				cb(1)
			}
		},
		fail() {
			if (cb) {
				cb(0)
			}
		}
	})
}
//操作成功后，的提示信息
function success(msg = '保存成功', callback = function() {}) {
	uni.showToast({
		title: msg,
		icon: 'success',
		duration: 1000
	})
	setTimeout(function() {
		callback()
	}, 1000)

}

//操作失败的提示信息
function error(msg = '操作失败', callback = function() {}) {
	uni.showToast({
		title: msg,
		icon: 'none',
		duration: 1500
	})
	setTimeout(function() {
		callback()
	}, 1500)

}

//页面跳转
function toPageUrl(type, url) {
	if (type == 1) {
		uni.reLaunch({
			url: '/pages/' + url
		});
	} else
	if (type == 2) {
		uni.switchTab({
			url: '/pages/' + url
		});
	}
}

// 提示框
function modelShow(
	title = '温馨提示',
	content = '确认执行此操作吗?',
	callback = () => {},
	showCancel = true,
	cancelText = '取消',
	confirmText = '确定'
) {
	uni.showModal({
		title: title,
		content: content,
		showCancel: showCancel,
		cancelText: cancelText,
		confirmText: confirmText,
		cancelText: cancelText,
		success: function(res) {
			if (res.confirm) {
				// 用户点击确定操作
				setTimeout(() => {
					callback()
				}, 500)
			} else if (res.cancel) {
				// 用户取消操作
			}
		}
	})
}



/**
 *
 * 对象参数转为url参数
 *
 */
function builderUrlParams(url, data) {
	if (typeof url == 'undefined' || url == null || url == '') {
		return ''
	}
	if (typeof data == 'undefined' || data == null || typeof data != 'object') {
		return ''
	}
	url += url.indexOf('?') != -1 ? '' : '?'
	for (var k in data) {
		url += (url.indexOf('=') != -1 ? '&' : '') + k + '=' + encodeURI(data[k])
	}
	return url
}


/**
 * 获取url参数
 *
 * @param {*} name
 * @param {*} [url=window.location.serach]
 * @returns
 */
function getQueryString(name, url) {
	var url = url || window.location.href
	var reg = new RegExp('(^|&|/?)' + name + '=([^&|/?]*)(&|/?|$)', 'i')
	var r = url.substr(1).match(reg)
	if (r != null) {
		return r[2]
	}
	return null
}

function h5Copy(val) {
	let result
	// #ifndef H5
	uni.setClipboardData({
		data: val,
		success() {
			result = true
		},
		fail() {
			result = false
		}
	});
	// #endif
	// #ifdef H5 
	let textarea = document.createElement("textarea")
	textarea.value = val
	textarea.readOnly = "readOnly"
	document.body.appendChild(textarea)
	textarea.select() // 选中文本内容
	textarea.setSelectionRange(0, val.length)
	result = document.execCommand("copy")
	textarea.remove()
	// #endif
	return result
}

// 字符串截取 包含对中文处理,str需截取字符串,start开始截取位置,n截取长度
function hgy_Substr(str, start, n) { // eslint-disable-line
	if (str.replace(/[\u4e00-\u9fa5]/g, '**').length <= n) {
		return str;
	}
	let len = 0;
	let tmpStr = '';
	for (let i = start; i < str.length; i++) { // 遍历字符串
		if (/[\u4e00-\u9fa5]/.test(str[i])) { // 中文 长度为两字节
			len += 2;
		} else {
			len += 1;
		}
		if (len > n) {
			break;
		} else {
			tmpStr += str[i];
		}
	}
	return tmpStr;
}

//判断字符串长度
function hgy_getByteLen(val) {
	var len = 0;
	for (var i = 0; i < val.length; i++) {
		var a = val.charAt(i);
		if (a.match(/[^\x00-\xff]/ig) != null) {
			len += 2;
		} else {
			len += 1;
		}
	}
	return len;
}
//保存图片到相册
function saveAlbum(canvasUrl) {
	// console.log(canvasUrl)
	uni.saveImageToPhotosAlbum({
		filePath: canvasUrl,
		success: function() {
			uni.showToast({
				title: '保存成功',
				icon: 'none'
			});
		},
		//授权失败
		fail: function(err) {
			if (err.errMsg) {
				//重新授权弹框确认
				uni.showModal({
					title: '提示',
					content: '您好,请先授权，再保存此图片。',
					showCancel: false,
					success(res) {
						if (res.confirm) {
							//重新授权弹框用户点击了确定
							uni.openSetting({
								//进入小程序授权设置页面
								success(settingdata) {
									console.log(settingdata);
									if (settingdata.authSetting[
											'scope.writePhotosAlbum']) {
										//用户打开了保存图片授权开关
										uni.saveImageToPhotosAlbum({
											filePath: canvasUrl,
											success: function(data) {
												uni.showToast({
													title: '保存成功',
													icon: 'success',
													duration: 2000
												});
											}
										});
									} else {
										//用户未打开保存图片到相册的授权开关
										uni.showModal({
											title: '温馨提示',
											content: '授权失败，请稍后重新获取',
											showCancel: false
										});
									}
								}
							});
						}
					}
				});
			}
		}
	});
}
function downLoadFile(fileUrl) {
	console.log(fileUrl)
	uni.downloadFile({
		url: fileUrl,
		success: function(res) {
			console.log(res)
			// 下载成功后将图片保存到本地
			uni.saveFile({
				filePath: res.tempFilePath,
				success: function() {
					uni.showToast({
						title: '保存成功',
						icon: 'success',
						duration: 2000
					});
				},
				fail: function(res) {
					console.log(res)
					uni.showToast({
						title: '保存失败',
						icon: 'none',
						duration: 2000
					});
				}
			});
		},
		//授权失败
		fail: function(err) {
			if (err.errMsg) {
				// uni.hideLoading();
				//重新授权弹框确认
				uni.showModal({
					title: '提示',
					content: '您好,请先授权，再保存此图片。',
					showCancel: false,
					success(res) {
						if (res.confirm) {
							//重新授权弹框用户点击了确定
							uni.openSetting({
								//进入小程序授权设置页面
								success(settingdata) {
									console.log(settingdata);
									if (settingdata.authSetting[
											'scope.writePhotosAlbum']) {
										uni.saveImageToPhotosAlbum({
											filePath: res.tempFilePath,
											success: function(data) {
												// uni.hideLoading();
												uni.showToast({
													title: '保存成功',
													icon: 'success',
													duration: 2000
												});
											}
										});
									} else {
										//用户未打开保存图片到相册的授权开关
										uni.showModal({
											title: '温馨提示',
											content: '授权失败，请稍后重新获取',
											showCancel: false
										});
									}
								}
							});
						}
					}
				});
			}
		}
	});
}

const install = (Vue) => {
	Vue.prototype.$until = {
		success,
		error,
		toPageUrl,
		modelShow,
		builderUrlParams,
		getQueryString,
		h5Copy,
		getIcon,
		jumpPatientWx,
		hgy_Substr,
		hgy_getByteLen,
		saveAlbum,
		downLoadFile
	};
}

export default {
	install
}
