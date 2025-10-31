var TAG = "JLObuWechat33Request :";
var returnObjc = require("./JLReturnObject.js");
var wechat = require("./JLWechatProtocol");
var cmdKey = require("./JLZJConfig");
var pack33Protovol = require("./JLObuWechat33Pack");
var dataTool = require("./dataTool");
export function wechatInit1(mac) {
  returnObjc.messgae.api = "wechatInit1";
  var cmd_arr = wechat.packWechatInit1(mac);
  returnObjc.messgae.sendCmd.push(cmd_arr);
  return cmd_arr
};
export function wechatInit2() {
  returnObjc.messgae.api = "wechatInit2";
  var cmd_arr = wechat.packWechatInit2();
  returnObjc.messgae.sendCmd.push(cmd_arr);
  return cmd_arr
};
export function checkCardRequest() {
  var cmd = cmdKey.chechCard();
  returnObjc.messgae.sendCmd.push(cmd);
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};
export function shakeHandsRequest() {
  var cmd = cmdKey.shakeHandsCmd();
  returnObjc.messgae.sendCmd.push(cmd);
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};
export function ICCResetRequest() {
  var cmd = cmdKey.ICCResetCmd();
  returnObjc.messgae.sendCmd.push(cmd);
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};
export function ICCChannelTransmission(type, dataArr) {
  console.log("ICC=============:" + dataArr);
  returnObjc.messgae.sendCmd.push(dataArr);
  var cmdApdu = pack33Protovol.cread_apdu(dataArr);
  var cmdApduLen = cmdApdu.length / 2;
  var cmd = cmdKey.ICCChannelCmd() + type + dataTool.tenToHex(cmdApduLen, 4, true) + cmdApdu;
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};
export function ESAMReset() {
  var cmd = cmdKey.ESAMResetCmd();
  returnObjc.messgae.sendCmd.push(cmd);
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};
export function ESAMChannelTransmission(type, dataArr) {
  console.log("ESAM=============:" + dataArr);
  returnObjc.messgae.sendCmd.push(dataArr);
  var cmdApdu = pack33Protovol.cread_apdu(dataArr);
  var cmdApduLen = cmdApdu.length / 2;
  var cmd = cmdKey.ESAMChannelCmd() + type + dataTool.tenToHex(cmdApduLen, 4, true) + cmdApdu;
  var cmd_arr = pack33Protovol.packData(cmd);
  return cmd_arr
};