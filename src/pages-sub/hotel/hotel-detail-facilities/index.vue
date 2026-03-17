<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '详情·设施' },
}
</route>

<template>
  <view class="wrapper bg-[#fff]">
    <view class="fixed z-1 top-0 left-0 w-full">
      <wd-tabs swipeable animated v-model="tabKey" @change="scrollToSection">
        <block v-for="item in tableTitle" :key="item.id">
          <wd-tab :title="item.label" :name="item.id"></wd-tab>
        </block>
      </wd-tabs>
    </view>

    <view id="hotel-lights" class="p-[32rpx] tabs-con">
      <view class="text-[38rpx] mb-[12rpx] color-[#333333]">{{ roomDetail.hotelName }}</view>
      <view class="flex items-center flex-wrap gap-y-[12rpx] mb-[16rpx]">
        <template v-if="roomDetail.serviceFacilities?.length > 0">
          <text
            v-for="(general, idx) in roomDetail.serviceFacilities"
            :key="idx"
            class="text-[22rpx] text-[#666]"
            :class="idx != roomDetail.serviceFacilities.length - 1 ? 'show-divider' : ''"
          >
            {{ general.facilityName }}
          </text>
        </template>
      </view>
      <view v-if="roomDetail?.features" class="text-[24rpx] text-[#666] lh-[40rpx]">
        {{ roomDetail?.features }}
      </view>
      <view class="text-[24rpx] text-[#666] mb-[32rpx] lh-[40rpx]">
        {{ roomDetail?.traffic }}
      </view>
      <view class="text-center">
        <wd-button plain round hairline type="info" @click="toPhone">联系酒店</wd-button>
      </view>
    </view>

    <view id="booking-rules" class="p-[32rpx] tabs-con">
      <view class="flex items-center mb-[20rpx] gap-x-[8rpx]">
        <text class="text-[34rpx] font-[500]">订房必读</text>
        <!-- <image
          class="w-[28rpx] h-[28rpx]"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/red-exclamation-point.svg"
          mode="scaleToFill"
        /> -->
        <wd-icon name="info-circle-filled" size="32rpx" color="rgba(240,86,86,0.702)"></wd-icon>
      </view>
      <view class="flex flex-col gap-y-[20rpx] mb-[38rpx]">
        <!-- <view class="show-dot strikethrough">入住须带身份证</view> -->
        <view class="show-dot">入住须带身份证</view>
        <template v-if="roomDetail.bookingNoticeFacilities?.length > 0">
          <view
            v-for="(bookingItem, bookingIndex) in roomDetail.bookingNoticeFacilities"
            :key="bookingIndex"
            :class="bookingItem.facilityName ? 'show-dot' : ''"
          >
            {{ bookingItem.facilityName }}
          </view>
        </template>
      </view>
      <template>
        <view class="text-[38rpx] mb-[20rpx]">酒店政策</view>
        <view class="mb-[32rpx]">
          <view class="flex items-center text-[24rpx]">
            <wd-icon name="time" size="30rpx" color="#333"></wd-icon>
            <text class="ml-1 mb-[4rpx]">入离时间</text>
          </view>
          <view class="text-[#666666] text-[22rpx] mt-[20rpx] ml-[40rpx]">
            入住时间：{{ roomDetail.checkInTime }}以后，离店时间：{{ roomDetail.checkOutTime }}以前
          </view>
        </view>
      </template>
    </view>

    <view id="facility-services" class="p-[32rpx]">
      <view class="text-[38rpx] mb-[20rpx]">酒店设施</view>
      <view class="flex items-center flex-wrap">
        <template v-for="(tag, idx) in roomDetail.generalFacilities" :key="tag.facilityId">
          <view class="w-[48%] h-[30rpx] flex items-center mb-[36rpx] pl-2 box-border">
            <wd-img
              width="24rpx"
              height="24rpx"
              :src="`https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/facilitie-${tag?.facilityId}.png`"
            >
              <template #error>
                <image
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/facilitie-currency.png"
                  mode="scaleToFill"
                  class="w-[24rpx] h-[24rpx] mt-[-24rpx]"
                />
              </template>
            </wd-img>
            <text class="text-[22rpx] font-bold ml-[16rpx]">{{ tag.facilityName }}</text>
          </view>
          <view
            class="w-[740rpx] h-[1rpx] bg-[rgba(0,0,0,0.102)] mb-[36rpx]"
            v-if="(idx + 1) % 4 == 0"
          ></view>
        </template>
      </view>
      <!-- <view
                class="flex pt-[22rpx] pb-[32rpx]"
                :style="
                  index === [1, 2, 3]?.length - 1 ? '' : 'border-bottom: 1px solid rgba(0,0,0,0.1)'
                "
                v-for="(item, index) in [1, 2, 3]"
                :key="item"
              >
                <view class="w-[146rpx] flex-shrink-0 text-[24rpx]">热门设施</view>
                <view class="flex-[1] right-sheshi-wrap">
                  <view
                    class="flex items-center gap-x-[12rpx] text-[22rpx]"
                    v-for="item in [1, 2, 3]"
                    :key="item"
                  >
                    <image
                      class="w-[24rpx] h-[24rpx]"
                      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/red-exclamation-point.svg"
                      mode="scaleToFill"
                    />
                    <text>没厕所</text>
                  </view>
                </view>
              </view> -->

      <!-- <view class="flex flex-col">
        <template v-if="roomDetail.generalFacilities?.length">
          <view
            class="show-dot my-1"
            v-for="tag in roomDetail.generalFacilities"
            :key="tag.facilityId"
          >
            {{ tag.facilityName }}
          </view>
        </template>
        <template v-if="roomDetail.recreationFacilities?.length">
          <view
            class="show-dot my-1"
            v-for="tag in roomDetail.recreationFacilities"
            :key="tag.facilityId"
          >
            {{ tag.facilityName }}
          </view>
        </template> -->
      <!-- <view
          class="flex flex-col items-center gap-y-[16rpx]"
          v-for="item in [1, 2, 3, 4, 5, 6]"
          :key="item"
        >
          <image
            class="w-[32rpx] h-[32rpx]"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-detail-luggage.png"
            mode="scaleToFill"
          />
          <text class="text-[24rpx]">行李寄存免费</text>
        </view> -->
    </view>
    <view v-if="!roomDetail.generalFacilities?.length && !roomDetail.recreationFacilities?.length">
      暂无
    </view>
  </view>

  <view
    class="fixed bottom-0 left-0 w-[686rpx] h-[100rpx] px-[32rpx] pt-[12rpx] pb-[env(safe-area-inset-bottom)] bg-[#fff] shadow-[0rpx -4rpx 12rpx 0rpx rgba(0,0,0,0.0784);]"
    style="box-shadow: 0rpx -4rpx 12rpx 0rpx rgba(0, 0, 0, 0.0784)"
  >
    <wd-button class="h-[88rpx] lh-[88rpx]" block size="large" type="primary" @click="goBlack">
      看房型
    </wd-button>
  </view>
  <!-- </view> -->
