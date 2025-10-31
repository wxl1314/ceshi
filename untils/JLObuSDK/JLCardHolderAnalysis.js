//解析持卡人数据服务

var gbk = require('../encodeToGb2312.js')
var dataTool = require('../JLObuSDK/dataTool.js')

export function analysisCardHolderInfomation(data) {
  var cardHolder_info_id = data.substr(0, 2); //持卡人身份标识
  var cardHolder_info_employeeId = data.substr(2, 2); //本系统职工标识
  var cardHolder_info_name = data.substr(4, 40); //持卡人姓名
  var cardHolder_info_certificate = data.substr(44, 64); //持卡人证件号
  var cardHolder_info_certificateType = data.substr(108, 2); //持卡人证件类型

  //姓名处理
  var name = '';
  for (let i = 0; i < cardHolder_info_name.length / 2; i++) {
    var temp = cardHolder_info_name.substr(i * 2, 2);
    if (temp == '00') {
      break;
    } else {
      name += '%' + temp
    }
  }
  console.log('持卡人姓名：',name);
  name = gbk.decodeFromGb2312(name);
  return {
    Id: cardHolder_info_id,
    EmployeeId: cardHolder_info_employeeId,
    Name: name,
    Certificate: cardHolder_info_certificate,
    CertificateType: cardHolder_info_certificateType
  }
}