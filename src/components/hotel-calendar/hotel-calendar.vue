<template>
  <view @click="goToSelectDate" class="flex justify-between item-center">
    <view class="">
      <view class="text-[24rpx] leading-[36rpx] text-[#999A9F]">入住</view>
      <view class="text-[32rpx] leading-[45rpx]">{{ startTime }}</view>
    </view>

    <view class="flex items-center">
      <view class="text-[22rpx] leading-[36rpx] bg-[#F3F4F8] rounded-[10rpx] px-[20rpx]">
        共{{
          dayjs(useSearchStore().hotelDateRange.departureDate).diff(
            dayjs(useSearchStore().hotelDateRange.arrivalDate),
            'day',
          )
        }}晚
      </view>
    </view>

    <view class="">
      <view class="text-[24rpx] leading-[36rpx] text-[#999A9F]">离店</view>
      <view class="text-[32rpx] leading-[45rpx]">{{ endTime }}</view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore } from '@/store'
import isToday from 'dayjs/plugin/isToday'
dayjs.extend(isToday)

const props = defineProps<{ hotelId?: string }>()
const startTime = ref<string>('')
const endTime = ref<string>('')

const goToSelectDate = () => {
  navigateTo('/pages-sub/hotel/hotel-date-select/index', {
    hotelId: props.hotelId,
  })
}
const initTime = () => {
  const { arrivalDate, departureDate } = useSearchStore().hotelDateRange

  startTime.value = dayjs(arrivalDate).format('MM月DD日')
  endTime.value = dayjs(departureDate).format('MM月DD日')
}

watch(
  () => [
    useSearchStore().hotelDateRange?.arrivalDate,
    useSearchStore().hotelDateRange?.departureDate,
  ],
  () => {
    console.log('监听到了')

    initTime()
  },
  {
    deep: true,
    immediate: true,
  },
)
</script>

<style lang="scss" scoped></style>
