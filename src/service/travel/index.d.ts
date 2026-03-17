/*
 * @Author: Czy
 * @Date: 2024-09-20 19:05:19
 * @FilePath: /museum-wechat/src/service/travel/index.d.ts
 *
 */
export enum IdentityType {
  ADULT = 'ADULT', // 成人
  CHILD = 'CHILD', // 儿童
  OLD_PEOPLE = 'OLD_PEOPLE', // 老人
}
export enum IdentityNameType {
  ADULT = '成人', // 成人
  CHILD = '儿童', // 儿童
  OLD_PEOPLE = '老人', // 老人
}

export enum CertificateType {
  IDENTITY_CARD = 'IDENTITY_CARD', // 身份证
  CHINESE_PASSPORT = 'CHINESE_PASSPORT', // 中国护照
  STUDENT_CARD = 'STUDENT_CARD', // 学生证
  // SOLDIERS_CARD = 'SOLDIERS_CARD', // 军人证
}
export enum CertificateNameType {
  IDENTITY_CARD = '身份证', // 身份证
  CHINESE_PASSPORT = '护照', // 中国护照
  STUDENT_CARD = '学生证', // 学生证
  // SOLDIERS_CARD = '军人证', // 军人证
}

export interface TravelBaseInfo {
  travelerId?: string // 游客id
  fullName: string
  phone: string
  identity: IdentityType
  certificateType: CertificateType
  certificateNumber: string
}
