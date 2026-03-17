<!-- 酒店item 废弃 -->
<template>
  <wd-card type="rectangle">
    <template #title>
      <view class="flex items-center justify-between text-xs">
        <view class="flex items-center">
          <image
            mode="aspectFill"
            class="w-[34rpx] h-[34rpx] rounded-[34rpx] flex-shrink-1"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hotelLogo.png"
          />
          <text class="text-[30rpx] font-600 ml-[16rpx]">酒店</text>
        </view>
        <view class="flex items-center font-size-[26rpx]">
          <text class="text-[#F05656]" v-if="props.orderItem?.status == 'PAYING'">待支付</text>
          <text class="text-[#5BB4E8]" v-if="props.orderItem?.status == 'DOING'">待出行</text>
          <text class="text-[#999999]" v-if="props.orderItem?.status == 'FINISHED'">已离店</text>
          <text class="text-[#999999]" v-if="props.orderItem?.status == 'CANCEL'">已取消</text>
        </view>
      </view>
    </template>

    <view style="min-height: 160rpx" class="flex" @click="toDetail">
      <view class="w-[172rpx] h-[172rpx] rounded-[20rpx] relative flex-shrink-1">
        <image
          :src="
            props.orderItem?.hotelImageUrl
              ? props.orderItem?.hotelImageUrl
              : ` https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
          "
          mode="aspectFill"
          class="w-[172rpx] h-[172rpx] rounded-[20rpx] flex-shrink-1"
        />
      </view>

      <!-- 酒店 -->
      <view class="flex flex-col justify-start ml-[24rpx] font-600 flex-1">
        <view
          class="text-[26rpx] font-bold flex justify-between color-[#333] h-[52rpx] items-center"
        >
          <text class="ellipsis-2">{{ props.orderItem?.hotelName || '-' }}</text>
          <text class="text-[36rpx] ellipsis w-[40%] text-right">
            ￥{{ props.orderItem?.totalPrice || '0' }}
          </text>
        </view>

        <view class="mt-[30rpx]">
          <text class="text-[22rpx] color-[#999]">
            {{ props.orderItem?.arrivalDate }}至{{ props.orderItem?.departureDate }}({{
              props.orderItem?.nightlyRates.length
            }}晚{{ props.orderItem?.numberOfRooms }}间 - {{ props.orderItem?.roomName }})
          </text>
        </view>

        <view class="mt-[16rpx]" v-if="props.orderItem?.status == 'PAYING'">
          <text class="text-[22rpx] color-[#999]">等待支付</text>
        </view>

        <view class="mt-[16rpx]" v-else>
          <text class="text-[22rpx] color-[#999]">在线付</text>
        </view>
      </view>
    </view>
    <template #footer>
      <!-- <view v-if="false">
        <wd-button
          size="small"
          @click="cancelOrder"
          custom-class="!bg-[rgba(91,180,232,0.1)] !mr-4 !color-[#5BB4E8]"
        >
          取消订单
        </wd-button>

        <wd-button
          size="small"
          @click="onAgain"
          custom-class="!bg-[rgba(91,180,232,0.1)] !mr-4 !color-[#5BB4E8]"
        >
          再次预定
        </wd-button>

        <wd-button size="small" @click="toPay">去支付</wd-button>
      </view>
      <wd-button size="small" @click="toPay">再次预定</wd-button> -->

      <wd-button
        size="small"
        disabled
        custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] mx-1"
        v-if="props.orderItem?.status == 'DOING' && props.orderItem?.refundStatus == 'REFUNDING'"
      >
        退款中
      </wd-button>
      <wd-button
        size="small"
        disabled
        custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] mx-1"
        v-else-if="
          props.orderItem?.status == 'DOING' && props.orderItem?.refundStatus == 'REFUNDFAILED'
        "
      >
        退款失败
      </wd-button>

      <template
        v-else-if="
          props.orderItem?.status == 'DOING' && props.orderItem?.refundStatus == 'UNREFUND'
        "
      >
        <wd-button
          size="small"
          @click="refundApply"
          custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] mx-1"
        >
          申请退款
        </wd-button>
        <wd-button size="small" @click="onAgain" custom-class="mx-1">再次预约</wd-button>
      </template>

      <template v-else-if="props.orderItem?.status == 'PAYING'">
        <wd-button
          size="small"
          @click="cancelOrder"
          custom-class="!bg-[rgba(91,180,232,0.1)] !mr-4 !color-[#5BB4E8] mx-1"
        >
          取消订单
        </wd-button>

        <wd-button size="small" @click="toPay">去支付</wd-button>
      </template>
      <template v-else>
        <wd-button
          size="small"
          disabled
          custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] mx-1"
          v-if="props.orderItem?.refundStatus == 'REFUNDFAILED'"
        >
          退款失败
        </wd-button>
        <wd-button
          size="small"
          disabled
          custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] mx-1"
          v-if="props.orderItem?.refundStatus == 'REFUNDED'"
        >
          已退款
        </wd-button>
        <wd-button size="small" @click="onAgain" custom-class="mx-1">再次预约</wd-button>
      </template>
    </template>
  </wd-card>
  <wd-toast />
  <wd-popup
    closable
    v-model="showReason"
    custom-class="rounded-6 py-4"
    position="bottom"
    @close="showReason = false"
  >
    <Reason ref="reasonRef" @submit="handleSubmit"></Reason>
    <view class="w-4/5 my-8 box-border mx-auto">
      <wd-button block size="large" @click="submitReason">提交</wd-button>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import Reason from '@/components/reason/index.vue'

import {
  IOrderList,
  ContinuePay,
  HotelOrderInfo,
  GetProductBySkuId,
  OrderCancel,
} from '@/service/order/order'
import { navigateTo } from '@/utils/navigateTo'
const toast = useToast()
const showReason = ref(false)

const props = defineProps<{
  orderItem?: HotelOrderInfo
}>()

const toDetail = () => {
  uni.navigateTo({
    url: `/pages/order-details-hotel/index?id=${props.orderItem?.id}`,
  })
}

const cancelOrder = () => {
  // 取消订单
  showReason.value = true
}

const onAgain = () => {
  // 再次预定
  navigateTo('/pages-sub/hotel/hotel-detail/index', { hotelId: props.orderItem?.hotelId })
}
const emit = defineEmits(['refuseOrder'])

const toPay = () => {
  // 去支付
  ContinuePay({ orderId: props.orderItem?.id }).then((res) => {
    uni.requestPayment({
      ...res.data,
      package: res.data?.dataPackage,
      success: (res) => {
        toast.show({
          msg: '支付成功',
          opened: () => {
            // uni.navigateBack()
            emit('refuseOrder')
          },
        })
      },
      fail: () => {
        toast.show({
          msg: '支付失败',
          opened: () => {
            // uni.reLaunch({ url: '/pages/index/index' })
          },
        })
      },
    } as any)
  })
}

const handleSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: props.orderItem?.id,
    price: props.orderItem?.totalPrice,
  }).then((res) => {
    if (res.code === 200) {
      toast.show('取消成功')
      emit('refuseOrder')
    } else {
      toast.show(res.msg)
    }

    showReason.value = false
  })
}

// 申请退款
const refundApply = () => {
  navigateTo('/pages/refund-request/index', { id: props.orderItem?.id })
}

const reasonRef = ref()
const submitReason = () => {
  reasonRef.value?.handleSubmit()
}
</script>

<style lang="scss" scoped>
//
</style>
