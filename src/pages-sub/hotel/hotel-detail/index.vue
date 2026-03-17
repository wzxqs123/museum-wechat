<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '酒店详情',
  },
}
</route>

<template>
  <fly-navbar :immersiveTop="scrollTop">
    <view
      v-show="isShowTit"
      class="box-border flex justify-between items-center w-full h-full pl-[54px] pr-[110px]"
    >
      <view class="flex-1 w-[0rpx] truncate">{{ roomDetail?.hotelName || '-' }}</view>
      <view v-if="isLogined" class="w-[40rpx] h-[40rpx] ml-[20rpx]">
        <image
          :src="
            isCollect
              ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/addStar.png'
              : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/unStar.png'
          "
          class="w-[40rpx] h-[40rpx]"
          @click="handleCollect"
        />
      </view>
    </view>
  </fly-navbar>
  <view class="w-full h-[635rpx]">
    <wd-swiper
      v-if="customSwiperList?.length"
      :list="customSwiperList"
      autoplay
      v-model:current="currentIndex"
      @click="goPhotoWall"
      height="635rpx"
    >
      <template #indicator="{ current }">
        <view
          v-if="bannerListTotal"
          class="pos-absolute left-[28rpx] bottom-[88rpx] flex items-center"
        >
          <view
            v-for="(item, index) in customSwiperList"
            :key="'banner' + index"
            :class="{
              'banner-no-current': current !== index,
              'banner-current': current === index,
            }"
            class="mx-[8rpx] rounded-[16rpx]"
            @tap="tapBannerItem(index)"
          >
            <image :src="item" mode="scaleToFill" class="w-[66rpx] h-[66rpx] rounded-[16rpx]" />
          </view>
        </view>
        <view
          v-if="bannerListTotal"
          class="pos-absolute right-[30rpx] bottom-[90rpx] flex items-center h-[44rpx] px-[14rpx] bg-[rgba(0,0,0,0.5)] lh-[44rpx] text-[#fff] rounded-[54rpx]"
          @click="goPhotoWall"
        >
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/img-icon.png"
            mode="aspectFit"
            class="w-[22rpx] h-[22rpx]"
          />
          <view class="ml-[6rpx] text-[#fff] text-[24rpx]">{{ bannerListTotal }}</view>
          <wd-icon
            name="arrow-right"
            size="14rpx"
            custom-class="pt-[2rpx] ml-[6rpx] text-[#fff]"
          ></wd-icon>
        </view>
        <!-- 收藏 -->
        <view class="absolute right-[30rpx] bottom-[165rpx]" v-if="isLogined">
          <image
            :src="
              isCollect
                ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-addStar.png'
                : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-unstar.png'
            "
            class="w-[56rpx] h-[56rpx]"
            @click="handleCollect"
          />
        </view>
      </template>
    </wd-swiper>
  </view>
  <view
    class="pos-relative z-10 box-border w-full p-[30rpx] mt-[-65rpx] bg-[#fff] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]"
  >
    <view
      class="flex justify-between items-end mb-[10rpx]"
      @click="goToDetailFacilities('hotel-lights')"
    >
      <view class="flex items-baseline">
        <view class="lh-[54rpx] text-[42rpx] font-bold text-[#2F2F2F]">
          {{ roomDetail?.hotelName || '-' }}
        </view>
        <view v-if="showStarRateList.includes(roomDetail?.starRate)" class="ml-[20rpx]">
          <image
            v-if="roomDetail?.starRate === '5'"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/five-star-tag.png"
            mode="aspectFit"
            class="w-[122rpx] h-[36rpx]"
          />
          <image
            v-if="roomDetail?.starRate === '4'"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/four-star-tag.png"
            mode="aspectFit"
            class="w-[122rpx] h-[36rpx]"
          />
          <image
            v-if="roomDetail?.starRate === '3'"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/three-star-tag.png"
            mode="aspectFit"
            class="w-[87rpx] h-[36rpx]"
          />
        </view>
      </view>
      <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C]"></wd-icon>
    </view>
    <view class="flex flex-wrap pb-[18rpx] hotel-tag">
      <view
        v-for="(promotionsItem, index) in roomDetail.serviceFacilities?.slice(0, 4)"
        :key="'promotions' + index"
        class="flex items-center box-border h-[38rpx] px[8rpx] py-[5rpx] mr-[12rpx] mb-[12rpx] bg-[#fff] rounded-[6rpx] border border-solid border-[rgba(128,59,0,0.3)]"
      >
        <view class="lh-[28rpx] text-[#803B00] text-[20rpx]">
          {{ promotionsItem.facilityName }}
        </view>
      </view>
    </view>
    <view class="flex items-center box-border w-full h-[127rpx] px-[25rpx] map-bg" @tap="openMap">
      <view class="max-w-[375rpx] lh-[54rpx] text-[30rpx] text-[#2F2F2F] font-bold truncate">
        {{ roomDetail?.address || '-' }}
      </view>
    </view>
  </view>

  <view
    :style="{ top: `${safeAreaInsets?.top + 44}px` }"
    class="sticky z-[99] flex items-center justify-between p-[30rpx] bg-[#fff]"
  >
    <HotelCalendarCell
      ref="HotelCalendarCellRef"
      class="flex-1"
      @handleDateConfirm="fetchHotelDetail"
    >
      <view class="flex-1 flex items-center justify-between" @tap="openCalendar">
        <view>
          <view class="text-[24rpx] text-[#999A9F] font-bold lh-[36rpx]">入住</view>
          <view class="text-[30rpx] text-[#2F2F2F] font-bold lh-[45rpx]">
            {{ dayjs(useSearchStore().hotelDateRange.arrivalDate).format('MM-DD') }}
          </view>
        </view>
        <view
          class="border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          :class="cacheDayNum === 1 ? 'w-[66rpx]' : 'w-[54rpx]'"
        ></view>
        <view
          class="px-[20rpx] text-[22rpx] text-[#2F2F2F] lh-[36rpx] border border-solid border-[#000] rounded-[92rpx]"
        >
          {{ `共${cacheDayNum}晚` }}
        </view>
        <view
          class="border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          :class="cacheDayNum === 1 ? 'w-[66rpx]' : 'w-[54rpx]'"
        ></view>
        <view>
          <view class="text-[24rpx] text-[#999A9F] font-bold lh-[36rpx]">离店</view>
          <view class="text-[30rpx] text-[#2F2F2F] font-bold lh-[45rpx]">
            {{ dayjs(useSearchStore().hotelDateRange.departureDate).format('MM-DD') }}
          </view>
        </view>
      </view>
    </HotelCalendarCell>
  </view>
  <view class="px-[30rpx] pb-[30rpx] bg-[#fff] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]">
    <template v-if="roomDetail?.rooms?.length">
      <view v-for="(rPItem, rPIndex) in roomDetail?.rooms" :key="'rp' + rPIndex" class="mb-[30rpx]">
        <HotelRoomItem
          :facilities="roomDetail?.facilities"
          :roomItem="rPItem"
          :checkArr="[roomDetail.checkInTime, roomDetail.checkOutTime]"
        ></HotelRoomItem>
      </view>
    </template>
    <!-- 空数据 -->
    <view v-else class="flex flex-col justify-center items-center mt-[40rpx]">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty-grey.png"
        mode="aspectFit"
        class="w-[210rpx] h-[218rpx]"
      />
      <view class="text-[30rpx] lh-[42rpx] text-[#767675] text-center mt-[20rpx]">
        暂无可预订房型
      </view>
      <view class="text-[30rpx] lh-[42rpx] text-[#999A9F] text-center">建议您查看其他日期</view>
    </view>
  </view>
  <!-- 酒店设施 -->
  <view
    v-if="roomDetail.generalFacilities?.length"
    class="bg-[#fff] pt-[30rpx] pb-[10rpx] px-[30rpx] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]"
  >
    <view class="flex justify-between items-center mb-[30rpx]">
      <view class="text-[36rpx] font-bold lh-[50rpx]">酒店设施</view>
      <view class="flex items-center" @click="goToDetailFacilities('facility-services')">
        <text class="text-[24rpx] text-[#999A9F] lh-[34rpx]">查看全部</text>
        <wd-icon name="arrow-right" size="24rpx" custom-class="text-[#999A9F]"></wd-icon>
      </view>
    </view>

    <view class="flex flex-wrap items-center">
      <view
        v-for="tag in roomDetail.generalFacilities?.slice(0, 8)"
        :key="tag.facilityId"
        class="flex flex-col items-center w-[25%] pb-[30rpx]"
      >
        <wd-img
          width="38rpx"
          height="38rpx"
          :src="`https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/facilitie-${tag?.facilityId}.png`"
        >
          <template #error>
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/facilitie-currency.png"
              mode="scaleToFill"
              class="w-[38rpx] h-[38rpx]"
            />
          </template>
        </wd-img>
        <text class="w-full text-center text-[26rpx] mt-[10rpx] ellipsis">
          {{ tag.facilityName }}
        </text>
      </view>
    </view>
  </view>
  <!-- 酒店政策 -->
  <view
    class="bg-[#fff] pt-[30rpx] pb-[10rpx] px-[30rpx] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]"
  >
    <view class="flex justify-between items-center mb-[30rpx]">
      <view class="text-[36rpx] font-bold lh-[50rpx]">酒店政策</view>
      <view class="flex items-center" @click="goToDetailFacilities('booking-rules')">
        <text class="text-[24rpx] text-[#999A9F] lh-[34rpx]">查看全部</text>
        <wd-icon name="arrow-right" size="24rpx" custom-class="text-[#999A9F]"></wd-icon>
      </view>
    </view>

    <view>
      <view class="py-[20rpx] px-[30rpx] mb-[30rpx] bg-[#F8F8FA] rounded-[12rpx]">
        <view class="mb-[5rpx] text-[30rpx] font-bold lh-[42rpx]">入离时间</view>
        <view class="text-[26rpx] text-[#767675] lh-[42rpx]">
          入住时间：{{ roomDetail.checkInTime }}以后，离店时间：{{ roomDetail.checkOutTime }}以前
        </view>
      </view>
      <view
        v-if="roomDetail.bookingNoticeFacilities?.[0]?.facilityName"
        class="py-[20rpx] px-[30rpx] mb-[30rpx] bg-[#F8F8FA] rounded-[12rpx]"
      >
        <view class="mb-[5rpx] text-[30rpx] font-bold lh-[42rpx]">人群接待政策</view>
        <view class="text-[26rpx] text-[#767675] lh-[42rpx]">
          {{ roomDetail.bookingNoticeFacilities?.[0]?.facilityName }}
        </view>
      </view>
    </view>
  </view>
  <!-- 价格说明 -->
  <view class="bg-[#fff] p-[30rpx]">
    <view class="flex justify-between items-center mb-[30rpx]">
      <view class="text-[36rpx] font-bold lh-[50rpx]">价格说明</view>
    </view>
    <view class="whitespace-pre-wrap text-[#767675] text-[24rpx] lh-[40rpx]">
      1.划线价格\n
      指商品的门市价、零售价、服务提供商指导价或该商品的曾经展示过的销售价等，并非原价，仅供参考。\n
      2.未划线价格\n
      指商品在搞定上的实时售价，不因表述的差异改变性质，具体成价格根据商品参加活动，或使用优惠券、积分、里程等发生变化，最终以订单结算页价格为准，商家详情页(含主图)以图片或文字形式标注的一口价、促销价、优惠价等价格可能是在使用优惠券、满减或特定优惠活动和时段等情形下的价格，具体请以结算页面的标价、优惠条件或活动规则为准。\n
      3.折扣 \n
      指未划线价格与商品门市价、零售价、指导价等的对比。如有疑问，可在购买前联系商家咨询，此说明仅当出现价格比较有效。若商家单独对划线价格、折扣进行说明的，以商家的表述为准。
    </view>
  </view>
  <!-- 底部安全区 -->
  <view class="bg-[#fff]">
    <wd-gap safe-area-bottom height="0"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { navigateTo } from '@/utils/navigateTo'
