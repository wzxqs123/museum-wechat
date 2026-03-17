<!--
 * @Author: Czy
 * @Date: 2024-09-21 09:27:37
 * @FilePath: /museum-wechat/src/pages/refund-request/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '退款申请',
  },
}
</route>

<template>
  <view class="px-[32rpx] pt-[36rpx] pb-[20rpx]">
    <view class="flex mb-[20rpx]">
      <image
        :src="orderDetail?.hotelImageUrl || orderDetail?.picture"
        mode="scaleToFill"
        class="w-[172rpx] h-[172rpx] rounded-[20rpx] mr-[24rpx]"
      />
      <view class="flex-auto flex flex-col justify-between mr-[10rpx]">
        <view class="font-bold text-[26rpx] leading-[44rpx]">
          {{ orderDetail?.hotelName || orderDetail?.name }}
        </view>
        <view class="text-[22rpx] text-[#999999] leading-[44rpx]">
          {{ orderDetail?.orderInfoValues }}
        </view>
      </view>
      <view class="">
        <view class="text-[36rpx] font-bold mb-[4rpx]">
          ￥{{ orderDetail?.totalPrice || orderDetail?.price }}
        </view>
        <view
          class="text-[22rpx] font-medium text-[#666666] text-right"
          v-if="orderDetail?.quantity"
        >
          X{{ orderDetail?.quantity }}
        </view>
      </view>
    </view>
    <view class="bg-white rounded-[20rpx] mb-[24rpx] px-[24rpx] pt-[32rpx] pb-[24rpx]">
      <view class="flex items-center mb-[20rpx]">
        <view class="text-[30rpx] font-bold mr-[6rpx]">退款金额</view>
        <view class="text-[#F05656] mr-[6rpx]">*</view>
        <wd-icon name="help-circle" size="32rpx" color="#576B95" @click="handleHelp"></wd-icon>
      </view>
      <view class="font-bold text-[36rpx] text-[#5BB4E8] mb-[12rpx]">
        ￥{{ refundPriceData?.trustPrice }}
      </view>
      <view
        class="bg-[#F7F7F7] px-[16rpx] py-[12rpx] text-[26rpx] flex items-center rounded-[8rpx] font-medium"
      >
        <view>出行开始前1天18:00前</view>
        <view class="text-[#F05656]">全额退款</view>
      </view>
    </view>
    <Reason ref="reasonRef" @submit="handleSubmit"></Reason>
    <view class="w-full px-[26rpx] pt-[64rpx] pb-[20rpx] box-border">
      <wd-button block size="large" @click="handleSave">提交</wd-button>
    </view>
    <RefundModifyRulesPopup ref="refundModify"></RefundModifyRulesPopup>
    <wd-gap safe-area-bottom height="0"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { GetOrderInfo, OrderRefund, GetRefundPrice } from '@/service/order/order'
import RefundModifyRulesPopup from '@/components/refund-modify-rules-popup/refund-modify-rules-popup.vue'
import Reason from '@/components/reason/index.vue'
import { useMessage, useToast } from 'wot-design-uni'
const toast = useToast()
const message = useMessage()
const orderDetail = ref()
const refundPriceData = ref()
const refundModify = ref()
const reasonRef = ref()

const getDetail = (orderId) => {
  GetOrderInfo({ orderId }).then((res) => {
    orderDetail.value =
      Object.assign(
        {},
        res.data.botOrderDetail,
        res.data.lecturerOrderDetail,
        res.data.scenicTicketDetail,
        res.data.hotelOrderInfoOrderDetail,
      ) || {}
    console.log('orderDetail', orderDetail.value)
  })
}

const getPrice = (orderId) => {
  GetRefundPrice({ orderId }).then((res) => {
    refundPriceData.value = res.data || {}
  })
}

const handleHelp = () => {
  refundModify.value.showPopup()
}

const handleSave = () => {
  reasonRef.value.handleSubmit()
}

const handleSubmit = (value) => {
  if (refundPriceData.value.refundPercentage === 0) {
    OrderRefund({
      ...value,
      orderId: orderDetail.value?.id,
      // price: orderDetail.value?.orderInfo?.price,
    }).then((res) => {
      toast.show(res.msg)
    })
    return
  }
  const rule =
    refundPriceData.value === 100 ? '全额退款' : `退款${refundPriceData.value.refundPercentage}%`
  const info = `当前申请可${rule}，是否确认申请`
  message
    .confirm({
      msg: info,
      title: '申请退款',
    })
    .then(() => {
      OrderRefund({
        ...value,
        orderId: orderDetail.value?.id,
        // price: orderDetail.value?.orderInfo?.price,
      }).then((res) => {
        message
          .confirm({
            msg: '您的退款申请已提交，费用将在48小时内退还至您的付款账户，请留意查收',
            title: '提交成功',
          })
          .then(() => {
            uni.navigateBack()
          })
      })
    })
}

onLoad((options) => {
  getDetail(options.id)
  getPrice(options.id)
})
</script>

<style lang="scss" scoped>
//
</style>
