<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '订单确认',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="h-[100vh] flex flex-col justify-between custom-bg">
    <view class="mb-[30rpx]">
      <fly-navbar title="订单确认" textColor="#fff" noFixed />
    </view>
    <view class="flex-auto h-0 flex flex-col justify-between">
      <view class="flex-auto h-0">
        <scroll-view scroll-y class="h-full px-[30rpx] box-border">
          <view class="bg-[#fff] mb-[20rpx] p-[30rpx] rounded-[24rpx]">
            <view class="flex items-center justify-between mb-[14rpx]">
              <view class="text-[32rpx] flex-auto w-0 truncate mr-[10rpx]">
                {{ selHotelRoom?.name ?? '-' }}
              </view>
              <text class="text-[24rpx] text-[#006790]" @click="openFacilities">房型详情</text>
            </view>
            <view class="text-[#767675] text-[24rpx] mb-[30rpx]">
              <text class="mr-[6rpx]">{{ selHotelRoom?.bedType ?? '-' }}</text>
              <text v-if="selHotelRoom?.windowType" class="mr-[6rpx]">
                {{ selHotelRoom?.windowType }}
              </text>
            </view>
            <view class="flex justify-between items-center">
              <view class="">
                <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">入住</view>
                <view class="leading-[45rpx] text-[32rpx]">
                  {{ dayjs(hotelDateRange.arrivalDate).format('MM月DD日') }}
                </view>
              </view>
              <view
                class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
              ></view>
              <view
                class="border-[2rpx] border-solid border-[#2F2F2F] h-[36rpx] w-[96rpx] flex items-center justify-center text-[22rpx] leading-[36rpx] rounded-[18rpx]"
              >
                共{{
                  dayjs(hotelDateRange.departureDate).diff(
                    dayjs(hotelDateRange.arrivalDate),
                    'day',
                  )
                }}晚
              </view>
              <view
                class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
              ></view>
              <view class="">
                <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">离店</view>
                <view class="leading-[45rpx] text-[32rpx]">
                  {{ dayjs(hotelDateRange.departureDate).format('MM月DD日') }}
                </view>
              </view>
            </view>
            <view
              class="h-[2rpx] my-[20rpx] bg-[#F3F4F8]"
              v-if="selHotelRoom.ratePlans?.[rpIndex]?.prepayResult?.cancelTag"
            ></view>
            <view
              v-if="selHotelRoom.ratePlans?.[rpIndex]?.prepayResult?.cancelTag"
              class="flex items-center lh-[32rpx] gap-x-[8rpx] text-[22rpx]"
            >
              <image
                class="w-[30rpx] h-[30rpx]"
                :src="`https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/${selHotelRoom.ratePlans?.[rpIndex]?.prepayResult.cancelTag == '不可取消' ? 'no-cancel.png' : 'can-cancel.png'}`"
                mode="scaleToFill"
              />
              <text class="text-[24rpx] color-[#2F2F2F]">
                {{ `${selHotelRoom.ratePlans?.[rpIndex]?.prepayResult?.cancelTag}` }}
              </text>
            </view>
          </view>

          <view class="mb-[20rpx]">
            <view class="bg-[#fff] py-[30rpx] rounded-[20rpx]">
              <view class="flex items-center justify-between px-[32rpx] mb-[26rpx]">
                <text class="text-[36rpx]">入住人信息</text>
                <view class="flex items-center">
                  <wd-icon
                    @click="changeRoomNumber('minus')"
                    name="minus-circle"
                    size="22px"
                    :color="roomNumber === 1 ? '#999A9F' : '#00D7E5'"
                  ></wd-icon>
                  <text class="inline-block mx-[30rpx] text-[30rpx]">{{ roomNumber }}间</text>
                  <wd-icon
                    @click="changeRoomNumber('add')"
                    name="add-circle1"
                    size="22px"
                    :color="roomNumber === 6 ? '#999A9F' : '#00D7E5'"
                  ></wd-icon>
                </view>
              </view>

              <view class="flex items-center gap-x-[32rpx] pr-[32rpx]">
                <wd-form ref="form" :model="formModel" custom-class="flex-[1]">
                  <wd-cell-group border>
                    <wd-input
                      use-label-slot
                      v-for="(item, index) in formModel.nameList"
                      :key="item.key"
                      :prop="'nameList.' + index + '.value'"
                      label-width="100px"
                      clearable
                      v-model="item.value"
                      placeholder="请填写入住人姓名"
                      :maxlength="25"
                      :rules="[
                        { required: true, validator: nameValidator, message: '住客姓名不得为空' },
                      ]"
                      @blur="({ value }) => handleNameBlur(value, index)"
                      custom-class="!pl-[32rpx] !pr-0"
                    >
                      <template #label>
                        <view class="flex items-center gap-x-8rpx">
                          <text>
                            {{ formModel.nameList?.length > 1 ? '房间' + (index + 1) : '入住人' }}
                          </text>
                          <wd-icon
                            v-if="index === 0"
                            name="info-circle"
                            size="18px"
                            color="#999999"
                            @click="openNameFillInfoPopup"
                          ></wd-icon>
                        </view>
                      </template>
                    </wd-input>
                    <wd-input
                      label="手机号"
                      label-width="100px"
                      prop="phone"
                      clearable
                      v-model="formModel.phone"
                      placeholder="用于接收预定信息"
                      :rules="[
                        { required: true, validator: phoneValidator, message: '手机号码不得为空' },
                      ]"
                      custom-class="!pl-[32rpx] !pr-0"
                    />
                  </wd-cell-group>
                </wd-form>
                <wd-icon
                  @tap="handleAddPerson"
                  name="user-circle"
                  size="22px"
                  color="#00D7E5"
                ></wd-icon>
              </view>
            </view>
          </view>

          <view
            class="bg-[#fff] p-[30rpx] rounded-[24rpx] flex items-center justify-between"
            @click="openBookRoomReadPopup"
          >
            <view class="max-w-[465rpx] text-[28rpx] leading-[39rpx] truncate">
              {{ hotelDetail.bookingNoticeFacilities?.[0]?.facilityName || '仅接待大陆客人' }}
            </view>
            <view class="text-[24rpx] flex items-center">
              <view class="text-[#FF5D15] leading-[34rpx] mr-[8rpx]">订房必读</view>
              <wd-icon name="arrow-right" size="14px"></wd-icon>
            </view>
          </view>
        </scroll-view>
      </view>
      <view
        class="py-[40rpx] px-[30rpx] text-[22rpx] leading-[28rpx] text-[#9E9E9E]"
        @click="handleServiceClick"
      >
        提交代表您同意
        <text class="text-[#2F2F2F]">《嗨行旅游服务协议》</text>
      </view>
    </view>

    <view
      :style="{
        boxShadow: '0rpx -4rpx 12rpx 2rpx rgba(0, 0, 0, 0.08)',
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)',
      }"
      class="px-[30rpx] pt-[16rpx] bg-[#ffffff] flex items-center justify-between pos-sticky bottom-0 left-0 right-0 z-[9]"
    >
      <view class="flex items-center">
        <text class="text-[26rpx] mr-[12rpx]">在线支付</text>
        <view class="font-bold">
          <text class="text-[28rpx] color-[#FF4222]">￥</text>
          <text class="text-[50rpx] color-[#FF4222]">
            {{ (selHotelRoom.ratePlans?.[rpIndex].totalRate * roomNumber).toFixed(2) }}
          </text>
        </view>
      </view>
      <view class="flex items-center gap-x-[14rpx]">
        <view class="flex items-center gap-x-[6rpx]">
          <text class="text-[#9E9E9E] text-[24rpx]" @click="openOrderCostDetails">明细</text>
          <wd-img
            width="16rpx"
            height="16rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/gray-right.png"
            mode="aspectFill"
            custom-class="shrink-0"
          />
        </view>
        <wd-button size="large" @click="handlePay" custom-class="!bg-[#FF5D15]">立即预定</wd-button>
      </view>
    </view>
  </view>
  <orderCostDetailsPopup ref="orderCostDetailsRef" :roomNumber="roomNumber"></orderCostDetailsPopup>
  <confirmOrderInfoPopup
    ref="confirmOrderInfoPopupRef"
    :roomNumber="roomNumber"
  ></confirmOrderInfoPopup>
  <bookRoomReadPopup ref="bookRoomReadPopupRef"></bookRoomReadPopup>
  <nameFillInfoPopup ref="nameFillInfoPopupRef"></nameFillInfoPopup>
  <room-rp-pop
    ref="roomRpRop"
    :facilities="hotelDetail?.facilities"
    :swiperList="swiperList"
    :roomItem="selHotelRoom"
    :checkArr="[hotelDetail.checkInTime, hotelDetail.checkOutTime]"
    :hideBtn="true"
  />
