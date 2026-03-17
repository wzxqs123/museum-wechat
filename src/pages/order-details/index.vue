<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '订单详情',
    'mp-weixin': {
      usingComponents: {
        materialPlugin: 'plugin://materialPlugin/cell',
      },
    },
  },
}
</route>

<template>
  <view class="p-[32rpx] box-border customBg">
    <view class="flex justify-between items-center">
      <text class="font-bold text-[44rpx] text-[#FFFFFF]">
        {{
          orderTypeStr === 'LECTURER'
            ? lecturerOrderEum[orderInfoObj?.status]?.title
            : botOrderEum[orderInfoObj?.status]?.title
        }}
      </text>
      <view
        v-if="
          !!refundStatusTitle[orderInfoObj?.refundStatus] &&
          (orderInfoObj?.refundStatus === 'UNREFUND' ? orderInfoObj?.status === 'CANCEL' : true)
        "
        @click="viewRefundProgress"
        class="bg-[#fff] px=[20rpx] py-[12rpx] rounded-[44rpx] flex items-center"
      >
        <wd-icon
          :name="refundStatusTitle[orderInfoObj?.refundStatus].icon"
          size="26rpx"
          :color="refundStatusTitle[orderInfoObj?.refundStatus].color"
        ></wd-icon>
        <text
          class="text-[24rpx] ml-[8rpx]"
          :style="{ color: refundStatusTitle[orderInfoObj?.refundStatus].color }"
        >
          {{ refundStatusTitle[orderInfoObj?.refundStatus].title }}
        </text>
        <wd-icon
          name="arrow-right"
          size="26rpx"
          :color="refundStatusTitle[orderInfoObj?.refundStatus].color"
        ></wd-icon>
      </view>
    </view>

    <view class="text-[24rpx] text-[#FFFFFF] leading-[34rpx] mt-[6rpx] mb-[32rpx]">
      {{
        orderTypeStr === 'LECTURER'
          ? lecturerOrderEum[orderInfoObj?.status]?.dis
          : botOrderEum[orderInfoObj?.status]?.dis
      }}
    </view>

    <view
      class="bg-[#ffffff] rounded-[20rpx] px-[32rpx] py-[26rpx] w-full box-border flex justify-between items-center mb-[24rpx]"
      v-if="orderInfoObj?.status === 'PAYING'"
    >
      <view class="text-[26rpx] font-bold">
        <view class="leading-[44rpx]">待支付￥{{ orderInfoObj?.totalPrice }}</view>
        <view class="leading-[44rpx]">
          剩余
          <wd-count-down @finish="onFinish" custom-class="time-count-down" :time="countDownTime" />
        </view>
      </view>
      <wd-button
        custom-class="!m-0  !min-w-[112rpx] !bg-gradient-to-br from-[#5FFBF1] to-[#86A8E7] !font-bold"
        size="small"
        @click="handlePay"
      >
        去支付
      </wd-button>
    </view>

    <!-- 是否已认证 -->
    <certified-or-not
      :productName="orderInfoObj?.productName"
      v-if="orderInfoObj?.reservationType === 'ENTRUST'"
    ></certified-or-not>

    <view class="bg-white rounded-[20rpx] p-[32rpx] h-[383rpx] w-full box-border">
      <view class="flex items-center">
        <image :src="orderInfoObj?.picture" mode="scaleToFill" class="w-[172rpx] h-[172rpx]" />

        <view class="flex-1 flex justify-between ml-[20rpx]">
          <view>
            <view class="font-size-[26rpx] text-[#333333] font-bold">
              {{ orderInfoObj?.name ?? '-' }}
            </view>
            <view class="font-size-[22rpx] text-[#333333] font-bold my-[15rpx]">
              {{ orderInfoObj?.scenicName ?? '-' }}
            </view>
            <view class="font-size-[22rpx] text-[#333333] font-bold">
              {{ orderInfoObj?.scenicAddress ?? '-' }}
            </view>
          </view>
          <view class="text-right">
            <view class="font-size-[36rpx] text-[#333333] font-bold">
              ￥{{ orderInfoObj?.unitPrice ?? '-' }}
            </view>
            <view class="font-size-[22rpx] text-[#666666] font-bold">
              ×{{ orderInfoObj?.buyQuantity ?? '-' }}
            </view>
          </view>
        </view>
      </view>
      <view class="font-size-[20rpx] text-[#999999] line-height-[100rpx]">
        {{ orderInfoObj?.orderInfoValues ?? '-' }}
      </view>
      <view class="flex justify-between items-center h-[50rpx]">
        <text class="font-size-[26rpx] text-[#999999] font-bold">订单总价：</text>
        <text class="font-size-[36rpx] text-[#333333] font-bold">
          ￥{{ orderInfoObj?.totalPrice }}
        </text>
      </view>
    </view>

    <view
      class="bg-white rounded-[20rpx] p-[32rpx] w-full box-border mt-[20rpx] pos-relative"
      v-if="orderInfoObj?.status === 'DOING' && orderTypeStr === 'LECTURER'"
    >
      <text class="font-size-[32rpx] text-[#333333] font-800">讲解老师</text>
      <view
        class="box-border rounded-[20rpx] bg-[#5BB4E8] bg-opacity-10 p-[32rpx] mt-[32rpx] h-[144rpx] pos-relative"
      >
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/teacher.png"
          mode="scaleToFill"
          class="w-[43rpx] h-[56rpx] pos-absolute top-[-40rpx] right-[20rpx]"
        />
        <text class="font-size-[26rpx] text-[#666666] font-bold line-height-[44rpx]">
          讲解老师将于出发前1-3日安排确认，并以系统消 息和企微通知您，请留意行程信息更新
        </text>
      </view>

      <view
        class="px-[24rpx] py-[20rpx] mt-[24rpx] bg-[#F7F7F7] rounded-[20rpx] flex items-center"
        @click="toContactUs"
      >
        <view class="w-[154rpx] h-[154rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/wGroup.png"
            class="w-[154rpx] h-[154rpx]"
            mode="aspectFill"
          />
        </view>

        <view class="ml-[24rpx]">
          <text class="text-[30rpx] font-bold text-[#333333] inline-block">
            {{
              `${dayjs(orderInfoObj?.travelDate).format('MM-DD')} ${orderInfoObj?.orderInfoValues.split('/')[2]}${orderInfoObj?.scenicName}讲解出行群`
            }}
          </text>
          <text class="text-[20rpx] h-[30rpx] lh-[32rpx] text-[#999999] inline-block mt-[14rpx]">
            [10条]三毛仔：欢迎各位入群~
          </text>
        </view>
      </view>

      <view class="my-20rpx">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/broadcast.png"
          mode="scaleToFill"
          class="w-[28rpx] h-[24rpx]"
        />
        <text class="font-size-[22rpx] text-[#999999] font-700 ml-[5rpx]">
          请务必进群，获得最新出行信息及目的地旅行攻略
        </text>
      </view>

      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hand.png"
        mode="scaleToFill"
        class="w-[116rpx] h-[128rpx] pos-absolute bottom-[50rpx] right-[-10rpx]"
      />
    </view>

    <view class="bg-white rounded-[20rpx] p-[32rpx] w-full box-border mt-[24rpx]">
      <view class="flex justify-between items-center">
        <text class="font-size-[32rpx] text-[#333333] font-800">行程信息</text>
        <view @click="openRulesPopup">
          <text class="font-size-[26rpx] text-[#576B95]">取消订单政策</text>
          <wd-icon name="arrow-right" size="14px" color="#576B95"></wd-icon>
        </view>
      </view>
      <view class="mt-[20rpx] wd-box">
        <wd-cell title="讲解类型" :value="orderTypeStr === 'BOT' ? '手机讲解' : '人工讲解'" />
        <wd-cell title="联系人" :value="contactInfo?.fullName ?? '-'" />
        <wd-cell title="电话号码" :value="contactInfo?.phone ?? '-'" />

        <view v-for="(item, index) in travelersListInfo" :key="index">
          <wd-cell :title="`出行人${index + 1}`" :value="item.fullName" border />
          <wd-cell title="电话号码" :value="item.phone" />
          <wd-cell title="身份证号码" :value="item.certificateNumber" />
        </view>

        <wd-cell title="出行日期" :value="orderInfoObj?.travelDate ?? '-'" border />
        <wd-cell
          title="预订方式"
          :value="orderInfoObj?.reservationType === 'SELF' ? '自行预定' : '门票代订'"
        />
        <wd-cell title="订单编号" :value="orderInfoObj?.orderCode ?? '-'" />
        <wd-cell title="下单时间" title-width="100px" :value="orderInfoObj?.createTime ?? '-'" />
        <wd-cell title="支付时间" title-width="100px" :value="orderInfoObj?.payTime ?? '-'" />
      </view>
    </view>

    <ProductDescription></ProductDescription>
  </view>

  <view
    class="w-full bg-white px-[20rpx] py-[28rpx] box-border flex justify-end pos-sticky bottom-0 left-0 right-0 z-[3] pb-[50rpx]"
  >
    <!-- <wd-button
            size="small"
            @click="lookRefund"
            custom-class="!bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8]"
            v-if="
              props.orderItem?.status == 'DOING' && props.orderItem?.refundStatus == 'REFUNDING'
            "
          >
            查看退款进度
          </wd-button> -->
    <wd-button
      disabled
      custom-class="grow !bg-[#5BB4E8]  !color-[#FFFFFF] !mx-1 flex-1"
      v-if="orderInfoObj?.status == 'DOING' && orderInfoObj?.refundStatus == 'REFUNDING'"
    >
      退款中
    </wd-button>
    <wd-button
      disabled
      custom-class="grow !bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] !mx-1 flex-1"
      v-else-if="orderInfoObj?.status == 'DOING' && orderInfoObj?.refundStatus == 'REFUNDFAILED'"
    >
      退款失败
    </wd-button>

    <wd-button
      @click="handleRefund"
      custom-class="grow !bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8] !mx-1 flex-1"
      v-else-if="orderInfoObj?.status == 'DOING' && orderInfoObj?.refundStatus == 'UNREFUND'"
    >
      申请退款
    </wd-button>

    <wd-button
      @click="cancelOrder"
      custom-class="grow !bg-[rgba(91,180,232,0.1)]  !color-[#5BB4E8] !mx-1  !min-w-[160rpx] !h-[72rpx]"
      v-if="orderInfoObj?.status == 'PAYING'"
    >
      取消订单
    </wd-button>

    <wd-button
      @click="handlePay"
      custom-class="grow !mx-1  !min-w-[160rpx] !h-[72rpx]"
      v-if="orderInfoObj?.status == 'PAYING'"
    >
      立即支付
    </wd-button>

    <wd-button
      disabled
      custom-class="grow !bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8]  !mx-1  !min-w-[160rpx] !h-[72rpx]"
      v-if="orderInfoObj?.refundStatus == 'REFUNDFAILED'"
    >
      退款失败
    </wd-button>
    <wd-button
      disabled
      custom-class="grow !bg-[rgba(91,180,232,0.1)]   !color-[#5BB4E8]  !min-w-[160rpx] !h-[72rpx] !mx-1"
      v-if="orderInfoObj?.refundStatus == 'REFUNDED'"
    >
      已退款
    </wd-button>
    <wd-button @click="handleRebook" block custom-class="grow !mx-1  !min-w-[160rpx] !h-[72rpx]">
      再次预约
    </wd-button>
    <wd-button
      v-if="
        (orderInfoObj?.status === 'FINISHED' || orderInfoObj?.status === 'DOING') &&
        orderInfoObj?.orderType === 'BOT'
      "
      custom-class="grow !mx-1  !min-w-[160rpx] !h-[72rpx]"
      @click="goToGuidePage"
    >
      <!--  -->
      前往讲解
    </wd-button>
  </view>

  <refund-modify-rules-popup ref="refundRulesPopupRef"></refund-modify-rules-popup>
  <refund-progress-popup
    ref="refundProgressPopupRef"
    :refundStatus="orderInfoObj?.refundStatus"
    :refundCause="orderInfoObj?.refundCause"
    :refundPrice="orderInfoObj?.refundPrice?.value"
    :refundStartTime="orderInfoObj?.refundStartTime"
    :refundEndTime="orderInfoObj?.refundEndTime"
  ></refund-progress-popup>

  <cancle-order-reason-popup
    ref="cancleOrderReasonPopupRef"
    :cancelCause="orderInfoObj?.cancelCause"
    :cancelDesc="orderInfoObj?.cancelDesc"
  ></cancle-order-reason-popup>

  <!-- 取消订单弹窗 -->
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
import { currRoute } from '@/utils/index'
import { GetOrderInfo, OrderCancel, GetProductBySkuId } from '@/service/order/order'
import { SimpleTraveler, TravelOrderBotDetail } from '@/service/order/order.d'
import ProductDescription from '@/components/product_description/index.vue'
import { navigateTo } from '@/utils/navigateTo'
import { useUserStore } from '@/store'
import Reason from '@/components/reason/index.vue'
import dayjs from 'dayjs'
const toast = useToast()
const emit = defineEmits(['refuseOrder'])
const refundRulesPopupRef = ref() // 取消订单政策弹窗
const refundProgressPopupRef = ref() // 退款进度弹窗
const cancleOrderReasonPopupRef = ref() // 取消订单原因弹窗
const orderId = ref<string>() // 订单id
const orderInfoObj = ref<TravelOrderBotDetail>() // 订单信息
const contactInfo = ref<SimpleTraveler>() // 联系人信息
const travelersListInfo = ref<SimpleTraveler[]>([]) // 出行人信息

