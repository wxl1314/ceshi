import http from './http.js'
import conf from './config.js'

const install = (Vue, vm) => {

	http.setConfig({
		baseUrl: conf.apiUrl,
	});
	//请求拦截
	http.interceptor.request(function(type, config) {
		config.header.v1 = 'client'
		config.header.token = uni.getStorageSync('token');
		// config.header.token = 'lzj-31';
		return config;
	})
	//响应拦截
	http.interceptor.response(function(type, res) {
		if (type == 'request') {
			uni.hideLoading();
			if (res.code == 1 || res.code == 2 || res.code == 3) {
				return res;
			} else if (res.code == -1) {
				uni.showToast({
					title: res.msg,
					icon: "none",
					duration: 1500
				})
				let url = "/pages/login/login"
				setTimeout(function() {
					uni.navigateTo({
						url: url
					})
				}, 1500)
			} else if (res.code == -10) {
				uni.showToast({
					title: res.msg,
					icon: "none",
					duration: 1500
				})
				let url = "";
				url = "/pages/minilogin/yanran"
				setTimeout(function() {
					uni.navigateTo({
						url: url
					})
				}, 1500)
			} else if (res.code == 0) {
				uni.showToast({
					title: res.msg,
					icon: "none"
				});
				return false;
			}
		} else {
			let data = JSON.parse(res);
			return data;
		}

	}, function(type, err) {
		if (type == 'request') {
			uni.showToast({
				title: '网络异常',
				icon: "none"
			});

		}
		return err;
	})
	vm.$api.activity_get_activity_list = (data = {}) => http.post('activity/get_activity_list', data);
	vm.$api.activity_get_banner_list = (data = {}) => http.post('activity/get_banner_list', data);
	vm.$api.activity_get_activity_info = (data = {}) => http.post('activity/get_activity_info', data);
	vm.$api.activity_submit_activity_signup = (data = {}) => http.post('activity/submit_activity_signup', data);
	vm.$api.user_getPatientWxPhone = (data = {}) => http.post('user/getPatientWxPhone', data);
	vm.$api.user_check_user_login = (data = {}) => http.post('user/check_user_login', data);
	vm.$api.user_get_commission_info = (data = {}) => http.post('user/get_commission_info', data);
	vm.$api.user_get_commission_list = (data = {}) => http.post('user/get_commission_list', data);
	vm.$api.user_get_usewithdrawal_list = (data = {}) => http.post('user/get_usewithdrawal_list', data);
	vm.$api.user_get_commission_detail = (data = {}) => http.post('user/get_commission_detail', data);
	vm.$api.user_submit_commission_info = (data = {}) => http.post('user/submit_commission_info', data);
	vm.$api.activity_get_activity_qrcode = (data = {}) => http.post('activity/get_activity_qrcode', data);
	vm.$api.index_get_index_data = (data = {}) => http.post('index/get_index_data', data);
	vm.$api.index_get_article_list= (data = {}) => http.post('index/get_article_list', data);
	vm.$api.index_get_store_data = (data = {}) => http.post('index/get_store_data', data);
	vm.$api.index_get_visit_info = (data = {}) => http.post('index/get_visit_info', data);
	vm.$api.index_get_article_info = (data = {}) => http.post('index/get_article_info', data);
	vm.$api.index_check_article_info = (data = {}) => http.post('index/check_article_info', data);
	vm.$api.goods_get_cate_list = (data = {}) => http.post('goods/get_cate_list', data);
	vm.$api.goods_get_goods_list = (data = {}) => http.post('goods/get_goods_list', data);
	vm.$api.goods_get_goods_detail = (data = {}) => http.post('goods/get_goods_detail', data);
	vm.$api.goods_get_cart_num = (data = {}) => http.post('goods/get_cart_num', data);
	vm.$api.goods_check_user_login = (data = {}) => http.post('goods/check_user_login', data);
	vm.$api.goods_get_norms_list = (data = {}) => http.post('goods/get_norms_list', data);
	vm.$api.goods_add_cart_info = (data = {}) => http.post('goods/add_cart_info', data);
	vm.$api.goods_get_cart_list = (data = {}) => http.post('goods/get_cart_list', data);
	vm.$api.goods_del_cart_info = (data = {}) => http.post('goods/del_cart_info', data);
	vm.$api.goods_update_cart_num = (data = {}) => http.post('goods/update_cart_num', data);
	vm.$api.goods_get_confirm_data = (data = {}) => http.post('goods/get_confirm_data', data);
	vm.$api.goods_get_user_coupon = (data = {}) => http.post('goods/get_user_coupon', data);
	vm.$api.goods_submit_order_info = (data = {}) => http.post('goods/submit_order_info', data);
	vm.$api.goods_get_goods_qrcode = (data = {}) => http.post('goods/get_goods_qrcode', data);
	vm.$api.order_get_order_list = (data = {}) => http.post('order/get_order_list', data);
	vm.$api.order_update_cancle_order = (data = {}) => http.post('order/update_cancle_order', data);
	vm.$api.order_get_order_detail = (data = {}) => http.post('order/get_order_detail', data);
	vm.$api.order_update_order_refund = (data = {}) => http.post('order/update_order_refund', data);
	vm.$api.pay_get_pay_info = (data = {}) => http.post('pay/get_pay_info', data);
	vm.$api.pay_get_pay_info = (data = {}) => http.post('pay/get_pay_info', data);
	vm.$api.user_get_coupon_list = (data = {}) => http.post('user/get_coupon_list', data);
	vm.$api.user_get_sys_coupon = (data = {}) => http.post('user/get_sys_coupon', data);
	vm.$api.visit_submit_visit_info = (data = {}) => http.post('visit/submit_visit_info', data);
	vm.$api.visit_get_visit_list = (data = {}) => http.post('visit/get_visit_list', data);
	vm.$api.visit_get_visit_info = (data = {}) => http.post('visit/get_visit_info', data);
	vm.$api.visit_del_visit_info = (data = {}) => http.post('visit/del_visit_info', data);
	vm.$api.report_get_report_list = (data = {}) => http.post('report/get_report_list', data);
	vm.$api.user_get_usewithdrawal_info = (data = {}) => http.post('user/get_usewithdrawal_info', data);
	vm.$api.user_update_usewithdrawal_info = (data = {}) => http.post('user/update_usewithdrawal_info', data);
	vm.$api.user_do_receive_info = (data = {}) => http.post('user/do_receive_info', data);
	vm.$api.user_get_user_energy = (data = {}) => http.post('user/get_user_energy', data);
	vm.$api.user_get_energy_list = (data = {}) => http.post('user/get_energy_list', data);
	vm.$api.user_add_user_energy = (data = {}) => http.post('user/add_user_energy', data);
	vm.$api.user_get_my_energy = (data = {}) => http.post('user/get_my_energy', data);
	vm.$api.user_get_energy_goods = (data = {}) => http.post('user/get_energy_goods', data);
	vm.$api.user_score_norms_list = (data = {}) => http.post('user/score_norms_list', data);
	vm.$api.user_add_order_info = (data = {}) => http.post('user/add_order_info', data);
	vm.$api.user_get_energy_order = (data = {}) => http.post('user/get_energy_order', data);
	vm.$api.user_get_user_info = (data = {}) => http.post('user/get_user_info', data);
	vm.$api.user_update_user_info = (data = {}) => http.post('user/update_user_info', data);



}
export default {
	install
}