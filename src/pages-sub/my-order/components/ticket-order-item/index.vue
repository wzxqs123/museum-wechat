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
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/ticket-type-icon.png"
          mode="scaleToFill"
          class="w-[42rpx] h-[42rpx] mr-[12rpx]"
        />
        <view class="text-[28rpx] h-[86rpx] lh-[86rpx] font-bold">门票</view>
      </view>
      <view>
        <view
          class="flex items-center text-[28rpx] font-bold"
          :class="props.orderItem?.status === Status.Paying ? 'text-[#FA5151]' : 'text-[#2F2F2F]'"
        >
          <view v-if="props.orderItem?.status === Status.Paying" class="mr-[10rpx]">
            {{ showTime }}
          </view>
          <view>{{ OrderStatusName[props.orderItem?.status] }}</view>
        </view>
      </view>

      <!-- 已取消的白色蒙版 -->
      <view
        v-if="props.orderItem?.status === Status.Cancel"
        class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
      ></view>
    </view>
    <view class="pt-[24rpx] pb-[30rpx]">
      <view class="pos-relative mb-[30rpx]" @tap="toOrderDetail()">
        <view class="flex justify-between mb-[18rpx]">
          <view class="flex flex-col w-[450rpx]">
            <view
              class="flex justify-between mb-[12rpx] leading-[42rpx] text-[30rpx] text-[#2F2F2F] font-bold"
            >
              <view class="ellipsis-2">
                {{ props.orderItem?.name }}
              </view>
              <!-- {{ props.orderItem?.hotelName }} -->
            </view>
            <view class="text-[28rpx] text-[#767675] mb-[16rpx] lh-[34rpx] truncate">
              数量：{{ props.orderItem?.buyQuantity }}
            </view>
            <view
              class="font-bold leading-[44rpx] truncate"
              :class="props.orderItem?.status === Status.Cancel ? '' : 'text-[#FF4222]'"
            >
              <text class="text-[28rpx]">￥</text>
              <text class="text-[40rpx]">{{ `${props.orderItem?.totalPrice}` }}</text>
            </view>
          </view>
          <wd-img
            width="140rpx"
            height="140rpx"
            radius="24rpx"
            mode="aspectFill"
            :src="props.orderItem?.picture"
            :enable-preview="false"
          />
        </view>
        <view
          class="box-border flex items-center justify-between w-full h-[80rpx] px-[30rpx] bg-[#F3F4F8] rounded-[24rpx]"
        >
          <view class="text-[#767675]">使用日期： {{ props?.orderItem?.travelDate }}</view>
        </view>

        <!-- 已取消的白色蒙版 -->
        <view
          v-if="props.orderItem?.status === Status.Cancel"
          class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
        ></view>
      </view>
      <view class="flex justify-end items-center">
        <wd-button
          v-if="props.orderItem?.status == Status.Paying || props.orderItem?.status == Status.Doing"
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

        <wd-button
          v-if="
            props.orderItem?.status !== Status.Paying && props.orderItem?.status !== Status.Cancel
          "
          size="small"
          :hairline="false"
          type="info"
          plain
          custom-class="!w-[204rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx]   !text-[28rpx] "
          @tap="toOrderDetail()"
        >
          <view class="flex items-center">
            入园凭证
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/ticket-message.png"
              mode="scaleToFill"
              class="w-[34rpx] h-[34rpx] ml-[10rpx]"
            />
          </view>
        </wd-button>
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
import { ContinuePay, GetProductBySkuId } from '@/service/order/order'
import { QueryMyOrderPageDTO, Status, OrderStatusName, PayTypeName } from '@/service/order/order.d'
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
// import { useHotelDetStore } from '@/store'
const overlayShow = ref(false)

const props = defineProps<{
  orderItem: QueryMyOrderPageDTO
  itemIndex: number
  orderType?: string
}>()
const emit = defineEmits<{
  (e: 'countDownTimeEnd', itemIndex: number, statusVal: string): void
  (e: 'orderStatusChange'): void
  (e: 'onCancelOrder', orderInfo: QueryMyOrderPageDTO): void
}>()
// const hotelDetStore = useHotelDetStore()
const cacheDayNum = computed(() => {
  const checkIn = dayjs(props.orderItem?.checkIn)
  const checkOut = dayjs(props.orderItem?.checkOut)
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
    showTime.value = '剩余00:00'
    clearInterval(timeInterval)
    emit('countDownTimeEnd', props.itemIndex, Status.Cancel)
  } else {
    timeInterval = setInterval(() => {
      diff.value -= 1
      if (diff.value <= 0) {
        showTime.value = '剩余00:00'
        clearInterval(timeInterval)
      } else {
        showTime.value = '剩余' + dayjs.unix(diff.value).format('mm:ss')
      }
    }, 1000)
  }
}
const toOrderDetail = () => {
  console.log('ididid', props.orderItem.id)

  navigateTo('/pages/order-details-landmark-ticket/index', { id: props.orderItem.id })
}
// 取消预订
const cancelOrder = () => {
  emit('onCancelOrder', props.orderItem)
}

// 再次预订
const onAgain = () => {
  GetProductBySkuId({ skuId: props.orderItem?.skuId }).then((res) => {
    console.log('得到id在带过去详情', res.data?.productInfo?.id)

    if (props.orderType === 'SCENIC_TICKET') {
      // 清除本地出行人和联系人缓存
      uni.removeStorageSync('selectTravelers')
      uni.removeStorageSync('selectContactsInfo')
      navigateTo('/pages-sub/book-tickets/index', {
        categoryCode: props.orderType,
        id: res.data?.productInfo?.id,
        categoryId: res.data?.productInfo?.categoryId,
        title: props.orderItem?.name,
      })
    } else {
      navigateTo('/pages/destined/index', {
        productId: res.data?.productInfo?.id,
        categoryCode: res.data?.productInfo?.categoryCode,
      })
    }
  })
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