const countDownTime = ref<number>(0) // 倒计时时间
const errorState = ref(['REFUNDFAILE', 'REFUNDING', 'REFUNDED', 'CANCEL']) // 订单异常状态
const orderTypeStr = ref<string>('') // 订单类型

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

const errTagList = ref({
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
  CANCEL: {
    title: '取消成功',
    icon: 'check-circle',
    color: '#5BB4E8',
  },
})

const lecturerOrderEum = ref({
  PAYING: {
    title: '待支付',
    dis: '',
  },
  CANCEL: {
    title: '已取消',
    dis: '订单金额已退款至您的支付账户',
  },
  DOING: {
    title: '待出行',
    dis: '订单等待出行',
  },
  FINISHED: {
    title: '已完成',
    dis: '订单已完成',
  },
})

const botOrderEum = ref({
  PAYING: {
    title: '待支付',
    dis: '',
  },
  CANCEL: {
    title: '已取消',
    dis: '订单金额已退款至您的支付账户',
  },
  DOING: {
    title: '已购买',
    dis: '已购买',
  },
  FINISHED: {
    title: '已确认',
    dis: '已购买手机讲解，可永久享受权益',
  },
})

const orderStatus = ref<string>() // 订单状态
const originalOrderStatus = ref<string>() // 原始订单状态
const showReason = ref(false)
const reasonRef = ref()

