/*
 * @Author: Czy
 * @Date: 2024-10-11 18:44:07
 * @FilePath: /museum-wechat/src/service/voice-scenic/index.ts
 *
 */
import { http } from '@/utils/http'
import { VoiceScenicInfoRes, IRangeValid, SubScenicItem, VoiceSubScenicInfoDTO } from './index.d'
export type { VoiceScenicInfoRes, SubScenicItem }

// 语音景点详情
export const GetVoiceScenicInfo = (params: { skuId: string }) => {
  return http.post<Result<VoiceScenicInfoRes>>('/query/bikecat/travel/voice/scenic/info', params)
}
// 语音子景点详情
export const GetVoiceSubScenicInfo = (params: { skuId: string; id: string }) => {
  return http.post<Result<VoiceSubScenicInfoDTO>>(
    '/query/bikecat/travel/voice/sub/scenic/info',
    params,
  )
}

// 语音景点 当前位置校验
export const ValidRange = (params: IRangeValid) => {
  return http.post<Result<boolean>>('/query/bikecat/travel/voice/scenic/range/valid', params)
}
