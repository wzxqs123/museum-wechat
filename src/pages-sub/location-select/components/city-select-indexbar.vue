<template>
  <view class="wraper">
    <wd-index-bar v-if="data.length">
      <view v-for="item in data" :key="item.key">
        <wd-index-anchor :index="item.key" custom-class="!pl-[30rpx] custom-anchor">
          <view class="text-[#9e9e9e] text-[28rpx]" :class="{ anchor: item.key !== '#' }">
            {{ item.key === '#' ? '' : item.key }}
          </view>
        </wd-index-anchor>
        <slot name="top" v-if="item.key === '#'"></slot>
        <wd-cell
          v-else
          custom-class="!pl-[70rpx] !pr-[58rpx] custom-cell"
          custom-title-class="!text-[#2F2F2F] text-[30rpx] leading-[42rpx]"
          :border="true"
          clickable
          v-for="city in item.list"
          :key="city.id"
          :title="city.fullName"
          @click="handleClick(city)"
        ></wd-cell>
      </view>
    </wd-index-bar>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { getCountryList } from '@/service/platform-city'
import { useSearchStore } from '@/store'
import { adCodeConvert } from '@/service/platform-city'

const query = defineProps<{ type: 'ticket' | 'hotel' }>()

const data = ref([])

const handleClick = (city) => {
  if (query.type === 'ticket') {
    // 景点
    const item = {
      cityCode: city.id,
      cityName: city.fullName,
    }
    useSearchStore().ticketCityInfo = item
    useSearchStore().updateTicketHistory(item)
  } else {
    // 酒店
    adCodeConvert({
      adCode: city.id,
      platformCode: 'ELONG',
    }).then(({ data }) => {
      const item = {
        cityCode: data.cityId || '',
        cityName: city.fullName,
        longitude: city.lng,
        latitude: city.lat,
        address: city.fullName,
        longAddress: city.fullName,
        adCode: city.id || '',
        cityId: data.cityId || '',
      }
      useSearchStore().hotelCityInfo = item
      useSearchStore().updateHotelHistory(item)
    })
  }
  uni.navigateBack()
}

onMounted(() => {
  // 城市列表
  getCountryList().then((res) => {
    const curData = res.rows || []
    curData.unshift({
      key: '#',
      list: [],
    })
    data.value = curData
  })
})
</script>

<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
.wraper {
  height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
  background-color: #ffffff;
}
:deep(.wd-index-bar__sidebar) {
  z-index: 200 !important;
}
:deep(.custom-anchor) {
  padding-top: 0;
  padding-bottom: 0;
  background-color: #fff;
  .anchor {
    padding-top: 14rpx;
    padding-bottom: 6rpx;
  }
}
:deep(.custom-cell) {
  .wd-cell__wrapper {
    padding-top: 24rpx;
    padding-bottom: 24rpx;
  }
}
</style>
