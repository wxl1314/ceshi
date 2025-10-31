var TAG = "JLDeviceWechar+33Protocol";
var ble = require("./JLBleManager");
var protocolRequest = require("./JLObuWechat33Request");
var onfire = require("./onfire");
var timeOut = require("./timeOut");
var request33 = require("./JLObuWechat33Request");
var reveive33 = require("./JLObuWechat33Reveice");
var Code = require("./errorCode");
var config = require("./JLZJConfig");
var returnObjc = require("./JLReturnObject.js");
var service = require("./JLService");
var dataTool = require("./dataTool");
var dataArray = [];
var isConnect = false;
var frame_total = 1;
var frame_count = 1;
var fireFlag = "";
var timeId;
var receive_data = "";
var receive_data_total_len = "";
var wechat1 = false;
var wechat2 = false;
var timeId;
var version = "JL-V-1.0.9";
var revc_count = 0;
export function scanDevice(nameFlag, timeOut, callBack) {
  timeId = setTimeout(res => {
    ble.stopScanDevice(res => {
      callBack.call(this, {
        code: Code.timeOutCode(),
        err_msg: "扫描超时",
        data: null,
        msg: ""
      })
    })
  }, timeOut);
  ble.scanDevice(nameFlag, res => {
    clearTimeout(timeId);
    callBack.call(this, res)
  })
};
export function stopScanDevice(callBack) {
  ble.stopScanDevice(res => {
    callBack.call(this, res)
  })
};
export function connectDevice(device, callBack) {
  console.log('SDK-version', version);
  receive_data = "";
  if (device == null || device == "undefined") {
    callBack.call(this, {
      code: 10003,
      err_msg: "参数错误",
      data: null,
      msg: ""
    });
    return
  }
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "连接超时",
      data: null,
      msg: ""
    })
  }, timeOut.connectTimeOut());
  ble.connectDevice(device, res => {
    if (res.code == Code.successCode()) {
      ble.characticValueChange(res.data, res => {
        console.log("characticValueChange", res.data.id);
        ble.initModule(res.data.id);
        if (res.code != Code.successCode()) {
          disConnectDevice(res => {
            returnObjc.messgae.sendCmd = [];
            returnObjc.messgae.recevieCmd = [];
            callBack.call(this, {
              code: Code.bleErrorCode(),
              err_msg: "连接失败",
              data: null,
              msg: ""
            })
          });
        }
      }, res1 => {
        dealReceiveData(res1.data.value, res => {
          clearTimeout(timeId);
          returnObjc.messgae.sendCmd = [];
          returnObjc.messgae.recevieCmd = [];
          callBack.call(this, {
            code: Code.bleSuccessCode(),
            err_msg: "连接成功",
            data: null,
            msg: ""
          })
        })
      })
    } else {
      clearTimeout(timeId);
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    }
  })
};
export function onDisconnet(callBack) {
  ble.onDeviceDisconnect(res => {
    isConnect = false;
    dataArray = [];
    frame_count = 0;
    frame_total = 0;
    onfire.clear();
    receive_data = "";
    clearTimeout(timeId);
    callBack.call(this, res)
  })
};
export function disConnectDevice(callBack) {
  receive_data = "";
  ble.disConnect(res => {
    isConnect = false;
    dataArray = [];
    frame_count = 0;
    frame_total = 0;
    onfire.clear();
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res)
  })
};
export function checkCard(callBack) {
  console.log("===========START===========checkCard========================");
  returnObjc.messgae.api = "checkCard";
  receive_data = "";
  var cmd_arr = request33.checkCardRequest();
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "检查卡片超时",
      data: null,
      msg: ""
    });
    receive_data = "";
    clearTimeout(timeId)
  }, 3e4);
  ble.sendCommand(cmd_arr, res => {
    if (res.code == Code.successCode()) {
      fireFlag = config.shake();
      reveive33.recevieCheckCard(res => {
        clearTimeout(timeId);
        returnObjc.messgae.sendCmd = [];
        returnObjc.messgae.recevieCmd = [];
        callBack.call(this, res)
      })
    } else {
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    }
  })
};
export function shakeHands(callBack) {
  console.log("===========START===========shakeHands========================");
  returnObjc.messgae.api = "shakeHands";
  receive_data = "";
  var cmd_arr = request33.shakeHandsRequest();
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "握手超时",
      data: null,
      msg: ""
    });
    receive_data = "";
    clearTimeout(timeId)
  }, 3e4);
  ble.sendCommand(cmd_arr, res => {
    if (res.code == Code.successCode()) {
      fireFlag = config.shake();
      reveive33.recevieShakeHands(res => {
        clearTimeout(timeId);
        returnObjc.messgae.sendCmd = [];
        returnObjc.messgae.recevieCmd = [];
        callBack.call(this, res)
      })
    } else {
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    }
  })
};
export function getSystemInfo(callBack) {
  console.log("===========START===========getSystemInfo========================");
  returnObjc.messgae.api = "getSystemInfo";
  receive_data = "";
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读系统信息超时",
      data: null,
      msg: ""
    });
    receive_data = ""
  }, timeOut.sendTime());
  service.getSystemInfo(res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function getCarInfo(version, random, len, callBack) {
  console.log("===========START===========getCarInfo========================");
  returnObjc.messgae.api = "getCarInfo";
  receive_data = "";
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读车辆信息超时",
      data: null,
      msg: ""
    });
    receive_data = ""
  }, timeOut.sendTime());
  if (len == null || len == "undefined" || len.length == 0) {
    len = 59
  }
  service.getCarInfo(version, random, len, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function writeObuIfo(type, value, callBack) {
  console.log("===========START===========writeObuIfo========================" + "type：" + type + "value:" + value);
  returnObjc.messgae.api = "writeObuIfo";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: type == 1 ? "写系统信息超时" : "写车辆信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.systemInfo_WriteObuInfoFile(type, [value], res1 => {
    receive_data = "";
    fireFlag = res1.fireFlag
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function getCardInfo(type, callBack) {
  console.log("===========START===========getCardInfo========================");
  returnObjc.messgae.api = "getCardInfo";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取卡信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getCardInfo(type, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function getCardholderInfo(callBack) {
  console.log("===========START===========getCardholderInfo========================");
  returnObjc.messgae.api = "getCardholderInfo";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取持卡人信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getCardholderInfo(res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};

export function getCard0019Info(callBack) {
  console.log("===========START===========getCard0019Info========================");
  returnObjc.messgae.api = "getCard0019Info";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取卡0019信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getCard0019Info(res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};

export function writeCardInfomation(type, value, callBack) {
  console.log("===========START===========writeCardInfomation========================" + "type：" + type + "value:" + value);
  returnObjc.messgae.api = "writeCardInfomation";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: type == 1 ? "读写卡片发行信息超时" : "写持卡人信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.cardInfo_WriteCardInfoFile([value], res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function ICCReset(callBack) {
  console.log("===========START===========ICCReset========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "ICC复位超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  var cmd_arr = protocolRequest.ICCResetRequest();
  returnObjc.messgae.api = "ICCReset";
  ble.sendCommand(cmd_arr, res => {
    if (res.code == Code.successCode()) {
      fireFlag = config.ICCReset();
      reveive33.receiveICCReset(res => {
        clearTimeout(timeId);
        returnObjc.messgae.sendCmd = [];
        returnObjc.messgae.recevieCmd = [];
        callBack.call(this, res)
      })
    } else {
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    }
  })
};
export function ESAMRset(callBack) {
  console.log("===========START===========ESAMRset========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "ICC复位超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  var cmd_arr = protocolRequest.ESAMReset();
  returnObjc.messgae.api = "ESAMRset";
  ble.sendCommand(cmd_arr, res => {
    fireFlag = config.ESAMReset();
    reveive33.receiveEsamReset(res => {
      clearTimeout(timeId);
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    })
  })
};
export function ICCChannel(cmd, callBack) {
  console.log("===========START===========ICCChannel========================");
  var cmd_arr = protocolRequest.ICCChannelTransmission("00", [cmd]);
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "ICC透传超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  returnObjc.messgae.api = "ICCChannel";
  ble.sendCommand(cmd_arr, res => {
    if (res.code == Code.successCode()) {
      fireFlag = config.ICCChannel();
      reveive33.receiveICCChannel(res => {
        clearTimeout(timeId);
        returnObjc.messgae.sendCmd = [];
        returnObjc.messgae.recevieCmd = [];
        callBack.call(this, res)
      })
    } else {
      returnObjc.messgae.recevieCmd = [];
      returnObjc.messgae.sendCmd = [];
      callBack.call(this, res)
    }
  })
};
export function ESAMChannel(cmd, callBack) {
  console.log("===========START===========ESAMChannel========================");
  var cmd_arr = protocolRequest.ESAMChannelTransmission("00", [cmd]);
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "ESAM透传超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  returnObjc.messgae.api = "ESAMChannel";
  ble.sendCommand(cmd_arr, res => {
    fireFlag = config.ESAMChannel();
    reveive33.receiveESAMChannel(res => {
      clearTimeout(timeId);
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res)
    })
  })
};
export function creditForLoad_Init(pinCode, keyIndex, terminalNo, money, callBack) {
  console.log("===========START===========creditForLoad_Init========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "圈存初始化超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  returnObjc.messgae.api = "creditForLoad_Init";
  service.creditForLoadInit(pinCode, keyIndex, terminalNo, money, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function creditForLoad_Load(mac2, callBack) {
  console.log("===========START===========creditForLoad_Load========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "圈存写卡超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  returnObjc.messgae.api = "creditForLoad_Load";
  service.creditForLoad(mac2, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function readRetainFile(fileName, len, callBack) {
  console.log("===========START===========readRetainFile========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取" + fileName + "文件信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.readRetainFile(fileName, len, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function writeRetainFile(value, callBack) {
  console.log("===========START===========writeRetainFile========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "写卡片信息超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.cardInfo_WriteCardInfoFile([value], res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function getCardNum(callBack) {
  console.log("===========START===========getCardNum========================");
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取卡号超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getCardInfo(1, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    if (res2.code == Code.successCode()) {
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, {
        code: Code.successCode(),
        err_msg: "获取卡号成功",
        data: res2.data.substr(20, 20),
        msg: ""
      })
    } else {
      returnObjc.messgae.sendCmd = [];
      returnObjc.messgae.recevieCmd = [];
      callBack.call(this, res2)
    }
  })
};
export function getObuSN(callBack) {
  console.log("===========START===========getObuSN========================");
  receive_data = "";
  timeId = setTimeout(res => {
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "获取合同序列号超时",
      data: null,
      msg: ""
    });
    receive_data = ""
  }, timeOut.sendTime());
  service.getSystemInfo(res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, {
      code: Code.successCode(),
      err_msg: "获取合同序列号成功",
      data: res2.data.substr(20, 16),
      msg: ""
    })
  })
};
export function getCardRandNum(type, callBack) {
  console.log("===========START===========getCardRandNum========================");
  returnObjc.messgae.api = "getCardRandNum";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读取卡片随机数",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getCardRandom(type, "04", res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};
export function getObuRadom(type, callBack) {
  console.log("===========START===========getObuRadom========================");
  returnObjc.messgae.api = "getObuRadom";
  receive_data = "";
  timeId = setTimeout(res => {
    receive_data = "";
    callBack.call(this, {
      code: Code.timeOutCode(),
      err_msg: "读随机数超时",
      data: null,
      msg: ""
    })
  }, timeOut.sendTime());
  service.getObuRandom(type, res1 => {
    fireFlag = res1.fireFlag;
    // receive_data = ""
  }, res2 => {
    clearTimeout(timeId);
    returnObjc.messgae.sendCmd = [];
    returnObjc.messgae.recevieCmd = [];
    callBack.call(this, res2)
  })
};

function dealReceiveData(data, callBack) {
  if (receive_data.length == 0 && data.substr(0, 4) != "FE01") {
    return
  }
  receive_data += data;
  var blg = parseInt(receive_data.substring(4, 8), 16) * 2 == receive_data.length ? true : false;
  if (blg) {
    var flag_protocol = receive_data.substr(24, 2);
    var flag_wechat = receive_data.substr(8, 4);
    if (flag_protocol == "33") {
      onfire.fire(fireFlag, receive_data);
      receive_data = ""
    } else if (flag_wechat == "2711" || flag_wechat == "2713") {
      if (flag_wechat == "2711") {
        var mac = receive_data.substring(40, 44);
        var cmd_arr = protocolRequest.wechatInit1(mac);
        receive_data = "";
        ble.sendCommand(cmd_arr, res => { })
      } else if (flag_wechat == "2713") {
        var cmd_arr = protocolRequest.wechatInit2(mac);
        receive_data = "";
        ble.sendCommand(cmd_arr, res => {
          receive_data = "";
          callBack.call(this, {
            code: Code.bleSuccessCode(),
            msg: "连接成功",
            data: null
          })
        })
      } else {
        callBack.call(this, {
          code: Code.bleErrorCode,
          msg: "非法连接",
          data: null
        })
      }
    } else {
      callBack.call(this, {
        code: Code.bleErrorCode,
        msg: "非法连接",
        data: null
      })
    }
  }
}

export function clearReceiveData() {
  console.log("===========START===========clearReceiveData========================");
  receive_data = ""
};