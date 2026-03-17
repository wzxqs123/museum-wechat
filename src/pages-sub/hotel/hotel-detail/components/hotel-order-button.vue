<!--
 * @Author: Czy
 * @Date: 2024-10-23 17:30:33
 * @FilePath: /museum-wechat/src/pages-sub/hotel/hotel-detail/components/hotel-order-button.vue
 *  
-->
<template>
  <view class="flex flex-col items-center justify-center">
    <view class="flex items-center mb-[8rpx] gap-x-[2rpx]" v-if="!hasSufficientInventory">
      <image
        class="w-[16rpx] h-[22rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/price-lightning.svg"
        mode="scaleToFill"
      />
      <view class="red-tip">仅剩{{ props.inventory }}间</view>
    </view>
    <view
      class="rounded-[10rpx] flex flex-col items-center justify-center z-9"
      :style="`border:1px solid ${themeColor}`"
      @click.stop="goToFillOrder"
    >
      <view
        class="text-center color-[#fff] text-[36rpx] lh-[46rpx] px-[24rpx]"
        :style="`background: ${themeColor}`"
      >
        {{ hasSufficientInventory ? '订' : '抢' }}
      </view>
      <view class="text-center text-[18rpx] lh-[34rpx]" :style="`color: ${themeColor}`">
        在线付
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { navigateTo } from '@/utils/navigateTo'
import { Room } from '@/service/hotel/hotel.d'
import { useHotelFillOrder, useUserStore } from '@/store'
const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = defineProps<{
  roomItem: Partial<Room>

  inventory: number
  rpIndex: number
}>()
const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()
const hasSufficientInventory = computed(() => props.inventory > 3) // 是否有足够的库存

const themeColor = computed(() => {
  return hasSufficientInventory.value ? '#ff8844' : '#ff5a3a'
})

const goToFillOrder = () => {
  useUserStore().judgeLogin(() => {
    // 跳转到填写订单页面
    uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
    setSelHotelRoom(props.roomItem)
    setRpIndex(props.rpIndex)
    navigateTo('/pages-sub/hotel/hotel-fill-order/index')
  })
}
</script>

<style lang="scss" scoped>
.red-tip {
  font-size: 20rpx;
  color: #ff5a3a;
  background: linear-gradient(86deg, rgba(255, 255, 255, 0.09) 0%, rgba(252, 58, 46, 0.09) 100%);
}
</style>
