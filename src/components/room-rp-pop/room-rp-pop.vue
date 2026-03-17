<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    @close="handleClose"
    custom-class="rounded-6"
    :close-on-click-modal="true"
  >
    <view class="flex justify-end absolute top-[24rpx] right-[24rpx]" @click="popupShow = false">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-close.png"
        mode="scaleToFill"
        class="w-[32rpx] z-99 h-[32rpx]"
      />
    </view>

    <view class="bg-white" style="height: calc(100vh - 200rpx)">
      <wd-swiper
        v-if="props.swiperList.length > 0"
        :list="props.swiperList"
        autoplay
        v-model:current="current"
        indicatorPosition="right"
        height="400rpx"
      >
        <template #indicator="{ current, total }">
          <view class="custom-indicator" style="position: absolute; right: 24rpx; bottom: 24rpx">
            {{ current + 1 }}/{{ total }}
          </view>
        </template>
      </wd-swiper>

      <view class="px-[30rpx] pb-[30rpx]">
        <view class="pt-40rpx mb-[30rpx] font-bold text-[#333] text-[34rpx] lh-[34rpx]">
          {{ props.roomItem?.name }}
        </view>

        <view class="flex flex-wrap items-center pt-[20rpx] pb-[10rpx]">
          <!-- 窗户 -->
          <view class="flex flex-col items-center w-[20%] pb-[30rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-bedType.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
            <text class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis">
              {{ windowTypeIdName(props.roomItem?.windowTypeId) }}
            </text>
          </view>
          <!-- 平米 -->
          <view class="flex flex-col items-center w-[20%] pb-[30rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-area.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
            <text class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis">
              {{ props.roomItem?.area }}㎡
            </text>
          </view>
          <!-- 楼层 -->
          <view class="flex flex-col items-center w-[20%] pb-[30rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-floor.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
            <text class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis">
              {{ props.roomItem?.floor }}
            </text>
          </view>
          <!-- 无线 -->
          <view class="flex flex-col items-center w-[20%] pb-[30rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/facilitie-205.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
            <text class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis">
              {{ broadnetName(props.roomItem?.broadnet) }}
            </text>
          </view>
          <!-- 吸烟 -->
          <view class="flex flex-col items-center w-[20%] pb-[30rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-smoke.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
            <text
              class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis"
              :class="isSmoke ? '' : 'text-[#ACACAC] line-through'"
            >
              {{ isSmoke ? '可吸烟' : '不可吸烟' }}
            </text>
          </view>
        </view>
        <view class="bg-[rgba(0,0,0,0.1)] w-auto h-[1rpx]"></view>

        <!-- 可几人入住 -->
        <view
          v-if="!!props.roomItem?.ratePlans?.[rpIndex]?.xstayPeopleNum"
          class="flex items-center my-[24rpx]"
        >
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-guests.png"
            mode="scaleToFill"
            class="w-[30rpx] h-[30rpx]"
          />
          <text class="ml-[50rpx] text-[22rpx] color-[#333]">
            {{ props.roomItem?.ratePlans?.[rpIndex]?.xstayPeopleNum }}人入住
          </text>
        </view>
        <!-- 床型、是否可加床 -->
        <view class="flex items-center py-[24rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-bed.png"
            mode="scaleToFill"
            class="w-[30rpx] h-[30rpx]"
          />
          <text class="ml-[50rpx] text-[22rpx] color-[#333]">{{ props.roomItem?.bedType }}</text>
          <view class="bg-[#999] h-[20rpx] w-[1rpx] mx-[8rpx]"></view>
          <text class="color-[#666] text-[22rpx]">
            {{
              props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates[0].addBed == -1
                ? '该房型不可加床'
                : '该房型可加床'
            }}
          </text>
        </view>
        <!-- 早餐 -->
        <view class="flex items-center py-[24rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/rp-break.png"
            mode="scaleToFill"
            class="w-[30rpx] h-[30rpx]"
          />
          <text class="ml-[50rpx] text-[22rpx] color-[#333]">
            {{ breakfastCountNum === 0 ? '无早餐' : `${breakfastCountNum}份早餐` }}
          </text>
        </view>
        <!-- 早餐表格 -->
        <view
          v-if="breakfastCountNum !== 0"
          class="overflow-hidden box-border w-full mt-[12rpx] mb-[10rpx] border border-solid border-[#F3F4F8] rounded-[12rpx]"
        >
          <view
            v-for="(breakfastItem, breakfastIndex) in props.roomItem?.ratePlans?.[rpIndex]
              ?.nightlyRates"
            :key="'breakfast' + breakfastIndex"
            class="flex items-center border-b border-b-solid border-b-[#F3F4F8] last:border-none"
          >
            <view
              class="box-border w-[50%] px-[20rpx] bg-[#F8F8FA] lh-[60rpx] text-center text-[24rpx]"
            >
              {{ dayjs(breakfastItem.date).format('MM-DD') }}
            </view>
            <view
              class="box-border w-[50%] px-[20rpx] bg-[#fff] lh-[60rpx] text-center text-[24rpx] border-l border-l-solid border-l-[#F3F4F8]"
            >
              {{
                breakfastItem.breakfastCount === 0
                  ? '无早餐'
                  : `${breakfastItem.breakfastCount}份早餐`
              }}
            </view>
          </view>
        </view>
      </view>

      <view class="bg-[#F8F8F9] w-full h-[16rpx]"></view>
      <view class="p-[30rpx]">
        <view class="text-[34rpx] font-bold">酒店政策</view>
        <view class="mt-[40rpx]">
          <view class="flex items-center mb-[22rpx]">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/time.svg"
              mode="scaleToFill"
              class="w-[24rpx] h-[24rpx]"
            />
            <view class="ml-[20rpx] text-[24rpx] text-[#333] lh-[24rpx]">入离时间</view>
          </view>
          <view class="pl-[44rpx] color-[#ACACAC] text-[24rpx]">
            入住时间：{{ checkArr[0] }}以后，离店时间：{{ checkArr[1] }}以前
          </view>
        </view>
        <view class="mt-[40rpx]">
          <view class="flex items-center mb-[22rpx]">
            <image
              :src="
                props.roomItem?.ratePlans[rpIndex].prepayResult?.cancelType === 3
                  ? `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/limited-cancel.png`
                  : `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/no-cancel.png`
              "
              mode="scaleToFill"
              class="w-[24rpx] h-[24rpx]"
            />
            <view class="ml-[20rpx] text-[24rpx] text-[#333] lh-[24rpx]">
              {{ cancelTypeName(props.roomItem?.ratePlans[rpIndex].prepayResult?.cancelType) }}
            </view>
          </view>
          <view class="pl-[44rpx] color-[#ACACAC] text-[24rpx]">
            {{ props.roomItem?.ratePlans[rpIndex].prepayResult?.cancelDescription }}
          </view>
        </view>
      </view>

      <view class="bg-[#F8F8F9] w-full h-[16rpx]"></view>

      <view class="p-[32rpx]">
        <view class="text-[34rpx] font-bold mb-[32rpx]">房费明细</view>
        <view class="bg-[#F1F4F6] p-[32rpx] rounded-[20rpx]">
          <view class="flex justify-between items-center">
            <view>价格</view>
            <view
              :class="
                props.roomItem?.ratePlans[rpIndex].nightlyRates?.length === 1
                  ? 'text-[#FF4222]'
                  : 'text-[#333]'
              "
            >
              ￥
              <text class="font-bold text-[44rpx]">
                {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.totalRate : '?' }}
              </text>
            </view>
          </view>
          <view
            v-if="props.roomItem?.ratePlans[rpIndex].nightlyRates?.length > 1"
            class="mt-[30rpx] border-t border-t-solid border-t-[rgba(0,0,0,0.102)]"
          >
            <view
              v-for="(nightlyItem, nightlyIndex) in props.roomItem?.ratePlans[rpIndex].nightlyRates"
              :key="'nightlyIndex' + nightlyIndex"
              class="flex justify-between items-center pt-[30rpx] lh-[30rpx] text-[24rpx]"
            >
              <view class="text-[#666]">{{ dayjs(nightlyItem.date).format('MM-DD') }}</view>
              <view class="text-[#333] font-bold">
                <text class="text-[20rpx]">￥</text>
                <text>{{ nightlyItem.member }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="bg-[#F8F8F9] w-full h-[16rpx]"></view>
      <view class="pos-sticky bottom-0 bg-white w-full">
        <view v-if="!hideBtn" class="mx-0 py-[20rpx] flex justify-end items-end px-[30rpx]">
          <view class="text-[#FF4222]">
            ￥

            <text class="font-bold text-[44rpx]">
              {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.totalRate : '?' }}
            </text>
          </view>

          <view
            class="overflow-hidden w-[84rpx] ml-[16rpx] shadow-sm mr-[8rpx] flex flex-col items-center h-[80rpx] rounded-[12rpx] border-solid border-[#FF4222] border-[2rpx] bg-[#FF4222] color-[white]"
            @click="goToFillOrder"
          >
            <view class="text-[36rpx]">订</view>
            <view class="text-[#FF4222] text-center w-[84rpx] h-[34rpx] text-[18rpx] bg-[white]">
              在线付
            </view>
          </view>
        </view>
        <!-- 底部安全区 -->
        <wd-gap safe-area-bottom height="0"></wd-gap>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
