<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '订单详情',
  },
}
</route>

<template>
  <view class="p-[32rpx] box-border customBg h-[332rpx] w-full">
    <view class="flex justify-between items-center mb-[10rpx]">
      <text class="block text-[44rpx] text-[#FFFFFF] font-bold h-[64rpx] leading-[64rpx]">
        <text v-if="orderDetail?.status == 'PAYING'">待支付</text>
        <text v-if="orderDetail?.status == 'DOING'">待出行</text>
        <text v-if="orderDetail?.status == 'FINISHED'">已离店</text>
        <text v-if="orderDetail?.status == 'CANCEL'">已取消</text>
      </text>
      <view
        v-if="
          !!refundStatusTitle[orderDetail?.refundStatus] &&
          (orderDetail?.refundStatus === 'UNREFUND' ? orderDetail?.status === 'CANCEL' : true)
        "
        @click="viewRefundProgress"
        class="bg-[#fff] px=[20rpx] py-[12rpx] rounded-[44rpx] flex items-center"
      >
        <wd-icon
          :name="refundStatusTitle[orderDetail?.refundStatus].icon"
          size="26rpx"
          :color="refundStatusTitle[orderDetail?.refundStatus].color"
        ></wd-icon>
        <text
          class="text-[24rpx] ml-[8rpx]"
          :style="{ color: refundStatusTitle[orderDetail?.refundStatus].color }"
        >
          {{ refundStatusTitle[orderDetail?.refundStatus].title }}
        </text>
        <wd-icon
          name="arrow-right"
          size="26rpx"
          :color="refundStatusTitle[orderDetail?.refundStatus].color"
        ></wd-icon>
      </view>
    </view>
  </view>
  <RefundProgressPopup
    ref="refundProgressPopupRef"
    :refundStatus="orderDetail?.refundStatus"
    :refundCause="orderDetail?.refundCause"
    :refundPrice="orderDetail?.refundPrice?.value"
    :refundStartTime="orderDetail?.refundStartTime"
    :refundEndTime="orderDetail?.refundEndTime"
  ></RefundProgressPopup>
  <CancleOrderReasonPopup
    ref="cancleOrderReasonPopupRef"
    :cancelCause="orderDetail?.cancelCause"
    :cancelDesc="orderDetail?.cancelDesc"
  ></CancleOrderReasonPopup>
  <view class="-mt-[160rpx]">
    <view class="mx-[32rpx] mb-[24rpx]" v-if="orderDetail?.status == 'PAYING'">
      <view class="bg-[#FFFFFF] p-[32rpx] rounded-[20rpx] flex justify-between items-center">
        <view class="flex-1 text-[26rpx] font-600 leading-[44rpx] text-[#666666] flex flex-wrap">
          若未付款，订单将于
          <wd-count-down
            @finish="onFinish"
            :time="countdown"
            custom-class=" !color-[#FB7F37] mx-1"
          />

          后关闭，
          <br />
          请尽快付款
        </view>
        <wd-button
          custom-class="!m-0  !px-[16rpx] !min-w-[120rpx] !w-[120rpx] !bg-gradient-to-br from-[#5FFBF1] to-[#86A8E7] !font-bold"
          size="small"
          @click="toPay"
        >
          去支付
        </wd-button>
      </view>
    </view>
    <view
      class="bg-[#FFFFFF] p-[32rpx] roundedCustom"
      :class="orderDetail?.status != 'PAYING' ? '-mt-[40rpx]' : ''"
    >
      <view class="w-full flex justify-between items-center mb-[20rpx] pb-[0rpx]">
        <!-- bt-custom -->
        <view>
          <text class="text-[34rpx] font-600">在线付</text>
          <text class="text-[24rpx] ml-[8rpx] text-[#FF7F36]">￥</text>
          <text class="text-[#FF7F36] font-800 text-[40rpx]">{{ orderDetail?.totalPrice }}</text>
        </view>
        <view class="color-[#576B95] text-[24rpx] font-600" @click="openCostBreakdown">
          费用明细
          <wd-icon name="arrow-right" size="20rpx" color="!#576B95 "></wd-icon>
        </view>
      </view>

      <!-- <view class="w-full flex justify-between items-center mt-[20rpx] h-[34rpx]">
        <text class="text-[24rpx] font-600">06月20日 18:20前可免费取消</text>
        <view class="color-[#576B95] text-[24rpx] font-600" @click="openCancel">
          取消政策
          <wd-icon name="arrow-right" size="20rpx" color="!#576B95 "></wd-icon>
        </view>
      </view> -->
    </view>

    <view class="bg-[#FFFFFF] p-[32rpx] mt-[16rpx]">
      <view class="flex items-center mb-[32rpx]" @click="goDetail">
        <image
          :src="orderDetail?.hotelImageUrl"
          mode="scaleToFill"
          class="w-[140rpx] h-[106rpx] rounded-[12rpx] mr-[20rpx]"
        />
        <view>
          <view class="text-[34rpx] font-bold mb-[12rpx]">
            {{ orderDetail?.hotelName }}
            <wd-icon name="arrow-right" size="24rpx" color="!#333333"></wd-icon>
          </view>
          <text class="font-600 text-[24rpx] leading-[34rpx] text-[#666666]">
            {{ orderDetail?.address }}
          </text>
        </view>
      </view>
      <view class="flex w-full justify-between items-center gap-[20rpx]">
        <wd-button type="info" :round="false" custom-class="!flex-1" @click="goLocation">
          地图/导航
        </wd-button>
        <wd-button type="info" :round="false" custom-class="!flex-1" @click="handleCall">
          联系酒店
        </wd-button>
      </view>

      <!-- 入住离店时间 -->
      <view class="mt-[32rpx] mb-[26rpx] borderTop pt-[32rpx] h-[100rpx]">
        <wd-steps :active="1" vertical dot custom-class="steps">
          <wd-step :title="`入住：${orderDetail?.arrivalDate} 14:00后`" />
          <wd-step :title="`离店：${orderDetail?.departureDate} 12:00后`" />
        </wd-steps>
      </view>
    </view>

    <view class="bg-[#FFFFFF] p-[32rpx] mt-[16rpx]">
      <view class="flex items-center text-[28rpx] text-[#181818] font-600">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-bed.png"
          mode="scaleToFill"
          class="w-[34rpx] h-[34rpx]"
        />
        <text class="mx-[16rpx]">{{ orderDetail?.roomName }}</text>
        <text>{{ orderDetail?.numberOfRooms }}间</text>
      </view>
      <view
        class="px-[16rpx] py-[24rpx] bg-[#F7F7F7] round-[8rpx] mt-[20rpx] mb-[28rpx] text-[24rpx] font-600"
      >
        <!-- <text
          :class="[index !== tags.length - 1 ? 'show-divider' : '']"
          v-for="(item, index) in tags"
          :key="index"
        >
          {{ item }}
        </text> -->
        {{ orderDetail?.description }}
      </view>

      <!-- <view class="flex items-center text-[28rpx] text-[#181818] font-600">
        <image
          src="https://registry.npmmirror.com/wot-design-uni-assets/*/files/meng.jpg"
          mode="scaleToFill"
          class="w-[34rpx] h-[34rpx]"
        />
        <text class="mx-[16rpx]">无餐食</text>
      </view>
      <view
        class="px-[16rpx] py-[24rpx] bg-[#F7F7F7] round-[8rpx] mt-[20rpx] mb-[28rpx] text-[24rpx] font-600"
      >
        <view class="text-[24rpx] font-600 mb-[24rpx] leading-[34rpx]">
          <text class="mr-[80rpx]">酒店加早</text>
          <text>￥48</text>
        </view>
        <view class="text-[24rpx] font-600 leading-[34rpx]">
          <text class="mr-[80rpx]">早餐信息</text>
          <text>自助餐 每日07:00-10:00 西式、中式</text>
        </view>
      </view> -->
    </view>

    <view class="bg-[#FFFFFF] p-[32rpx] mt-[16rpx] mb-[32rpx]">
      <text class="text-[30rpx] text-[#181818] font-600 mb-[32rpx] leading-[42rpx]">预定信息</text>
      <view
        class="text-[24rpx] font-600 leading-[34rpx] my-[32rpx]"
        v-for="(travelers, idx) in travelersList"
        :key="idx"
      >
        <text class="inline-block w-[96rpx] mr-[80rpx] text-[#666666]">入住人{{ idx + 1 }}</text>
        <text>{{ travelers.fullName || '-' }}</text>
      </view>
      <view class="text-[24rpx] font-600 leading-[34rpx] my-[32rpx]">
        <text class="inline-block w-[96rpx] mr-[80rpx] text-[#666666]">联系方式</text>
        <text>{{ travelersList?.[0]?.phone || '-' }}</text>
      </view>
      <view class="text-[24rpx] font-600 leading-[34rpx] my-[32rpx]">
        <text class="inline-block w-[96rpx] mr-[80rpx] text-[#666666]">订单号</text>
        <text>{{ orderDetail?.id || '-' }}</text>
        <text
          class="ml-[12rpx] text-[#576B95] text-[26rpx] font-400"
          @click="handleCopy(orderDetail?.id)"
        >
          复制
        </text>
      </view>
      <view class="text-[24rpx] font-600 leading-[34rpx] my-[32rpx]">
        <text class="inline-block w-[96rpx] mr-[80rpx] text-[#666666]">下单时间</text>
        <text>{{ orderDetail?.createTime || '-' }}</text>
      </view>
    </view>
  </view>
  <view
    class="w-full p-[32rpx] bg-white mt-[16rpx] pos-sticky bottom-0 left-0 right-0 z-[3] pb-[50rpx] flex justify-end box-border gap-x-[16rpx]"
  >
    <wd-button
      size="small"
      @click="cancelOrder"
      custom-class="!bg-[rgba(91,180,232,0.1)] !mx-0 !color-[#5BB4E8] !flex-1 !w-[160rpx] !h-[72rpx]"
      v-if="orderDetail?.status == 'PAYING'"
    >
      取消订单
    </wd-button>

    <wd-button
      size="small"
      @click="refundApply"
      custom-class="!bg-[rgba(91,180,232,0.1)] !mx-0 !color-[#5BB4E8] !flex-1 !w-[160rpx] !h-[72rpx]"
      v-if="orderDetail?.status == 'DOING'"
    >
      申请退款
    </wd-button>

    <wd-button
      size="small"
      @click="amendOrder"
      custom-class="!bg-[rgba(91,180,232,0.1)] !mx-0 !color-[#5BB4E8] !flex-1 !w-[160rpx] !h-[72rpx]"
      v-if="orderDetail?.status == 'PAYING'"
    >
      修改订单
    </wd-button>

    <wd-button
      size="small"
      @click="onAgain"
      custom-class="!bg-[rgba(91,180,232,0.1)] !mx-0 !color-[#5BB4E8] !flex-1 !w-[160rpx] !h-[72rpx]"
      v-if="orderDetail?.status == 'CANCEL' || orderDetail?.status == 'DOING'"
    >
      再次预定
    </wd-button>

    <wd-button
      size="small"
      @click="toPay"
      custom-class="!mx-0 !flex-1 !w-[160rpx] !h-[72rpx]"
      v-if="orderDetail?.status == 'PAYING'"
    >
      去支付
    </wd-button>
  </view>

  <!-- 修改信息 -->
  <amend-check-person-info-popup
    @refuseOrder="refuseOrder"
    ref="amendOrderInfoPopupRef"
    :id="orderDetail.id"
  ></amend-check-person-info-popup>

  <!-- 取消政策 -->
  <hotel-cancel-policy-popup ref="hotelCancelPolicyPopupRef"></hotel-cancel-policy-popup>

  <!-- 费用明细 -->
  <hotel-cost-breakdown-popup
    ref="hotelCostBreakdownPopupRef"
    :cost="orderDetail?.nightlyRates"
    :totalPrice="orderDetail?.totalPrice"
    :numberOfRooms="orderDetail?.numberOfRooms"
  ></hotel-cost-breakdown-popup>

  <!-- 取消订单弹窗 -->
  <wd-popup
    closable
    v-model="showReason"
    custom-class="rounded-6 py-4"
    position="bottom"
    @close="showReason = false"
  >
    <Reason ref="reasonRef" @submit="handleCancelSubmit"></Reason>
    <view class="w-4/5 my-8 box-border mx-auto">
      <wd-button block size="large" @click="submitCancelReason">提交</wd-button>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import Reason from '@/components/reason/index.vue'
