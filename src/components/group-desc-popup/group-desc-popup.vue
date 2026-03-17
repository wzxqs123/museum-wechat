<template>
  <center-popup-wrap ref="centerPopupWrapRef" title="团型说明" :maskClosable="props.maskClosable">
    <template #content>
      <view class="text-[#5BB4E8] text-[28rpx] line-height-[44rpx] mb-[16rpx]">私家团</view>
      <view class="text-[#666666] text-[24rpx] line-height-[44rpx] mb-[40rpx]">
        专为私人小团体或家庭提供1V1服务的深度讲解参观团，常规人数限在1-6人
      </view>

      <view class="text-[#5BB4E8] text-[28rpx] line-height-[44rpx] mb-[16rpx]">拼团</view>
      <view class="text-[#666666] text-[24rpx] line-height-[44rpx] mb-[48rpx]">
        与他人拼场，每团人数不超过20人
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
