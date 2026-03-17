<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '预定订单',
  },
}
</route>
<!-- 预定 景点讲解 -->
<template>
  <view class="w-full h-[100vh] bg-[#F7F7F7]">
    <fly-navbar
      title="预定订单"
      textColor="#fff"
      linearGradient="linear-gradient(180deg, #5bb4e8 0%, #86D3F0 100%)"
    />
    <view
      :style="{ paddingTop: safeAreaInsets?.top + 44 + 'px' }"
      class="h-[345rpx] pb-[20rpx] head-bg"
    ></view>

    <scroll-view
      :scroll-y="true"
      enable-flex
      class="bg-[transparent] w-full flex flex-col justify-between fixed left-0 right-0"
      :style="{
        height: `calc( 100vh - ${safeAreaInsets?.top + 44}px)`,
        top: `${safeAreaInsets?.top + 44}px`,
      }"
    >
      <view class="pt-[20rpx] pb-[10rpx] px-[32rpx]">
        <view class="p-[32rpx] mb-[24rpx] bg-white rounded-[20rpx]">
          <view class="text-base font-bold mb-[20rpx]">
            {{ productDetail?.name ?? '-' }}
          </view>
          <view
            class="lh-[32rpx] text-[22rpx] text-[#999]"
            v-if="forms.explanationType != 'TALK_PHONE' || forms.reservationType !== 'SELF'"
          >
            请由上至下选择出行日期
            <text v-if="forms.explanationType != 'TALK_PHONE'">、讲师级别、团型</text>
            、场次
          </view>
        </view>

        <view class="p-[32rpx] mb-3 bg-white rounded-[20rpx]">
          <view class="mb-[40rpx]">
            <view class="mb-[32rpx] lh-[40rpx] text-[28rpx] font-bold">讲解类型</view>
            <view class="flex gap-x-[24rpx]">
              <view
                v-for="(explanationItem, explanationIndex) in explanationTypeList"
                :key="'reservationItem' + explanationIndex"
                class="box-border pos-relative flex items-center h-[80rpx] px-[32rpx] mb-[20rpx] bg-[#F7F7F7] lh-[80rpx] border border-solid border-[#F7F7F7] rounded-[12rpx] last:mb-0"
                :class="
                  forms.explanationType === explanationItem.code
                    ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]'
                    : ''
                "
                @tap="explanationTypeTap(explanationItem.code, explanationItem.id)"
              >
                <view
                  v-if="forms.explanationType === explanationItem.code"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view class="text-[26rpx]">{{ explanationItem.name }}</view>
              </view>
            </view>
          </view>

          <view class="mb-[40rpx]">
            <view class="mb-[32rpx] flex items-center justify-between">
              <text class="text-[28rpx] font-bold">预订方式</text>
              <view class="flex items-center" @tap="openRefundModifyRules">
                <view class="lh-[40rpx] text-[#576B95] text-[26rpx]">取消订单政策</view>
                <wd-icon name="arrow-right" size="32rpx" color="#576B95"></wd-icon>
              </view>
            </view>
            <view class="flex gap-x-[24rpx]">
              <view
                v-for="(reservationItem, reservationIndex) in reservationTypeList"
                :key="'reservationItem' + reservationIndex"
                class="box-border pos-relative flex items-center h-[80rpx] px-[32rpx] mb-[20rpx] bg-[#F7F7F7] lh-[80rpx] border border-solid border-[#F7F7F7] rounded-[12rpx] last:mb-0"
                :class="
                  forms.reservationType === reservationItem.value
                    ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]'
                    : ''
                "
                @tap="reservationTypeTap(reservationItem.value)"
              >
                <view
                  v-if="forms.reservationType === reservationItem.value"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view class="mr-[8rpx] text-[26rpx]">{{ reservationItem.label }}</view>
                <wd-icon
                  name="help-circle"
                  size="28rpx"
                  color="#B2B2B2"
                  @tap.stop="openReservationTypePopup(reservationItem.value)"
                ></wd-icon>
              </view>
            </view>
          </view>

          <view class="mb-[40rpx]" v-if="(!isSelfReservation && !isArtificial) || isArtificial">
            <view class="mb-[32rpx] lh-[40rpx] text-[28rpx] font-bold">选择日期</view>
            <view class="flex justify-between">
              <view
                v-for="(dateItem, dateIndex) in threeDateList"
                :key="'dateItem' + dateIndex"
                class="box-border flex flex-col justify-center items-center pos-relative w-[166rpx] h-[88rpx] border border-solid border-[#E5E5E5] rounded-[12rpx]"
                :class="
                  forms.date == dateItem.date ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]' : ''
                "
                @tap="onDateSelect(dateItem)"
              >
                <view
                  v-if="forms.date == dateItem.date"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view
                  class="flex lh-[32rpx] text-[22rpx]"
                  :class="
                    dateItem.status == 1 || dateItem.status == 2 ? 'text-[#999]' : 'text-[#333]'
                  "
                >
                  <view v-if="dateIndex == 0">今天</view>
                  <view v-if="dateIndex == 1">明天</view>
                  <view v-if="dateIndex == 2">周{{ parseTime(dateItem.date, '{a}') }}</view>
                  <view class="ml-1">{{ dayjs(dateItem.date).format('MM-DD') }}</view>
                </view>
                <template v-if="dateItem.status == 1">
                  <!-- 不可约 -->
                  <view class="h-[36rpx] lh-[48rpx] text-[#999] text-[22rpx]">不可约</view>
                </template>
                <template v-if="dateItem.status == 2 || dateItem.status == 3">
                  <!-- 已约满、余为紧张 -->
                  <view class="h-[36rpx] lh-[48rpx] text-[#F05656] text-[22rpx]">
                    {{ `${dateItem.status == 2 ? '已约满' : '余为紧张'}` }}
                  </view>
                </template>
                <template v-if="dateItem.status == 4">
                  <!-- 充足 -->
                  <view class="flex items-baseline h-[36rpx] text-[#FF7F36]">
                    <view class="text-[22rpx]">￥</view>
                    <view class="mr-1 font-bold text-[34rpx]">{{ dateItem.price }}</view>
                    <view class="text-[22rpx]">起</view>
                  </view>
                </template>
              </view>
              <wd-calendar
                type="date"
                v-model="calendarVal"
                use-default-slot
                :min-date="dayjs().valueOf()"
                :max-date="dayjs().add(59, 'day').valueOf()"
                :formatter="formatter"
                @confirm="handleConfirm"
                :show-confirm="false"
              >
                <view
                  class="box-border flex items-center h-[88rpx] pl-[20rpx] border border-solid border-[#E5E5E5] rounded-[12rpx]"
                >
                  <view class="lh-[32rpx] text-[22rpx]">
                    更多
                    <br />
                    日期
                  </view>
                  <wd-icon name="arrow-right" size="32rpx" color="#B2B2B2"></wd-icon>
                </view>
              </wd-calendar>
            </view>
          </view>
          <view class="mb-[40rpx]" v-if="(!isSelfReservation && !isArtificial) || isArtificial">
            <view class="mb-[32rpx] lh-[40rpx] text-[28rpx] font-bold">选择场次</view>
            <view class="flex">
              <view
                v-for="(seasionItem, seasionIndex) in allProductAttrObj.seasionList"
                :key="'seasionItem' + seasionIndex"
                class="box-border pos-relative w-[148rpx] h-[80rpx] mr-[10rpx] bg-[#F7F7F7] lh-[80rpx] text-[22rpx] text-center border border-solid border-[#F7F7F7] rounded-[12rpx] last:mr-0"
                :class="
                  forms.sessionId == seasionItem.id
                    ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]'
                    : ''
                "
                @tap="onAttrSelect(seasionItem, 'sessionId')"
              >
                <view
                  v-if="forms.sessionId == seasionItem.id"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view :class="seasionItem.isDisabled ? 'text-[#999]' : 'text-[#333]'">
                  {{ seasionItem.value }}
                </view>
              </view>
            </view>
          </view>
          <view class="mb-[40rpx]" v-if="isArtificial">
            <view class="flex justify-between mb-[32rpx]">
              <view class="flex items-center">
                <view class="mr-[12rpx] lh-[40rpx] text-[28rpx] font-bold">选择讲师</view>
              </view>
            </view>
            <view class="flex">
              <view
                v-for="(teacherItem, teacherIndex) in allProductAttrObj.teacherList"
                :key="'teacherItem' + teacherIndex"
                class="box-border pos-relative w-[148rpx] h-[80rpx] mr-[10rpx] bg-[#F7F7F7] lh-[80rpx] text-[26rpx] font-bold text-center border border-solid border-[#F7F7F7] rounded-[12rpx] last:mr-0"
                :class="
                  forms.teacherLevelId == teacherItem.id
                    ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]'
                    : ''
                "
                @tap="
                  teacherItem.isDisabled === false && onAttrSelect(teacherItem, 'teacherLevelId')
                "
              >
                <view
                  v-if="forms.teacherLevelId == teacherItem.id"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view
                  :class="
                    teacherItem.isDisabled || !forms.sessionId ? 'text-[#999]' : 'text-[#333]'
                  "
                >
                  {{ teacherItem.value }}
                </view>
              </view>
            </view>
          </view>

          <view class="mb-[40rpx]" v-if="isArtificial">
            <view class="flex justify-between mb-[32rpx]">
              <view class="flex items-center" @tap="openGroupDesc">
                <view class="mr-[12rpx] lh-[40rpx] text-[28rpx] font-bold">选择团型</view>
                <wd-icon name="help-circle" size="28rpx" color="#B2B2B2"></wd-icon>
              </view>
            </view>
            <view class="flex">
              <view
                v-for="(teamItem, teamIndex) in allProductAttrObj.teamList"
                :key="'teamItem' + teamIndex"
                class="box-border pos-relative w-[148rpx] h-[80rpx] mr-[10rpx] bg-[#F7F7F7] lh-[80rpx] text-[26rpx] font-bold text-center border border-solid border-[#F7F7F7] rounded-[12rpx] last:mr-0"
                :class="
                  forms.teamId == teamItem.id ? '!bg-[rgba(91,180,232,0.1)] !border-[#5BB4E8]' : ''
                "
                @tap="onAttrSelect(teamItem, 'teamId')"
              >
                <view
                  v-if="forms.teamId == teamItem.id"
                  class="pos-absolute left-[-1rpx] top-[-8rpx] w-[28rpx] h-[28rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/package-select.png"
                    mode="scaleToFill"
                    class="block w-[28rpx] h-[28rpx]"
                  />
                </view>
                <view
                  :class="
                    teamItem.isDisabled || !forms.teacherLevelId ? 'text-[#999]' : 'text-[#333]'
                  "
                >
                  {{ teamItem.value }}
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view
        class="box-border pos-sticky bottom-0 left-0 right-0 z-[3] bg-white"
        :style="{
          borderTop: '1rpx solid rgba(0,0,0,0.1)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }"
      >
        <view class="box-border flex items-center justify-end w-full h-[112rpx] px-[32rpx]">
          <view class="flex" :class="forms.price ? 'items-baseline' : 'items-center'">
            <view v-if="forms.price" class="text-[#FF7F36] text-[28rpx] font-bold">￥</view>
            <view class="text-[#FF7F36] text-[56rpx] font-bold">{{ forms.price ?? '-' }}</view>
            <view class="text-[#666] text-[22rpx] ml-1">/位</view>
          </view>
          <view class="ml-4">
            <wd-button custom-class="bg-[#5BB4E8]" @tap="onSubmit">下一步</wd-button>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
  <!-- 咨询 -->
  <customer-fab />
  <!-- 退改规则 -->
  <refund-modify-rules-popup ref="refundModifyRulesRef"></refund-modify-rules-popup>
  <!-- 团型说明 -->
  <group-desc-popup ref="groupDescRef"></group-desc-popup>
  <!-- 自行预订门票 -->
  <self-booking-popup ref="selfBookingRef"></self-booking-popup>
  <!-- 需要门票代订服务 -->
  <ticket-booking-service-popup ref="ticketBookingServiceRef"></ticket-booking-service-popup>
  <!-- 门票代订服务说明 -->
  <ticket-booking-service-desc-popup
    ref="ticketBookingServiceDescRef"
    @onSuccess="onLoginAccount"
  ></ticket-booking-service-desc-popup>
  <!-- 底部安全区 -->