import HotelRoomItem from './components/hotel-room-item.vue'
import { GetHotelDetail } from '@/service/hotel/hotel'
import { ELongHotelDetailDTO, ELongHotelImage } from '@/service/hotel/hotel.d'
import { openLocation } from '@/utils'
import { useSysStore, useSearchStore, useHotelFillOrder, useUserStore } from '@/store'
import { GetCollectInfo, hotelCollect } from '@/service/collect/collect'
import { useToast } from 'wot-design-uni'
import dayjs from 'dayjs'
import HotelCalendarCell from '@/components/hotel-calendar-cell/hotel-calendar-cell.vue'

const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域
const HotelCalendarCellRef = ref()
const scrollTop = ref(0)
const isShowTit = ref(false)
const isCollect = ref<boolean>(false) // 是否收藏
const bannerListTotal = ref(0) // 轮播图总数
const currentIndex = ref<number>(0) // 当前索引
const query = defineProps<{ hotelId: string; review: string }>()
const roomDetail = ref<ELongHotelDetailDTO>({}) // 房间详情
const { setHotelDetail } = useHotelFillOrder()
const toast = useToast()
const isLogined = computed(() => useUserStore().isLogined ?? false)
const showStarRateList = ref(['3', '4', '5'])
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

// 轮播图图片
const customSwiperList = ref([])
const goToDetailFacilities = (tabId: string) => {
  navigateTo('/pages-sub/hotel/hotel-detail-facilities/index', {
    hotelId: query?.hotelId,
    tabId,
  })
}

