<template>
  <center-popup-wrap ref="centerPopupWrapRef" title="退改规则" :maskClosable="props.maskClosable">
    <template #content>
      <view class="text-[#333333] text-[28rpx] line-height-[40rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/refuse-rules.svg"
          class="w-[full] h-[425rpx]"
        />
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
