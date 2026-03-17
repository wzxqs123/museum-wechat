<!--
 * @Author: Czy
 * @Date: 2024-09-20 11:38:32
 * @FilePath: /museum-wechat/src/components/ticket-booking-service-desc-popup/ticket-booking-service-desc-popup.vue
 *  
-->
<template>
  <wd-popup
    v-model="popupShow"
    @enter="startCount"
    @close="closePop"
    position="bottom"
    closable
    :close-on-click-modal="props.maskClosable"
    :custom-style="`height: calc( 90vh - ${safeAreaInsets?.top + 44}px)`"
    custom-class="w-[full] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <image
      class="w-[full] !h-[2258rpx] shrink-0"
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/ticket-service-desc.png"
      mode="scaleToFill"
    />
    <view
      class="px-[32rpx] py-[18rpx] bg-[#ffffff] pos-sticky bottom-0 left-0 right-0 z-[3]"
      :style="{
        borderTop: '1rpx solid rgba(0,0,0,0.1)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }"
    >
      <wd-button
        :disabled="buttonDisabled"
        custom-class="!bg-[#5BB4E8] !w-full  "
        size="large"
        @click="onNext"
      >
        <wd-count-down :time="time" @finish="finishTime">
          <template #default="{ current }">
            <view class="text-[32rpx] text-[#ffffff]">
              <text>下一步</text>

              <text v-if="buttonDisabled">（{{ current.seconds }}）</text>
            </view>
          </template>
        </wd-count-down>
      </wd-button>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
// import { Reservation } from '@/service/user/user'
// import { useUserStore } from '@/store'

const emit = defineEmits(['onSuccess'])
const { safeAreaInsets } = uni.getWindowInfo()
// const { updateBaseInfoData } = useUserStore()
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const popupShow = ref(false)
const buttonDisabled = ref(true)
const time = ref<number>(0)

const finishTime = () => {
  time.value = 0
  buttonDisabled.value = false
}
const startCount = () => {
  time.value = 5000
  buttonDisabled.value = true
}

const showPopup = () => {
  popupShow.value = true
}
const hidePopup = () => {
  popupShow.value = false
}

const onNext = () => {
  // console.log('点击下一步')
  // Reservation().then(() => {
  //   updateBaseInfoData()
  //   emit('onSuccess')
  // })
  emit('onSuccess')
}
const closePop = () => {
  // startCount()
}
defineExpose({
  showPopup,
  hidePopup,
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
