/*
 * @Author: Czy
 * @Date: 2024-10-25 11:06:41
 * @FilePath: /museum-wechat/src/service/package-select/package-select.ts
 *
 */
import { http } from '@/utils/http'
import {
  DateListQuery,
  DateList,
  TeacherLevelSel,
  ProductTeamSel,
  ProductSkuSel,
  ProductAttrInfo,
} from './package-select.d'

// 立即预定-选择日期-3天/更多日期
export const productDateList = (params: Partial<DateListQuery>) => {
  return http.post<PageResult<DateList>>('/query/bikecat/travel/product/date/three/list', params)
}
// 立即预定-点击日期
export const teacherLevel = (params: Partial<TeacherLevelSel>) => {
  return http.post<PageResult<string>>('/query/bikecat/travel/product/teacher/level/list', params)
}
// 立即预定-点击讲师
export const productTeam = (params: Partial<ProductTeamSel>) => {
  return http.post<PageResult<string>>('/query/bikecat/travel/product/team/list', params)
}
// 立即预定-点击团型
export const productSeesion = (params: Partial<ProductTeamSel & { teamId: string }>) => {
  return http.post<PageResult<string>>('/query/bikecat/travel/product/seesion/list', params)
}
// 立即预定-组合成skuId
export const productSku = (params: Partial<ProductSkuSel>) => {
  return http.post<Result<{ skuId: string; price: number }>>(
    '/query/bikecat/travel/product/sku',
    params,
  )
}
// 立即预定-产品对应的属性分组
export const productAttrInfo = (params: Partial<{ childCommodityId: string }>) => {
  return http.post<Result<ProductAttrInfo>>('/query/bikecat/travel/product/attr/info', params)
}

// 产品id+类目id查询商品id
export const GetCommodityList = (params: {
  productId: string
  categoryId: string
  categoryCode: string
  parentCommodityId: string
}) => {
  return http.post<Result<any>>('/query/bikecat/travel/scenic/commodity/id/list', params)
}
