let apiUrl = ""

let prod=1;

if(prod==1){
	// 生产环境
	// apiUrl = 'http://www.etcservicecenter.com/api/';
	apiUrl = 'https://xcx.yxykqkpg.cn/api/';
}else{
	// 调试环境
	
	// apiUrl = 'http://www.etcservicecenter.com/api/';
	apiUrl = 'https://xcx.yxykqkpg.cn/api/';
	
}
// let imgHost = 'http://www.etcservicecenter.com/'
let imgHost = 'https://xcx.yxykqkpg.cn/'
	
export default {
	apiUrl,
	imgHost
};
