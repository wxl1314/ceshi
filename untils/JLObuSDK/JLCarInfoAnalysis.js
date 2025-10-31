//解析车辆信息数据服务
var gbk = require('../encodeToGb2312.js')
var dataTool = require('../JLObuSDK/dataTool.js')

export function analysisCarInfomation(data) {
  let plateNo = data.substr(0, 24) //车牌号
  let plateColorCode = data.substr(24, 4) //车牌颜色
  let plateTypeCode = data.substr(28, 2) //车型
  let userTypeCode = data.substr(30, 2) // 车辆用户类型
  let len = data.substr(32, 4) //长
  let width = data.substr(36, 4) //宽
  let heigh = data.substr(40, 4) //高
  let vehLimitWeight = data.substr(44, 6) //核定载质量或准牵引质量
  let equipQuality = data.substr(50, 6) //整备质量
  let totalQuality = data.substr(56, 6) //总质量
  let vehLimitPeople = data.substr(62, 2) //核定载人数
  let vehicleCode = data.substr(64, 34) //车辆识别代码
  let desription = data.substr(98, 32) //特征描述

  //车牌号解析处理
  var tempPlateNumber = plateNo;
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
  plateNo = header + plateNumber + lastTwoPlate + lastPlate;

  //车牌颜色处理
  plateColorCode = dataTool.hexToTen(plateColorCode);
  let plateColor = '';
  switch (plateColorCode) {
    case 0:
      plateColor = '蓝色';
      break;
    case 1:
      plateColor = '黄色';
      break;
    case 2:
      plateColor = '黑色';
      break;
    case 3:
      plateColor = '白色';
      break;
    case 4:
      plateColor = '绿白色';
      break;
    case 5:
      plateColor = '绿黄色';
      break;
    case 6:
      plateColor = '绿色';
      break;
    default:
      plateColor = '未知';
  }

  return {
    info: {
      plateNo: plateNo, //车牌号
      plateColorCode: plateColorCode,
      plateColor: plateColor, //车牌颜色
      plateTypeCode: plateTypeCode,
      userTypeCode: userTypeCode,
      len: parseInt(len, 16),//长
      width: parseInt(width, 16),//宽
      heigh: parseInt(heigh, 16), //高
      vehLimitWeight: parseInt(vehLimitWeight, 16),//核定载质量或准牵引质量
      equipQuality: parseInt(equipQuality, 16), //整备质量
      totalQuality: parseInt(totalQuality, 16), //总质量
      vehLimitPeople: parseInt(vehLimitPeople, 16), //核定载人数
      vehicleCode: vehicleCode, //车辆识别代码
      desription: desription, //特征描述
    },
    data: data
  }

}