</template>

<script lang="ts" setup>
import orderCostDetailsPopup from './components/order-cost-details-popup.vue'
import confirmOrderInfoPopup from './components/confirm-order-info-popup.vue'
import bookRoomReadPopup from './components/book-room-read-popup.vue'
import nameFillInfoPopup from './components/name-fill-info-popup.vue'
import { navigateTo } from '@/utils/navigateTo'
import { useToast, useMessage } from 'wot-design-uni'
import { isMobile } from '@/utils/validator'
import { reactive, ref } from 'vue'
import { useHotelFillOrder, useSearchStore, useSysStore } from '@/store'
import { hotelOrderCreate } from '@/service/hotel/hotel'
import { ContinuePay } from '@/service/order/order'
import dayjs from 'dayjs'
import calendar from 'dayjs/plugin/calendar'
dayjs.extend(calendar)

const message = useMessage()
const toast = useToast()
const { selHotelRoom, rpIndex, hotelDetail } = useHotelFillOrder()
const { hotelDateRange } = useSearchStore()
const roomNumber = ref(1) // 入住间数
const orderCostDetailsRef = ref()
const confirmOrderInfoPopupRef = ref()
const bookRoomReadPopupRef = ref()
const nameFillInfoPopupRef = ref()
const forcedOrder = ref(true) // 是否检查相同信息的待付款订单

