<!--
 * @Author: Czy
 * @Date: 2024-10-16 17:46:58
 * @FilePath: /museum-wechat/src/components/hot-hotel-item/hot-hotel-item.vue
 *  
-->
<template>
  <view class="w-[330rpx] bg-white rounded-[20rpx] mb-[30rpx]" @tap="goMuseumDetail">
    <image
      :src="
        props.hotelItem.thumbNailUrl ||
        'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png'
      "
      mode="scaleToFill"
      class="w-[330rpx] h-[250rpx] rounded-t-[20rpx]"
    />
    <view class="px-[16rpx] py-[20rpx]">
      <view class="text-[#2F2F2F] mb-[10rpx] text-[30rpx] leading-[42rpx] line-clamp-2">
        {{ props.hotelItem.hotelName }}
      </view>
      <view class="mb-[10rpx] text-[24rpx] leading-[34rpx] truncate">
        {{
          `距您${props.hotelItem?.distance}m ${props.hotelItem?.poiName ? `·近${props.hotelItem?.poiName}` : ''}`
        }}
      </view>
      <view class="flex items-baseline text-[#FF4222] mb-[10rpx]">
        <view class="font-bold text-[40rpx] leading-[43rpx]">
          {{ isLogined ? props.hotelItem?.lowRate : '?' }}
        </view>
        <view class="text-[24rpx] ml-[4rpx]">起</view>
      </view>
      <view class="text-clip">
        <!-- 标签最多显示2个 -->
        <wd-tag
          color="#FF590F"
          bg-color="rgba(255,93,21,0.3)"
          plain
          custom-class="mr-[8rpx]"
          v-for="(tag, index) in getFieldsByCode(props.hotelItem?.facilities)?.slice(0, 2)"
          :key="index"
        >
          {{ tag }}
        </wd-tag>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import { useUserStore } from '@/store'
import { getFieldsByCode } from '@/utils'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = defineProps<{
  hotelItem: ELongHotelDTO
}>()
// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
const goMuseumDetail = () => {
  if (isLogined.value) {
    navigateTo('/pages-sub/hotel/hotel-detail/index', {
      hotelId: props.hotelItem?.hotelId,
      review: JSON.stringify(props.hotelItem?.review),
    })
  } else {
    goLoginPage()
  }
}
</script>

<style lang="scss" scoped>
//
</style>
