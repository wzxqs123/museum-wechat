export interface EvaluateQuery {
  /**
   * 产品id
   */
  id: string
  pageNum: number
  pageSize: number
  /**
   * 标签
   */
  tag?: string
  [property: string]: any
}

/**
 * 标签
 */
export enum Tag {
  HighScore = 'HIGH_SCORE',
  New = 'NEW',
  Pirture = 'PIRTURE',
}
export interface EvaluateList {
  /**
   * 评论内容
   */
  content: string
  /**
   * 评论日期
   */
  evaluateDate: string
  /**
   * 评论图片
   */
  evaluatePhotoList: string[]
  /**
   * 评论标签
   */
  evaluateTagList: EvaluateTagList[]
  /**
   * id
   */
  id: string
  /**
   * 总分
   */
  totalScore: string
  /**
   * 用户名称
   */
  userName: string
  /**
   * 用户图片
   */
  userPirture: string
  [property: string]: any
}

export interface EvaluateTagList {
  /**
   * 标签名称
   */
  tagName: string
  /**
   * 标签分数
   */
  tagScore: number
  [property: string]: any
}
export interface EvaluateCount {
  /**
   * 全部
   */
  all: number
  /**
   * 高分
   */
  highScore: number
  /**
   * 最新
   */
  news: number
  /**
   * 有图
   */
  pirture: number
  /**
   * 综合评分
   */
  score: string
}
