/*
 * @Author: Czy
 * @Date: 2024-08-22 10:23:17
 * @FilePath: /museum-wechat/src/service/order/order.d.ts
 *
 */

export enum OrderTypeEnum {
  LECTURER = 'LECTURER', // 讲师订单
  BOT = 'BOT', // 智能讲解
  SCENIC_TICKET = 'SCENIC_TICKET', // 景点门票
  HOTEL = 'HOTEL', // 酒店
}

export interface IOrderDetail {
  /**
   * 智能讲解订单详情
   */
  botOrderDetail?: TravelOrderBotDetail
  /**
   * 联系人信息
   */
  contact?: SimpleTraveler
  /**
   * 讲师订单详情
   */
  lecturerOrderDetail?: TravelOrderLecturerDetail

  /**
   * 景点门票订单详情
   */
  scenicTicketDetail?: ScenicTicketDetailDTO
  /**
   * 订单类型
   */
  orderType?: OrderTypeEnum
  /**
   * 出行人信息列表
   */
  travelersList?: SimpleTraveler[]
  hotelOrderInfoOrderDetail?: TravelOrderHotelDTO
  [property: string]: any
}

/**
 * 智能讲解订单详情
 *
 * TravelOrderBotDetail
 */
export interface TravelOrderBotDetail {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 完成时间
   */
  completionTime?: string
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单编号
   */
  orderCode?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: string
  /**
   * 支付时间
   */
  payTime?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 商品名称
   */
  productName?: string
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: string
  /**
   * 景点名称
   */
  scenicName?: string
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 出行日期
   */
  travelDate?: string
  /**
   * 单价, 单位元
   */
  unitPrice?: string
  [property: string]: any
}

/**
 * 适用的退款规则
 *
 * RefundableRule
 */
export interface RefundableRule {
  /**
   * 退款比例, 整数百分比
   */
  refundPercentage?: number
  /**
   * 退款金额, 单位元
   */
  refundPrice?: number
  /**
   * 退款规则条件
   */
  refundRule?: string
  [property: string]: any
}

/**
 * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
 */
export enum RefundStatus {
  Unrefund = 'UNREFUND',
  Applying = 'APPLYING',
  APPLY_SUCCESS = 'APPLY_SUCCESS',
  APPLY_FAIL = 'APPLY_FAIL',
  Refunding = 'REFUNDING',
  Refunded = 'REFUNDED',
  Refundfailed = 'REFUNDFAILED',
}
export enum RefundStatusName {
  UNREFUND = '未退款',
  APPLYING = '申请中',
  APPLY_SUCCESS = '同意退款',
  APPLY_FAIL = '拒绝退款',
  REFUNDING = '退款中',
  REFUNDED = '已退款',
  REFUNDFAILED = '退款失败',
}

/**
 * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
 */
export enum ReservationType {
  Entrust = 'ENTRUST',
  Self = 'SELF',
}

/**
 * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED 确认中CONFIRMING
 */
export enum Status {
  Cancel = 'CANCEL',
  Doing = 'DOING',
  Finished = 'FINISHED',
  Paying = 'PAYING',
  Confirming = 'CONFIRMING',
}

/**
 * 联系人信息
 *
 * SimpleTraveler
 */
export interface SimpleTraveler {
  /**
   * 证件号
   */
  certificateNumber?: string
  /**
   * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
   */
  certificateType?: CertificateType
  /**
   * 姓名
   */
  fullName?: string
  /**
   * 身份 成人ADULT 儿童CHILD 老人OLD_PEOPLE
   */
  identity?: Identity
  /**
   * 手机号
   */
  phone?: string
  [property: string]: any
}

/**
 * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
 */
export enum CertificateType {
  ChinesePassport = 'CHINESE_PASSPORT',
  IdentityCard = 'IDENTITY_CARD',
  SoldiersCard = 'SOLDIERS_CARD',
  StudentCard = 'STUDENT_CARD',
}

/**
 * 身份 成人ADULT 儿童CHILD 老人OLD_PEOPLE
 */
export enum Identity {
  Adult = 'ADULT',
  Child = 'CHILD',
  OldPeople = 'OLD_PEOPLE',
}

/**
 * 讲师订单详情
 *
 * TravelOrderLecturerDetail
 */
export interface TravelOrderLecturerDetail {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 完成时间
   */
  completionTime?: string
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单编号
   */
  orderCode?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: string
  /**
   * 支付时间
   */
  payTime?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 商品名称
   */
  productName?: string
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: string
  /**
   * 景点名称
   */
  scenicName?: string
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 出行日期
   */
  travelDate?: string
  /**
   * 单价, 单位元
   */
  unitPrice?: string
  [property: string]: any
}

