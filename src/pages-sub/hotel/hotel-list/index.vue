<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '酒店列表' },
}
</route>

<template>
  <z-paging
    ref="pagingRef"
    v-model="dataList"
    @query="queryList"
    lower-threshold="200rpx"
    safe-area-inset-bottom
    class="bg-[#fff]"
    auto-hide-empty-view-when-loading
    auto-show-system-loading
  >
    <template #top>
      <view class="box-border w-full px-[30rpx] py-[7rpx] bg-[#fff]">
        <view
          class="box-border flex items-center w-full h-[82rpx] px-[20rpx] bg-[#F3F4F8] rounded-[24rpx]"
        >
          <view
            class="box-border flex justify-center items-center w-[120rpx] h-full"
            @click="changeDestination"
          >
            <view
              class="pos-relative pr-[18rpx] py-[5rpx] text-[#2F2F2F] text-[28rpx] lh-[40rpx] truncate"
            >
              <text>
                {{
                  useSearchStore().hotelCityInfo.cityName || useSearchStore().hotelCityInfo.address
                }}
              </text>
              <!-- 图标 -->
              <view class="pos-absolute right-0 bottom-0 w-[14rpx] h-[14rpx] r-b-icon"></view>
            </view>
          </view>
          <!-- 竖线 -->
          <view class="w-[2rpx] h-[36rpx] bg-[#C7C7C7]"></view>

          <!-- 日历 -->
          <hotel-calendar-cell type="col" @handleDateConfirm="handleDateConfirm" />

          <!-- 竖线 -->
          <view class="w-[2rpx] h-[36rpx] bg-[#C7C7C7]"></view>
          <view class="flex items-center ml-[35rpx]" @click="searchList">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/black-search.png"
              mode="aspectFit"
              class="w-[34rpx] h-[34rpx] mr-[16rpx]"
            />
            <view class="w-[275rpx] lh-[40rpx] text-[28rpx] text-[#999A9F] truncate">
              {{ searchHotelName || '酒店/关键词/品牌' }}
            </view>
          </view>
        </view>
      </view>
    </template>

    <view
      class="px-[30rpx] pt-[30rpx] text-[#767675] leading-[42rpx] pb-[6rpx] bg-white"
      v-if="searchHotelName && dataList.length > 0 && showMessage"
    >
      为您找到
      <text class="text-[#2F2F2F] break-all">“{{ searchHotelName }}”</text>
      的相关酒店
    </view>
    <view
      class="px-[30rpx] pt-[30rpx] pb-[30rpx] bg-white"
      v-if="searchHotelName && dataList.length === 0 && showMessage"
    >
      <view class="text-[#767675] leading-[42rpx] mb-[24rpx]">
        非常抱歉，没有找到
        <text class="text-[#2F2F2F] break-all">“{{ searchHotelName }}”</text>
        的相关酒店，可以换个筛选条件试试
      </view>
      <view
        class="bg-[#F3F4F8] h-[70rpx] w-[176rpx] flex items-center justify-center text-[28rpx] leading-[40rpx]"
        @click="reset"
      >
        重置
        <wd-img
          width="24rpx"
          height="24rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/refresh-arrow.png"
          mode="aspectFill"
          custom-class="shrink-0 ml-[8rpx]"
        />
      </view>
    </view>

    <HotelListItem
      v-for="(item, index) in dataList"
      :key="index"
      :hotelItem="item"
      :isFirst="index === 0"
      :isLast="index === dataList?.length - 1"
      :custom-style="{
        marginBottom: '0rpx',
      }"
    ></HotelListItem>

    <!-- 推荐酒店不存在则隐藏 -->
    <template v-if="hotDataList.length > 0 && showMore">
      <view class="pb-[6rpx] pt-[26rpx] px-[30rpx] bg-white">
        <wd-img
          width="273rpx"
          height="59rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hot-hotel.png"
          mode="aspectFill"
        />
      </view>

      <HotelListItem
        v-for="(item, index) in hotDataList"
        :key="index"
        :hotelItem="item"
        :isFirst="index === 0"
        :isLast="index === dataList?.length - 1"
        :custom-style="{
          marginBottom: '0rpx',
        }"
      ></HotelListItem>
    </template>

    <template #empty>
      <view class="text-center" v-if="!searchHotelName">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty-grey.png"
          mode="scaleToFill"
          class="w-[304rpx] h-[315rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">暂无数据</view>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import HotelListItem from './components/hotel-list-item.vue'