</template>

<script lang="ts" setup>
import { currRoute, parseTime } from '@/utils/index'
import {
  GetProductInfo,
  GetProductSkuId,
  ReservationTicket,
  SessionGenerateSkuId,
} from '@/service/product/product'
import { ProductInfo } from '@/service/product/product.d'
import {
  productDateList,
  teacherLevel,
  productAttrInfo,
  productTeam,
  productSeesion,
  productSku,
  GetCommodityList,
} from '@/service/package-select/package-select'
import {
  DateList,
  ProductSkuSel,
  ProductAttrInfo,
  ReservationType,
  AttrInfoListItem,
  ExplanationType,
  PackageInfo,
} from '@/service/package-select/package-select.d'
import { GetCategoryList } from '@/service/details/details'
import dayjs from 'dayjs'
import { useToast } from 'wot-design-uni'
import { useUserStore, useBookInfo } from '@/store'

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getWindowInfo()
const { travelCatInfo } = useUserStore()
const { setPackageInfo, setProductDetail } = useBookInfo()
const toast = useToast()
const allItem = ref({
  id: 'all',
  value: '全部',
})
const productDetail = ref<ProductInfo>() // 产品详情
const todayDate = ref(dayjs().format('YYYY-MM-DD')) // 今天日期
const threeDateList = ref<DateList[]>([]) // 三天的时间列表
const dateList = ref<DateList[]>([]) // 日历时间的数据列表
const forms = ref<Partial<ProductSkuSel>>({}) // 表单数据
const calendarVal = ref<number | null>()
const allProductAttrObj = ref<Partial<ProductAttrInfo>>({})
const explanationTypeList = ref([])
const queryScenicId = ref<string>() // 景点ID
const subCategoryId = ref<string>() // 讲解的子类目ID
const curSubProductId = ref<string>() // 当前讲解的商品ID
const reservationTypeList = ref([
  {
    label: '自行预订门票',
    value: ReservationType.SELF,
  },
  {
    label: '需要门票代订服务',
    value: ReservationType.ENTRUST,
  },
])
const isArtificial = computed(() => forms.value.explanationType === ExplanationType.TALK_MANUAL) // 是否人工讲解
const isSelfReservation = computed(() => forms.value.reservationType === ReservationType.SELF) // 是否自行预定
const refundModifyRulesRef = ref()
const groupDescRef = ref()
const selfBookingRef = ref()
const ticketBookingServiceRef = ref()
const ticketBookingServiceDescRef = ref()
const packageInfo = ref<Partial<PackageInfo>>({
  skuId: '', // 产品skuId
  ticketSkuId: '', //门票skuId
})