/**
 * 联系人
 */
export interface ContactInfo {
  /**
   * 联系人名称
   */
  name: string
  /**
   * 联系人电话
   */
  phone: string
  [property: string]: any
}

/**
 * 订单信息
 */
export interface OrderInfo {
  /**
   * 出行日期
   */
  checkInDate: string
  /**
   * 是否开启代订
   */
  isProxyBooking: boolean
  /**
   * 产品名称
   */
  name: string
  /**
   * 下单渠道
   */
  orderChannel: string
  /**
   * 订单id
   */
  orderId: string
  /**
   * 订单sku信息
   */
  orderInfoValues: string
  /**
   * 订单编号
   */
  orderNo: string
  /**
   * 订单状态
   */
  orderStatus: string
  /**
   * 订单时间
   */
  orderTime: string
  /**
   * 支付时间
   */
  payTime: string
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: string
  /**
   * 数量
   */
  quantity: number
  /**
   * 退款原因
   */
  refundCause: string
  /**
   * 退款描述
   */
  refundDesc: string
  /**
   * 实际退款时间
   */
  refundEndTime: string
  /**
   * 退款金额
   */
  refundPrice: string
  /**
   * 适用的退款规则
   */
  refundRule: RefundRule
  /**
   * 退款发起时间
   */
  refundStartTime: string
  /**
   * 退款状态，退款失败REFUNDFAILED 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED
   */
  refundStatus: RefundStatus
  /**
   * 景点地址
   */
  scenicAddress: string
  /**
   * 景点名称
   */
  scenicName: string
  /**
   * 总价
   */
  totalPrice: string
  /**
   * 取消原因
   */
  cancelCause: string
  /**
   * 取消描述
   */
  cancelDesc: string
  /**
   * 取消时间
   */
  cancelTime: string
  [property: string]: any
}

export interface TravelerList {
  /**
   * 身份证
   */
  certificateNumber: string
  certificateType: string
  /**
   * 姓名
   */
  fullName: string
  identity: string
  /**
   * 手机号
   */
  phone: string
  /**
   * 游客id
   */
  travelerId: string
  [property: string]: any
}

/**
 * 适用的退款规则
 */
export interface RefundRule {
  /**
   * 退款比例, 整数百分比
   */
  refundPercentage: string
  /**
   * 退款金额, 单位元
   */
  refundPrice: string
  /**
   * 退款规则条件
   */
  refundRule: string
  [property: string]: any
}

export interface IQaInfo {
  /**
   * 答
   */
  answer: string
  /**
   * id
   */
  id: string
  /**
   * 问
   */
  question: string
  [property: string]: any
}

export interface IOrderList {
  /**
   * 产品名称
   */
  name: string
  /**
   * 订单id
   */
  orderId: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues: string
  /**
   * 订单状态
   */
  orderStatus: string
  /**
   * 订单时间
   */
  orderTime: string
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: number
  /**
   * 数量
   */
  quantity: number
  orderType: OrderTypeEnum
  [property: string]: any
}

export enum EOrderStatus {
  CANCEL = '已取消',
  DOING = '待出行',
  FINISHED = '已完成',
  PAYING = '待付款',
  CONFIRMING = '确认中',
}
export interface OrderRefundParams {
  orderId: string
  cancelReasonType: string
  cancelReasonContent: string
}
export interface RefundPriceRes {
  orderId: string
  trustPrice: number
  refundRule: string
  refundPercentage: string
}

export interface CreateOrderAndPayRes {
  appId: string
  dataPackage: string
  nonceStr: string
  orderId: string
  paySign: string
  signType: string
  timeStamp: string
  isProxyBooking: boolean
  [property: string]: any
}

export interface OrderContactInfoRes {
  /**
   * 联系人
   */
  fullName: string
  /**
   * 联系电话
   */
  phone: string
  [property: string]: any
}

export interface BookingInfo {
  contact: ContactInfo
  travelersList: TravelerList[]
  checkInDate: string
  productName: string
  sessionTime: string
}

export interface TravelCatDiscountParams {
  pageNum?: number
  pageSize?: number
  /**
   * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
   */
  status?: string
  [property: string]: any
}

/**
 * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
 */
