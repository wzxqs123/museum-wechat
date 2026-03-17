<!--
 * @Author: Czy
 * @Date: 2024-10-29 10:45:04
 * @FilePath: /museum-wechat/src/components/hot-city/hot-city.vue
 *  
-->
<template>
  <view class="pt-[20rpx] pb-[50rpx] bg-[#fff]" v-if="hotCityList.length > 0">
    <view class="pl-[30rpx] pb-[20rpx] text-[28rpx] leading-[40rpx] text-[#9E9E9E]">热门城市</view>
    <view class="pl-[70rpx] pr-[58rpx] grid grid-cols-3 gap-x-[18rpx] gap-y-[14rpx]">
      <view
        v-for="item in hotCityList"
        :key="item.cityCode"
        :class="['hot-city-item', { selected: getStyle(item.cityCode) }]"
        :style="{ fontSize: formatItemTextStyle(item.cityName) }"
        @click="handleClick(item)"
      >
        {{ item.cityName }}
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { GetCityPosList } from '@/service/home/home'
import { PosCityList } from '@/service/home/home.d'
import { useSearchStore } from '@/store'
import { adCodeConvert } from '@/service/platform-city'

const query = defineProps<{ type: 'ticket' | 'hotel' }>()
const hotCityList = ref<PosCityList[]>([])

const getStyle = (code: string) => {
  if (query.type === 'ticket') {
    return code === useSearchStore().ticketCityInfo.cityCode
  } else {
    return code === useSearchStore().hotelCityInfo.adCode
  }
}

const handleClick = (itemValue: PosCityList) => {
  if (query.type === 'ticket') {
    const item = {
      cityCode: itemValue.cityCode,
      cityName: itemValue.cityName,
    }
    useSearchStore().ticketCityInfo = item
    useSearchStore().updateTicketHistory(item)
  } else {
    adCodeConvert({
      adCode: itemValue.cityCode,
      platformCode: 'ELONG',
    }).then(({ data }) => {
      const item = {
        cityCode: data.cityId || '',
        cityName: itemValue.cityName,
        longitude: data.lng,
        latitude: data.lat,
        address: itemValue.cityName,
        longAddress: itemValue.cityName,
        adCode: itemValue.cityCode || '',
        cityId: data.cityId || '',
      }
      useSearchStore().hotelCityInfo = item
      useSearchStore().updateHotelHistory(item)
    })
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

onMounted(() => {
  GetCityPosList().then((res) => {
    hotCityList.value = res.rows.slice(0, 12)
  })
})
</script>

<style lang="scss" scoped>
.hot-city-item {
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
