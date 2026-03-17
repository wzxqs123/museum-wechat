<template>
  <view
    class="bg-white w-full p-[32rpx] rounded-[20rpx] my-[24rpx] flex justify-between items-center box-border"
  >
    <view class="flex flex-1">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/real-name-logo.png"
        mode="scaleToFill"
        class="w-[34rpx] h-[34rpx] flex-shrink-0 mr-[4rpx]"
      />
      <view class="flex flex-col ml-[1] ml-1 mr-2">
        <text class="text-[26rpx]">登录{{ productName }}账号实名制预约</text>
        <text class="text-[#999999] text-[22rpx] mt-[12rpx]">官方渠道购票，保障您的权益</text>
      </view>
    </view>

    <wd-button
      custom-class="!h-60rpx !w-[120rpx]  text-[24rpx] !min-w-[120rpx] !px-[24rpx] !max-w-[120rpx]"
      @click="onVerify"
      :disabled="travelCatInfo.ticketReservation"
    >
      {{ travelCatInfo.ticketReservation ? '已认证' : '去认证' }}
    </wd-button>
  </view>

  <!-- 门票代订服务说明 -->
  <ticket-booking-service-desc-popup
    ref="ticketBookingServiceDescRef"
    @onSuccess="onLoginAccount"
  ></ticket-booking-service-desc-popup>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
const { travelCatInfo } = useUserStore()
const ticketBookingServiceDescRef = ref()
defineProps<{
  productName: string
}>()

const onVerify = () => {
  ticketBookingServiceDescRef.value.showPopup()
}
const onLoginAccount = () => {
  uni.navigateTo({
    url: '/pages-sub/login-account/index',
  })
  ticketBookingServiceDescRef.value.hidePopup()
}
</script>

<style lang="scss" scoped>
//
</style>