// 打开取消订单政策弹窗
const openRulesPopup = () => {
  refundRulesPopupRef.value?.showPopup()
}
// 加入群聊
const toContactUs = () => {
  uni.navigateTo({
    url: '/pages-sub/contact-us/index',
  })
}

// 订单详情
const getDetail = (orderId: string) => {
  GetOrderInfo({ orderId }).then((res) => {
    const { contact, travelersList, orderType, lecturerOrderDetail, botOrderDetail } = res.data
    if (orderType === 'BOT') {
      // 智能讲解订单详情
      orderInfoObj.value = botOrderDetail
      if (botOrderDetail.status === 'PAYING') {
        calcStartTime(botOrderDetail.createTime)
      }
    } else if (orderType === 'LECTURER') {
      orderInfoObj.value = lecturerOrderDetail
      if (lecturerOrderDetail.status === 'PAYING') {
        calcStartTime(lecturerOrderDetail.createTime)
      }
    }
    orderTypeStr.value = orderType
    contactInfo.value = contact
    travelersListInfo.value = travelersList
    originalOrderStatus.value = orderInfoObj.value?.orderStatus

    const status = errorState.value.includes(orderInfoObj.value.refundStatus)
      ? orderInfoObj.value.refundStatus
      : orderInfoObj.value.orderStatus
    orderStatus.value = status
  })
}

