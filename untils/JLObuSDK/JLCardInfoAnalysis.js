//解析卡信息数据服务
var gbk = require('../encodeToGb2312.js')
var dataTool = require('../JLObuSDK/dataTool.js')

export function analysisCardInfomation(data) {

  var card_info_distributionId = data.substr(0, 16); //发卡方标识
  var card_info_cardType = data.substr(16, 2) //卡片类型 
  var card_info_cardVersion = data.substr(18, 2); //卡片版本号
  var card_info_cardNetNumber = data.substr(20, 4); //卡片网络编号
  var card_info_cardNumber = data.substr(24, 16); //卡片内部编号
  var card_info_startTime = data.substr(40, 8); //卡片启用时间
  var card_info_expirationTime = data.substr(48, 56); //卡片过期时间
  var card_info_plateNumber = data.substr(56, 24); //车牌号
  var card_info_userType = data.substr(80, 2); //用户类型
  var card_info_plateColor = data.substr(82, 2); //车牌颜色 (客车卡里面不写入车辆颜色，货车写入)
  var card_info_cardId = data.substr(20, 20); //卡Id

  //车牌号解析处理
  var tempPlateNumber = card_info_plateNumber;
  var header = tempPlateNumber.substr(0, 4);
  header = '%' + header.substr(0, 2) + '%' + header.substr(2, 4);
  header = gbk.decodeFromGb2312(header);
  var tempPlate = tempPlateNumber.substr(4, tempPlateNumber.length - 4);
  for (var i = 0; i < tempPlate.length; i += 2) {
    var strs = tempPlate.substr(i, 2);
    if (strs == '00') {
      tempPlate = tempPlate.substr(0, i);
      break;
    }
  }
  var reg = new RegExp('[\u4E00-\u9FFF]+', 'g'); //一个或多个汉字
  
  var lastTwoPlate = tempPlate.substr(tempPlate.length - 8, 4); //倒数第二位
  lastTwoPlate = '%' + lastTwoPlate.substr(0, 2) + '%' + lastTwoPlate.substr(2, 4);
  lastTwoPlate = gbk.decodeFromGb2312(lastTwoPlate);

  var lastPlate = tempPlate.substr(tempPlate.length - 4, 4); //最后一位
  lastPlate = '%' + lastPlate.substr(0, 2) + '%' + lastPlate.substr(2, 4);
  lastPlate = gbk.decodeFromGb2312(lastPlate);

  //判断倒数二位是否为汉字
  if (reg.test(lastTwoPlate)) {
    tempPlate = tempPlate.substr(0, tempPlate.length - 8);
  } else {
    lastTwoPlate = '';
    //判断最后一位是否为汉字
    if (reg.test(lastPlate)) {
      tempPlate = tempPlate.substr(0, tempPlate.length - 4);
    } else {
      lastPlate = '';
    }
  }

  var plateNumber = dataTool.hexToString(tempPlate);
  card_info_plateNumber = header + plateNumber + lastTwoPlate + lastPlate;

  //车牌颜色处理
  var plateColorCode = dataTool.hexToTen(card_info_plateColor);
  switch (plateColorCode) {
    case 0:
      card_info_plateColor = '蓝色';
      break;
    case 1:
      card_info_plateColor = '黄色';
      break;
    case 2:
      card_info_plateColor = '黑色';
      break;
    case 3:
      card_info_plateColor = '白色';
      break;
    case 4:
      card_info_plateColor = '绿白色';
      break;
    case 5:
      card_info_plateColor = '绿黄色';
      break;
    case 6:
      card_info_plateColor = '绿色';
      break;
    default:
      card_info_plateColor = '未知';
  }

  return {
    info: {
      distributionId: card_info_distributionId,
      cardType: card_info_cardType,
      cardVersion: card_info_cardVersion,
      cardNetNumber: card_info_cardNetNumber,
      cardNumber: card_info_cardNumber,
      startTime: card_info_startTime,
      expirationTime: card_info_expirationTime,
      plateNumber: card_info_plateNumber,
      userType: card_info_userType,
      plateColor: card_info_plateColor,
      cardId: card_info_cardId,
      plateColorCode: plateColorCode
    },
    data: data
  }

}