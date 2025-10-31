var errCode = require("./errorCode");
export var messgae = {
  api: "",
  sendCmd: [],
  status: "",
  recevieCmd: []
};
export function DevResult(type, objc) {
  var code = "";
  var err_msg = "";
  var data = null;
  var msg = "";
  messgae.recevieCmd.push(objc.data);
  console.log("message:" + JSON.stringify(messgae));
  if (objc.code == errCode.successCode()) {
    messgae.status = "00";
    err_msg = "执行成功";
    if (type == 0) {
      var data = objc.data;
      var sw = data.substr(data.length - 4, 4);
      if (sw == "9000") {
        code = errCode.successCode();
        data = objc.data.substr(0, data.length - 4);
        err_msg = "操作成功";
        msg = getMsg()
      } else {
        code = errCode.cosErrorCode();
        if (sw == "6988") {
          code = 6988
        }
        if (sw == "9303") {
          code = 9303
        }
        data = null;
        err_msg = "COS指令错误";
        msg = getMsg()
      }
    } else {
      code = objc.code;
      err_msg = objc.msg;
      data = null;
      msg = getMsg()
    }
    return {
      code: code,
      err_msg: err_msg,
      data: data,
      msg: msg
    }
  } else {
    messgae.status = "01";
    return {
      code: objc.code,
      err_msg: objc.msg,
      data: null,
      msg: getMsg()
    }
  }
};

function getMsg() {
  var api = messgae.api;
  var sendCmd = messgae.sendCmd;
  var stauts1 = messgae.status;
  var rev = messgae.recevieCmd;
  var msg = api + "|" + sendCmd + "|" + stauts1 + "|" + rev;
  return msg
}