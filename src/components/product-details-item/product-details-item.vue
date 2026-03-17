<template>
  <view class="box-border w-full pl-[24rpx] pr-[30rpx] pt-[30rpx] pb-[20rpx]">
    <view
      :class="
        props.categoriesItemName === '精选推荐'
          ? 'box-border w-full p-[4rpx] bg-[rgba(255,93,21,0.16)] rounded-[20rpx]'
          : ''
      "
    >
      <view v-if="props.categoriesItemName === '精选推荐'" class="px-[32rpx] pt-[12rpx] mb-[16rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/selected-recommend.png"
          mode="aspectFill"
          class="w-[141rpx] h-[36rpx]"
        />
      </view>

      <view
        class="flex"
        :class="
          props.categoriesItemName === '精选推荐'
            ? 'pt-[14rpx] pr-[18rpx] pb-[18rpx] pl-[14rpx] bg-[#fff] rounded-[20rpx]'
            : ''
        "
        @click="handleReserve(props.item?.id, props.item?.categoryCode)"
      >
        <view v-if="props.item?.categoryCode != 'SCENIC_TICKET'" class="mr-[16rpx]">
          <image
            :src="picture ?? props.item?.picture"
            mode="aspectFill"
            class="h-full w-[130rpx] rounded-[24rpx]"
          />
        </view>

        <view class="flex-1 flex flex-col">
          <view class="text-[30rpx] text-[#2F2F2F] font-bold leading-[42rpx] mb-[10rpx] ellipsis-2">
            {{ props.item?.name }}
          </view>

          <view v-if="props.categoriesItemName !== '精选推荐'" class="flex pb-[8rpx]">
            <view
              v-for="(tagsItem, tagsIndex) in props.item?.tags"
              :key="tagsIndex"
              class="box-border h-[42rpx] px-[8rpx] mr-[12rpx] mb-[12rpx] text-[22rpx] text-[#006790] lh-[40rpx] rounded-[4rpx] border border-solid border-[rgba(0,103,144,0.5)]"
            >
              {{ tagsItem }}
            </view>
          </view>
          <view v-if="props.categoriesItemName === '精选推荐'" class="flex flex-col">
            <view
              v-for="(tagsItem, tagsIndex) in props.item?.tags"
              :key="tagsIndex"
              class="flex items-center mb-[8rpx] last:mb-[0rpx]"
            >
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/tag-tick.png"
                mode="aspectFill"
                class="w-[24rpx] h-[24rpx]"
              />
              <text class="ml-[8rpx] text-[#6F3014] text-[24rpx] lh-[34rpx]">{{ tagsItem }}</text>
            </view>
          </view>

          <view class="flex justify-end items-end">
            <view class="color-[#FF4222] mr-[20rpx]">
              <text class="text-[28rpx] font-bold">￥</text>
              <text class="text-[46rpx] font-bold mx-[3rpx]">
                {{ isLogined ? props.item?.price : '?' }}
              </text>
              <text class="text-[22rpx]">起</text>
            </view>

            <wd-button
              custom-class="!m-0  !w-[76rpx] !h-[76rpx] !bg-[#FF5D15] text-[#fff] text-[28rpx] font-bold !rounded-[16rpx]"
              size="small"
            >
              预定
            </wd-button>
          </view>
          <!-- <view class="mt-[10rpx] flex justify-end text-[32rpx] text-[#999A9F] font-bold lh-[45rpx]">已售空</view> -->
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ProductList } from '@/service/details/details.d'
import { useUserStore } from '@/store/index'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = withDefaults(
  defineProps<{
    item: ProductList
    scenicId: string
    picture?: string
    categoriesItemName?: string
  }>(),
  {},
)

const handleReserve = (id: string, categoryCode: string) => {
  // 预定
  useUserStore().judgeLogin(() => {
    if (props.item?.categoryCode === 'SCENIC_TICKET') {
      navigateTo('/pages-sub/book-tickets/index', {
        categoryCode,
        id,
        categoryId: props.item.categoryId,
        title: props.item?.name,
        tags: JSON.stringify(props.item?.tags),
      })
    } else {
      navigateTo('/pages/destined/index', {
        productId: id,
        categoryCode: categoryCode,
      })
      // uni.navigateTo({
      //   url: `/pages/destined/index?productId=${id}&categoryId=${categoryCode}&scenicId=${props.scenicId}`,
      // })
    }
  })
}
</script>

<style lang="scss" scoped></style>
