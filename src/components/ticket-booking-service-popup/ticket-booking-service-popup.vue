<!--
 * @Author: Czy
 * @Date: 2024-09-22 10:21:47
 * @FilePath: /museum-wechat/src/components/ticket-booking-service-popup/ticket-booking-service-popup.vue
 *  
-->
<template>
  <center-popup-wrap
    ref="centerPopupWrapRef"
    title="需要门票代订服务"
    :maskClosable="props.maskClosable"
  >
    <template #content>
      <view class="text-[#666666] text-[24rpx] indent-[48rpx] line-height-[44rpx]">
        <text>开启抢票服务并支付平台会马上发起抢票，平台精心打造了便捷的抢票服务</text>
        <text class="text-[#F05656]">（平台不会收取任务技术服务费，门票均为原价）</text>
        <text>
          {{
            '，全程无任何附加服务费用。一旦系统成功为您锁定目标票务，我们将通过小程序订阅服务向您发送提醒。收到通知根据提示内容进入订单生成的小程序界面，即刻完成支付流程'
          }}
        </text>
        <text class="text-[#F05656]">
          {{ '（温馨提醒：鉴于支付有效期较短，建议收到通知后请立即支付）' }}
        </text>
      </view>
      <view class="text-[#333333] text-[24rpx] indent-[48rpx] line-height-[44rpx]">
        <text>若抢票失败您可随时申请退款并且</text>
        <text class="text-[#F05656]">不会额外收取任何费用</text>
        <text>。</text>
      </view>
    </template>
  </center-popup-wrap>
</template>

<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const centerPopupWrapRef = ref()
const showPopup = () => {
  centerPopupWrapRef.value.showPopupWrap()
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
