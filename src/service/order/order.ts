/*
 * @Author: Czy
 * @Date: 2024-08-19 16:21:39
 * @FilePath: /museum-wechat/src/service/order/order.ts
 *
 */
import { http } from '@/utils/http'
import {
  IOrderDetail,
  IQaInfo,
  IOrderList,
  EOrderStatus,
  OrderRefundParams,
  RefundPriceRes,
  CreateOrderAndPayRes,
  OrderContactInfoRes,
  BookingInfo,
  TravelCatDiscountParams,
  TravelCatDiscountDTO,
  CreateVoiceOrderParams,
  PayingTravelOrderDTO,
  TravelOrderDTO,
  HotelOrderInfo,
  OrderPayDTO,
} from './order.d'
import { ProductInfo } from '@/service/product/product.d'
export type {
  IQaInfo,
  IOrderList,
  HotelOrderInfo,
  TravelOrderDTO,
  EOrderStatus,
  OrderContactInfoRes,
  IOrderDetail,
}

// 订单明细
export const GetOrderInfo = (params: { orderId: string }) => {
  return http.post<Result<IOrderDetail>>(`/query/bikecat/product/order/info/${params.orderId}`)
}

// 获取买票授权二维码
export const getArtificialScanCode = () => {
  return http.get<Result<any>>('/command/auxiliary-channel/QR-code/get')
}

// 全部QA
export const GetQaList = (params: { id: string } & Page) => {
  return http.post<PageResult<IQaInfo>>('/query/bikecat/travel/product/qa/page', params)
}

// 我的订单
export const GetMyOrder = (params: { status?: string } & Page) => {
  return http.post<PageResult<TravelOrderDTO>>('/query/bikecat/product/order/my/page', params)
}

// 未支付去支付并唤醒支付
export const ContinuePay = (params: { orderId?: string }) => {
  return http.post<Result<IOrderList>>('/command/bikecat/product/order/pay/create', params)
}

// 再次预定-根据skuId查询产品
export const GetProductBySkuId = (params: { skuId?: string }) => {
  return http.post<Result<ProductInfo>>('/query/bikecat/travel/product/ticket/again/info', params)
}
// 退款申请
export const OrderRefund = (params: OrderRefundParams) => {
  return http.post<Result<any>>('/command/bikecat/product/order/refund', params)
}
// 查询可退款金额
export const GetRefundPrice = (params: { orderId: string }) => {
  return http.post<Result<RefundPriceRes>>('/query/bikecat/product/order/refund', params)
}

// 生成讲师订单
export const CreateTeacherOrder = (params: any) => {
  return http.post<Result<any>>('/command/bikecat/product/order/create', params)
}

// 生成手机讲解订单
export const CreatePhoneOrder = (params: any) => {
  return http.post<Result<any>>('/command/bikecat/product/voiceOrder/create', params)
}

// 支付完成后再次预定显示原来联系人
export const GetOrderContactInfo = () => {
  return http.get<Result<OrderContactInfoRes>>('/query/bikecat/product/order/contact/info')
}

// 取消订单
export const OrderCancel = (params: OrderRefundParams) => {
  return http.post<Result<any>>('/command/bikecat/product/order/cancel', params)
}

// 预订信息
export const getBookingInfo = (orderId: string) => {
  return http.post<Result<BookingInfo>>(`/query/bikecat/product/order/BookingInfo/${orderId}`)
}

// 查询折扣券列表
export const TravelCatDiscount = (params: TravelCatDiscountParams) => {
  return http.post<PageResult<TravelCatDiscountDTO>>(
    '/query/bikecat/travelCatDiscount/page',
    params,
  )
}

// 生成手机讲解订单并唤起支付
export const CreateVoiceOrder = (params: CreateVoiceOrderParams) => {
  return http.post<Result<PayingTravelOrderDTO>>(
    '/command/bikecat/product/voiceOrder/create',
    params,
  )
}

export const GetOrderCancel = (params: { orderId: string; reason?: string }) => {
  return http.post<Result<any>>('/command/order/cancel', params)
}

// 支付订单
export const RefundOrder = (params: { orderId: string; remark?: string }) => {
  return http.post<Result<any>>('/command/order/refund', params)
}

// 支付订单
export const PayOrder = (params: { orderId: string }) => {
  return http.post<Result<OrderPayDTO>>('/command/order/pay', params)
}

export const pollingMessage = () => {
  return http.get<Result<any>>(`/query/order/global/message`)
}
