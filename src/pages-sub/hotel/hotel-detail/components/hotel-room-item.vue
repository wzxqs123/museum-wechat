<template>
  <view class="pos-relative z-2 flex p-[30rpx] re-item-main" @tap="tapMore">
    <view class="pos-relative overflow-hidden mr-[20rpx] rounded-[24rpx]">
      <image
        :src="
          props.roomItem?.imageUrl ||
          'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-pic-default.png'
        "
        mode="aspectFill"
        class="w-[170rpx] min-h-[150rpx] h-full"
      />
      <view
        v-if="!props.roomItem?.imageUrl"
        class="pos-absolute top-0 left-0 flex justify-center items-center w-full h-full text-[#fff] font-bold text-[30rpx] rounded-[24rpx]"
      >
        暂无图片
      </view>
    </view>

    <view class="pos-relative w-[440rpx] pt-[5rpx] pb-[10rpx]">
      <view class="flex justify-between">
        <view class="max-w-[400rpx] mb-[10rpx] font-bold text-[30rpx] lh-[42rpx] ellipsis-2">
          {{ props.roomItem?.name || '-' }}
        </view>
        <view v-if="props.roomItem?.ratePlans?.length" class="flex items-center h-[42rpx]">
          <wd-img
            width="26rpx"
            height="26rpx"
            mode="aspectFit"
            :src="
              showMoreRP
                ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-retract.png'
                : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-expand.png'
            "
            :enable-preview="false"
          />
        </view>
      </view>
      <view class="mb-[14rpx] lh-[34rpx] text-[24rpx] ellipsis-3">
        {{ props.roomItem?.description.split('、').join(' ') }}
      </view>
      <view v-if="props.roomItem.ratePlans.length > 0" class="flex justify-end">
        <view class="flex items-baseline text-[#FF4222]">
          <view class="text-[28rpx] font-bold">￥</view>
          <view class="font-bold text-[40rpx]">
            {{ props.roomItem.ratePlans?.[0]?.averageRate }}
          </view>
          <view class="text-[22rpx]">起/晚</view>
        </view>
      </view>
    </view>
  </view>
  <view
    v-if="showMoreRP"
    class="pos-relative z-0 pt-[32rpx] px-[30rpx] mt-[-32rpx] bg-[#F8F8FA] rounded-b-[30rpx]"
  >
    <view
      v-for="(item, index) in props.roomItem.ratePlans"
      :key="'hotelRoomDetails' + index"
      class="py-[30rpx] border-b border-solid border-[#C7C7C7] border-t-none border-x-none last:border-none"
    >
      <view class="flex items-center mb-[10rpx]" @tap="openFacilities(index)">
        <view class="text-[30rpx] font-bold lh-[42rpx]">
          {{
            item?.nightlyRates[0]?.breakfastCount
              ? `${item?.nightlyRates[0]?.breakfastCount}份早餐`
              : '无早餐'
          }}
        </view>
        <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C]"></wd-icon>
      </view>
      <view class="flex justify-between">
        <view @tap="openFacilities(index)">
          <view class="text-[24rpx] text-[#FF5D15] lh-[34rpx]">
            {{ item?.prepayResult?.cancelTag || '' }}
          </view>
        </view>
        <view class="shrink-0 flex items-center justify-end ml-[20rpx]" @tap="goToFillOrder(index)">
          <view class="flex items-baseline text-[#FF4222]">
            <!-- <view class="text-[22rpx]">均</view> -->
            <view class="text-[28rpx] font-bold">￥</view>
            <view class="font-bold text-[40rpx]">
              {{ isLogined ? item?.averageRate : '?' }}
            </view>
          </view>
          <view class="box-border w-[74rpx] p-[2px] ml-[24rpx] bg-[#FF4222] rounded-[10rpx]">
            <view class="mb-[3rpx] lh-[40rpx] text-[#fff] text-center text-[28rpx] font-bold">
              订
            </view>
            <view
              class="w-full h-[28rpx] lh-[28rpx] text-center bg-[#fff] rounded-[8rpx] text-[18rpx] text-[#767675]"
            >
              在线付
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
  <room-rp-pop
    ref="roomRpRop"
    :facilities="facilities"
    :swiperList="swiperList"
    :roomItem="roomItem"
    :checkArr="checkArr"
  />
</template>

<script lang="ts" setup>
import { Room } from '@/service/hotel/hotel.d'
import { useSysStore, useUserStore, useHotelFillOrder } from '@/store'
import { navigateTo } from '@/utils/navigateTo'

const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()
const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = defineProps<{
  roomItem: Partial<Room>
  facilities: string
  checkArr: string[]
}>()
const showMoreRP = ref(false) // 是否显示更多RP
const roomRpRop = ref()
// 点击更多RP
const handleChangeRatePlanPopup = () => {
  showMoreRP.value = !showMoreRP.value
}
const { roomImageList } = useSysStore()
const swiperList = computed(() => roomImageList[props?.roomItem?.roomId] ?? [])

const openFacilities = (rpIndex?: number) => {
  roomRpRop.value.openPop(rpIndex ?? 0)
}

const tapMore = () => {
  if (props.roomItem?.ratePlans?.length > 0) {
    handleChangeRatePlanPopup()
  } else {
    openFacilities()
  }
}
const goToFillOrder = (rpIndex: number) => {
  useUserStore().judgeLogin(() => {
    // 跳转到填写订单页面
    uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
    setSelHotelRoom(props.roomItem)
    setRpIndex(rpIndex)
    navigateTo('/pages-sub/hotel/hotel-fill-order/index')
  })
}
</script>

<style lang="scss" scoped>
.re-item-main {
  background: #ffffff;
  border-radius: 30rpx 30rpx 30rpx 30rpx;
  box-shadow: 0rpx 8rpx 20rpx 0rpx rgba(155, 155, 155, 0.16);
}
</style>