</template>

<script lang="ts" setup>
import { getCurrentInstance } from 'vue'
import { GetHotelDetail } from '@/service/hotel/hotel'
import { openLocation, getFieldsByCode } from '@/utils'
import { useSearchStore } from '@/store'
const instance = getCurrentInstance()
const roomDetail = ref<any>({}) // 房间详情
const tabKey = ref<string>('hotel-lights') // 房间详情
const { hotelDateRange } = useSearchStore()
const tableTitle = ref([
  {
    id: 'hotel-lights',
    label: '酒店亮点',
  },
  {
    id: 'booking-rules',
    label: '预定须知',
  },
  {
    id: 'facility-services',
    label: '设施服务',
  },
])

const query = defineProps<{
  hotelId?: string
  tabId?: string
}>()

const fetchHotelDetail = () => {
  const hotelId = query?.hotelId
  const { arrivalDate, departureDate } = hotelDateRange || {}
  if (hotelId) {
    GetHotelDetail({
      hotelIds: hotelId,
      arrivalDate,
      departureDate,
    }).then((res) => {
      roomDetail.value = res?.data || {}
      if (query.tabId) {
        nextTick(() => {
          tabKey.value = query.tabId
          uni.pageScrollTo({
            selector: `#${tabKey.value}`,
          })
        })
      }
    })
  }
}

const scrollToSection = (e: { index: number; name: string }) => {
  uni.pageScrollTo({
    selector: `#${e.name}`,
  })
}

onMounted(() => {
  fetchHotelDetail()
})
const goBlack = () => {
  uni.navigateBack()
  // uni.chooseInvoiceTitle({
  //   success(res) {
  //     console.log(res.type)
  //     console.log(res.title)
  //     console.log(res.taxNumber)
  //     console.log(res.companyAddress)
  //     console.log(res.telephone)
  //     console.log(res.bankName)
  //     console.log(res.bankAccount)
  //   },
  // })
}
const toPhone = () => {
  // 拨打电话
  const phoneNumber = roomDetail.value.phone.split(';')[0]
  if (!phoneNumber)
    return uni.showToast({
      icon: 'none',
      title: '暂无电话',
    })
  uni.makePhoneCall({
    phoneNumber,
  })
}
</script>

<style lang="scss" scoped>
.wrapper {
  box-sizing: border-box;
  min-height: 100vh;
  padding-top: var(--wot-tabs-nav-height, 42px);
  padding-bottom: calc(112rpx + env(safe-area-inset-bottom));
}
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  font-size: 24rpx;
  &::after {
    position: absolute;
    top: 27%;
    right: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #999999;
  }
}

.show-dot {
  position: relative;
  display: inline-block;
  padding-left: 24rpx;
  font-size: 24rpx;
  &::after {
    position: absolute;
    top: 12rpx;
    left: 0;
    width: 8rpx;
    height: 8rpx;
    content: '';
    background: #333333;
    border-radius: 8rpx;
  }
}
.show-dot.strikethrough {
  color: #acacac;
  text-decoration: line-through;
  &::after {
    background: #acacac;
  }
}

.right-sheshi-wrap {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-row-gap: 28rpx;
}
.tabs-con {
  border-bottom: 16rpx solid #f8f8f8;
}

:deep(.wd-tabs) {
  .wd-tabs__nav-item {
    font-size: 28rpx !important;
    color: #666666 !important;
  }
  .is-active {
    font-size: 30rpx !important;
    font-weight: bold !important;
    color: #00d7e5 !important;
  }
  // --wot-tabs-nav-line-bg-color: linear-gradient(90deg, #00d7e5 0%, rgba(255, 255, 255, 0) 100%);
}
</style>
