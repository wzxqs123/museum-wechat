<!--
 * @Author: Czy
 * @Date: 2024-10-22 18:12:59
 * @FilePath: /museum-wechat/src/components/hotel-cost-breakdown-popup/hotel-cost-breakdown-popup.vue
 *  
-->
<!--酒店 - 费用明细弹窗 -->
<template>
  <wd-popup
    v-model="hotelCostBreakdownPopupShow"
    closable
    position="bottom"
    custom-class="w-[full] min-h-[500rpx] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view class="px-[32rpx]">
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        费用明细
      </view>

      <view class="my-[34rpx]">
        <view class="flex justify-between h-[80rpx] items-center">
          <text class="text-[30rpx] font-600">总计</text>
          <view class="text-[#FF7F36]">
            <text class="text-[20rpx]">￥</text>
            <text class="font-bold text-[44rpx]">{{ query.totalPrice }}</text>
          </view>
        </view>
        <text class="text-[30rpx] font-600 leading-[42rpx]">房费</text>
        <view class="mt-[20rpx]">
          <view
            class="flex justify-between h-[60rpx] items-center"
            v-for="(costItem, index) in query.cost"
            :key="index"
          >
            <view class="text-[20rpx] font-600 text-[#666666]">
              <text>{{ costItem.date }}</text>
              <text class="ml-[16rpx]">{{ costItem?.breakfastCount || '无' }}餐食</text>
            </view>
            <view class="text-[#666666] font-600">
              <text class="text-[24rpx]">{{ numberOfRooms }}× ￥</text>
              <text class="text-[28rpx]">{{ costItem.price }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
// defineProps<{
//   refundStatus: string

// }>()
const query = defineProps<{
  cost?: any[]
  totalPrice?: string
  numberOfRooms: string
}>()
const costList = ref([
  {
    date: '2024-05-10',
    price: '1000',
    count: 1,
    breakfast: '无餐食',
  },
  {
    date: '2024-05-11',
    price: '398',
    count: 1,
    breakfast: '有早餐',
  },
])

const hotelCostBreakdownPopupShow = ref(false)

const showPopup = () => {
  hotelCostBreakdownPopupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
