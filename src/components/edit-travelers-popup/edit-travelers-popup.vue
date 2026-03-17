<template>
  <wd-popup
    v-model="editTravelersPopupShow"
    closable
    position="bottom"
    :close-on-click-modal="false"
    custom-class="w-[full] h-[65vh] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view>
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        常用信息
      </view>
      <TravelersForm
        ref="travelForm"
        @submit="handleSubmit"
        :data="editTravelersData"
      ></TravelersForm>
      <view class="flex items-center mt-[80rpx] mb-[24rpx] px-[32rpx]">
        <wd-icon name="warning" size="26rpx" color="#F05656"></wd-icon>
        <text class="text-[#F05656] text-[26rpx] ml-[6rpx]">点击保存前请仔细阅读以下内容</text>
      </view>
      <view class="text-[#666666] text-[22rpx] line-height-[48rpx] px-[32rpx]">
        身份证号码为敏感信息，系统将会对其进行安全处理，请放心，如对收集原因有疑问，请联系客服。身份证号码仅用于门票预约、旅游保险叠记购买等关联用途。
      </view>
    </view>
    <view
      class="px-[32rpx] py-[18rpx] bg-[#ffffff] pos-sticky bottom-0 left-0 right-0 z-[3]"
      :style="{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }"
    >
      <wd-button custom-class="!w-full" @click="handleSave" size="large">保存</wd-button>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import TravelersForm from '@/components/travelers-form/index.vue'
import type { TravelBaseInfo } from '@/service/travel'
import { UpdateTraveler } from '@/service/travel'
const toast = useToast()
defineProps<{ editTravelersData: TravelBaseInfo | Record<string, any> }>()
const emit = defineEmits(['freshTravelers'])

const editTravelersPopupShow = ref(false)
const buttonDisabled = ref(true)
const time = ref<number>(0)
const travelForm = ref()
const finishTime = () => {
  buttonDisabled.value = false
}
const startCount = () => {
  time.value = 5000
  buttonDisabled.value = true
}

const showPopup = () => {
  editTravelersPopupShow.value = true
}

const handleSubmit = (value) => {
  UpdateTraveler(value)
    .then((res) => {
      editTravelersPopupShow.value = false
      toast.show('保存成功')
      emit('freshTravelers', value as TravelBaseInfo)
    })
    .catch(() => {
      toast.show('保存失败')
    })
}

const handleSave = () => {
  travelForm.value.submit()
}

defineExpose({
  showPopup,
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