const fetchProductInfo = () => {
  GetProductInfo({ id: forms.value.id }).then((res) => {
    const { productInfo } = res?.data || {}
    productDetail.value = productInfo
    setProductDetail(productInfo)
  })
}
let mobileTicketProductId = ref('') //手机讲解需要门票代 对应的代订门票商品id
const isMobileTicket = computed(() => forms.value.explanationType == 'TALK_PHONE')
// 获取产品对应的属性分组
const getProductAttrInfo = async () => {
  if (isMobileTicket.value) {
    mobileTicketProductId.value = (await reservationTicket()) as string
  }

  productAttrInfo({
    childCommodityId: isMobileTicket.value ? mobileTicketProductId.value : curSubProductId.value,
  }).then((res) => {
    allProductAttrObj.value = res?.data || {}

    allProductAttrObj.value.teacherList.unshift(JSON.parse(JSON.stringify(allItem.value)))
    allProductAttrObj.value.teamList.unshift(JSON.parse(JSON.stringify(allItem.value)))
    getDateList()
  })
}
const getDateList = () => {
  console.log(
    '进来222222',
    isMobileTicket.value,
    '-',
    mobileTicketProductId.value,
    '-',
    curSubProductId.value,
  )
  if (isMobileTicket.value && !mobileTicketProductId.value) return

  productDateList({
    id: isMobileTicket.value ? mobileTicketProductId.value : curSubProductId.value,
    beginDate: todayDate.value,
    endDate: dayjs(todayDate.value).add(59, 'day').format('YYYY-MM-DD'),
    categoryId: subCategoryId.value,
  }).then((res) => {
    dateList.value = res?.rows || []
    threeDateList.value = res?.rows.slice(0, 3) || []
    threeDateList.value.forEach((dateItem) => {
      if ((dateItem.status === 4 || dateItem.status === 3) && !forms.value.date) {
        // 展示的日期三天日期如果是可选的日期，并且没有选择日期，默认选中第一个可选择的日期
        forms.value.date = dayjs(dateItem.date).format('YYYY-MM-DD')
        if (!isArtificial.value && forms.value.reservationType === ReservationType.ENTRUST) {
          forms.value.price = undefined
          packageInfo.value.price = undefined
        }
        getSeesion()
      }
    })
  })
}
// 点击日期选择获取对应的可选讲师ids
const getTeacher = () => {
  packageInfo.value.date = forms.value.date

  packageInfo.value.price = forms.value.price

  forms.value.teacherLevelId = undefined
  forms.value.teamId = undefined

  const { date } = forms.value
  teacherLevel({
    id: isMobileTicket.value ? mobileTicketProductId.value : curSubProductId.value,
    date,
    sessionId: forms.value.sessionId,
  }).then((res) => {
    let sum = 0
    allProductAttrObj.value.teacherList.forEach((item) => {
      if (item.id !== 'all') {
        if (res.rows.includes(item.id)) {
          item.isDisabled = false
          sum += 1
        } else {
          item.isDisabled = true
        }
      }
    })
    if (sum > 0) {
      allProductAttrObj.value.teacherList[0].isDisabled = false
      forms.value.teacherLevelId = 'all'
      packageInfo.value.teacher = {
        id: allProductAttrObj.value.teacherList?.[1].id,
        name: allProductAttrObj.value.teacherList?.[1].value,
      }
      getTeam()
    } else {
      allProductAttrObj.value.teacherList[0].isDisabled = true
      forms.value.teacherLevelId = undefined
    }
  })
}
// 点击讲师获取对应的可选团型ids
const getTeam = () => {
  const { id, date, teacherLevelId } = forms.value
  if (teacherLevelId) {
    forms.value.teamId = undefined
    productTeam({
      id: curSubProductId.value,
      date,
      sessionId: forms.value.sessionId,
      teacherLevelId:
        teacherLevelId === 'all' ? allProductAttrObj.value.teacherList?.[1].id : teacherLevelId,
    }).then((res) => {
      let sum = 0
      allProductAttrObj.value.teamList.forEach((item) => {
        if (item.id !== 'all') {
          if (res.rows.includes(item.id)) {
            item.isDisabled = false
            sum += 1
          } else {
            item.isDisabled = true
          }
        }
      })
      if (sum > 0) {
        allProductAttrObj.value.teamList[0].isDisabled = false
        forms.value.teamId = 'all'
        packageInfo.value.team = {
          id: allProductAttrObj.value.teamList?.[1].id,
          name: allProductAttrObj.value.teamList?.[1].value,
        }
        // getSeesion()
        produceSku()
      } else {
        allProductAttrObj.value.teamList[0].isDisabled = true
        forms.value.teamId = undefined
      }
    })
  }
}
// 点击团型获取对应的可选场次ids
const getSeesion = () => {
  const { date } = forms.value
  forms.value.sessionId = undefined
  forms.value.teacherLevelId = undefined
  forms.value.teamId = undefined
  if (!date) {
    return
  }
  console.log('进来11111', isMobileTicket.value, mobileTicketProductId.value, curSubProductId.value)

  productSeesion({
    id: isMobileTicket.value ? mobileTicketProductId.value : curSubProductId.value,
    date,
  }).then((res) => {
    allProductAttrObj.value.seasionList.forEach((item) => {
      if (res.rows.includes(item.id)) {
        item.isDisabled = false
      } else {
        item.isDisabled = true
      }
    })
  })
}
const onDateSelect = (dateItem: DateList) => {
  if (
    (dateItem.status === 4 || dateItem.status === 3) &&
    dateItem.quantity != 0 &&
    forms.value.date !== dateItem.date
  ) {
    forms.value.price = undefined
    forms.value.date = dateItem.date
    if (!isArtificial.value && forms.value.reservationType === ReservationType.ENTRUST) {
      forms.value.price = undefined
      packageInfo.value.price = undefined
    }
    getSeesion()
  }
}