export enum DiscountStatus {
  Effective = '生效中',
  Expire = '已使用',
  Used = '已失效',
}
export interface TravelCatDiscountDTO {
  /**
   * 描述
   */
  description?: string
  /**
   * 折扣规则
   */
  discountRule?: DiscountRule
  /**
   * 有效期规则
   */
  expirationRule?: ExpirationRule
  /**
   * 实际有效期结束时间
   */
  expirationTime?: string
  /**
   * 主键
   */
  id?: string
  /**
   * 折扣券名称
   */
  name?: string
  /**
   * 规则说明
   */
  rulesExplanation?: string
  /**
   * 实际有效期开始时间
   */
  startingTime?: string
  /**
   * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
   */
  status?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 用户id
   */
  userId?: string
  [property: string]: any
}

/**
 * 折扣规则
 *
 * DiscountRule
 */
export interface DiscountRule {
  /**
   * 折扣值
   */
  discountValue?: number
  /**
   * 折扣类型
   */
  type?: Type
  [property: string]: any
}

/**
 * 有效期规则
 *
 * ExpirationRule
 */
export interface ExpirationRule {
  /**
   * 固定结束时间
   */
  endTime?: string
  /**
   * 固定开始时间
   */
  startTime?: string
  /**
   * 时间类型
   */
  timeType?: TimeType
  /**
   * 时间数值
   */
  timeValue?: number
  [property: string]: any
}

/**
 * 时间类型
 */
export enum TimeType {
  Day = 'DAY',
  Month = 'MONTH',
  Year = 'YEAR',
}

/**
 * 折扣类型
 */
export enum Type {
  Discount = 'DISCOUNT',
  Fixed = 'FIXED',
  FullFixed = 'FULL_FIXED',
}

export interface CreateVoiceOrderParams {
  /**
   * 购买数量
   */
  buyQuantity: number
  /**
   * 智能讲解skuId
   */
  skuId: string
  /**
   * 折扣券主键
   */
  travelCatDiscountId?: string
  [property: string]: any
}

export interface PayingTravelOrderDTO {
  /**
   * 小程序 appId
   */
  appId?: string
  /**
   * 订单详情扩展字符串
   */
  dataPackage?: string
  /**
   * 是否开启代订
   */
  isProxyBooking?: boolean
  /**
   * 随机字符串
   */
  nonceStr?: string
  /**
   * 订单编码
   */
  orderCode?: string
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 签名
   */
  paySign?: string
  /**
   * 签名方式
   */
  signType?: string
  /**
   * 时间戳
   */
  timeStamp?: string
  [property: string]: any
}
export interface ConfirmItemList {
  img: string
  no: string
}
/**
 * 景点门票订单详情
 *
 * ScenicTicketDetailDTO
 */
export interface ScenicTicketDetailDTO {
  confirmItemList?: ConfirmItemList[]
  /**
   * 购买数量
   */
  buyQuantity?: number | null
  /**
   * 取消原因
   */
  cancelCause?: null | string
  /**
   * 取消描述
   */
  cancelDesc?: null | string
  /**
   * 取消时间
   */
  cancelTime?: null | string
  /**
   * 完成时间
   */
  completionTime?: null | string
  /**
   * 订单时间/创建时间
   */
  createTime?: null | string
  /**
   * 订单id
   */
  id?: null | string
  /**
   * 產品名稱
   */
  name?: null | string
  /**
   * 入园时间
   */
  openInfo?: null | OpenInfo
  /**
   * 订单编号
   */
  orderCode?: null | string
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: null | string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 產品圖片
   */
  picture?: null | string
  /**
   * 商品名称
   */
  productName?: null | string
  /**
   * 退款原因
   */
  refundCause?: null | string
  /**
   * 退款描述
   */
  refundDesc?: null | string
  /**
   * 实际退款时间
   */
  refundEndTime?: null | string
  /**
   * 微信支付退款号
   */
  refundId?: null | string
  /**
   * 退款金额, 单位元
   */
  refundPrice?: Money
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款发起时间
   */
  refundStartTime?: null | string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: null | string
  /**
   * 景点名称
   */
  scenicName?: null | string
  /**
   * skuId
   */
  skuId?: null | string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: null | string
  /**
   * 微信支付系统生成的订单号
   */
  transactionId?: null | string
  /**
   * 旅行猫id
   */
  travelCatId?: null | string
  /**
   * 出行日期
   */
  travelDate?: null | string
  /**
   * 单价, 单位元
   */
  unitPrice?: null | string
  [property: string]: any
}
/**
 * 退款金额, 单位元
 *
 * Money
 */