const handleCollect = () => {
  useUserStore().judgeLogin(() => {
    hotelCollect({
      id: query.hotelId,
      flag: !isCollect.value,
      collectionPrice: roomDetail.value.lowRate,
      hotelInfo: {
        review: JSON.parse(query?.review),
      },
    }).then((res) => {
      toast.show(isCollect.value ? '取消收藏成功' : '收藏成功')
      getCollectInfo()
    })
  })
}

const getCollectInfo = () => {
  GetCollectInfo(query.hotelId).then((res) => {
    isCollect.value = res?.data?.isCollect ?? false
  })
}

// fetch hotel detail
const fetchHotelDetail = () => {
  const hotelId = query?.hotelId

  if (hotelId) {
    getCollectInfo()
    GetHotelDetail({
      hotelIds: hotelId,
      arrivalDate: useSearchStore().hotelDateRange.arrivalDate,
      departureDate: useSearchStore().hotelDateRange.departureDate,
    }).then((res) => {
      roomDetail.value = res?.data || {}
      roomDetail.value.review = JSON.parse(query?.review)
      setHotelDetail(roomDetail.value)
      customSwiperList.value = []
      res?.data.images.forEach((img) => {
        if (img.isCoverImage === 'true') {
          customSwiperList.value.push(img.locations[0].url)
        }
      })
      bannerListTotal.value = customSwiperList.value.length

      useSysStore().photoWallList = categorizeImages(res?.data.images)
      useSysStore().roomImageList = groupImagesByRoomId(res?.data.images)
    })
  }
}