const formatter = (day) => {
  const time = dayjs(day.date).format('YYYY-MM-DD')

  if (time === todayDate.value) {
    day.topInfo = '今天'
  }
  dateList.value.forEach((dateListItem) => {
    const dataListItemTime = dayjs(dateListItem.date).format('YYYY-MM-DD')
    if (dataListItemTime === time) {
      if (dateListItem.status == 1) {
        // 不可约
        day.bottomInfo = '不可约'
        day.bottomColor = '#CACACA'
        day.disabled = true
      } else if (dateListItem.status === 2) {
        // 已约满
        day.bottomInfo = '已约满'
        day.bottomColor = '#F05656'
        day.disabled = true
      } else if (dateListItem.status === 3) {
        // 余为紧张
        day.bottomInfo = '余为紧张'
        day.bottomColor = '#F05656'
      } else if (dateListItem.status === 4) {
        // 充足
        day.bottomInfo = `￥${dateListItem.price}`
        day.bottomColor = '#FF5D15'
      }
    }
  })

  return day
}

function handleConfirm({ value }) {
  forms.value.date = dayjs(value).format('YYYY-MM-DD')

  getSeesion()
  const allDateArr = dateList.value.find((item) => item.date === forms.value.date)

  if (!isArtificial.value && forms.value.reservationType === ReservationType.ENTRUST) {
    forms.value.price = undefined
    packageInfo.value.price = undefined
  }
  const threeDateArr = threeDateList.value.map((item) => {
    return item.date
  })

  if (!threeDateArr.includes(forms.value.date)) {
    if (allDateArr) {
      // 将选中的日期替换掉原来的第三个子项的日期
      threeDateList.value[2] = allDateArr
    }
  }
}
const openRefundModifyRules = () => {
  refundModifyRulesRef.value.showPopup()
}
const openGroupDesc = () => {
  groupDescRef.value.showPopup()
}
// 切换讲解类型
const explanationTypeTap = (value: string, id: string) => {
  if (!value || !id) return
  console.log('zzzzzzzzzzz', value, id)

  if (id === subCategoryId.value) return
  // 切换讲解类型清空场次
  forms.value.sessionId = undefined

  forms.value.price = undefined
  forms.value.date = undefined
  forms.value.teacherLevelId = undefined
  forms.value.teamId = undefined
  forms.value.explanationType = value
  subCategoryId.value = id
  packageInfo.value.explanationType = value

  setTimeout(() => {
    fetchScenicCommodityList()
    fetchProductSkuId()
  }, 500)
}
const reservationTypeTap = async (value: string) => {
  // if (forms.value.date) {
  //   forms.value.reservationType = value
  //   packageInfo.value.reservationType = value
  // } else {
  //   toast.show('请选择日期')
  // }
  // 选择门票代订需要转换
  //  if (isMobileTicket.value) {
  //   mobileTicketProductId.value = (await reservationTicket()) as string
  //  }

  forms.value.reservationType = value
  packageInfo.value.reservationType = value
  if (!isArtificial.value) {
    forms.value.price = undefined
    packageInfo.value.price = undefined
  }

  if (!isArtificial.value && forms.value.reservationType === ReservationType.ENTRUST) {
    getSeesion()
  }
  fetchProductSkuId()
}
const openReservationTypePopup = (value: string) => {
  if (value === ReservationType.SELF) {
    selfBookingRef.value.showPopup()
  } else {
    ticketBookingServiceRef.value.showPopup()
  }
}
// 选择讲师/团型/场次
const onAttrSelect = (value: AttrInfoListItem, type: string) => {
  if (forms.value.date) {
    if (!value.isDisabled) {
      if (type === 'teacherLevelId') {
        forms.value.teacherLevelId = value.id
        packageInfo.value.teacher = {
          id: value.id,
          name: value.value,
        }
        if (isArtificial.value) {
          getTeam()
        }
      } else if (type === 'teamId') {
        if (forms.value.teacherLevelId) {
          forms.value.teamId = value.id
          packageInfo.value.team = {
            id: value.id,
            name: value.value,
          }
          if (isArtificial.value) {
            produceSku()
          }
        } else {
          toast.show('请选择讲师')
        }
      } else if (type === 'sessionId') {
        if (forms.value.date) {
          forms.value.sessionId = value.id
          packageInfo.value.seasion = {
            id: value.id,
            name: value.value,
          }
          if (isArtificial.value) {
            getTeacher()
          }

          // 如果是手机讲解且门票代订需要转换
          if (isMobileTicket.value) {
            sessionGenerateSkuId()
          }
        } else {
          toast.show('请选择团型')
        }
      }
    }
  } else {
    toast.show('请选择日期')
  }
}
//立即预定-点击场次-组合成skuId-(手机讲解-需要门票代订)
const sessionGenerateSkuId = () => {
  SessionGenerateSkuId({
    date: forms.value.date,
    id: mobileTicketProductId.value,
    sessionId: forms.value.sessionId,
  }).then((res) => {
    const { skuId, price } = res?.data || {}
    if (skuId) {
      forms.value.price = price

      packageInfo.value.price = price
      packageInfo.value.ticketSkuId = skuId
      packageInfo.value.date = forms.value.date
    }
  })
}

