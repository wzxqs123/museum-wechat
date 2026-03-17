<template>
  <center-popup-wrap
    ref="centerPopupWrapRef"
    title="适用人群说明"
    :maskClosable="props.maskClosable"
  >
    <template #content>
      <view class="text-[28rpx] line-height-[44rpx] mb-[16rpx]">成人票</view>
      <view class="text-[#666666] text-[24rpx] line-height-[44rpx] mb-[40rpx]">
        年龄18周岁(含)~60周岁(不含)(按生日计算年龄以出行日期为准);补充说明:不含18周岁生日当天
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
    maskClosable: false,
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