import { OrderCancel, ContinuePay, GetOrderInfo } from '@/service/order/order'
import { useToast } from 'wot-design-uni' // 取消订单弹窗
import dayjs from 'dayjs'
import RefundProgressPopup from '@/components/refund-progress-popup/refund-progress-popup.vue'
import CancleOrderReasonPopup from '@/components/cancle-order-reason-popup/cancle-order-reason-popup.vue'

import { navigateTo } from '@/utils/navigateTo'
// import { GetOrderInfo, OrderRefund, GetRefundPrice } from '@/service/order/order'
const toast = useToast()
const countdown = ref<number>(15 * 60 * 1000)
const amendOrderInfoPopupRef = ref() // 修改信息弹窗
const hotelCancelPolicyPopupRef = ref() // 取消政策弹窗
const hotelCostBreakdownPopupRef = ref() // 费用明细弹窗
const showReason = ref(false)
const refundProgressPopupRef = ref() // 退款进度弹窗
const cancleOrderReasonPopupRef = ref() // 超时取消原因弹窗

// const emit = defineEmits(['refuseOrder'])
const reasonRef = ref()

const refundStatusTitle = {
  REFUNDFAILED: {
    title: '退款失败',
    icon: 'close-circle',
    color: '#F05656',
  },
  REFUNDING: {
    title: '退款中',
    icon: 'time',
    color: '#F05656',
  },
  REFUNDED: {
    title: '退款成功',
    icon: 'check-circle',
    color: '#5BB4E8',
  },
  UNREFUND: {
    title: '取消原因',
    icon: 'check-circle',
    color: '#5BB4E8',
  },
}

