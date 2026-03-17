<template>
  <view
    class="overflow-hidden pos-relative box-border w-[690rpx] min-h-[381rpx] mx-auto mb-[24rpx] px-[30rpx] bg-[#fff] rounded-[24rpx]"
  >
    <view
      v-if="props.orderItem?.status === Status.Paying"
      class="pos-absolute top-0 right-0 w-[398rpx] h-[86rpx] pending-pay-bg"
    ></view>
    <view
      class="pos-relative flex justify-between items-center h-[86rpx] border-b border-solid border-b-[#F3F4F8] border-t-none border-x-none"
    >
      <view class="flex items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotel-type-icon.png"
          mode="scaleToFill"
          class="w-[42rpx] h-[42rpx] mr-[12rpx]"
        />
        <view class="text-[28rpx] h-[86rpx] lh-[86rpx] font-bold">酒店</view>
      </view>
      <view>
        <view
          class="flex items-center text-[28rpx] font-bold"
          :class="
            props.orderItem?.status === Status.Paying && diff > 0
              ? 'text-[#FA5151]'
              : 'text-[#2F2F2F]'
          "
        >
          <view v-if="props.orderItem?.status === Status.Paying && diff > 0" class="mr-[10rpx]">
            {{ showTime }}
          </view>
          <view v-else-if="props.orderItem?.status === Status.Doing">
            {{
              props.orderItem?.taskStatus === TaskStatus.Booking
                ? OrderStatusName.BOOKING
                : OrderStatusName.CHECK_IN
            }}
          </view>
          <view v-else>{{ EOrderStatus[props.orderItem?.status] }}</view>
        </view>
      </view>

      <!-- 已取消的白色蒙版 -->
      <view
        v-if="props.orderItem?.status === Status.Cancel"
        class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
      ></view>
    </view>
    <view class="pt-[24rpx] pb-[30rpx]">
      <view class="pos-relative mb-[30rpx]" @tap="toOrderDetail">
        <view class="flex justify-between mb-[18rpx]">
          <view class="flex flex-col w-[450rpx]">
            <view
              class="h-[50rpx] mb-[4rpx] leading-[50rpx] text-[36rpx] text-[#2F2F2F] font-bold truncate"
            >
              {{ props.orderItem?.hotelName }}
            </view>
            <view class="text-[28rpx] text-[#767675] mb-[16rpx] lh-[34rpx] truncate">
              {{ props.orderItem?.roomName }}
            </view>
            <view
              class="text-[32rpx] font-bold leading-[44rpx] truncate"
              :class="props.orderItem?.status === Status.Cancel ? '' : 'text-[#FF4222]'"
            >
              <text class="text-[28rpx]">￥</text>
              <text class="text-[40rpx]">{{ ` ${props.orderItem?.totalPrice}` }}</text>
            </view>
          </view>
          <wd-img
            width="140rpx"
            height="140rpx"
            radius="24rpx"
            mode="aspectFill"
            :src="props.orderItem?.hotelImageUrl"
            :enable-preview="false"
          />
        </view>
        <view
          class="box-border flex items-center justify-between w-full h-[122rpx] px-[30rpx] bg-[#F3F4F8] rounded-[24rpx]"
        >
          <view>
            <view class="font-bold text-[30rpx] text-[#2F2F2F] lh-[45rpx]">
              {{ dayjs(props.orderItem?.arrivalDate).format('MM月DD日') }}
            </view>
            <view class="text-[#999A9F] text-[24rpx] lh-[36rpx]">入住时间</view>
          </view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view class="text-[26rpx] text-[#2F2F2F]">共{{ cacheDayNum }}晚</view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view>
            <view class="font-bold text-[30rpx] text-[#2F2F2F] lh-[45rpx]">
              {{ dayjs(props.orderItem?.departureDate).format('MM月DD日') }}
            </view>
            <view class="text-[#999A9F] text-[24rpx] lh-[36rpx]">离店时间</view>
          </view>
        </view>

        <!-- 已取消的白色蒙版 -->
        <view
          v-if="props.orderItem?.status === Status.Cancel"
          class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
        ></view>
      </view>
      <view class="flex justify-between items-center">
        <view class="flex items-center">
          <view class="text-[24rpx] h-[86rpx] lh-[86rpx]">
            {{ props.orderItem?.createTime ?? '-' }}
          </view>
        </view>
        <view class="flex justify-end items-center">
          <wd-button
            v-if="
              props.orderItem?.status == Status.Paying ||
              props.orderItem?.status == Status.Confirming ||
              (props.orderItem?.status == Status.Doing &&
                props.orderItem?.refundStatus === RefundStatus.Unrefund)
            "
            size="small"
            type="info"
            plain
            :hairline="false"
            custom-class=" !w-[196rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx] !text-[#2F2F2F] !text-[28rpx] !border-[#C7C7C7]"
            @click="cancelOrder"
          >
            取消预订
          </wd-button>
          <wd-button
            v-if="props.orderItem?.status === Status.Paying"
            size="small"
            :hairline="false"
            custom-class="!w-[168rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx]  !bg-[#FF5D15] !text-[28rpx] !font-bold"
            @tap="toPay"
          >
            去支付
          </wd-button>
          <wd-button
            v-if="props.orderItem?.status !== Status.Paying"
            size="small"
            :hairline="false"
            custom-class="!w-[168rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx]  !bg-[#2F2F2F] !text-[28rpx] !font-bold"
            @tap="onAgain"
          >
            再次预订
          </wd-button>
        </view>
      </view>
    </view>
  </view>
  <wd-toast />
  <wd-overlay :show="overlayShow" :zIndex="99" customStyle="background-color: transparent;">
    <view class="h-full flex items-center justify-center">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/pay-loading.gif"
        mode="scaleToFill"
        class="w-[100rpx] h-[100rpx]"
      />
    </view>
  </wd-overlay>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { ContinuePay } from '@/service/order/order'
