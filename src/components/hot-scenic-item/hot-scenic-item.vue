<!--
 * @Author: Czy
 * @Date: 2025-01-06 16:24:30
 * @FilePath: /museum-wechat/src/components/hot-scenic-item/hot-scenic-item.vue
 *  
-->
<template>
  <view
    class="flex items-stretch"
    :style="newStyle"
    @click="goMuseumDetail(productInfo?.bizId || productInfo?.id, productInfo?.categoryId)"
  >
    <view class="w-[200rpx] rounded-[24rpx] relative shrink-0">
      <image
        :src="
          productInfo?.picture
            ? productInfo?.picture
            : `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
        "
        mode="aspectFill"
        class="w-full h-full rounded-[24rpx]"
      />
      <view
        class="absolute bg-[rgba(0,0,0,0.74)] rounded-full px-[14rpx] py-[10rpx] flex bottom-[14rpx] items-center left-[14rpx] color-white"
      >
        <wd-icon name="location" size="20rpx"></wd-icon>
        <view class="text-[22rpx] ml-[8rpx] ellipsis max-w-[110rpx]">
          {{ productInfo?.cityName || '-' }}
        </view>
      </view>
    </view>

    <view class="ml-[16rpx] flex-auto w-0">
      <view class="flex items-start font-bold mb-[10rpx]">
        <view class="flex line-clamp-2 text-[32rpx] leading-[45rpx]">
          {{ productInfo?.name || '-' }}
        </view>
        <text
          v-if="productInfo?.star"
          class="bg-[rgba(25,212,224,0.1)] inline-block text-[#00CDDB] text-[24rpx] leading-[38rpx] ml-[16rpx] mt-[4rpx] px-[10rpx] py-[2rpx] rounded-[8rpx] shrink-0"
        >
          {{ productInfo?.star }}A
        </text>
      </view>
      <view
        v-if="typeof productInfo?.genericGrade === 'number'"
        class="text-[#2F2F2F] relative inline-block mb-[10rpx]"
      >
        <text class="font-bold mr-[6rpx] text-[42rpx] leading-[59rpx] z-1 relative">
          {{ productInfo?.genericGrade?.toFixed(1) }}
        </text>
        <text class="z-1 relative">分</text>
        <view
          class="absolute left-0 bottom-1 right-0 h-[20rpx] bg-gradient-to-r from-[#FFFFFF] to-[#19D4E0] rounded-full z-0"
        ></view>
      </view>
      <view class="mb-[10rpx] flex items-center gap-[12rpx]">
        <view
          class="text-center px-[8rpx] py-[6rpx] text-[22rpx] leading-[30rpx] rounded-[4rpx] color-[#006790] border border-solid border-[rgba(0,103,144,0.5)]"
          v-for="(tag, index) in productInfo?.tags?.slice(0, 2)"
          :key="index"
        >
          {{ tag }}
        </view>
      </view>
      <view class="ellipsis text-[24rpx] leading-[36rpx] text-[#767675] mb-[10rpx]">
        {{ productInfo?.address || '-' }}
      </view>

      <view class="flex justify-end">
        <view class="color-[#FF4222]">
          <text class="text-[28rpx] font-bold">￥</text>
          <text class="text-[46rpx] mx-[3rpx] font-bold">
            {{ isLogined ? (productInfo?.lowPrice ?? '0') : '?' }}
          </text>
          <text class="text-[22rpx]">起</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { IScenic } from '@/service/home/home'
import { useUserStore } from '@/store'
import { CSSProperties } from 'vue'

const isLogined = computed(() => useUserStore().isLogined ?? false)

const query = defineProps<{
  productInfo?: IScenic
  isEdit?: boolean
  customStyle?: CSSProperties
}>()

const newStyle = computed(() => {
  const style = {
    padding: '24rpx 30rpx 24rpx 24rpx',
    marginBottom: '30rpx',
    backgroundColor: 'white',
    borderRadius: '30rpx',
  }
  if (query.customStyle) {
    Object.assign(style, query.customStyle)
  }
  return style
})

const goMuseumDetail = (id: string, categoryId: string) => {
  if (query.isEdit) return
  if (isLogined.value) {
    uni.navigateTo({
      url: `/pages/scenic-spot-details/index?id=${id}&categoryId=${categoryId}`,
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
