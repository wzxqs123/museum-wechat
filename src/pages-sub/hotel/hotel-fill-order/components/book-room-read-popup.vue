<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :z-index="99"
    :close-on-click-modal="props.maskClosable"
    custom-style="height: 480rpx"
    custom-class="w-[full] pt-[64rpx] pb-[30rpx] rounded-tl-[40rpx] rounded-tr-[40rpx]  bg-[#fff] px-[32rpx]"
  >
    <view class="text-[30rpx] font-bold mb-[32rpx] flex items-center justify-center gap-x-12rpx">
      <text class="font-bold">订房必读</text>
      <image
        class="w-[28rpx] h-[28rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/red-exclamation-point.svg"
        mode="scaleToFill"
      />
    </view>
    <view class="show-dot font-bold text-[26rpx]">入住限制</view>
    <view class="mb-32rpx text-22rpx pl-16rpx text-[#333]">
      {{ hotelDetail.bookingNoticeFacilities?.[0]?.facilityName || '仅接待大陆客人' }}
    </view>

    <view class="show-dot font-bold text-[26rpx]">重要通知</view>
    <view class="text-22rpx pl-16rpx text-[#333]">
      {{ hotelDetail.bookingNoticeFacilities?.[1]?.facilityName || '入住需带身份证' }}
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useHotelFillOrder } from '@/store'
const emit = defineEmits(['onSuccess'])
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const { hotelDetail } = useHotelFillOrder()
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
.show-dot {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  margin-bottom: 12rpx;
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
</style>