function categorizeImages(images: ELongHotelImage[]) {
  const categories = {
    '1': '餐厅',
    '2': '休闲',
    '3': '会议室',
    '5': '外观',
    '6': '大堂/接待台',
    '8': '客房',
    '10': '其他',
    '11': '公共区域',
    '12': '周边景点',
  }

  const categorizedData = {}

  images.forEach((item) => {
    const type = item.type
    const url = item.locations.length > 0 ? item.locations[0].url : null
    const category = categories[type]
    if (!category) {
      console.warn(`Unknown category type: ${type}`)
      return
    }
    if (!categorizedData[category]) {
      categorizedData[category] = { name: category, type, urls: [], count: 0 }
    }
    if (url) {
      categorizedData[category].urls.push(url)
    }
    categorizedData[category].count += 1
  })

  // 将对象转换为数组格式
  const resultArray = Object.values(categorizedData).map((data: any) => {
    return {
      name: data.name,
      count: data.count,
      urls: data.urls,
      type: data.type,
    }
  })

  return resultArray
}
const goPhotoWall = () => {
  if (bannerListTotal.value) {
    navigateTo('/pages-sub/hotel/hotel-image/index')
  }
}
const tapBannerItem = (index: number) => {
  currentIndex.value = index
}

function groupImagesByRoomId(images) {
  // 初始化一个空对象来存储按 roomId 分类的图片数组
  const groupedImages = {}

  // 遍历传入的图片数组
  images.forEach((image) => {
    // 获取当前图片的 roomId
    const { roomId } = image
    const url = image.locations.length > 0 ? image.locations[0].url : null

    // 检查 groupedImages 对象是否已经有这个 roomId
    if (!groupedImages[roomId]) {
      // 如果没有，初始化一个空数组
      groupedImages[roomId] = []
    }

    // 将当前图片的 url 添加到对应 roomId 的数组中
    groupedImages[roomId].push(url)
  })

  // 返回按 roomId 分类的图片数组对象
  return groupedImages
}
onShow(() => {
  fetchHotelDetail()
})

const openMap = () => {
  openLocation(
    parseFloat(roomDetail.value.longitude),
    parseFloat(roomDetail.value.latitude),
    roomDetail.value.address,
  )
}
// 打开日历
const openCalendar = () => {
  HotelCalendarCellRef.value.goToSelectDate()
}
onPageScroll((e) => {
  scrollTop.value = e.scrollTop
  if (scrollTop.value > 100) {
    isShowTit.value = true
  } else {
    isShowTit.value = false
  }
})
onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行悦游',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
onShareTimeline(() => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行悦游',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
</script>

<style lang="scss" scoped>
.map-bg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/map-bg.png')
    0 0 no-repeat;
  background-size: contain;
}
.banner-current {
  border: 2px solid #fff;
}
.banner-no-current {
  border: 1px solid #fff;
}
</style>
