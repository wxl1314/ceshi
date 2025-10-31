var JLSDK = require('./JLDeviceWechat+33Protocol.js');

/**
 * 扫描设备
 * @param {需要查询的设备名称或部分名称} nameFlag 
 * @param {*} callBack 
 */
export function JL_ScanDevice(nameFlag, timeOut, callBack) {
  JLSDK.scanDevice(nameFlag, timeOut,
    (res) => {
      callBack.call(this, res);
    }
  )
}

/**
 * 停止扫描
 * @param {回调} callBack 
 */
export function JL_StopScanDevice(callBack) {

  JLSDK.stopScanDevice(
    (res) => {
      callBack.call(this, res);
    }
  );

}

/**
 * 连接设备
 * @param {设备对象} device 
 * @param {回调} callBack 
 */
export function JL_ConnectDevice(device, callBack) {

  JLSDK.connectDevice(device,
    (res) => {
      callBack.call(this, res);
    }
  )

}

/**
 * 断开连接
 * @param {回调} callBack 
 */
export function JL_DisonnectDevice(callBack) {

  JLSDK.disConnectDevice((res) => {
    callBack.call(this, res);
  })

}

/**
 * 连接监听
 * @param {回调} callBack 
 */
export function JL_OnDeiceConnectStatusChange(callBack) {

  JLSDK.onDisconnet((res) => {
    callBack.call(this, res);
  })

}


/**
 * 检查卡片
 * @param {回调} callBack 
 */
export function JL_checkCard(callBack) {

  JLSDK.checkCard((res) => {
    callBack.call(this, res);
  })

}

export function JL_ShakeHands(callBack) {
  JLSDK.shakeHands(function (res) {
    callBack.call(this, res);
  })
}

/**
 * ICC复位
 * @param {回调方法} callBack 
 */
export function JL_ICCReset(callBack) {

  JLSDK.ICCReset((res) => {
    callBack.call(this, res);
  })
}
/**
 * ICC通道透传
 * @param {透传数据} data 
 * @param {回调方法} callBack 
 */
export function JL_ICCChannel(data, callBack) {

  JLSDK.ICCChannel(data, (res) => {
    callBack.call(this, res);
  })
}


/**
 * ESAM通道透传
 * @param {透传数据} data 
 * @param {回调方法} callBack 
 */
export function JL_ESAMReset(data, callBack) {

  JLSDK.ESAMRset(data, (res) => {
    callBack.call(this, res);
  })
}


/**
 * ESAM通道透传
 * @param {透传数据} data 
 * @param {回调方法} callBack 
 */
export function JL_ESAMChannel(data, callBack) {

  JLSDK.ESAMChannel(data, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 获取卡片随机数
 * @param {0 获取15随机数，1获取16随机数} type
 * @param {回调方法} callBack 
 */
export function JL_CardRand(type, callBack) {
  JLSDK.getCardRandNum(type, function (res) {
    callBack.call(this, res);
  })

}

/**
 * 获取卡信息
 * @param {回调} callBack 
 * @param {1为读取长度'2B',2为读取长度'32'} type 
 */

export function JL_GetCardInfo(type, callBack) {

  JLSDK.getCardInfo(type, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 获取卡号
 * @param {回调} callBack 
 */

export function JL_GetCardNum(callBack) {

  JLSDK.getCardNum((res) => {
    callBack.call(this, res);
  })
}

/**
 * 获取持卡人信息
 * @param {回调} callBack 
 */
export function JL_GetCardHolderInfo(callBack) {
  JLSDK.getCardholderInfo((res) => {
    callBack.call(this, res);
  })
}

/**
 * 获取卡0019信息
 * @param {回调} callBack 
 */
export function JL_GetCard0019Info(callBack) {
  JLSDK.getCard0019Info((res) => {
    callBack.call(this, res);
  })
}

/**
 * 圈存初始化
 * @param {充值金额，4个字节（分）} credit 
 * @param {终端机编号 12 个字符} terminalNo 000000000000
 * @param {PIN码 6位} pinCode 123456 313233343536
 * @param {交易类型 (ED:01  EP:02) 2个字符} procType 02
 * @param {秘钥索引 2个字符} keyIndex 01
 * @param {回调 } callBack 
 */
export function JL_LoadCreditInit(pinCode, keyIndex, terminalNo, credit, callBack) {

  JLSDK.creditForLoad_Init(pinCode, keyIndex, terminalNo, credit, (res) => {
    callBack.call(this, res);
  })

}
/**
 * 圈存写卡
 * @param {包含日期与Mac2的字符串 (格式：14位日期yyyymmddhhmmss + 8位mac2)} dateMAC2 
 * @param {回调} callBack 
 */
export function JL_LoadCreditWriteCard(dateMAC2, callBack) {
  JLSDK.creditForLoad_Load(dateMAC2, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 读系统信息
 * @param {*} callBack 
 */
export function JL_ReadSystemInfo(callBack) {
  JLSDK.getSystemInfo((res) => {
    callBack.call(this, res);
  })
}

/**
 * 读车辆信息
 * version 标签版本号
 * random 8字节随机数
 * len 要读取长度（10进制）保留
 * @param {*} callBack 
 */
export function JL_ReadCarInfo(version, random, len, callBack) {
  JLSDK.getCarInfo(version, random, len, (res) => {
    callBack.call(this, res);
  })
}
/**
 * 读随机数信息
 * type 0读系统随机数  1读车辆随机数
 * @param {*} callBack 
 */
export function JL_ReadObuRandomInfo(type, callBack) {
  JLSDK.getObuRadom(type, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 写系统信息
 * @param {*} callBack 
 */
export function JL_WriteSystemInfo(value, callBack) {
  JLSDK.writeObuIfo(1, value, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 写车辆信息
 * @param {*} callBack 
 */
export function JL_WriteCarInfo(value, callBack) {
  JLSDK.writeObuIfo(2, value, (res) => {
    callBack.call(this, res);
  })
}


/**
 * 写卡片发行信息
 * @param {*} callBack 
 */
export function JL_WriteCardInfo(value, callBack) {
  JLSDK.writeCardInfomation(1, value, (res) => {
    callBack.call(this, res);
  })
}

/**
 * 写持卡人信息
 * @param {*} callBack 
 */
export function JL_WriteCardHolderInfo(value, callBack) {
  JLSDK.writeCardInfomation(2, value, (res) => {
    callBack.call(this, res);
  })
}