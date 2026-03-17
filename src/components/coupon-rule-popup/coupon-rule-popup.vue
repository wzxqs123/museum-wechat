<template>
  <center-popup-wrap ref="centerPopupWrapRef" title="规则说明" :maskClosable="props.maskClosable">
    <template #content>
      <view class="text-[#333333] text-[28rpx] line-height-[40rpx] mb-[48rpx]">
        {{ props.rulesExplanation }}
      </view>
    </template>
  </center-popup-wrap>
</template>

<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
    rulesExplanation?: string
  }>(),
  {
    maskClosable: false,
    rulesExplanation: '',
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
