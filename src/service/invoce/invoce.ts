/*
 * @Author: Czy
 * @Date: 2025-01-11 14:09:37
 * @FilePath: /museum-wechat/src/service/invoce/invoce.ts
 *
 */
import { http } from '@/utils/http'
import { OrderInvoceDTO, AddInvoceHeadDto, OrderInvoceHeadDTO } from './invoce.d'
export type { AddInvoceHeadDto, OrderInvoceHeadDTO, OrderInvoceDTO }

// 新增发票申请
export const AddInvoce = (params?: { orderId: string }) => {
  return http.post<Result<OrderInvoceDTO>>('/command/bikecat/order/invoce/add', params)
}

// 发票详情
export const GetInvoceDetail = (params?: { orderId: string }) => {
  return http.post<Result<OrderInvoceDTO>>('/query/bikecat/order/invoce', params)
}

// 新增抬头
export const AddInvoceHead = (params: AddInvoceHeadDto) => {
  return http.post<Result<Boolean>>('/command/bikecat/order/invoce/head/add', params)
}

// 更新抬头
export const UpdateInvoceHead = (params: AddInvoceHeadDto) => {
  return http.post<Result<Boolean>>('/command/bikecat/order/invoce/head/update', params)
}

// 删除抬头
export const DeleteInvoceHead = (params: { id: string }) => {
  return http.post<Result<Boolean>>('/command/bikecat/order/invoce/head/delete', params)
}

//抬头列表
export const GetInvoceHeadList = (params: Page) => {
  return http.post<PageResult<OrderInvoceHeadDTO>>('/query/bikecat/order/invoce/head/list', params)
}