const { roomImageList } = useSysStore()
const swiperList = computed(() => roomImageList[selHotelRoom?.roomId] ?? [])

const selectedTravelersList = ref([])
const form = ref()
interface NameItem {
  key: number
  value: string
}
const formModel = reactive<{
  phone: string
  nameList: NameItem[]
}>({
  phone: '',
  nameList: [
    {
      key: Date.now(),
      value: '',
    },
  ],
})
const roomRpRop = ref()

const openFacilities = () => {
  roomRpRop.value.openPop(rpIndex ?? 0)
}

// 改变数量
const changeRoomNumber = (type: string) => {
  if (roomNumber.value === 1 && type === 'minus') return
  if (roomNumber.value === 6 && type === 'add') return

  if (type === 'add') {
    roomNumber.value++
    formModel.nameList.push({
      key: Date.now(),
      value: '',
    })
  } else {
    roomNumber.value--
    formModel.nameList.splice(formModel.nameList.length - 1, 1)
  }
}

const handlePay = () => {
  form.value.validate().then(({ valid }) => {
    if (valid) {
      openConfirmOrderInfoPopup()

      const hotelImageUrlList = hotelDetail.images.filter((item) => item.isCoverImage === 'true')
      const nightlyRates = selHotelRoom?.ratePlans?.[rpIndex]?.nightlyRates.map((item) => {
        return {
          breakfastCount: item.breakfastCount,
          price: item.member,
          date: dayjs(item.date).format('YYYY-MM-DD'),
        }
      })
      const travelersList = formModel.nameList.map((item) => {
        return {
          fullName: item.value,
          phone: formModel.phone,
        }
      })
      const hotelOrderBizInfo = {
        numberOfRooms: roomNumber.value,
        arrivalDate: dayjs(hotelDateRange.arrivalDate).format('YYYY-MM-DD'),
        departureDate: dayjs(hotelDateRange.departureDate).format('YYYY-MM-DD'),
        hotelId: hotelDetail.hotelId,
        hotelCode: selHotelRoom?.ratePlans?.[rpIndex]?.hotelCode,
        roomId: selHotelRoom?.roomId,
        roomTypeId: selHotelRoom?.ratePlans?.[rpIndex]?.roomTypeId,
        ratePlanId: selHotelRoom?.ratePlans?.[rpIndex]?.ratePlanId,
        cancelPolicy: selHotelRoom?.ratePlans?.[rpIndex]?.prepayResult,
        paymentType: selHotelRoom?.ratePlans?.[rpIndex]?.paymentType,
        hotelOrderInfo: {
          review: hotelDetail.review,
          ratePlanName: selHotelRoom?.ratePlans?.[rpIndex]?.ratePlanName,
          bedType: selHotelRoom?.bedType,
          roomArea: selHotelRoom?.area,
          roomDescription: selHotelRoom?.description,
          hotelName: hotelDetail.hotelName,
          hotelImageUrl: hotelImageUrlList?.[0].locations?.[0].url,
          address: hotelDetail.address,
          roomName: selHotelRoom?.name,
          description: selHotelRoom?.description,
          nightlyRates,
          lat: hotelDetail.latitude,
          lng: hotelDetail.longitude,
          phone: hotelDetail.phone,
        },
      }
      hotelOrderCreate({
        travelersList,
        hotelOrderBizInfo,
        forced: forcedOrder.value,
      }).then((res) => {
        if (res.code !== 200) {
          toast.show(res.msg)
          return
        }

        const { oldOrderId, orderId } = res?.data || {}
        if (oldOrderId) {
          // 有相同的订单
          message
            .confirm({
              msg: '发现您有一个相同的待付款订单，重复下单可能享受不了最低价格',
              confirmButtonText: '继续提交',
              cancelButtonText: '查看订单',
            })
            .then(() => {
              // 点击了确定按钮 继续提交
              forcedOrder.value = false
              handlePay()
            })
            .catch(() => {
              // 点击了取消按钮 查看订单

              navigateTo('/pages-sub/my-order/index', { type: 1 })
            })
        } else {
          onPay(orderId)
        }
      })
    }
  })
}
// 去支付
const onPay = (orderId: string) => {
  if (!orderId) return
  ContinuePay({ orderId }).then((res) => {
    uni.requestPayment({
      ...res?.data,
      package: res?.data?.dataPackage,
      success: () => {
        // 清除本地出行人和联系人缓存
        uni.removeStorageSync('selectTravelers')
        uni.removeStorageSync('selectContactsInfo')
        toast.show({
          msg: '支付成功',
          opened: () => {
            uni.navigateTo({
              url: `/pages-sub/pay-result/index`,
            })
          },
        })
      },
      fail: () => {
        toast.show('支付失败')
        navigateTo('/pages-sub/my-order/index', { type: 1 }, 'redirectTo')
      },
    } as any)
  })
}

