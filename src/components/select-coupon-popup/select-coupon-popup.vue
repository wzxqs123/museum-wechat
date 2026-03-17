<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    custom-class="w-[full] rounded-tl-[40rpx] rounded-tr-[40rpx] h-[70vh]"
  >
    <view class="popup-title">选择优惠券</view>
    <view class="h-full px-[32rpx] box-border mb-[20rpx]">
      <wd-checkbox-group
        v-model="checkboxValue"
        @change="onCheckboxChange"
        custom-class="!bg-[transparent]"
      >
        <wd-checkbox
          v-for="(item, index) in props.couponList"
          :key="index"
          :modelValue="index"
          custom-class="!flex !items-center rounded-[20rpx] bg-[#F7F7F7] px-[32rpx] relative"
          custom-label-class="!ml-[0] !w-[100%]"
          custom-shape-class="!absolute !top-[70rpx] !right-[40rpx] !w-[36rpx] !h-[36rpx]"
        >
          <view class="w-[100%]">
            <view
              class="pt-[42rpx] pb-[32rpx] w-[full] flex items-center justify-between gap-x-[48rpx]"
            >
              <view class="text-[#FF7F36]">
                <text class="text-[28rpx]">￥</text>
                <text class="text-[56rpx]">{{ item.discountRule?.discountValue }}</text>
              </view>
              <view class="flex flex-col gap-y-[16rpx]">
                <view class="text-[28rpx]">{{ item.name }}</view>
                <view class="flex items-center gap-x-[32rpx]">
                  <view class="text-[22rpx] text-[#666666]">
                    有效期{{ item.startingTime?.slice(0, 10) }} -
                    {{ item.expirationTime?.slice(0, 10) }}
                  </view>
                  <view
                    class="inline-flex items-center gap-x-[8rpx]"
                    @click.stop="openRulePopup(item.rulesExplanation)"
                  >
                    <text class="color-[#576B95] text-[22rpx]">规则</text>
                    <wd-icon name="arrow-right" color="#576B95" size="26rpx"></wd-icon>
                  </view>
                </view>
              </view>
            </view>
            <view class="border-bottom"></view>
            <view class="text-[#999999] text-[22rpx] py-[16rpx]">{{ item.description }}</view>
          </view>
        </wd-checkbox>
      </wd-checkbox-group>
    </view>
  </wd-popup>

  <!-- 规则说明 -->
  <coupon-rule-popup ref="couponRuleRef" :rulesExplanation="disTitle"></coupon-rule-popup>
</template>

<script lang="ts" setup>
import { TravelCatDiscountDTO } from '@/service/order/order.d'
const emit = defineEmits(['onSelectCoupon'])
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
    couponList?: TravelCatDiscountDTO[]
  }>(),
  {
    maskClosable: true,
  },
)
const couponRuleRef = ref()
const checkboxValue = ref([])
const disTitle = ref('')
const onCheckboxChange = ({ value }) => {
  console.log(value, '选中的优惠券')

  checkboxValue.value = [value.at(-1)]
  // console.log(checkboxValue.value, 88)

  hidePopup()
  emit('onSelectCoupon', value)
}
const popupShow = ref(false)

const openRulePopup = (val?: string) => {
  disTitle.value = val
  couponRuleRef.value.showPopup()
}
const showPopup = () => {
  popupShow.value = true
}
const hidePopup = () => {
  popupShow.value = false
}

defineExpose({
  showPopup,
  hidePopup,
})
</script>

<style lang="scss" scoped>
.popup-title {
  padding: 64rpx 0;
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  text-align: center;
}
.border-bottom {
  position: absolute;
  right: 0;
  bottom: 65rpx;
  left: 0;
  height: 1rpx;
  background: rgba(0, 0, 0, 0.1);
}
</style>
