<template>
  <center-popup-wrap
    ref="centerPopupWrapRef"
    title="自行预订门票"
    :maskClosable="props.maskClosable"
  >
    <template #content>
      <view class="text-[#333333] text-[28rpx] line-height-[40rpx]">
        自行需要门票需要您通过订票小程序里面进行手动购票（选择手机讲解请根据您的需求选择）。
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