// 手机号验证
const phoneValidator = (val) => {
  const result = isMobile(val)
  if (!result) {
    // eslint-disable-next-line prefer-promise-reject-errors
    return Promise.reject('请输入正确的手机号')
  }
  return Promise.resolve()
}
// 名字验证
const nameValidator = (val) => {
  if (val.length < 2 || val.length > 25) {
    // eslint-disable-next-line prefer-promise-reject-errors
    return Promise.reject('请输入2-25个中文字符')
  }
  const chineseRegex = /^[\u4e00-\u9fa5]{2,25}$/
  const englishRegex = /^[A-Za-z]+\/[A-Za-z]+$/
  if (chineseRegex.test(val) || englishRegex.test(val)) {
    return Promise.resolve()
  } else {
    // eslint-disable-next-line prefer-promise-reject-errors
    return Promise.reject('请输入错误，如果是英文姓和名中间用/隔开，比如Jack/Lee')
  }
}

const handleNameBlur = (val, index) => {
  function cleanString(str) {
    // 1. 去掉开头的斜杆
    if (str.startsWith('/')) {
      str = str.slice(1)
    }

    // 2. 去掉结尾的斜杆
    if (str.endsWith('/')) {
      str = str.slice(0, -1)
    }

    // 3. 替换连续的多个斜杆为单个斜杆
    str = str.replace(/\/+/g, '/')

    return str
  }
  let newStr
  if (/[\u4e00-\u9fa5]/.test(val)) {
    newStr = val.replace(/[^\u4e00-\u9fa5]/g, '')
    console.log('newStr >>>', newStr)
  } else {
    // eslint-disable-next-line no-useless-escape
    newStr = cleanString(val.replace(/[^A-Za-z\/-]/g, ''))
  }
  formModel.nameList[index].value = newStr
}

