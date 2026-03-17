import { http } from '@/utils/http'
import { EvaluateQuery, EvaluateList, EvaluateCount } from './all-reviews.d'

// 全部评论
export const productEvaluate = (params: Partial<EvaluateQuery>) => {
  return http.post<PageResult<EvaluateList>>('/query/bikecat/travel/product/evaluate/page', params)
}
// 评论统计
export const evaluateCount = (params: Partial<{ id: string }>) => {
  return http.post<Result<EvaluateCount>>('/query/bikecat/travel/product/evaluate/count', params)
}
