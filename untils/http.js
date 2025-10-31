class Http {

	config = {
		baseUrl: '',
		uploadUrl: '',
		header: {
			'content-type': 'application/json'
		},
		method: 'GET',
		dataType: 'json',
		interceptorAllData: false,
		
		// #ifndef MP-ALIPAY || APP-PLUS
		responseType: 'text',
		// #endif

		// #ifdef MP-ALIPAY
		timeout: 30000,
		// #endif

		// #ifdef APP-PLUS
		sslVerify: true,
		// #endif

		// #ifdef H5
		withCredentials: false,
		// #endif
	}

	setConfig(configs) {
		this.config = {
			...this.config,
			...configs
		}
	}

	/* 判断url是否为绝对路径 */
	static absUrl(url) {
		return /(http|https):\/\/([\w.]+\/?)\S*/.test(url)
	}

	interceptor = {
		/**
		 *  请求之前拦截
		 */
		request: (cb) => {
			if (cb) {
				this.requestBeforeFun = cb
			}
		},
		/**
		 * @param {Request~responseSuccessCallback} success 响应拦截器，对响应数据做点什么
		 * @param {Request~responseErrorCallback} error 响应拦截器，对响应错误做点什么
		 */
		response: (success, error) => {
			if (success && error) {
				this.requestSuccessFun = success;
				this.requestErrorFun = error;
			}
		}
	}
	//请求前处理
	requestBeforeFun(type, config) {
		return config
	}
	//成功处理
	requestSuccessFun(type, response) {
		return response
	}
	//错误处理
	requestErrorFun(type, error) {
		return error
	}

	request(options = {}) {

		options.baseUrl = this.config.baseUrl
		options.dataType = options.dataType || this.config.dataType

		// #ifndef MP-ALIPAY || APP-PLUS
		options.responseType = options.responseType || this.config.responseType
		// #endif

		// #ifdef MP-ALIPAY
		options.timeout = options.timeout || this.config.timeout
		// #endif

		options.url = options.url || ''
		options.data = options.data || {}
		options.params = options.params || {}

		options.header = {
			...this.config.header,
			...options.header
		}
		options.method = options.method || this.config.method

		// #ifdef APP-PLUS
		options.sslVerify = options.sslVerify === undefined ? this.config.sslVerify : options.sslVerify
		// #endif

		// #ifdef H5
		options.withCredentials = options.withCredentials === undefined ? this.config.withCredentials : options.withCredentials;
		// #endif

		//请求之前拦截
		let beforeData = this.requestBeforeFun('request', options)
		if (beforeData === false) {
			return new Promise(() => {});
		}
		options = beforeData;
		if(options.loading==1){
			uni.showToast({
				title: options.title,
				icon: "loading",
				duration:30000
			})
		}else if(options.loading==2 && options.data.page==1){
			uni.showToast({
				title: options.title,
				icon: "loading",
				duration:30000
			})
		}
		return new Promise((resolve, reject) => {
			options.complete = (response) => {
				if(options.loading){
					uni.hideToast();
				}
				if (response.statusCode == 200) { // 成功
					//是否全部拦截				
					response = this.requestSuccessFun('request', this.config.interceptorAllData ? response : response.data)
					resolve(response)
				} else {
					//是否全部拦截	
					response = this.requestErrorFun('request', this.config.interceptorAllData ? response : response.data)
					reject(response)
				}
			}
			options.url = Http.absUrl(options.url) ? options.url : (options.baseUrl + options.url);
			uni.request(options);
		})
	}

	get(url, data = {},loading=0,title='加载中...', options = {}) {
		return this.request({
			url,
			data,
			loading,
			title,
			method: 'GET',
			...options
		})
	}
	
	post(url, data = {},loading=1, title='请求中...',options = {}) {
		return this.request({
			url,
			data,
			loading,
			title,
			method: 'POST',
			...options
		})
	}

	upload(url, {
		// #ifdef APP-PLUS || H5
		files,
		// #endif
		// #ifdef MP-ALIPAY
		fileType,
		// #endif
		filePath,
		name,
		formData
	}) {
		const uploadHeader = {
			...this.config.header
		}		
		delete uploadHeader['Content-Type'];		
		let options = {
			baseUrl: this.config.uploadUrl,
			url,
			// #ifdef APP-PLUS
			files,
			// #endif
			// #ifdef MP-ALIPAY
			fileType,
			// #endif
			filePath,
			method: 'UPLOAD',
			name,
			header: {
				...uploadHeader
			},
			formData
		}
		
		//上传之前拦截
		let beforeData = this.requestBeforeFun('request', options)
		if (beforeData === false) {
			return new Promise(() => {});
		}		
		uni.showToast({
			title: '上传中...',
			icon: "loading"
		})
		return new Promise((resolve, reject) => {

			options.complete = (response) => {
				uni.hideToast();
				if (response.statusCode == 200) { // 成功
					//是否全部拦截				
					response = this.requestSuccessFun('upload', this.config.interceptorAllData ? response : response.data)
					resolve(response)
				} else {
					//是否全部拦截	
					response = this.requestErrorFun('upload', this.config.interceptorAllData ? response : response.data)
					reject(response)
				}
			}			
			options.url = Http.absUrl(options.url) ? options.url : (options.baseUrl + options.url)
			// console.log(options)
			uni.uploadFile(options)
		})
	}
}
export default new Http;
