<!--
 * @Author: Czy
 * @Date: 2024-09-27 17:30:28
 * @FilePath: /museum-wechat/src/pages/index/index.vue
 *  
-->
<!-- 使用 type="home" 属性设置首页，其他页面不需要设置，默认为page；推荐使用json5，更强大，且允许注释 -->
<route lang="json5" type="home">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '首页',
  },
}
</route>
<template>
  <z-paging ref="paging" safe-area-inset-bottom>
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <view
      class="custom-tabs h-[140rpx] mt-[216rpx] mx-[30rpx] relative leading-[96rpx] flex flex"
      :class="[selectMenuId == 0 ? 'showHotel' : 'showScenic']"
    >
      <view
        v-for="menu in menuArr"
        :key="menu.id"
        class="flex-1 flex items-center justify-center h-[96rpx]"
        :class="[
          {
            active: selectMenuId == menu.id,
          },
          'custom-tab',
        ]"
        @click="changeMenuId(menu.id)"
      >
        <text class="title">
          <text class="relative z-20">{{ menu.name }}</text>
        </text>
      </view>
    </view>
    <!-- 酒店相关 -->
    <template v-if="selectMenuId == 0">
      <view
        class="mx-[30rpx] bg-[#fff] rounded-bl-[24rpx] rounded-br-[24rpx] px-[30rpx] pb-[30rpx]"
      >
        <view class="flex justify-center items-center">
          <text class="w-[80%] truncate leading-[45rpx] text-[32rpx]" @click="goAddress">
            {{ useSearchStore().hotelCityInfo.address || '请点击右侧获取位置' }}
          </text>
          <view
            class="w-[20%] flex flex-col items-center"
            @click="useSysStore().fetchUserLocation()"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/home-location.png"
              class="w-[32rpx] h-[32rpx]"
              mode="scaleToFill"
            />
            <text class="text-[20rpx] text-[#999A9F] leading-[30rpx] mt-1">当前位置</text>
          </view>
        </view>
        <view class="bg-[#F3F4F8] h-[2rpx] w-full my-[20rpx]"></view>

        <hotel-calendar-cell v-if="selectMenuId == 0" type="cell" />
        <view class="bg-[#F3F4F8] h-[2rpx] w-full mt-[20rpx] mb-[32rpx]"></view>

        <view
          class="text-[#C7C7C7] text-[32rpx] leading-[45rpx] flex items-center justify-between"
          @click="goSearch"
        >
          {{ `酒店/关键字` }}
          <wd-img
            width="20rpx"
            height="20rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/home-right.png"
            mode="aspectFit"
            custom-class="shrink-0 ml-[20rpx]"
          />
        </view>
        <view class="bg-[#F3F4F8] h-[2rpx] w-full mt-[20rpx] mb-[30rpx]"></view>

        <view
          class="h-[96rpx] leading-[96rpx] bg-[var(--wot-color-theme)] rounded-[24rpx] flex items-center justify-center text-[#fff] text-[30rpx] custom-btn"
          @click="searchHotel"
        >
          <wd-img
            width="30rpx"
            height="30rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/twitch-fill.png"
            mode="aspectFit"
            custom-class="shrink-0 mr-[8rpx]"
          />
          查询酒店
        </view>
      </view>
      <view class="text-[#2F2F2F] mt-[50rpx] mb-[38rpx] text-center">
        <wd-img
          width="273rpx"
          height="59rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hot-hotel.png"
          mode="aspectFit"
        />
      </view>
      <view class="flex justify-between items-stretch flex-wrap mx-[30rpx] pb-[100rpx]">
        <view class="flex flex-col">
          <HotHotelItem
            v-for="(hotelItem, hotelIdx) in hotelDataList.slice(0, 10)"
            :key="hotelIdx"
            :hotelItem="hotelItem"
          ></HotHotelItem>
        </view>
        <view class="flex flex-col">
          <HotHotelItem
            v-for="(hotelItem, hotelIdx) in hotelDataList.slice(10)"
            :key="hotelIdx"
            :hotelItem="hotelItem"
          ></HotHotelItem>
        </view>
      </view>
    </template>

    <template v-if="selectMenuId == 1">
      <view
        class="mx-[30rpx] bg-[#fff] rounded-bl-[24rpx] rounded-br-[24rpx] pl-[30rpx] pb-[56rpx]"
      >
        <view class="h-[82rpx] flex items-stretch pr-[30rpx]">
          <view
            class="flex items-center text-[30rpx] leading-[54rpx] mr-[30rpx]"
            @click="changeDestination"
          >
            <view>
              {{
                useSearchStore().ticketCityInfo.cityName.length > 4
                  ? useSearchStore().ticketCityInfo.cityName.slice(0, 4) + '...'
                  : useSearchStore().ticketCityInfo.cityName
              }}
            </view>
            <wd-img
              width="14rpx"
              height="10rpx"
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/down-fill.png"
              mode="aspectFill"
              custom-class="shrink-0 ml-[6rpx]"
            />
          </view>
          <view
            @click="goSearch('ticket')"
            class="flex flex-auto items-center justify-between bg-[#4D4D4D] rounded-full pr-[20rpx] pl-[4rpx] py-[4rpx]"
          >
            <view
              class="self-stretch px-[36rpx] mr-[12rpx] bg-[#fff] rounded-full flex items-center flex-auto"
            >
              <view
                class="text-[30rpx] leading-[40rpx] truncate text-clip flex-auto w-0"
                :style="{
                  color: ticketSearchName ? '#2F2F2F' : '#C7C7C7',
                }"
              >
                {{ ticketSearchName || '城市/景点/关键字' }}
              </view>
            </view>
            <wd-icon name="search" color="#fff" size="36rpx"></wd-icon>
          </view>
        </view>
        <!-- 金刚区 -->
        <view class="flex items-center overflow-x-auto w-auto no-scrollbar mt-[44rpx]">
          <view
            class="flex flex-col items-center"
            v-for="(scenicType, idx) in useSysStore().scenicTypeArr"
            @click="goPath(scenicType)"
            :key="idx"
            :style="{
              marginRight: useSysStore().scenicTypeArr.length - 1 === idx ? '30rpx' : '52rpx',
            }"
          >
            <wd-img
              width="142rpx"
              height="142rpx"
              :src="
                scenicType?.url
                  ? scenicType.url
                  : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/type-all.png'
              "
              mode="aspectFill"
            />
            <text class="text-[#2F2F2F] no text-[28rpx] leading-[40rpx] mt-[4rpx]">
              {{ scenicType.name }}
            </text>
          </view>
        </view>
      </view>
      <view class="text-[#2F2F2F] mt-[46rpx] mb-[38rpx] text-center" v-if="dataList.length > 0">
        <wd-img
          width="273rpx"
          height="59rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hot-scenic.png"
          mode="aspectFill"
        />
      </view>
      <view class="mx-30rpx pb-[10rpx]">
        <hot-scenic-item
          v-for="(productInfo, index) in dataList"
          :key="index"
          :productInfo="productInfo"
        ></hot-scenic-item>
      </view>
    </template>

    <wd-calendar
      ref="calendarRef"
      type="daterange"
      v-model="dateRangeValue"
      @confirm="handleDateConfirm"
      @cancel="closeDate"
      :min-date="dayjs().valueOf()"
      :z-index="999"
      use-default-slot
      :max-range="90"
    >
      <view></view>
    </wd-calendar>
    <!-- <template #empty>
      <view class="text-center" v-if="selectMenuId == 1">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty.png"
          mode="scaleToFill"
          class="w-[230rpx] h-[190rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">暂无数据</view>
      </view>
    </template> -->
    <login-toolbar :isLogined="isLogined" />
  </z-paging>
