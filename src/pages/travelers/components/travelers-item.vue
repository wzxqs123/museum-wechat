<template>
  <view
    class="flex bg-white rounded-[20rpx] items-center justify-between p-[32rpx] mb-[24rpx]"
    v-for="item in props.dataList"
    :key="item.travelerId"
    @click="handleEdit(item)"
  >
    <view class="text-[#666666] text-[26rpx] font-medium">
      <view class="flex items-center mb-[16rpx]">
        <view class="mr-[20rpx] text-[32rpx] font-bold text-[#1E1E1E]">
          {{ item.fullName }}
        </view>
        <view>{{ item.phone }}</view>
      </view>
      <view class="flex items-center" v-if="item.identity || item.certificateNumber">
        <view class="mr-[32rpx]" v-if="item.identity">
          {{ IdentityNameType[item.identity] }}
        </view>
        <view v-if="item.certificateNumber">身份证：{{ item.certificateNumber }}</view>
      </view>
    </view>
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/edit.png"
      mode="scaleToFill"
      class="w-[26rpx] h-[26rpx]"
    />
  </view>
</template>

<script setup lang="ts">
import { IdentityNameType } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'

const props = defineProps<{
  dataList: TravelBaseInfo[]
}>()

const handleEdit = (item: TravelBaseInfo) => {
  uni.navigateTo({
    url: `/pages/travelers-create/index?item=${JSON.stringify(item)}`,
  })
}
</script>
