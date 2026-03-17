<!--
 * @Author: Czy
 * @Date: 2024-09-18 14:00:58
 * @FilePath: /museum-wechat/src/components/product-item/product-item.vue
 *  
-->
<template>
  <view
    class="bg-white w-auto mx-[32rpx] px-[24rpx] py-[24rpx] mb-[24rpx] rounded-[20rpx] flex"
    @click="goMuseumDetail(productInfo?.id, productInfo?.categoryId)"
  >
    <view class="w-[196rpx] h-[210rpx] rounded-[20rpx] relative flex-shrink-0">
      <image
        :src="
          productInfo?.picture
            ? productInfo?.picture
            : `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
        "
        mode="aspectFill"
        class="w-full h-full rounded-[20rpx]"
      />
      <view
        class="absolute bg-[rgba(0,0,0,0.74)] rounded-full px-[12rpx] py-[10rpx] flex bottom-[14rpx] items-center left-[14rpx] color-white"
      >
        <wd-icon name="location" size="20rpx"></wd-icon>
        <view class="text-[20rpx] ml-[6rpx] ellipsis max-w-[110rpx]">
          {{ productInfo?.cityName || '-' }}
        </view>
      </view>
    </view>

    <view class="flex flex-col justify-start ml-[24rpx] mt-[4rpx]">
      <view class="ellipsis flex items-center text-[32rpx] font-bold w-[440rpx] mb-[16rpx]">
        {{ productInfo?.name || '-' }}
        <text
          v-if="productInfo?.star"
          class="bg-[#FFF2EA] inline-block text-[#FF7F36] text-[22rpx] ml-[12rpx] px-[12rpx] py-[4rpx] rounded-[4rpx]"
        >
          {{ productInfo?.star }}A
        </text>
      </view>
      <view v-if="typeof productInfo?.genericGrade === 'number'">
        <text
          class="inline-block text-[#ffffff] bg-[#5BB4E8] text-[24rpx] px-[12rpx] py-[4rpx]"
          :style="{ borderRadius: '8rpx 8rpx 2rpx 8rpx' }"
        >
          {{ productInfo?.genericGrade?.toFixed(1) }}
        </text>
      </view>
      <view class="ellipsis font-400 mt-[16rpx] text-[26rpx] w-[440rpx]">
        {{ productInfo?.address || '-' }}
      </view>
      <view class="mt-[16rpx] flex items-center w-[440rpx]">
        <view class="mt-[16rpx] flex items-center w-[340rpx]">
          <view
            class="text-center mr-[12rpx] px-[16rpx] text-[20rpx] py-[10rpx] rounded-[8rpx] bg-[rgba(255,127,54,0.1)] color-[#FF7F36]"
            v-for="(tag, index) in productInfo?.tags?.slice(0, 2)"
            :key="index"
          >
            {{ tag }}
          </view>

          <!-- <view
          class="text-center px-[16rpx] text-[22rpx] py-[10rpx] rounded-full bg-[rgba(255,127,54,0.1)] color-[#FF7F36]"
        >
          不含门票2
        </view> -->
          <!-- <wd-tag type="warning" custom-class="space">不含门票</wd-tag> -->
        </view>
        <!-- <view class="flex items-baseline mx-[18rpx] w-[100rpx] mt-2">
          <view class="text-[#FF7F36] text-[18rpx]">￥</view>
          <view class="text-[#FF7F36] font-bold text-[34rpx]">{{ isLogined ? 756 : '?' }}</view>

          <view class="text-[#999999] text-[18rpx] ml-[4rpx]">起</view>
        </view> -->
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { IScenic } from '@/service/home/home'
import { useUserStore } from '@/store'

const isLogined = computed(() => useUserStore().isLogined ?? false)

const query = defineProps<{
  productInfo?: IScenic
}>()

const goMuseumDetail = (id: string, categoryId: string) => {
  uni.navigateTo({
    url: `/pages/scenic-spot-details/index?id=${id}&categoryId=${categoryId}`,
  })
}
</script>
<style lang="sass" scoped></style>
