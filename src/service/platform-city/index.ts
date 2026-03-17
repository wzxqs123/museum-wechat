/*
 * @Author: Czy
 * @Date: 2025-01-11 14:09:37
 * @FilePath: /museum-wechat/src/service/platform-city/index.ts
 *
 */
import { http } from '@/utils/http'
import { CountryListRes, CountryListQuery, AdCodeConvertQuery, AdCodeConvertDTO } from './index.d'

// 行政区域
export const getCountryList = (params?: CountryListQuery) => {
  return http.post<PageResult<CountryListRes>>('/query/bikecat/travel/adCode/list', params || {})
}
// adCode转化(暂支支持艺龙)
export const adCodeConvert = (params: AdCodeConvertQuery) => {
  return http.post<Result<AdCodeConvertDTO>>('/query/bikecat/travel/adCode/convert', params)
}