//
import { Room } from '@/service/hotel/hotel.d'
import { openLocation, getFieldsByCode } from '@/utils'
import { navigateTo } from '@/utils/navigateTo'
import { useHotelFillOrder, useUserStore } from '@/store'
import dayjs from 'dayjs'
const isLogined = computed(() => useUserStore().isLogined ?? false)

const props = defineProps<{
  swiperList: string[]
  roomItem: Partial<Room>
  facilities: string
  checkArr: string[]
  hideBtn?: boolean
}>()
const isSmoke = ref(true)
const popupShow = ref(false)
const rpIndex = ref(0)
const { setSelHotelRoom, setRpIndex, hotelDetail } = useHotelFillOrder()
const breakfastCountNum = computed(() => {
  let num = 0
  props.roomItem?.ratePlans[rpIndex.value]?.nightlyRates?.forEach((item) => {
    num += item?.breakfastCount ?? 0
  })
  return num
})

const current = ref<number>(0)

const openPop = (index: number) => {
  hotelDetail?.generalFacilities.forEach((item) => {
    if (item.facilityId === 221) {
      isSmoke.value = false
    }
  })
  rpIndex.value = index
  popupShow.value = true
}

const handleClose = () => {}
const cancelTypeName = (val: number) => {
  switch (val) {
    case 1:
      return '免费取消'
    case 2:
      return '收费取消'
    case 3:
      return '限时取消'
    case 4:
      return '不可取消'
    default:
      return ''
  }
}
const windowTypeIdName = (val: number) => {
  switch (val) {
    case 84:
      return '无窗'
    case 85:
      return '部分窗'
    default:
      return '有窗'
  }
}
const broadnetName = (val: string) => {
  switch (val) {
    case '0':
      return '无'
    case '1':
      return '免费宽带'
    case '2':
      return '收费宽带'
    case '3':
      return '免费WIFI'
    case '4':
      return '收费WIFI'
    default:
      return '无'
  }
}
const goToFillOrder = () => {
  useUserStore().judgeLogin(() => {
    // 跳转到填写订单页面
    uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
    setSelHotelRoom(props.roomItem)
    setRpIndex(rpIndex.value)
    navigateTo('/pages-sub/hotel/hotel-fill-order/index')
  })
}
defineExpose({
  openPop,
})
</script>

<style lang="scss" scoped>
//
.custom-indicator {
  height: 48rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
  line-height: 48rpx;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 45%;
}
</style>
