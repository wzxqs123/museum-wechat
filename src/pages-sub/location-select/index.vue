<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '目的地选择' },
}
</route>

<template>
  <CitySelectIndexbar :type="pageType">
    <template #top>
      <LocationCurrentCell :type="pageType"></LocationCurrentCell>
      <HistoryCity :type="pageType"></HistoryCity>
      <HotCity :type="pageType"></HotCity>
      <view class="h-[10rpx] bg-[#F3F4F8] mb-[40rpx]"></view>
    </template>
  </CitySelectIndexbar>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import CitySelectIndexbar from './components/city-select-indexbar.vue'
import LocationCurrentCell from './components/location-current-cell.vue'
import HistoryCity from './components/history-city.vue'
import HotCity from './components/hot-city.vue'

// code here
const pageType = ref<'ticket' | 'hotel'>()
const query = defineProps<{ type: 'ticket' | 'hotel' }>()

onMounted(() => {
  pageType.value = query.type
})
</script>

<style lang="scss" scoped>
//
</style>