// 查看退款进度
const viewRefundProgress = () => {
  if (orderDetail.value?.refundStatus === 'UNREFUND' && orderDetail.value?.status === 'CANCEL') {
    cancleOrderReasonPopupRef.value?.showPopup()
  } else {
    refundProgressPopupRef.value?.showPopup()
  }
}

const goDetail = () => {
  navigateTo('/pages-sub/hotel/hotel-detail/index', { hotelId: orderDetail.value?.hotelId })
}
const handleCopy = (text: string) => {
  // 复制
  uni.setClipboardData({
    data: text, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}

const cancelOrder = () => {
  // 取消订单
  showReason.value = true
}
// 申请退款
const refundApply = () => {
  navigateTo('/pages/refund-request/index', { id: query.id })
}

const amendOrder = () => {
  // 修改订单
  amendOrderInfoPopupRef.value?.showPopup(travelersList.value)
}
const onFinish = () => {
  refuseOrder()
}
const onAgain = () => {
  // 再次预定
  navigateTo('/pages-sub/hotel/hotel-detail/index', { hotelId: orderDetail.value?.hotelId })
}

const toPay = () => {
  // 去支付
  ContinuePay({ orderId: query?.id }).then((res) => {
    uni.requestPayment({
      ...res.data,
      package: res.data?.dataPackage,
      success: (res) => {
        toast.show({
          msg: '支付成功',
          opened: () => {
            // uni.navigateBack()
            refuseOrder()
            // emit('refuseOrder')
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

const openCostBreakdown = () => {
  // 费用明细
  hotelCostBreakdownPopupRef.value?.showPopup()
}

// 倒计时转换
const countdownFun = (givenTime) => {
  console.log('givenTime', givenTime)

  // 使用dayjs解析给定的时间字符串
  const time = dayjs(givenTime)

  // 给这个时间加上15分钟
  const fifteenMinutesLater = time.add(15, 'minute')

  // 获取当前时间
  const now = dayjs()

  // 计算给定时间点十五分钟后的时间与当前时间的差值，单位为毫秒
  const millisecondsDifference = fifteenMinutesLater.diff(now, 'millisecond')
  console.log('millisecondsDifference', millisecondsDifference)

  countdown.value = millisecondsDifference
}

const openCancel = () => {
  // 打开取消政策
  hotelCancelPolicyPopupRef.value?.showPopup()
}

const handleCancelSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: query?.id,
  }).then((res) => {
    if (res.code === 200) {
      toast.show('取消成功')
      // emit('refuseOrder')
      getDetail(query.id)
    } else {
      toast.show(res.msg)
    }

    showReason.value = false
  })
}

const submitCancelReason = () => {
  console.log('reasonRef.value', reasonRef.value)

  reasonRef.value?.handleSubmit()
}
import { openLocation } from '@/utils'

const goLocation = () => {
  openLocation(orderDetail.value?.lng * 1, orderDetail.value?.lat * 1, orderDetail.value?.hotelName)
}

const handleCall = () => {
  // 联系酒店
  const phoneNumber = orderDetail.value?.phone || ''
  if (!phoneNumber)
    return uni.showToast({
      icon: 'none',
      title: '暂无电话',
    })
  uni.makePhoneCall({
    phoneNumber,
  })
}
const orderDetail = ref<any>({})
const travelersList = ref<any>([])
const contact = ref()
const getDetail = (orderId) => {
  GetOrderInfo({ orderId }).then((res) => {
    orderDetail.value = res.data.hotelOrderInfoOrderDetail || {}
    // console.log('orderDetail', orderDetail.value)
    travelersList.value = res.data.travelersList
    contact.value = res.data.contact
    if (res.data.hotelOrderInfoOrderDetail?.status === 'PAYING') {
      countdownFun(res.data.hotelOrderInfoOrderDetail?.createTime)
    }
  })
}
const query = defineProps<{
  id?: string
}>()

const refuseOrder = () => {
  getDetail(query.id)
}

onShow(() => {
  getDetail(query.id)
})
</script>

<style lang="scss" scoped>
.customBg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/orderDetailsBg.png')
    0 0 no-repeat;
  background-size: 100% 100%;
}
.roundedCustom {
  border-radius: 20rpx 20rpx 0rpx 0rpx;
}
.bt-custom {
  border-bottom: 1rpx solid #f0f0f0;
}
.borderTop {
  border-top: 1rpx solid #f0f0f0;
}

:deep(.steps) {
  .wd-step__title {
    font-size: 30rpx !important;
    font-weight: 600 !important;
    color: #333333 !important;
  }
  .wd-step__icon {
    width: 20rpx !important;
    height: 20rpx !important;
    background: #5bb4e8 !important;
  }
  .wd-step__line {
    width: 20rpx !important;
    margin-left: -8rpx !important;
    background: rgba(91, 180, 232, 0.1) !important;
  }
}
:deep(.is-info) {
  .wd-button__text {
    font-size: 24rpx !important;
    font-weight: 600 !important;
    color: #333333 !important;
  }
}

:deep(.steps-cancel) {
  .wd-step__title {
    font-size: 26rpx !important;
    font-weight: 600 !important;
    color: #333333 !important;
  }
  .wd-step__description {
    font-size: 22rpx !important;
    font-weight: 600 !important;
    color: #333333 !important;
  }
}
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  &::after {
    position: absolute;
    top: 20%;
    right: 0;
    width: 2rpx;
    height: 60%;
    content: '';
    background: #707070;
  }
}
</style>
