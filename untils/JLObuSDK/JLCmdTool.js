var dataTool = require("./dataTool");
export function JL_ICC_Menu3F00() {
  return "00A40000023F00"
};
export function JL_ICC_Menu1001() {
  return "00A40000021001"
};
export function JL_ICC_File0015(type) {
  return 1 == type ? "00B095002B" : "00B0950032"  //最后两位为读取长度
};
export function JL_ICC_File0016() {
  return "00B0960037"
};
export function JL_ICC_File0019() {
  return "00B201CC2B"
};
export function JL_ICC_Balance() {  //读取余额
  return "805C000204"
};
export function JL_ICC_Rand(len) {
  var len_hex = dataTool.tenToHex(len, 2);
  return "00840000" + len_hex
};
export function JL_ICCC_PIN(pinCode) {
  return "00200000" + dataTool.tenToHex(pinCode.length / 2, 2) + pinCode
};
export function JL_ICC_RetainFile(file_cmd, len) {
  return "00B0" + file_cmd + "00" + len
};
export function JL_ICC_CreditInit(keyIndex, terminalNo, money) {
  return "805000020B" + keyIndex + money + terminalNo + "10"
};
export function JL_ICC_CreditForLoad(time, mac2) {
  return "805200000B" + mac2 + "04"
};
export function JL_ESAM_Menu3F00() {
  return "00A40000023F00"
};
export function JL_ESAM_MenuDF01() {
  return "00A4000002DF01"
};
export function JL_ESAM_FileSystem(p1, p2) {
  return "00B081" + p1 + p2
};
export function JL_ESAM_FileCar(version, random, len) {
  return "00B400000A" + random + len + (version == 48 ? "40" : "00") //国密版本最后两位40 其他00； 国密读取长度len为79
};
export function JL_ESAM_Random(len) {
  return "00840000" + len
};

export function JL_ICC_CheckBalance() {
  return "0020000003123456"
};

export function JL_ICC_GetBalance(balance, posNo) {
  return "805000020B01" + balance + posNo + "10"
};

export function JL_ICC_CheckBalance1() {
  return "0020000006313233343536"
};

export function JL_ICC_GetBalance1(balance, posNo) {
  // return "805000020B01" + balance + posNo + "10"
  return "805000020B41" + balance + posNo + "10"
};

export function JL_ICC_WriteBalance(pbocTime, MAC2) {
  return "805200000B" + pbocTime + MAC2 + "04";
};