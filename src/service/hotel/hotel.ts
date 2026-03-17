/*
 * @Author: Czy
 * @Date: 2024-09-22 16:43:15
 * @FilePath: /museum-wechat/src/service/hotel/hotel.ts
 *
 */
import { http } from '@/utils/http'
import {
  ELongHotelModelDTOReq,
  ELongHotelDTO,
  UpdateTravelersRequest,
  ELongHotelDetailDTO,
  HotelOrderCreateQuery,
  HotelOrderCreate,
} from './hotel.d'

// 获取酒店详情
export const GetHotelDetail = (params: any) => {
  return http.post<Result<ELongHotelDetailDTO>>(`/query/bikecat/hotel/detail`, params)
}

// 分页查询酒店列表
export const GetHotelList = (params: ELongHotelModelDTOReq) => {
  return http.post<PageResult<ELongHotelDTO>>('/query/bikecat/hotel/page', params)
}

// 更新出行人信息
export const UpdateTravelers = (params: UpdateTravelersRequest) => {
  return http.post<Result<any>>('/command/bikecat/product/order/updateTravelers', params)
}

// 生成酒店订单
export const hotelOrderCreate = (params: Partial<HotelOrderCreateQuery>) => {
  return http.post<Result<HotelOrderCreate>>('/command/bikecat/product/hotelOrder/create', params)
}