// 查看退款进度
const viewRefundProgress = () => {
  if (orderInfoObj.value?.refundStatus === 'UNREFUND' && orderInfoObj.value?.status === 'CANCEL') {
    cancleOrderReasonPopupRef.value?.showPopup()
  } else {
    refundProgressPopupRef.value?.showPopup()
  }
}

const handlePay = () => {
  // 支付
  navigateTo('/pages-sub/pay/index', {
    webUrl: `https://drawing-map.hitrips.cn/#/pages/pay/index?token=${useUserStore()?.userInfo?.token}&orderId=${orderInfoObj.value?.id}`,
  })
}

const handleRebook = () => {
  // 再次预约
  GetProductBySkuId({ skuId: orderInfoObj.value?.skuId }).then((res) => {
    console.log('得到id在带过去详情', res.data?.productInfo?.id)
    navigateTo('/pages/destined/index', {
      productId: res.data?.productInfo?.id,
      categoryId: res.data?.productInfo?.categoryId,
      categoryCode: res.data?.productInfo?.categoryCode,
    })
  })
}

const handleRefund = () => {
  // 申请退款
  navigateTo('/pages/refund-request/index', { id: orderId.value })
}

const goToGuidePage = () => {
  // 前往讲解
  navigateTo('/pages-sub/drawing-map/index', {
    webUrl: `https://drawing-map.hitrips.cn/#/?token=${useUserStore()?.userInfo?.token}&skuId=${orderInfoObj.value?.skuId}`,
  })
}