export interface Money {
  value?: number | null
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.travelorder.dto.TravelOrderDTO
 *
 * TravelOrderDTO
 */
export interface TravelOrderDTO {
  /**
   * 智能讲解订单
   */
  botOrder?: TravelOrderBotBizInfoDTOreq
  hotelOrderInfoOrder?: HotelOrderInfo
  /**
   * 讲师订单
   */
  lecturerOrder?: TravelOrderLecturerBizInfoDTOreq
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 景点门票订单
   */
  scenicTicketOrder?: TravelOrderScenicTicketBizInfoDTOreq
  [property: string]: any
}

/**
 * 智能讲解订单
 *
 * TravelOrderBotBizInfoDTOreq
 */
export interface TravelOrderBotBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  [property: string]: any
}

/**
 * HotelOrderInfo
 */
export interface HotelOrderInfo {
  address?: string
  /**
   * 预定入住日期
   */
  arrivalDate?: string
  /**
   * 预定离店日期
   */
  departureDate?: string
  description?: string
  hotelCode?: string
  hotelId?: string
  hotelImageUrl?: string
  hotelName?: string
  nightlyRates?: NightlyRate[]
  numberOfRooms?: number
  roomId?: string
  roomName?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.HotelOrderBizInfo.NightlyRate
 *
 * NightlyRate
 */
export interface NightlyRate {
  breakfastCount?: number
  /**
   * 日期
   */
  date?: string
  /**
   * 每日价
   */
  price?: number
  [property: string]: any
}

/**
 * 讲师订单
 *
 * TravelOrderLecturerBizInfoDTOreq
 */
export interface TravelOrderLecturerBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  [property: string]: any
}

/**
 * 订单类型
 */
export enum OrderType {
  Bot = 'BOT',
  Hotel = 'HOTEL',
  Lecturer = 'LECTURER',
  ScenicTicket = 'SCENIC_TICKET',
}

/**
 * 景点门票订单
 *
 * TravelOrderScenicTicketBizInfoDTOreq
 */
export interface TravelOrderScenicTicketBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 出行日期
   */
  travelDate?: string
  [property: string]: any
}

/**
 * OrderPayDTO
 */
export interface OrderPayDTO {
  /**
   * 小程序 appId
   */
  appId?: null | string
  /**
   * 订单详情扩展字符串
   */
  dataPackage?: null | string
  /**
   * 是否开启代订
   */
  isProxyBooking?: boolean | null
  /**
   * 随机字符串
   */
  nonceStr?: null | string
  /**
   * 订单编码
   */
  orderCode?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 签名
   */
  paySign?: null | string
  /**
   * 签名方式
   */
  signType?: null | string
  /**
   * 时间戳
   */
  timeStamp?: null | string
  [property: string]: any
}
/**
 * QueryMyOrderPageDTO
 */
export interface QueryMyOrderPageDTO {
  /**
   * 房间数
   */
  numrooms: number
  /**
   * 预订时间
   */
  bookTime?: null | string
  /**
   * 取消截止日期
   */
  cancelCutoffDate?: null | string
  /**
   * 入住日期
   */
  checkIn?: null | string
  /**
   * 离店日期
   */
  checkOut?: null | string
  /**
   * 确认单
   */
  confirmation?: string
  /**
   * 确认号
   */
  confirmIds?: string[] | null
  /**
   * 担保金 元
   */
  earnestMoney?: number | null
  /**
   * 入住人信息
   */
  guestList?: Guest[] | null
  hotelId?: null | string
  /**
   * 酒店会员号
   */
  hotelMembershipNo?: null | string
  hotelName?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 订单状态
   */
  orderStatus?: OrderStatus
  /**
   * 支付过期时间
   */
  payExpireTime?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 支付方式
   */
  payType?: PayType
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 预付金额 元
   */
  prePayPrice?: number | null
  /**
   * 实付金额 元
   */
  realPayPrice?: number | null
  /**
   * 房型图片
   */
  roomImage?: null | string
  /**
   * 房型名
   */
  roomName?: null | string
  /**
   * rp名
   */
  rpName?: null | string
  /**
   * 总价
   */
  totalPrice?: number | null
  [property: string]: any
}

export enum OrderStatusName {
  BOOKING = '待入住',
  CANCEL = '已取消',
  CHECK_IN = '入住中',
  CHECK_OUT = '已完成',
  CONFIRMING = '确认中',
  WAIT_PAY = '待支付',
}
export enum PayTypeName {
  CREDITCARD_PAY = '信用卡担保',
  FIRST_NIGHT_PAY = '微信首晚担保',
  PRE_PAY = '预付',
}
/**
 * TravelOrderHotelDTO
 */