// 添加出行人
const handleAddPerson = () => {
  if (selectedTravelersList.value.length) {
    selectedTravelersList.value = selectedTravelersList.value.filter(
      (item) => formModel.nameList.findIndex((item2) => item2.value === item.fullName) !== -1,
    )
    saveSelectTravelersStorage()
  }
  navigateTo('/pages-sub/select-travelers/index', {
    travelersNum: roomNumber.value,
  })
}

// 打开费用明细
const openOrderCostDetails = () => {
  orderCostDetailsRef.value.showPopup()
}

// 打开确认订单弹窗
const openConfirmOrderInfoPopup = () => {
  confirmOrderInfoPopupRef.value.showPopup()
}

// 打开订房必读弹窗
const openBookRoomReadPopup = () => {
  bookRoomReadPopupRef.value.showPopup()
}

// 打开住客姓名填写说明弹窗
const openNameFillInfoPopup = () => {
  nameFillInfoPopupRef.value.showPopup()
}

const saveSelectTravelersStorage = () => {
  if (selectedTravelersList.value?.length > 0) {
    uni.setStorageSync('selectTravelers', JSON.stringify(selectedTravelersList.value))
  } else {
    uni.removeStorageSync('selectTravelers')
  }
}
onShow(() => {
  selectedTravelersList.value = uni.getStorageSync('selectTravelers')
    ? JSON.parse(uni.getStorageSync('selectTravelers'))
    : []

  if (selectedTravelersList.value.length) {
    formModel.phone = selectedTravelersList.value[0]?.phone

    formModel.nameList = formModel.nameList.map((item, index) => {
      if (index > selectedTravelersList.value.length - 1) {
        return {
          ...item,
          value: '',
        }
      }
      return {
        ...item,
        value: selectedTravelersList.value[index]?.fullName,
      }
    })
  }
})

const handleServiceClick = () => {
  navigateTo('/pages-sub/user-agreement/index')
}
</script>

<style lang="scss" scoped>
.show-divider {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  margin-left: 16rpx;
  font-size: 28rpx;
  &::after {
    position: absolute;
    top: 27%;
    left: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #707070;
  }
}
.border-bottom-solid {
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
}

.show-dot {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  font-size: 24rpx;
  &::after {
    position: absolute;
    top: 15rpx;
    left: 0;
    width: 6rpx;
    height: 6rpx;
    content: '';
    background: #333333;
    border-radius: 6rpx;
  }
}

.wrapper {
  height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
}
.custom-bg {
  background-image: linear-gradient(180deg, #00c8d4, #f8f8fa);
  // background-image: linear-gradient(180deg, red, blue);
  // background-color: red;
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 754rpx;
}
</style>
