<template>
  <view class="px-[30rpx] pt-[20rpx] pb-[50rpx] bg-[#fff]">
    <view class="pb-[20rpx] text-[28rpx] leading-[40rpx] text-[#9E9E9E]">当前位置</view>
    <view class="pr-[28rpx] flex items-center justify-between">
      <image
        class="w-[30rpx] h-[30rpx] mr-[10rpx] shrink-0"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/navigation-fill.png"
        mode="scaleToFill"
      />
      <view class="flex-[1] text-[#2F2F2F] text-[32rpx] leading-[45rpx] w-0">
        <view v-if="selfLocation.status === '0'">定位中...</view>
        <view v-else-if="selfLocation.status === '2'">定位失败</view>
        <view class="truncate" @click="handleClick" v-else>
          {{ selfLocation.longAddress }}
        </view>
      </view>
      <view class="flex items-center shrink-0" @click="refreshLocation">
        <image
          class="w-[24rpx] h-[24rpx] ml-[10rpx] mr-[8rpx]"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/refresh.png"
          mode="scaleToFill"
        />
        <text class="text-[#767675] text-[28rpx] leading-[40rpx]">重新定位</text>
      </view>
    </view>
  </view>
  <authorization-popup @refreshLocation="refreshLocation" />
</template>

<script lang="ts" setup>
import { useSearchStore, useSysStore } from '@/store'
const query = defineProps<{ type: 'ticket' | 'hotel' }>()

let selfLocation = ref<{
  longitude: number
  latitude: number
  address: string
  longAddress: string
  cityName: string
  cityCode: string
  status?: string
}>({
  longitude: 0,
  latitude: 0,
  address: '',
  longAddress: '',
  cityName: '',
  cityCode: '',
  status: '0', // 0:定位中 1:定位成功 2:定位失败
})

const refreshLocation = () => {
  selfLocation.value.status = '0'
  useSysStore()
    .fetchUserLocation(true)
    .then((res) => {
      if (query.type === 'ticket') {
        selfLocation.value.cityCode = res.adCode
      } else {
        selfLocation.value.cityCode = res.cityId
      }

      selfLocation.value.cityName = res.cityName
      selfLocation.value.longitude = res.longitude
      selfLocation.value.latitude = res.latitude
      selfLocation.value.address = res.address
      selfLocation.value.longAddress = res.longAddress
      selfLocation.value.status = '1'
    })
    .catch((err) => {
      selfLocation.value.status = '2'
      console.log(err)
    })
}
const handleClick = () => {
  if (query.type === 'ticket') {
    useSearchStore().ticketCityInfo = selfLocation.value
    useSearchStore().updateTicketHistory(selfLocation.value)
  } else {
    useSearchStore().hotelCityInfo = selfLocation.value
    useSearchStore().updateHotelHistory(selfLocation.value)
  }
  uni.navigateBack()
}
onMounted(() => {
  refreshLocation()
})
</script>

<style lang="scss" scoped></style>
