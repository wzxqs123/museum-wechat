<!--
 * @Author: Czy
 * @Date: 2025-01-06 16:24:30
 * @FilePath: /museum-wechat/src/pages-sub/hotel/hotel-list/components/hotel-list-item.vue
 *  
-->
<template>
  <view class="flex items-stretch" :style="newStyle" @click="goMuseumDetail()">
    <view class="w-[200rpx] rounded-[24rpx] relative shrink-0">
      <image
        :src="
          props.hotelItem?.thumbNailUrl
            ? props.hotelItem?.thumbNailUrl
            : `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
        "
        mode="aspectFill"
        class="w-full h-full rounded-[24rpx]"
      />
    </view>

    <view class="ml-[16rpx] flex-auto w-0">
      <view class="flex items-start font-bold mb-[10rpx]">
        <view class="flex line-clamp-2 text-[30rpx] leading-[45rpx] mr-[16rpx]">
          <text class="ellipsis-2">
            {{ props.hotelItem?.hotelName || '-' }}
          </text>
        </view>
        <!-- <text
          v-if="props.hotelItem?.star"
          class="bg-[rgba(25,212,224,0.1)] inline-block text-[#00CDDB] text-[24rpx] leading-[38rpx] ml-[16rpx] mt-[4rpx] px-[10rpx] py-[2rpx] rounded-[8rpx] shrink-0"
        >
          {{ props.hotelItem?.star }}A
        </text> -->
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/three-star-tag.png"
          mode="scaleToFill"
          class="w-[86rpx] h-[36rpx] mt-[4rpx]"
          v-if="props.hotelItem?.starRate == '3'"
        />
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/four-star-tag.png"
          mode="scaleToFill"
          class="w-[122rpx] h-[36rpx] mt-[4rpx]"
          v-if="props.hotelItem?.starRate == '4'"
        />
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/five-star-tag.png"
          mode="scaleToFill"
          class="w-[122rpx] h-[36rpx] mt-[4rpx]"
          v-if="props.hotelItem?.starRate == '5'"
        />
      </view>
      <view
        v-if="props.hotelItem?.category"
        class="text-[#2F2F2F] relative inline-block mb-[10rpx]"
      >
        <text class="font-bold mr-[6rpx] text-[42rpx] leading-[59rpx] z-20 relative">
          {{ ((props.hotelItem?.review?.score as any) * 1 || 0)?.toFixed(1) }}
        </text>
        <text class="z-20 relative">分</text>
        <view
          class="absolute left-0 bottom-1 right-0 h-[20rpx] bg-gradient-to-r from-[#FFFFFF] to-[#19D4E0] rounded-full z-0"
        ></view>
      </view>
      <view
        class="ellipsis text-[24rpx] leading-[36rpx] text-[#767675]"
        v-if="props.hotelItem?.distance"
      >
        {{
          `距您${props.hotelItem?.distance}m ${props.hotelItem?.poiName ? `·近${props.hotelItem?.poiName}` : ''}`
        }}
      </view>

      <view class="text-[24rpx] leading-[36rpx] text-[#767675] ellipsis-2" v-else>
        {{ props.hotelItem?.address }}
      </view>
      <view class="mt-[16rpx] flex items-center gap-[12rpx]">
        <view
          class="text-center px-[8rpx] py-[6rpx] text-[22rpx] leading-[30rpx] rounded-[4rpx] color-[#006790] border border-solid border-[rgba(0,103,144,0.5)]"
          v-for="(tag, index) in getFieldsByCode(props.hotelItem?.facilities)?.slice(0, 3)"
          :key="index"
        >
          {{ tag }}
        </view>
      </view>

      <view class="flex justify-end">
        <view class="color-[#FF4222]">
          <text class="text-[28rpx] font-bold">￥</text>
          <text class="text-[40rpx] mx-[3rpx] font-bold">{{ props.hotelItem?.lowRate }}</text>
          <text class="text-[22rpx]">起</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { useUserStore } from '@/store'
import { CSSProperties } from 'vue'
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import { getFieldsByCode } from '@/utils'

const isLogined = computed(() => useUserStore().isLogined ?? false)

const props = defineProps<{
  hotelItem?: ELongHotelDTO
  isEdit?: boolean
  customStyle?: CSSProperties
}>()
import { navigateTo } from '@/utils/navigateTo'
const newStyle = computed(() => {
  const style = {
    padding: '24rpx 30rpx 24rpx 24rpx',
    marginBottom: '30rpx',
    backgroundColor: 'white',
    borderRadius: '30rpx',
  }
  if (props.customStyle) {
    Object.assign(style, props.customStyle)
  }
  return style
})
const goMuseumDetail = () => {
  if (props.isEdit) return
  if (isLogined.value) {
    navigateTo('/pages-sub/hotel/hotel-detail/index', {
      hotelId: props.hotelItem?.hotelId,
      review: JSON.stringify(props.hotelItem?.review),
    })
  } else {
    goLoginPage()
  }
}
// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>
<style lang="sass" scoped></style>