const produceSku = () => {
  const { date, teacherLevelId, teamId, sessionId } = forms.value
  productSku({
    id: curSubProductId.value,
    date,
    teacherLevelId:
      teacherLevelId === 'all' ? allProductAttrObj.value.teacherList?.[1].id : teacherLevelId,
    teamId: teamId === 'all' ? allProductAttrObj.value.teamList?.[1].id : teamId,
    sessionId,
  }).then((res) => {
    const { skuId, price } = res?.data || {}
    if (skuId) {
      forms.value.price = price

      packageInfo.value.price = price
      packageInfo.value.skuId = skuId
    }
  })
}
// 下一步
const onSubmit = () => {
  const nextStep = () => {
    if (packageInfo.value.skuId) {
      uni.removeStorageSync('selectTravelers') // 清除本地出行人和联系人缓存
      uni.removeStorageSync('selectContactsInfo')
      setPackageInfo(packageInfo.value)
      if (!isSelfReservation.value && !travelCatInfo.ticketReservation) {
        // 需要门票代订服务且第一次选择该服务
        openTicketBookingServiceDesc()
      } else {
        uni.navigateTo({
          url: '/pages-sub/fill-order/index',
        })
      }
    }
  }
  if (isArtificial.value) {
    // 如果是人工讲解
    if (!forms.value.date) {
      toast.show('请选择日期')
      return
    }
    if (!forms.value.sessionId) {
      toast.show('请选择场次')
      return
    }
    if (!forms.value.teacherLevelId) {
      toast.show('请选择讲师')
      return
    }
    if (!forms.value.teamId) {
      toast.show('请选择团型')
      return
    }
  } else {
    // 手机讲解
    if (!isSelfReservation.value) {
      if (!forms.value.date) {
        toast.show('请选择日期')
        return
      }
      if (!forms.value.sessionId) {
        toast.show('请选择场次')
        return
      }
    }
  }
  nextStep()
}
const onLoginAccount = () => {
  uni.navigateTo({
    url: '/pages-sub/login-account/index',
  })
  ticketBookingServiceDescRef.value.hidePopup()
}
// 打开门票代订服务说明
const openTicketBookingServiceDesc = () => {
  ticketBookingServiceDescRef.value.showPopup()
}
// 根据上级类目查询下级类目列表
const fetchCategoryList = () => {
  GetCategoryList(forms.value.categoryId).then((res) => {
    explanationTypeList.value = res?.rows || []
    forms.value.explanationType = res?.rows?.[0]?.code
    packageInfo.value.explanationType = res?.rows?.[0]?.code
    subCategoryId.value = res?.rows?.[0]?.id

    fetchScenicCommodityList()
  })
}
// 查讲解类型底下的商品
const fetchScenicCommodityList = () => {
  // let ScenicObj = explanationTypeList.value.filter((x) => x.code == 'TALK_PHONE')[0]

  GetCommodityList({
    productId: queryScenicId.value,
    categoryId: subCategoryId.value,
    categoryCode: forms.value.explanationType,
    parentCommodityId: forms.value.id,
  }).then((res) => {
    curSubProductId.value = res?.data

    if (curSubProductId.value) {
      fetchProductInfo()
      getProductAttrInfo()
    }
  })
}