</template>

<script lang="ts" setup>
import { tabbarStore } from '@/components/fg-tabbar/tabbar'
import { useSearchStore, useUserStore, useSysStore } from '@/store'
import { GetScenicList } from '@/service/home/home'
import { GetCategoryFather } from '@/service/details/details'
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { WEEK_TEXT_MAP } from '@/utils/constants'
import isToday from 'dayjs/plugin/isToday'
import { GetHotelList } from '@/service/hotel/hotel'
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import HotHotelItem from './components/hot-hotel-item.vue'
dayjs.extend(isToday)

const isLogined = computed(() => useUserStore().isLogined ?? false)
const paging = ref(null)
const dataList = ref([])
const hotelDataList = ref<ELongHotelDTO>([])

const dateRangeObj = ref({
  startDate: dayjs(),
  startCN: '今天',
  endDate: dayjs().add(1, 'day'),
  endCN: '明天',
})
// 日期范围选择
const calendarRef = ref()
const dateRangeValue = ref<number[]>([dayjs().valueOf(), dayjs().add(1, 'day').valueOf()])
const handleDateConfirm = (params) => {
  const startTimeIsToday = dayjs(params?.value[0]).isToday()
  const startTimeIsTomorrow = dayjs(dayjs(params?.value[0]).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )

  const endTimeIsTomorrow = dayjs(dayjs(params?.value[1]).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )

  dateRangeObj.value = {
    startDate: params?.value[0],
    startCN: startTimeIsToday
      ? '今天'
      : startTimeIsTomorrow
        ? '明天'
        : WEEK_TEXT_MAP[dayjs(params?.value[0]).day()],
    endDate: params?.value[1],
    endCN: endTimeIsTomorrow ? '明天' : WEEK_TEXT_MAP[dayjs(params?.value[1]).day()],
  }

  useSearchStore().hotelDateRange = {
    arrivalDate: dayjs(params?.value[0]).format('YYYY-MM-DD'),
    departureDate: dayjs(params?.value[1]).format('YYYY-MM-DD'),
  }

  useSysStore().isShowTabbar = true
}

