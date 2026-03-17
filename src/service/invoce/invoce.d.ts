import { AddInvoceHead } from './invoce'
/**
 * OrderInvoceDTO
 */
export interface OrderInvoceDTO {
  /**
   * 接收邮箱
   */
  acceptEmail?: null | string
  /**
   * 地址
   */
  address?: null | string
  /**
   * 银行账号
   */
  bankAccount?: null | string
  /**
   * 银行名
   */
  bankName?: null | string
  /**
   * 入住时间
   */
  checkIn?: null | string
  /**
   * 离店时间
   */
  checkOut?: null | string
  /**
   * 开票内容
   */
  content?: null | string
  createTime?: null | string
  /**
   * 开票结束时间(发票发送时间)
   */
  endTime?: null | string
  /**
   * 发票文件
   */
  files?: InvoceFile[] | null
  /**
   * 入住人信息
   */
  guestList?: Guest[] | null
  /**
   * 发票抬头
   */
  headerName?: null | string
  /**
   * 类型,字典bikecat_head_type 企业,非企业性单位,个人
   */
  headerType?: null | string
  /**
   * 酒店名
   */
  hotelName?: null | string
  id?: null | string
  /**
   * 发票号码
   */
  invoiceNo?: null | string
  /**
   * 开票方
   */
  invoiceParty?: null | string
  /**
   * 订单编号
   */
  orderCode?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 电话
   */
  phone?: null | string
  /**
   * 开票金额, 单位元
   */
  price?: number | null
  /**
   * 是否重新开票
   */
  reinvoice?: boolean | null
  /**
   * 发票备注
   */
  remark?: null | string
  /**
   * 业务员备注
   */
  salemanRemark?: null | string
  /**
   * 开票开始时间
   */
  startTime?: null | string
  /**
   * 开票状态,字典bikecat_invoce_status INVOCING开票中,COMPLETED已完成
   */
  status?: null | string
  /**
   * 税号
   */
  taxNo?: null | string
  /**
   * 发票类型,字典bikecat_invoce_type
   */
  type?: null | string
  updateTime?: null | string
  [property: string]: any
}

/**
 * InvoceFile
 */
export interface InvoceFile {
  name?: null | string
  url?: null | string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.order.dto.HotelOrderDTO.Guest
 *
 * Guest
 */
export interface Guest {
  name?: null | string
  phone?: null | string
  [property: string]: any
}

/**
 * OrderInvoceHeadAddReq
 */
export interface AddInvoceHeadDto {
  /**
   * 地址
   */
  address?: null | string
  /**
   * 银行账号
   */
  bankAccount?: null | string
  /**
   * 银行名
   */
  bankName?: null | string
  /**
   * 抬头名
   */
  name: null | string
  /**
   * 需要增值税专用发票 0不需要 1需要
   */
  needAddTaxInvoce: number | null
  /**
   * 电话
   */
  phone?: null | string
  /**
   * 税号
   */
  taxNo?: null | string
  /**
   * 类型,字典bikecat_head_type 企业,非企业性单位,个人
   */
  type: null | string
  [property: string]: any
}

export interface OrderInvoceHeadDTO {
  /**
   * 地址
   */
  address?: null | string
  /**
   * 银行账号
   */
  bankAccount?: null | string
  /**
   * 银行名
   */
  bankName?: null | string
  createTime?: null | string
  id?: null | string
  /**
   * 抬头名
   */
  name?: null | string
  /**
   * 需要增值税专用发票 0不需要 1需要
   */
  needAddTaxInvoce?: number | null
  /**
   * 电话
   */
  phone?: null | string
  /**
   * 税号
   */
  taxNo?: null | string
  /**
   * 类型,字典bikecat_head_type 企业,非企业性单位,个人
   */
  type?: null | string
  updateTime?: null | string
  /**
   * 用户id
   */
  userId?: null | string
  [property: string]: any
}
