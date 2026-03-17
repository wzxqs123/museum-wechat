<!--
 * @Author: Czy
 * @Date: 2024-09-20 19:05:19
 * @FilePath: /museum-wechat/src/pages/travelers-create/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '常用信息',
  },
}
</route>

<template>
  <view class="pt-[24rpx] box-border flex flex-col">
    <view class="mx-[30rpx] rounded-[20rpx] bg-white py-[16rpx] box-border">
      <TravelersForm ref="travelForm" @submit="handleSubmit" :data="data"></TravelersForm>
    </view>
    <view class="text-right mt-[48rpx] mx-[32rpx]" v-if="data?.travelerId">
      <wd-button @click="handleDelete" plain type="info" custom-class="custom-btn">
        <view class="flex items-center">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/delete.svg"
            mode="scaleToFill"
            class="w-[28rpx] h-[28rpx] mr-[10rpx]"
          />
          删除信息
        </view>
      </wd-button>
    </view>
  </view>
  <view class="fixed bottom-0 left-0 w-screen bg-white px-[60rpx] py-[12rpx] box-border">
    <wd-button block @click="handleSave" size="large">保存</wd-button>
    <wd-gap safe-area-bottom height="0" bgColor="white"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import TravelersForm from '@/components/travelers-form/index.vue'
import { CreateTraveler, UpdateTraveler, DeleteTraveler } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import { useMessage } from 'wot-design-uni'

const message = useMessage()

const data = ref<TravelBaseInfo | Record<string, any>>({})
const travelForm = ref()

const handleDelete = () => {
  message
    .confirm({
      msg: '是否确定删除该信息？',
      title: '提示',
    })
    .then(() => {
      DeleteTraveler({ travelerId: data.value.travelerId }).then((res) => {
        uni.navigateBack()
      })
    })
}

const handleSave = () => {
  travelForm.value.submit()
}

const handleSubmit = (value) => {
  if (data.value.travelerId) {
    UpdateTraveler(value).then((res) => {
      uni.navigateBack()
    })
  } else {
    CreateTraveler(value).then((res) => {
      uni.navigateBack()
    })
  }
}

onLoad((option) => {
  if (option.item) {
    data.value = JSON.parse(option.item)
  }
})
</script>

<style lang="scss" scoped>
:deep(.wd-picker__placeholder) {
  color: #999999 !important;
}
:deep(.wd-input__placeholder) {
  color: #999999 !important;
}
:deep(.custom-btn) {
  color: #666666 !important;
  background-color: #f6f6f6 !important;
  border-color: rgba(0, 0, 0, 0.102) !important;
}
</style>