const goSearch = (type?: string) => {
  if (type === 'ticket') {
    navigateTo('/pages-sub/search-keywords/index', { type })
  } else {
    navigateTo('/pages-sub/search-keywords/index', { pageUrl: '/pages-sub/hotel/hotel-list/index' })
  }
}
const closeDate = () => {
  useSysStore().isShowTabbar = true
}

const menuArr = [
  {
    id: 0,
    name: '酒店',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-icon.png',
    iconSelected:
      'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-select-icon.png',
  },
  {
    id: 1,
    name: '景点',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-icon.png',
    iconSelected:
      'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-select-icon.png',
  },
]
// 跳转景点活动
const goPath = (params) => {
  navigateTo('/pages-sub/scenic-activity/index', { id: params.id })
}
// 修改目的地
const changeDestination = () => {
  navigateTo('/pages-sub/location-select/index', { type: 'ticket' })
}

const selectMenuId = ref(0)
const ticketSearchName = ref('')
// 测试 uni API 自动引入
onShow((e) => {
  tabbarStore.curIdx !== 0 && tabbarStore.setCurIdx(0)
  uni.removeStorageSync('keyword')
})

const getHotelListData = () => {
  GetHotelList({
    pageNum: 1,
    pageSize: 20,
    cityId: useSearchStore().hotelCityInfo?.cityCode,
    arrivalDate: dayjs().format('YYYY-MM-DD'),
    departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
  }).then((res) => {
    hotelDataList.value = res.rows || []
  })
}
const getScenicListData = () => {
  GetScenicList({
    pageNum: 1,
    pageSize: 20,
    cityCode: useSearchStore()?.ticketCityInfo?.cityCode ?? null,
  }).then((res) => {
    if (res.rows?.length === 0) {
      GetScenicList({
        pageNum: 1,
        pageSize: 20,
        cityCode: '110100', // 当前城市没有数据，默认查北京的数据
      }).then((res) => {
        dataList.value = res.rows || []
      })
    } else {
      dataList.value = res.rows || []
    }
  })
}

onMounted(() => {
  // 尝试领取一张优惠券
  // if (isLogined.value) {
  //   TryActivateDefault()
  // }
  useSysStore().fetchUserLocation()
  getScenicTypeArr()
  getHotelListData()
  getScenicListData()
})

const getScenicTypeArr = () => {
  GetCategoryFather().then((res) => {
    // console.log('res', res)
    useSysStore().scenicTypeArr = [{ id: '99', code: '0', name: '全部景点' }, ...res.rows]
  })
}

onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '畅行悦旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})

watch(
  () => useSearchStore().hotelCityInfo.cityCode,
  () => {
    getHotelListData()
  },
)
watch(
  () => useSearchStore().ticketCityInfo.cityCode,
  () => {
    getScenicListData()
  },
)

const goAddress = () => {
  navigateTo('/pages-sub/location-select/index', { type: 'hotel' })
}

const changeMenuId = (id: number) => {
  selectMenuId.value = id
}
const searchHotel = () => {
  useSearchStore().updateHotelSearchKeyword('')
  navigateTo('/pages-sub/hotel/hotel-list/index')
}
</script>

<style lang="scss" scoped>
:deep(.custom-navbar) {
  box-sizing: border-box;
  background: linear-gradient(135deg, #87fff7 0%, #a8c7ff 81%, #ef8fc6 100%);
  .wd-navbar__title {
    max-width: 100%;
  }
}

:deep(.zp-paging-container-content) {
  background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/home-logo.png');
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 367rpx;
}

.custom-tabs {
  &.showHotel {
    background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-tab.png');
    background-repeat: no-repeat;
    background-position: 0 0;
    background-size: 100% 140rpx;
  }
  &.showScenic {
    background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-tab.png');
    background-repeat: no-repeat;
    background-position: 0 0;
    background-size: 100% 140rpx;
  }
  .custom-tab {
    font-size: 32rpx;
    line-height: 45rpx;
    color: #2f2f2f;
    &.active {
      font-size: 40rpx;
      .title {
        position: relative;
        &:after {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          height: 20rpx;
          content: '';
          background: linear-gradient(90deg, rgba(255, 255, 255, 0), #19d4e0);
          border-radius: 10rpx;
        }
      }
    }
  }
}
.custom-btn {
  box-shadow: 0rpx 4rpx 20rpx 0rpx rgba(25, 212, 224, 0.59);
}
</style>
