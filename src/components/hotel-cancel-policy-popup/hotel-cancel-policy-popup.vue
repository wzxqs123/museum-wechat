<!-- 酒店 - 取消政策弹窗 -->
<template>
  <wd-popup
    v-model="hotelCancelPolicyPopupShow"
    closable
    position="bottom"
    custom-class="w-[full] h-[500rpx] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view class="px-[32rpx]">
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        取消政策
      </view>

      <view class="mt-[34rpx]">
        <wd-steps :active="1" vertical dot custom-class="steps-cancel">
          <wd-step title="免费取消" description="2024年05月10日18:00前，可免费取消" />
          <wd-step
            title="收费取消"
            description="2024年05月10日18:00及以后取消，将扣除全额房费支付给酒店"
          />
        </wd-steps>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
// defineProps<{
//   refundStatus: string

// }>()

const hotelCancelPolicyPopupShow = ref(false)

const showPopup = () => {
  hotelCancelPolicyPopupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
