/**
 * VoiceScenicInfoRes
 */
export interface VoiceScenicInfoRes {
  /**
   * 地址
   */
  address?: null | string
  /**
   * 创建时间
   */
  createTime?: null | string
  /**
   * 拓展信息
   */
  ext?: Array<Array<{ [key: string]: any }[]>> | null
  /**
   * 景点星级(-1，未知，0:无，1，2，3，4，5)
   */
  grade?: number | null
  /**
   * 景点 ID
   */
  id?: null | string
  /**
   * 导览文本
   */
  introVoiceText?: null | string
  /**
   * 纬度
   */
  latitude?: number | null
  /**
   * 经度
   */
  longitude?: number | null
  /**
   * 景点地图资产
   */
  mapAssets?: Array<Array<{ [key: string]: any }[]>> | null
  /**
   * 地图图片 URL
   */
  mapImgUrl?: null | string
  /**
   * 地图图片左下角纬度
   */
  mapLeftBottomLat?: number | null
  /**
   * 地图图片左下角经度
   */
  mapLeftBottomLng?: number | null
  /**
   * 地图图片右上角纬度
   */
  mapRightTopLat?: number | null
  /**
   * 地图图片右上角经度
   */
  mapRightTopLng?: number | null
  /**
   * 地图缩放标记，默认可缩放（1：有，0：无）
   */
  mapScaleStatus?: number | null
  /**
   * 景点标题
   */
  name?: null | string
  /**
   * 开放时间
   */
  openTimeDesc?: null | string
  /**
   * 景点电话
   */
  scenicTel?: null | string
  /**
   * 景点类型描述
   */
  scenicTypeDesc?: null | string
  /**
   * 来源平台
   */
  sourcePlatformCode?: null | string
  /**
   * 子景点列表
   */
  subList?: SubScenicItem[] | null
  /**
   * 缩略图
   */
  thumbnail?: null | string
  /**
   * 语音文本 URL
   */
  voiceFileUrl?: string
  /**
   * 语音讲解标记（1：有，0：无）
   */
  voiceFlag?: number | null
  /**
   * 语音秒数
   */
  voiceSeconds?: number
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.voicescenic.dto.VoiceSubScenicListDTO.SubScenicItem
 *
 * SubScenicItem
 */
export interface SubScenicItem {
  /**
   * 是否可以试听
   */
  canTryListen?: boolean | null
  /**
   * 创建时间
   */
  createTime?: null | string
  /**
   * 是否免费 false不免费 true免费
   */
  free?: boolean | null
  /**
   * 子景点 ID
   */
  id?: null | string
  /**
   * 纬度
   */
  latitude?: number | null
  /**
   * 是否锁定 false未锁定 true已锁定
   */
  locked?: boolean | null
  /**
   * 经度
   */
  longitude?: number | null
  /**
   * 景点标题
   */
  name?: null | string
  /**
   * 父景点 ID
   */
  parentScenicId?: null | string
  /**
   * 缩略图
   */
  thumbnail?: null | string
  /**
   * 语音讲解标记（1：有，0：无）
   */
  voiceFlag?: number | null
  /**
   * 语音秒数
   */
  voiceSeconds?: number
  [property: string]: any
}

/**
 * VoiceSubScenicInfoDTO
 */
export interface VoiceSubScenicInfoDTO {
  /**
   * 创建时间
   */
  createTime?: null | string
  /**
   * 子景点 ID
   */
  id?: null | string
  /**
   * 导览文本
   */
  introVoiceText?: null | string
  /**
   * 纬度
   */
  latitude?: number | null
  /**
   * 经度
   */
  longitude?: number | null
  /**
   * 景点标题
   */
  name?: null | string
  /**
   * 父景点 ID
   */
  parentScenicId?: null | string
  /**
   * 缩略图
   */
  thumbnail?: null | string
  /**
   * 语音文本 URL
   */
  voiceFileUrl?: null | string
  /**
   * 语音讲解标记（1：有，0：无）
   */
  voiceFlag?: number | null
  /**
   * 语音秒数
   */
  voiceSeconds: number
  [property: string]: any
}

export interface IRangeValid {
  /**
   * 语音景点id
   */
  id: string
  /**
   * 纬度
   */
  latitude: number
  /**
   * 经度
   */
  longitude: number
  [property: string]: any
}