export interface TravelOrderHotelDTO {
  /**
   * 酒店地址
   */
  address?: null | string
  /**
   * 预定入住日期
   */
  arrivalDate?: null | string
  /**
   * 床型
   */
  bedType?: null | string
  /**
   * 取消原因
   */
  cancelCause?: null | string
  /**
   * 取消描述
   */
  cancelDesc?: null | string
  /**
   * 取消规则
   */
  cancelPolicy?: PrepayResult
  /**
   * 取消时间
   */
  cancelTime?: null | string
  /**
   * 完成时间
   */
  completionTime?: null | string
  createTime?: null | string
  /**
   * 预定离店日期
   */
  departureDate?: null | string
  /**
   * 房型描述
   */
  description?: null | string
  /**
   * 酒店编码
   */
  hotelCode?: null | string
  /**
   * 酒店id
   */
  hotelId?: null | string
  /**
   * 酒店图片
   */
  hotelImageUrl?: null | string
  /**
   * 酒店名称
   */
  hotelName?: null | string
  /**
   * 主键
   */
  id?: null | string
  lat?: null | string
  lng?: null | string
  /**
   * 每日价
   */
  nightlyRates?: NightlyRate[] | null
  /**
   * 房间数量
   */
  numberOfRooms?: number | null
  /**
   * 订单编号
   */
  orderCode?: null | string
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 酒店手机号
   */
  phone?: null | string
  /**
   * rpId
   */
  ratePlanId?: null | string
  /**
   * rp名
   */
  ratePlanName?: null | string
  /**
   * 退款原因
   */
  refundCause?: null | string
  /**
   * 退款描述
   */
  refundDesc?: null | string
  /**
   * 实际退款时间
   */
  refundEndTime?: null | string
  /**
   * 微信支付退款号
   */
  refundId?: null | string
  /**
   * 退款金额, 单位元
   */
  refundPrice?: Money
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款发起时间
   */
  refundStartTime?: null | string
  /**
   * 字典bikecat_order_refund_status 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 评价对象
   */
  review?: Review
  /**
   * 房型面积
   */
  roomArea?: null | string
  /**
   * room描述
   */
  roomDescription?: null | string
  /**
   * 房型id
   */
  roomId?: null | string
  /**
   * 房型名称
   */
  roomName?: null | string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 任务状态 字典bikecat_task_business_status
   */
  taskStatus?: TaskStatus
  totalPrice?: number | null
  /**
   * 微信支付系统生成的订单号
   */
  transactionId?: null | string
  /**
   * 用户id
   */
  userId?: null | string
  [property: string]: any
}

/**
 * 取消规则
 *
 * PrepayResult
 */
export interface PrepayResult {
  /**
   * 取消规则
   */
  cancelDescription?: null | string
  /**
   * 取消规则标签
   */
  cancelTag?: null | string
  /**
   * 取消类型 1：免费取消；2：收费取消，3：限时取消，4：不可取消
   */
  cancelType?: number | null
  /**
   * 取消规则明细
   */
  ladderParseList?: LadderParse[] | null
  /**
   * 是否使用阶梯担保规则
   */
  ladderVouch?: boolean | null
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.LadderParse
 *
 * LadderParse
 */
export interface LadderParse {
  /**
   * 扣费值（国际现付的是原币，预付对客的是人民币，预付对酒店的是原币）
   */
  amount?: number | null
  /**
   * 扣费值（人民币）
   */
  amountRmb?: number | null
  /**
   * 开始时间
   */
  beginTime?: number | null
  /**
   * 扣费类型
   * 0:不扣费；1:金额；2：比例；3：首晚房费；
   */
  cutType?: number | null
  /**
   * 扣费值（原始币种）
   */
  cutValue?: number | null
  /**
   * 结束时间
   */
  endTime?: number | null
  /**
   * 汇率
   */
  exchangeRate?: number | null
  /**
   * 短文案
   */
  shortDesc?: null | string
  [property: string]: any
}
/**
 * 任务状态 字典bikecat_task_business_status
 */
export enum TaskStatus {
  Booking = 'BOOKING',
  Cancel = 'CANCEL',
  CheckIn = 'CHECK_IN',
  Complete = 'COMPLETE',
  Pending = 'PENDING',
}

export interface MessageDto {
  /**
   * 取消通知
   */
  cancelMessage?: CancelMessage
  /**
   * 担保金退回通知
   */
  earnestMessage?: EarnestMessage
  /**
   * 房费退改通知
   */
  roomPricaChangeMessage?: RoomPricaChangeMessage
  [property: string]: any
}

/**
 * 取消通知
 *
 * CancelMessage
 */
export interface CancelMessage {
  /**
   * 消息
   */
  message?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: null | string
  /**
   * 标题
   */
  title?: null | string
  [property: string]: any
}