// 根据商品id查询skuId, 只查第一条 手机讲解并且自行预定门票时获取该价格
const fetchProductSkuId = () => {
  if (!isArtificial.value && forms.value.reservationType === ReservationType.SELF) {
    GetProductSkuId(curSubProductId.value).then((res) => {
      const { originalPrice, id } = res?.data || {}
      forms.value.price = Number(originalPrice)
      packageInfo.value.price = Number(originalPrice)
      packageInfo.value.skuId = id
    })
  }
}
//根据商品id查询对应的代订门票商品id
const reservationTicket = () => {
  return new Promise((resolve, reject) => {
    ReservationTicket(curSubProductId.value)
      .then((res) => {
        resolve(res.data)
        // const { originalPrice, id } = res?.data || {}
        // forms.value.price = originalPrice
        // packageInfo.value.price = originalPrice
        // packageInfo.value.skuId = id
      })
      .catch((err) => reject(err.msg))
  })
}

watch(
  () => forms.value.date,
  (newVal) => {
    calendarVal.value = dayjs(newVal).valueOf()
  },
)
onLoad((e) => {
  const { query: { productId, categoryId, scenicId } = {} } = currRoute()

  queryScenicId.value = scenicId
  forms.value.id = productId
  forms.value.categoryId = categoryId
  forms.value.reservationType = ReservationType.SELF
  packageInfo.value.reservationType = ReservationType.SELF

  if (categoryId) {
    fetchCategoryList()
  }
})
</script>

<style lang="scss" scoped>
.head-bg {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  background: linear-gradient(180deg, #5bb4e8 0%, #c2fffb 81%, #f7f7f7 100%);
}
</style>
