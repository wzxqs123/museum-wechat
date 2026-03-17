<!-- 出行人、联系人信息 -->
<template>
  <view class="box-border w-full py-[24rpx] mb-[24rpx] bg-[#ffffff] rounded-[24rpx]">
    <view
      v-for="(item, index) in list"
      :key="index"
      class="box-border pt-[20rpx] pl-[24rpx] pr-[30rpx] pb-[24rpx] mb-[10rpx]"
    >
      <view class="flex items-center mb-[20rpx]">
        <image
          :src="
            list?.length - 1 == index
              ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/contacts-icon.png'
              : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/travelers-icon.png'
          "
          mode="aspectFit"
          class="w-[36rpx] h-[36rpx]"
        />
        <view class="ml-[24rpx] font-bold text-[30rpx] text-[#2F2F2F]">
          {{ list?.length - 1 == index ? '联系人' : '出行人' }}
        </view>
      </view>
      <view
        class="box-border w-full py-[20rpx] px-[30rpx] bg-[#F8F8FA] text-[#2F2F2F] text-[28rpx] rounded-[12rpx]"
      >
        <view class="flex items-center lh-[42rpx]">
          <view>{{ item.fullName || '-' }}</view>
          <view class="ml-[50rpx]">{{ item.phone || '-' }}</view>
        </view>
        <view v-if="item.certificateNumber" class="lh-[42rpx]">{{ item.certificateNumber }}</view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ScenicTicketDetailDTO, SimpleTraveler } from '@/service/order/order.d'
const props = defineProps<{
  orderDetail?: ScenicTicketDetailDTO
  travelersLists: SimpleTraveler[]
  contact: SimpleTraveler
}>()
const list = computed(() => {
  return [...props.travelersLists, props.contact]
})
</script>

<style lang="scss" scoped></style>
