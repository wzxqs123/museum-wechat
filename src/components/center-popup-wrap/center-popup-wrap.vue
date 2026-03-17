<template>
  <wd-popup
    v-model="popupShow"
    :close-on-click-modal="props.maskClosable"
    custom-class="w-[80%] rounded-[20rpx] px-[32rpx] !py-[48rpx] line-height-[44rpx]"
  >
    <view class="mb-[48rpx] text-[#333333] text-[30rpx] font-bold text-center">
      {{ props.title }}
    </view>
    <slot name="content" />
    <view class="px-[100rpx] mt-[48rpx] line-height-[44rpx]">
      <wd-button custom-class="!w-full" size="large" @click="hidePopupWrap">我知道了</wd-button>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    title: string
    maskClosable?: boolean
  }>(),
  {
    maskClosable: false,
  },
)

const popupShow = ref(false)
const showPopupWrap = () => {
  popupShow.value = true
}

const hidePopupWrap = () => {
  popupShow.value = false
}
defineExpose({
  showPopupWrap,
})
</script>

<style lang="scss" scoped>
.qa-cell-wrap {
  display: flex;
  flex-direction: column;
  row-gap: 24rpx;
  .problem-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: rgba(255, 127, 54, 0.8);
      border-radius: 4rpx 12rpx 4rpx 12rpx;
    }
  }
  .answer-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: #5bb4e8;
      border-radius: 12rpx 4rpx 12rpx 4rpx;
    }
  }
}
</style>
