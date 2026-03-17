/*
 * @Author: Czy
 * @Date: 2024-08-19 16:21:39
 * @FilePath: /museum-wechat/src/service/home/home.ts
 *
 */
import { http } from '@/utils/http'
import {
  IVagueScenic,
  IScenic,
  PosCityList,
  ELongHotelKeyWordDTOReq,
  ELongHotelKeyWordDTO,
  ELongHotelDestinationDTOReq,
  ELongHotelDestinationDTO,
} from './home.d'
export type { IScenic }
// 首页搜索景点分页
export const GetScenicList = (params: {
  pageNum: number
  pageSize: number
  cityCode?: string
  name?: string
  categoryId?: string
}) => {
  return http.post<PageResult<IScenic>>('/query/bikecat/travel/scenic/page', params)
}

// 模糊查询景点
export const SearchScenicList = (params: { name: string; cityCode: string }) => {
  return http.post<PageResult<IVagueScenic>>('/query/bikecat/travel/scenic/search', params)
}

// 精选城市
export const GetCityPosList = () => {
  return http.get<PageResult<PosCityList>>('/query/bikecat/travel/city/hot')
}
// 酒店关键词补全
export const SearchKeyWordHotel = (params: ELongHotelKeyWordDTOReq) => {
  return http.post<PageResult<ELongHotelKeyWordDTO>>('/query/bikecat/hotel/keywordPage', params)
}

// 酒店目的地补全
export const SearchDestinationHotel = (params: ELongHotelDestinationDTOReq) => {
  return http.post<PageResult<ELongHotelDestinationDTO>>('/query/bikecat/hotel/destination', params)
}