import { GetHotelList } from '@/service/hotel/hotel'
import { useSearchStore } from '@/store'
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import { navigateTo } from '@/utils/navigateTo'
import dayjs from 'dayjs'
const pagingRef = ref()

const query = defineProps<{
  queryText?: string
}>()
const searchHotelName = ref('')
const dataList = ref<ELongHotelDTO>([])
const hotDataList = ref<ELongHotelDTO>([])
const showLoading = ref(false)
const showMore = ref(false)
const showMessage = ref(false)

const queryList = (pageNum, pageSize) => {
  showLoading.value = true
  if (pageNum === 1) {
    showMessage.value = false
  }
  GetHotelList({
    pageNum,
    pageSize,
    arrivalDate: useSearchStore().hotelDateRange?.arrivalDate,
    departureDate: useSearchStore().hotelDateRange?.departureDate,
    queryText: searchHotelName.value,
    cityId: useSearchStore().hotelCityInfo?.cityCode,
    position: {
      latitude: useSearchStore().hotelCityInfo?.latitude,
      longitude: useSearchStore().hotelCityInfo?.longitude,
      radius: 20000,
    },
  })
    .then((res) => {
      pagingRef.value.complete(res.rows).then(({ noMore }) => {
        showMore.value = noMore
        showMessage.value = true
      })
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
    .finally(() => {
      showLoading.value = false
    })
}

const getHotelListData = () => {
  GetHotelList({
    pageNum: 1,
    pageSize: 20,
    cityId: useSearchStore().hotelCityInfo?.cityCode,
    arrivalDate: dayjs().format('YYYY-MM-DD'),
    departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
  }).then((res) => {
    hotDataList.value = res.rows || []
  })
}

const searchList = () => {
  navigateTo('/pages-sub/search-keywords/index')
}
const handleDateConfirm = () => {
  pagingRef?.value?.reload()
}
onShow(() => {
  searchHotelName.value = useSearchStore().hotelSearchKeyword
  getHotelListData()
})
watch(
  () => searchHotelName.value,
  () => {
    handleDateConfirm()
  },
)
watch(
  () => useSearchStore().hotelCityInfo.cityCode,
  () => {
    searchHotelName.value = ''
    handleDateConfirm()
    getHotelListData()
  },
)

const changeDestination = () => {
  navigateTo('/pages-sub/location-select/index', { type: 'hotel' })
}

const reset = () => {
  searchHotelName.value = ''
  pagingRef.value?.reload()
}
</script>

<style lang="scss" scoped>
.hotel-search-bar {
  padding: 16rpx 32rpx 8rpx;
  background-color: #ffffff;
  &-inner {
    display: grid;
    grid-template-columns: 110rpx 126rpx calc(100% - 236rpx);
    height: 72rpx;
    background-color: #f5f5f5;
    border-radius: 36rpx;
    .search-bar-location {
      box-sizing: border-box;
      display: -webkit-box;
      padding: 8rpx 20rpx 6rpx 36rpx;
      overflow: hidden;
      font-size: 20rpx;
      line-height: 30rpx;
      color: #5bb4e8;
      text-overflow: ellipsis;
      border-right: 2rpx solid #ffffff;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .search-bar-time {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 8rpx 20rpx 6rpx;
      border-right: 2rpx solid #ffffff;
      &-cell {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: space-between;
        font-size: 20rpx;
        line-height: 30rpx;
        &-prefix {
          color: #666666;
        }
        &-date {
          color: #5bb4e8;
        }
      }
      &-icon {
        position: absolute;
        right: 8rpx;
        bottom: 4rpx;
        width: 10rpx;
        height: 10rpx;
      }
    }
    .search-bar-input {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-left: 20rpx;
    }
  }
}
.r-b-icon {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/arrow-right-bottom.png')
    0 0 no-repeat;
  background-size: contain;
}
</style>