// 计算倒计时开始时间
const calcStartTime = (time) => {
  // 检查日期字符串格式是否符合 iOS 支持的格式，如果不符合，则进行格式调整
  const formattedDateTimeStr = time.match(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    ? time.replace(' ', 'T')
    : time.replace(/-/g, '/')

  const currentTime = Date.now() // 获取当前时间的时间戳
  const targetDate = new Date(formattedDateTimeStr).getTime() // 获取目标时间的时间戳
  const fifteenMinutesInMs = 15 * 60 * 1000

  // 计算时间差
  const timeDifference = currentTime - targetDate

  // 如果时间差小于15分钟，则计算倒计时开始时间
  countDownTime.value =
    timeDifference < fifteenMinutesInMs ? Math.max(fifteenMinutesInMs - timeDifference, 0) : 0

  console.log('倒计时开始', countDownTime.value)
}

const handleSubmit = (value) => {
  // console.log(value)
  OrderCancel({
    ...value,
    orderId: orderInfoObj.value?.id,
  }).then((res) => {
    if (res.code === 200) {
      toast.show('取消成功')
      // emit('refuseOrder')
      onFinish()
    } else {
      toast.show(res.msg)
    }

    showReason.value = false
  })
}
const submitReason = () => {
  reasonRef.value?.handleSubmit()
}

// 取消订单
const cancelOrder = () => {
  showReason.value = true
}

onLoad(() => {
  const { query: { id } = {} } = currRoute()
  orderId.value = id
  if (id) {
    getDetail(id)
  }
})
const onFinish = () => {
  getDetail(orderId.value)
}
</script>

<style lang="scss" scoped>
::v-deep(.wd-box) {
  .wd-cell__title {
    font-size: 26rpx;
    font-weight: 700;
    color: #999999;
  }
  .wd-cell__value {
    font-size: 26rpx;
    font-weight: 700;
    color: #333333;
  }
}
.customBg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/orderDetailsBg.png')
    0 0 no-repeat;
  background-size: 100% 332rpx;
}
:deep(.time-count-down) {
  display: inline-block !important;
  font-size: 26rpx !important;
  color: #ff7f36 !important;
}

:deep(.btCustom) {
  .wd-button {
    flex: 1 !important;
  }
}
</style>
