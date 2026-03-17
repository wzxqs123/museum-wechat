<!--
 * @Author: Czy
 * @Date: 2024-12-18 10:03:59
 * @FilePath: /luxury-travel/src/pages-sub/order-detail/components/pay-btn.vue
 *  
-->
<template>
  <view class="bg-[#fff] flex items-center justify-between px-[30rpx]">
    <view class="">
      <view class="text-[#FF4222] font-bold custom-family mb-[2rpx]">
        <text class="text-[28rpx] leading-[30rpx]">￥</text>
        <text class="text-[50rpx] leading-[30rpx]">
          {{ props.orderInfo?.priceCheck?.totalPriceCny }}
        </text>
      </view>
      <view
        class="text-[26rpx] leading-[36rpx] text-[#9E9E9E]"
        v-if="props.orderInfo.payType == 'PRE_PAY'"
      >
        预付款
      </view>
      <view class="text-[26rpx] leading-[36rpx] text-[#9E9E9E]" v-else>到店付</view>
    </view>
    <view class="flex h-[130rpx] items-stretch">
      <view class="w-[400rpx] relative self-center">
        <wd-button
          block
          size="large"
          @click="handlePaySure"
          custom-class="!bg-[#2F2F2F] !text-[#FFCE00]"
        >
          去支付
        </wd-button>
        <view
          v-if="props.orderInfo.payType != 'PRE_PAY'"
          class="absolute right-0 -top-[36rpx] px-[20rpx] h-[48rpx] bg-[#803B00] text-[#fff] flex items-center justify-center leading-[34rpx] text-[24rpx] rounded-full"
        >
          首晚担保金￥{{ props.orderInfo?.realPayPrice }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { QueryOrderDetailDTO } from '@/service/order/index.d'

const props = defineProps<{
  orderInfo: QueryOrderDetailDTO
}>()

const emit = defineEmits<{
  (e: 'toggleAction')
  (e: 'onPay')
}>()

const handlePaySure = () => {
  console.log('立即预订')
  emit('onPay')
}
</script>
