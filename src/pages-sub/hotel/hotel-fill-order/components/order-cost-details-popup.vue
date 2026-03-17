<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :z-index="8"
    :close-on-click-modal="props.maskClosable"
    :custom-style="`height: 60vh`"
    custom-class="w-[full] pt-[64rpx] pb-[30rpx] rounded-tl-[40rpx] rounded-tr-[40rpx]  bg-[#fff] px-[30rpx]"
  >
    <view class="text-[30rpx] font-bold mb-[48rpx] text-center">
      {{ selHotelRoom.ratePlans?.[rpIndex].nightlyRates.length }}晚明细
    </view>
    <view class="flex justify-between mb-[44rpx]">
      <text class="text-[30rpx] font-[500]">总计</text>
      <view>
        <text class="text-[#FF4222] text-[20rpx]">￥</text>
        <text class="text-[#FF4222] text-[44rpx] font-bold">
          {{ (selHotelRoom.ratePlans?.[rpIndex].totalRate * props.roomNumber).toFixed(2) }}
        </text>
      </view>
    </view>
    <view class="text-[30rpx] font-[500] mb-[30rpx]">房费</view>
    <view
      v-for="(item, index) in selHotelRoom.ratePlans?.[rpIndex].nightlyRates"
      :key="'nightlyRates' + index"
      class="flex justify-between mb-[22rpx] text-[#666] text-[22rpx]"
    >
      <text>
        {{ `${dayjs(item.date).format('YYYY-MM-DD')} ${showBreakFast(item.breakfastCount)}` }}
      </text>
      <text class="text-[24rpx]">
        {{ props.roomNumber }}x ￥
        <text class="text-[28rpx] font-bold">{{ item.member }}</text>
      </text>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { useHotelFillOrder } from '@/store'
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
const { selHotelRoom, rpIndex } = useHotelFillOrder()
const emit = defineEmits(['onSuccess'])
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}
const showBreakFast = (val: number) => {
  let resName
  if (val === 0) {
    resName = '无餐食'
  } else if (val === 1) {
    resName = '含单早'
  } else if (val === 2) {
    resName = '含双早'
  } else if (val === 3) {
    resName = '含三早'
  } else {
    resName = `含${val}早`
  }
  return resName
}
defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
