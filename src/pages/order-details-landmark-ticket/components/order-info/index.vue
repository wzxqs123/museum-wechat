<!-- 订单信息 -->
<template>
  <view class="box-border w-full p-[30rpx] mb-[24rpx] bg-[#ffffff] rounded-[24rpx]">
    <view class="mb-[30rpx] text-[32rpx] font-bold text-[#2F2F2F] lh-[45rpx]">订单信息</view>
    <view>
      <view class="flex justify-between items-center lh-[54rpx] text-[28rpx]">
        <view class="text-[#767675]">订单编号</view>
        <view class="flex items-center text-[#2F2F2F] font-bold">
          <text>{{ props.orderDetail?.id }}</text>
          <view
            class="ml-[30rpx] text-[#00D7E5] font-400"
            @click="handleCopy(props.orderDetail?.id)"
          >
            复制
          </view>
        </view>
      </view>
      <view class="flex justify-between items-center lh-[54rpx] text-[28rpx]">
        <view class="text-[#767675]">下单时间</view>
        <view class="flex items-center text-[#2F2F2F] font-bold">
          <text>{{ props.orderDetail?.createTime }}</text>
        </view>
      </view>
      <view
        v-if="props.orderDetail?.payTime"
        class="flex justify-between items-center lh-[54rpx] text-[28rpx]"
      >
        <view class="text-[#767675]">支付时间</view>
        <view class="flex items-center text-[#2F2F2F] font-bold">
          <text>{{ props.orderDetail?.payTime || '-' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ScenicTicketDetailDTO, SimpleTraveler } from '@/service/order/order.d'
const props = defineProps<{
  orderDetail?: ScenicTicketDetailDTO
}>()

const handleCopy = (text: string) => {
  // 复制
  uni.setClipboardData({
    data: text, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}
</script>

<style lang="scss" scoped></style>