import {
  TravelOrderHotelDTO,
  Status,
  RefundStatus,
  EOrderStatus,
  OrderStatusName,
  TaskStatus,
  PayTypeName,
} from '@/service/order/order.d'
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
// import { useHotelDetStore } from '@/store'
const overlayShow = ref(false)
const props = defineProps<{
  orderItem: TravelOrderHotelDTO
  itemIndex: number
}>()
const emit = defineEmits<{
  (e: 'countDownTimeEnd', itemIndex: number, statusVal: string): void
  (e: 'orderStatusChange'): void
  (e: 'onCancelOrder', orderInfo: TravelOrderHotelDTO): void
}>()
// const hotelDetStore = useHotelDetStore()
const cacheDayNum = computed(() => {
  const checkIn = dayjs(props.orderItem?.arrivalDate)
  const checkOut = dayjs(props.orderItem?.departureDate)
  return checkOut.diff(checkIn, 'day')
})
const showTime = ref('')
const now = dayjs()
const endTime = dayjs(props.orderItem?.payExpireTime)
const diff = ref(0)
let timeInterval

const toast = useToast()

// 根据房间号分类
function groupByRoomNo(data: any) {
  const groupedData = {}

  data.forEach((item) => {
    // 如果房间号对应的数组不存在，则创建一个新数组
    if (!groupedData[item.roomNo]) {
      groupedData[item.roomNo] = []
    }
    // 将当前项添加到对应房间号的数组中
    groupedData[item.roomNo].push(`${item.firstName}${item.lastName}`)
  })

  const result = []
  for (const roomNo in groupedData) {
    // 拼接房间号和客人姓名，用逗号分隔
    const roomString = `房间${roomNo}: ${groupedData[roomNo].join('，')}`

    // 将拼接后的字符串添加到结果数组中
    result.push(roomString)
  }

  return result
}
const countDownTime = () => {
  if (diff.value <= 0) {
    showTime.value = '剩余00:00 待支付'
    clearInterval(timeInterval)
    emit('countDownTimeEnd', props.itemIndex, Status.Cancel)
  } else {
    timeInterval = setInterval(() => {
      diff.value -= 1
      if (diff.value <= 0) {
        showTime.value = '剩余00:00 待支付'
        clearInterval(timeInterval)
      } else {
        showTime.value = `剩余${dayjs.unix(diff.value).format('mm:ss')} 待支付`
      }
    }, 1000)
  }
}
const toOrderDetail = (orderId: string) => {
  navigateTo('/pages/order-details-hotel/index', { orderId: props.orderItem?.id })
}
// const cancelObj = computed(() => {
//   const rpObj = props.orderItem.value?.hotelRatePlanInfo?.ratePlans?.length
//     ? props.orderItem.value?.hotelRatePlanInfo?.ratePlans[0]
//     : { isCancel: 1 }
//   return rpObj
// })
const toHotelDetail = () => {
  navigateTo('/pages-sub/hotel/hotel-detail/index', {
    hotelId: props.orderItem.hotelId,
    review: JSON.stringify(props.orderItem?.review),
  })
}
// 取消预订
const cancelOrder = () => {
  emit('onCancelOrder', props.orderItem)
}
const onAgain = () => {
  // 再次预订
  toHotelDetail()
}

const toPay = () => {
  // 去支付
  overlayShow.value = true

  ContinuePay({ orderId: props.orderItem?.id })
    .then((res) => {
      uni.requestPayment({
        ...res.data,
        package: res.data?.dataPackage,
        success: (res) => {
          toast.show({
            msg: '支付成功',
            opened: () => {
              emit('orderStatusChange')
            },
          })
        },
        fail: () => {
          toast.show({
            msg: '支付失败',
            opened: () => {},
          })
        },
        finally: () => {
          overlayShow.value = false
        },
      } as any)
    })
    .finally(() => {
      overlayShow.value = false
    })
}
onMounted(() => {
  if (props.orderItem?.status === Status.Paying) {
    // 倒计时
    diff.value = dayjs(props.orderItem.createTime).add(15, 'minute').diff(now, 'second')
    countDownTime()
  }
})
onUnmounted(() => {
  clearInterval(timeInterval)
})
</script>

<style lang="scss" scoped>
.pending-pay-bg {
  background: linear-gradient(to left, rgba(255, 66, 34, 0.1) 0%, rgba(255, 255, 255, 0.1) 100%);
}
</style>
