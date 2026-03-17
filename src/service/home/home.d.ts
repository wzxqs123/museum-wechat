/*
 * @Author: Czy
 * @Date: 2024-08-22 10:23:17
 * @FilePath: /museum-wechat/src/service/home/home.d.ts
 *
 */

import { Review } from '../hotel/hotel.d'

export interface IScenic {
  /**
   * 景点地址
   */
  address: string
  /**
   * 景点定位的城市
   */
  cityName: string
  /**
   * 景点id
   */
  id: string
  /**
   * 景点名称
   */
  name: string
  /**
   * 景点图片
   */
  picture: string
  /**
   * 景点标签
   */
  tags: string[]
  /**
   * 综合评分
   */
  genericGrade: number
  /**
   * 星级
   */
  star: number
  [property: string]: any
}

// 模糊查询景点
export interface IVagueScenic {
  /**
   * 景点id
   */
  id: string
  /**
   * 景点名称
   */
  name: string
  cityName: string
  /**
   * 综合评分
   */
  genericGrade: number
  lowPrice: number
  /**
   * 景点图片
   */
  picture: string
  categoryId: string
}

// 精选城市
export interface PosCityList {
  /**
   * 城市编码
   */
  cityCode?: string
  /**
   * 城市名
   */
  cityName?: string
  /**
   * 城市图片
   */
  address?: string
  longAddress?: string
  // 经度
  longitude?: number
  // 纬度
  latitude?: number
  adCode?: string
  cityId?: string
}

/**
 * ELongHotelKeyWordDTOReq
 */
export interface ELongHotelKeyWordDTOReq {
  /**
   * 城市ID，可以从hotel.destination接口或者GEO静态数据中获取
   */
  cityId?: null | string
  /**
   * 用户设备ID，用户设备的唯一识别号，可以是mac地址，手机也可以是IMEI，一般不需要传入
   */
  deviceId?: null | string
  /**
   * 是否返回酒店集团，是否获取酒店集团、品牌，默认为false
   */
  isNeedBrandGroup?: boolean | null
  /**
   * 是否返回更多类型，是否获取更多类型，默认为false
   */
  isNeedMoreType?: boolean | null
  /**
   * 是否同一城市，传入的经纬度坐标是否在CityId指定的城市范围内
   */
  isSameCity?: boolean | null
  /**
   * 纬度，IsSameCity为true时不可为空，百度坐标系
   */
  latitude?: number | null
  /**
   * 经度，IsSameCity为true时不可为空，百度坐标系
   */
  longitude?: number | null
  /**
   * 用户系统类型，可传入Android、IOS、PC、Other中的任意一个
   */
  osType?: null | string
  /**
   * 用户输入的关键字
   */
  queryText?: null | string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.elonghotel.dto.ELongHotelKeyWordDTO
 *
 * ELongHotelKeyWordDTO
 */
export interface ELongHotelKeyWordDTO {
  /**
   * poi地址信息，仅当关键字类型为POI时有效，其他时候返回为空
   */
  address?: null | string
  /**
   * 酒店距离用户的距离，仅当传入坐标且关键字类型为酒店时有效
   */
  distance?: null | string
  /**
   * 筛选项类型，在IsKeywordFilter为true时有效，作为hotel.filter接口入参
   */
  filterType?: number | null
  /**
   * 集团名称，仅当Type为13时有值
   */
  groupName?: null | string
  /**
   * 酒店ID，仅当关键字类型为酒店时有效，其他时候返回为空
   */
  hotelId?: null | string
  /**
   * 是否包含筛选项，即这个关键字是否更为细致的筛选项
   */
  isKeywordFilter?: boolean | null
  /**
   * 纬度，百度坐标系
   */
  lat?: null | string
  /**
   * 经度，百度坐标系
   */
  lng?: null | string
  /**
   * 酒店所属商圈，仅当关键字类型为酒店且艺龙维护了该酒店商圈后才会返回
   */
  mallName?: null | string
  /**
   * 关键字名称
   */
  name?: null | string
  /**
   * 酒店点评分，满分5分，仅当关键字类型是酒店时有效，其他类型返回为空
   */
  score?: null | string
  /**
   * 酒店星级，仅在关键字类型为酒店时使用，其他类型本字段均为0
   */
  starInfo?: number | null
  /**
   * 关键字类型
   */
  type?: Type
  review?: Review
  [property: string]: any
}

/**
 * 关键字类型
 */
export enum Type {
  AdministrativeDivision = 'AdministrativeDivision',
  AirportOrStation = 'AirportOrStation',
  BedType = 'BedType',
  Brand = 'Brand',
  BusinessDistrict = 'BusinessDistrict',
  Facility = 'Facility',
  Group = 'Group',
  Hospital = 'Hospital',
  Hotel = 'Hotel',
  Poi = 'POI',
  ScenicSpot = 'ScenicSpot',
  School = 'School',
  StarRating = 'StarRating',
  SubwayStation = 'SubwayStation',
  Theme = 'Theme',
  TouristAttraction = 'TouristAttraction',
}

/**
 * ELongHotelDestinationDTOReq
 */
export interface ELongHotelDestinationDTOReq {
  /**
   * 用户设备的唯一识别号，可以是mac地址，手机也可以是IMEI，一般不需要传入
   */
  deviceId?: null | string
  /**
   * 可传入Android、IOS、PC、Other中的任意一个
   */
  OSType?: null | string
  /**
   * 用户输入的关键字
   */
  queryText?: null | string
  /**
   * 在哪个范围进行目的地匹配检索。
   * 0-国内
   * 1-国际
   * 2-国内国际混排，国内优先
   * 3-国内国际混排，国际优先
   */
  SugOrientation?: number | null
  [property: string]: any
}

export interface ELongHotelDestinationDTO {
  /**
   * POI地址信息，目的地的地址信息描述
   */
  address?: null | string
  /**
   * 酒店基本属性，仅在RegionType为4时有效
   */
  baseAttr?: BaseAttr
  /**
   * 目的地名称，sug展示的目的地名称，一般是 RegionNameCn，ParentNameCn
   */
  composedName?: null | string
  /**
   * 对应筛选项的ID
   */
  filterId?: number | null
  /**
   * 对应筛选项的类型
   * 3-品牌
   * 4-行政区
   * 5-商圈
   * 6-POI(大学、周边游[风景区]、汽车站、火车站
   */
  filterType?: number | null
  /**
   * 父级目的地ID
   */
  parentId?: null | string
  /**
   * 父级目的地中文名
   */
  parentNameCn?: null | string
  /**
   * 目的地ID
   */
  regionId?: null | string
  /**
   * 目的地中文名
   */
  regionNameCn?: null | string
  /**
   * 目的地展示类型，含义和用法与RegionType相同，使用RegionType即可
   */
  regionShowType?: number | null
  /**
   * 目的地类型
   * 0-城市 1-行政区 2-景区 3-商圈
   * 4-酒店 5-地点 6-医院 7-学校
   * 8-景点 9-地铁站 10-机场/车站 12-品牌
   * 13-集团
   */
  regionType?: number | null
  /**
   * 目的地英文名
   */
  sugEn?: null | string
  /**
   * sug类型，搜索的范围
   * 搜索的范围
   * 0-国内
   * 1-国际
   */
  sugOrigin?: number | null
  [property: string]: any
}

/**
 * 酒店基本属性，仅在RegionType为4时有效
 *
 * BaseAttr
 */
export interface BaseAttr {
  mallName?: null | string
  /**
   * 满分5分，与艺龙官网的评分相同
   */
  score?: null | string
  [property: string]: any
}
