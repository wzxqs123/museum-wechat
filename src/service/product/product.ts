/*
 * @Author: Czy
 * @Date: 2024-09-22 16:43:15
 * @FilePath: /museum-wechat/src/service/product/product.ts
 *
 */
import { http } from '@/utils/http'
import { ProductInfoReq, ProductInfoRes, ActivatedProductDTO } from './product.d'

// 产品详情
export const GetProductInfo = (params: ProductInfoReq) => {
  return http.post<Result<ProductInfoRes>>('/query/bikecat/travel/product/ticket/info', params)
}

// 已激活产品分页列表
export const ActivatedProductList = (params: { status: number } & Page) => {
  return http.post<PageResult<ActivatedProductDTO>>(
    '/query/bikecat/activation/activatedProductList',
    params,
  )
}

// 根据商品id查询skuId, 只查第一条
export const GetProductSkuId = (commodityId: string) => {
  return http.get<Result<any>>(`/query/bikecat/travel/${commodityId}/skuId`)
}

// 生成景点门票订单
export const CreateScenicTicketOrder = (params: any) => {
  return http.post<Result<any>>('/command/bikecat/product/scenicTicketOrder/create', params)
}

// 根据商品id查询对应的代订门票商品id
export const ReservationTicket = (commodityId: string) => {
  return http.get<Result<any>>(`/query/bikecat/travel/ReservationTicket/${commodityId}`)
}

// 立即预定-点击场次-组合成skuId-(手机讲解-需要门票代订)
export const SessionGenerateSkuId = (params: { date: string; id: string; sessionId: string }) => {
  return http.post<Result<any>>('/query/bikecat/travel/product/ticket/session/sku', params)
}
