<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :z-index="99"
    :close-on-click-modal="props.maskClosable"
    custom-style="height: 480rpx"
    custom-class="w-[full] pt-[64rpx] pb-[30rpx] rounded-tl-[40rpx] rounded-tr-[40rpx]  bg-[#fff] px-[32rpx]"
  >
    <view class="text-[30rpx] font-bold mb-[32rpx] flex items-center justify-center gap-x-12rpx">
      <text>住客姓名填写说明</text>
      <image
        class="w-[28rpx] h-[28rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/red-exclamation-point.svg"
        mode="scaleToFill"
      />
    </view>
    <view class="text-22rpx mb-24rpx color-#666">
      预订国内酒店需按住客办理入住时所持的身份证件，正确填写住客姓名。
    </view>
    <view class="whitespace-pre-wrap text-[#666666] text-22rpx lh-40rpx">
      1、中文姓名中不能包含英文字母;\n 2、英文姓和名需用“/”隔开，如Jack/Lee;\n
      3、预订多个房间时请填写多个不同住客姓名。
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const emit = defineEmits(['onSuccess'])
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
.show-dot {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  margin-bottom: 12rpx;
  font-size: 24rpx;
  &::after {
    position: absolute;
    top: 15rpx;
    left: 0;
    width: 6rpx;
    height: 6rpx;
    content: '';
    background: #333333;
    border-radius: 6rpx;
  }
}
</style>
