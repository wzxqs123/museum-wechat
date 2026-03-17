<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :z-index="99"
    :close-on-click-modal="props.maskClosable"
    :custom-style="`height: calc(env(safe-area-inset-bottom) + 550rpx)`"
    custom-class="w-[full] pt-[64rpx] pb-[30rpx] rounded-tl-[40rpx] rounded-tr-[40rpx]  bg-[#fff] px-[32rpx]"
  >
    <view class="text-[34rpx] font-bold mb-[40rpx]">请确认订单信息</view>

    <wd-transition :show="true" name="fade-left">
      <view class="flex justify-between mb-[32rpx] items-center">
        <view class="flex gap-x-8rpx items-baseline">
          <text class="text-[44rpx] font-bold leading-[44rpx]">
            {{ `${dayjs(hotelDateRange.arrivalDate).format('MM-DD')}` }}
          </text>
          <text class="text-24rpx">
            {{
              `${dayjs(hotelDateRange.arrivalDate).calendar(null, {
                sameDay: '今天',
                nextDay: '明天',
                nextWeek: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.arrivalDate).day()]}`,
                lastDay: '昨天',
                lastWeek: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.arrivalDate).day()]}`,
                sameElse: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.arrivalDate).day()]}`,
              })}入住`
            }}
          </text>
          <text class="many-nights-wrap">
            {{
              `共${dayjs(hotelDateRange.departureDate).diff(dayjs(hotelDateRange.arrivalDate), 'day')}晚`
            }}
          </text>
          <text class="text-44rpx font-bold leading-[44rpx]">
            {{ `${dayjs(hotelDateRange.departureDate).format('MM-DD')}` }}
          </text>
          <text class="text-24rpx">
            {{
              `${dayjs(hotelDateRange.departureDate).calendar(null, {
                sameDay: '今天',
                nextDay: '明天',
                nextWeek: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.departureDate).day()]}`,
                lastDay: '昨天',
                lastWeek: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.departureDate).day()]}`,
                sameElse: `${WEEK_TEXT_MAP[dayjs(hotelDateRange.departureDate).day()]}`,
              })}离店`
            }}
          </text>
        </view>
        <image
          class="w-32rpx h-32rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/confirm-order-ok.svg"
          mode="scaleToFill"
        />
      </view>
    </wd-transition>

    <view class="flex justify-between mb-[32rpx] items-center">
      <view class="text-[28rpx] font-bold">
        <text>{{ selHotelRoom?.name || '-' }}</text>
        <text class="ml-[10rpx]">共</text>
        <text class="text-[44rpx]">{{ props.roomNumber }}</text>
        <text>间</text>
        <text class="ml-[10rpx]">
          {{
            selHotelRoom.ratePlans?.[rpIndex]?.nightlyRates.reduce(
              (sum, item) => sum + item.breakfastCount,
              0,
            )
          }}份早餐
        </text>
        <text v-if="selHotelRoom?.windowType" class="ml-[14rpx]">
          {{ selHotelRoom?.windowType }}
        </text>
      </view>
      <image
        class="shrink-0 w-32rpx h-32rpx ml-[20rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/confirm-order-ok.svg"
        mode="scaleToFill"
      />
    </view>
    <view class="flex justify-between mb-[32rpx] items-center">
      <text class="text-[28rpx] font-bold">房间整晚保留</text>
      <image
        class="w-32rpx h-32rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/confirm-order-ok.svg"
        mode="scaleToFill"
      />
    </view>
    <view class="flex justify-between mb-[48rpx] items-center">
      <text class="text-[28rpx] color-[#FF5D15]">
        {{ `${selHotelRoom.ratePlans?.[rpIndex]?.prepayResult?.cancelTag}` }}
      </text>
      <image
        class="w-32rpx h-32rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/confirm-order-ok.svg"
        mode="scaleToFill"
      />
    </view>

    <view class="flex items-center justify-center mb-32rpx gap-x-12rpx">
      <image
        class="animate-spin w-32rpx h-32rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/xhs/loading.png"
        mode="scaleToFill"
      />
      <text class="color-#999 text-30rpx">请耐心等待</text>
    </view>
    <view class="horizontal-loading">
      <view class="loading-block"></view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useHotelFillOrder, useSearchStore } from '@/store'
import { WEEK_TEXT_MAP } from '@/utils/constants'
import dayjs from 'dayjs'
import calendar from 'dayjs/plugin/calendar'
dayjs.extend(calendar)

const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
    roomNumber: number
  }>(),
  {
    maskClosable: true,
    roomNumber: 1,
  },
)
const emit = defineEmits(['onSuccess'])
const { selHotelRoom, rpIndex } = useHotelFillOrder()
const { hotelDateRange } = useSearchStore()
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
.many-nights-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6rpx 12rpx;
  margin: 0 12rpx;
  border: 1rpx solid #333333;
  border-radius: 20rpx;
}

.horizontal-loading {
  width: 100vw;
  height: 12rpx;
  margin-right: -32rpx;
  margin-left: -32rpx;
  background: #f1f3f6;
  .loading-block {
    width: 50%;
    height: 12rpx;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #5bb4e8 100%);
    border-radius: 6rpx;
    transform: translateX(-100%);
    animation: progress 2s linear 1 forwards;
  }
}

@keyframes progress {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(100%);
  }
}
</style>
