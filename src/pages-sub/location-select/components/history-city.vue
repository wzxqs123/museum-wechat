<template>
  <view class="pt-[20rpx] pb-[50rpx] bg-[#fff]" v-if="history.length > 0">
    <view
      class="pl-[30rpx] pr-[58rpx] pb-[20rpx] text-[28rpx] leading-[40rpx] text-[#9E9E9E] flex justify-between items-center box-border"
    >
      <text>历史搜索</text>
      <image
        class="w-[32rpx] h-[32rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/delete-bin-line.png"
        mode="scaleToFill"
        @click="handleDelete"
      />
    </view>
    <view
      class="pl-[70rpx] pr-[58rpx] bg-[#ffffff] pl-[32rpx] pr-[58rpx] grid grid-cols-3 gap-x-[18rpx] gap-y-[14rpx]"
    >
      <view
        v-for="item in history"
        :key="item.cityCode"
        :class="['history-city-item', { selected: getStyle(item.cityCode) }]"
        :style="{ fontSize: formatItemTextStyle(item.cityName) }"
        @click="handleClick(item)"
      >
        {{ item.cityName }}
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useSearchStore } from '@/store'
import { PosCityList } from '@/service/home/home.d'

const query = defineProps<{ type: 'ticket' | 'hotel' }>()
const history = ref<PosCityList[]>([])

watch(
  () => query.type,
  () => {
    if (query.type === 'ticket') {
      history.value = useSearchStore().ticketHistoryCity
    } else {
      history.value = useSearchStore().hotelHistoryCity
    }
  },
)

const getStyle = (code: string) => {
  if (query.type === 'ticket') {
    return code === useSearchStore().ticketCityInfo.cityCode
  } else {
    return code === useSearchStore().hotelCityInfo.cityCode
  }
}

const handleDelete = () => {
  if (query.type === 'ticket') {
    useSearchStore().ticketHistoryCity = []
  } else {
    useSearchStore().hotelHistoryCity = []
  }
  history.value = []
}

const handleClick = (item: PosCityList) => {
  if (query.type === 'ticket') {
    useSearchStore().ticketCityInfo = item
    useSearchStore().updateTicketHistory(item)
  } else {
    useSearchStore().hotelCityInfo = item
    useSearchStore().updateHotelHistory(item)
  }
  uni.navigateBack()
}
/**
 * 根据字符串长度返回字体大小
 */
const formatItemTextStyle = (str = '') => {
  const strLength = str?.length ?? 0
  if (strLength > 6) {
    return '18rpx'
  }
  return '28rpx'
}
</script>

<style lang="scss" scoped>
.history-city-item {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 66rpx;
  padding: 0 8rpx;
  text-align: center;
  border: 2rpx solid #d8d8d8;
  border-radius: 8rpx;
  &.selected {
    color: #fff;
    background-color: #00d7e5;
    border: 2rpx solid #00d7e5;
  }
}
</style>
