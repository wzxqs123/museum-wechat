<!-- 订单详情-景点门票 -->
<route lang="json5" type="page">
{
  // layout: 'default',
  style: {
    navigationBarTitleText: '我的订单',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#F8F8FA]">
    <fly-navbar
      title="订单详情"
      returnButColorClass="text-[#000]"
      textColor="#000"
      :immersiveTop="scrollTop"
      :scrollTopHandleNum="10"
    />

    <scroll-view :scroll-y="true" enable-flex class="w-full h-[100vh]" @scroll="handleScroll">
      <view
        :style="{
          paddingTop: `${safeAreaInsets?.top + 44}px`,
        }"
        class="relative z-2 box-border h-full"
      >
        <view
          :style="{ paddingTop: safeAreaInsets.top + 'px' }"
          class="box-border h-[356rpx] head-bg"
        ></view>

        <view class="relative pt-[24rpx] px-[50rpx] mb-[40rpx]" @tap="viewRefundProgress">
          <view class="mb-[10rpx] font-bold text-[40rpx] text-[#2F2F2F] lh-[56rpx]">
            <text v-if="orderDetail?.status == 'PAYING'">待付款</text>
            <text v-if="orderDetail?.status == 'CANCEL'">已取消</text>
            <text v-if="orderDetail?.status == 'FINISHED'">订单已使用</text>
            <template v-if="orderDetail?.status == 'DOING' || orderDetail?.status == 'CONFIRMING'">
              <text v-if="orderDetail?.refundStatus == 'APPLYING'">退款中</text>
              <text v-if="orderDetail?.refundStatus == 'APPLY_SUCCESS'">同意退款</text>
              <text v-if="orderDetail?.refundStatus == 'APPLY_FAIL'">拒绝退款</text>
              <text
                v-if="orderDetail?.status == 'DOING' && orderDetail?.refundStatus == 'UNREFUND'"
              >
                待出行
              </text>
              <text
                v-if="
                  orderDetail?.status == 'CONFIRMING' && orderDetail?.refundStatus == 'UNREFUND'
                "
              >
                确认中
              </text>
            </template>
          </view>
          <view class="w-[600rpx] text-[30rpx] lh-[42rpx]">
            <text v-if="orderDetail?.status == 'CANCEL'" class="text-[#767675]">
              <text v-if="orderDetail?.cancelCause || orderDetail?.refundDesc">
                {{ orderDetail?.cancelCause || orderDetail?.refundDesc }}
              </text>
            </text>
            <view v-else-if="orderDetail?.status == 'PAYING'" class="flex text-[#2F2F2F]">
              <text>剩余付款时间</text>
              <wd-count-down @finish="onFinish" :time="countdown" format="mm:ss"></wd-count-down>
              <text>，超时订单自动取消</text>
            </view>
            <text v-else class="text-[#2F2F2F]">{{ `总金额￥${orderDetail?.totalPrice}` }}</text>
          </view>
          <view
            v-if="
              !!refundStatusTitle[orderDetail?.refundStatus] &&
              (orderDetail?.refundStatus === 'UNREFUND' ? orderDetail?.status === 'CANCEL' : true)
            "
            class="absolute right-[50rpx] w-[20rpx] h-[20rpx]"
            :class="
              orderDetail?.cancelCause || orderDetail?.refundDesc ? 'top-[66rpx]' : 'top-[20rpx]'
            "
          >
            <wd-icon name="arrow-right" size="22rpx" color="#2F2F2F"></wd-icon>
          </view>
        </view>

        <view class="pt-[30rpx] px-[30rpx] main-con">
          <!-- 入园信息 -->
          <view
            v-if="
              orderDetail?.status == 'DOING' ||
              orderDetail?.status == 'FINISHED' ||
              orderDetail?.status == 'CONFIRMING'
            "
            class="overflow-hidden box-border w-full min-h-[200rpx] p-[1px] mb-[24rpx] rounded-[24rpx] scrip-bg"
          >
            <view
              class="relative overflow-hidden box-border flex flex-col w-full min-h-[196rpx] rounded-[24rpx] scrip-con"
            >
              <view class="w-full h-[20rpx] mb-[34rpx] bg-[#d8fafd]"></view>
              <view
                class="absolute top-0 right-0 left-0 m-[auto] w-[371rpx] h-[54rpx] bg-[#d8fafd] text-[30rpx] lh-[54rpx] text-[#006790] text-center rounded-b-[36rpx]"
              >
                入园凭证
              </view>
              <template v-if="swiperList?.length > 0 && orderDetail?.status !== 'CONFIRMING'">
                <view
                  v-if="orderDetail?.status == 'FINISHED'"
                  class="absolute z-10 top-[16rpx] right-[16rpx] w-[200rpx] h-[200rpx]"
                >
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/code-used-already.png"
                    mode="aspectFit"
                    class="w-full h-full"
                  />
                </view>
                <view class="flex flex-col items-center justify-center pb-[30rpx] mt-[40rpx]">
                  <view class="relative w-[420rpx] h-[420rpx] rounded-[16rpx]">
                    <view
                      v-if="orderDetail?.status == 'FINISHED'"
                      class="absolute top-0 right-0 bottom-0 left-0 m-[auto] z-2 flex justify-center items-center bg-[rgba(0,0,0,0.6)] text-[#fff] text-[30rpx] font-bold lh-[42rpx] rounded-[16rpx]"
                    >
                      已使用
                    </view>
                    <wd-swiper
                      :list="swiperList"
                      v-model:current="current"
                      value-key="img"
                      height="420rpx"
                      :autoplay="false"
                      :indicator="false"
                      :loop="false"
                    ></wd-swiper>
                    <template v-if="swiperList?.length > 1">
                      <view
                        class="absolute top-0 bottom-0 left-[-105rpx] m-[auto] flex justify-center items-center w-[66rpx] h-[66rpx] bg-[#fff] rounded-full"
                        :class="current === 0 ? 'prev-but-grey' : 'prev-but-blue'"
                        @tap="onPrev"
                      >
                        <wd-icon
                          name="arrow-left"
                          size="50rpx"
                          :color="current === 0 ? '#999A9F' : '#00D7E5'"
                        ></wd-icon>
                      </view>
                      <view
                        class="absolute top-0 bottom-0 right-[-105rpx] m-[auto] flex justify-center items-center w-[66rpx] h-[66rpx] bg-[#fff] rounded-full"
                        :class="
                          current === swiperList.length - 1 ? 'prev-but-grey' : 'prev-but-blue'
                        "
                        @tap="onNext"
                      >
                        <wd-icon
                          name="arrow-right"
                          size="50rpx"
                          :color="current === swiperList.length - 1 ? '#999A9F' : '#00D7E5'"
                        ></wd-icon>
                      </view>
                    </template>
                  </view>
                  <view class="flex items-center text-[28rpx] mt-[24rpx] lh-[40rpx]">
                    <text
                      :class="
                        orderDetail?.status == 'FINISHED' ? 'text-[#C7C7C7]' : 'text-[#2F2F2F]'
                      "
                    >
                      辅助码：{{ `${swiperList[current].no}` }}
                    </text>
                    <text
                      class="ml-[28rpx]"
                      :class="
                        orderDetail?.status == 'FINISHED' ? 'text-[#C7C7C7]' : 'text-[#FF5D15]'
                      "
                      @click="handleCopy(`${swiperList[current].no}`)"
                    >
                      复制
                    </text>
                  </view>
                </view>
              </template>
              <view
                v-else
                class="flex-1 flex justify-center items-center text-[30rpx] font-bold text-[#2F2F2F] lh-[42rpx]"
              >
                {{ orderDetail?.status == 'CONFIRMING' ? '请耐心等候...' : `凭身份证即可入园` }}
              </view>
            </view>
          </view>
          <!-- 应付金额 -->
          <EntranceTicket :orderDetail="orderDetail"></EntranceTicket>

          <!-- 联系人 -->
          <UserInfo
            :contact="contactNew"
            :travelersLists="travelersLists"
            :orderDetail="orderDetail"
          ></UserInfo>
          <!-- 订单信息 -->
          <OrderInfo :orderDetail="orderDetail"></OrderInfo>
        </view>

        <view
          :style="{ paddingBottom: `calc(${safeAreaInsets.bottom + 'px'} + 20rpx)` }"
          class="w-screen bg-white px-[30rpx] pt-[20rpx] box-border flex justify-between items-center pos-sticky bottom-0 left-0 z-[3] footer-con"
        >
          <!-- 取消订单 立即支付- [待支付] -->
          <wd-button
            v-if="orderDetail?.status == 'PAYING'"
            size="small"
            type="info"
            plain
            hairline
            custom-class="!mx-0 !w-[330rpx] !h-[88rpx] !lh-[88rpx] !text-[30rpx] !font-bold !text-[#767675]"
            @click="handleCancelOrder"
          >
            取消订单
          </wd-button>
          <wd-button
            v-if="orderDetail?.status == 'PAYING'"
            size="small"
            custom-class="!mx-0 !w-[330rpx] !h-[88rpx] !lh-[88rpx] !bg-[#FF5D15] !text-[30rpx] !font-bold"
            @click="handlePay"
          >
            立即支付
          </wd-button>

          <!-- 申请退款 - [确认中] [预定成功] -->
          <!-- <wd-button
            v-if="orderDetail?.status == 'DOING' && orderDetail?.refundStatus == 'UNREFUND'"
            size="small"
            type="info"
            plain
            hairline
            custom-class="!mx-0 !w-[330rpx] !h-[88rpx] !lh-[88rpx] !text-[30rpx] !font-bold !text-[#767675]"
            @click="handleRefund"
          >
            申请退款
          </wd-button> -->

          <!-- 再次预定 -[取消中] [已取消] [已使用] -->
          <view
            v-if="orderDetail?.status !== 'PAYING'"
            class="flex justify-between items-center w-full"
          >
            <view
              v-if="
                (orderDetail?.status == 'DOING' || orderDetail?.status == 'CONFIRMING') &&
                orderDetail?.refundStatus == 'UNREFUND'
              "
              class="text-[#999A9F] text-[24rpx] lh-[40rpx]"
            >
              如需取消订单请联系客服
            </view>
            <view
              :class="
                (orderDetail?.status == 'DOING' || orderDetail?.status == 'CONFIRMING') &&
                orderDetail?.refundStatus == 'UNREFUND'
                  ? 'w-[330rpx]'
                  : 'w-full'
              "
            >
              <wd-button
                size="small"
                custom-class="!mx-0 !w-full !h-[88rpx] !lh-[88rpx] !bg-[#FF5D15] !text-[30rpx] !font-bold"
                @click="handleRebook"
              >
                再次预订
              </wd-button>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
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
import { GetOrderInfo, OrderCancel, GetProductBySkuId, ContinuePay } from '@/service/order/order'
import { ScenicTicketDetailDTO } from '@/service/order/order.d'
import { useToast } from 'wot-design-uni'
import { navigateTo } from '@/utils/navigateTo'
import RefundProgressPopup from '@/components/refund-progress-popup/refund-progress-popup.vue'
import CancleOrderReasonPopup from '@/components/cancle-order-reason-popup/cancle-order-reason-popup.vue'
import EntranceTicket from './components/entrance-ticket/index.vue'
import UserInfo from './components/user-info/index.vue'
import OrderInfo from './components/order-info/index.vue'

const query = defineProps<{
  id: string
}>()
const scrollTop = ref(0)
const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域
const countdown = ref<number>(15 * 60 * 1000)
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

const toast = useToast()
const emit = defineEmits(['refuseOrder'])
const reasonRef = ref()
const showReason = ref(false) // 取消订单弹窗
const time = ref<number>(30 * 60 * 60 * 1000) // 倒计时时间
const status = ref<number>(2) // 订单状态
const current = ref<number>(0) // 当前电子凭证索引
const refundProgressPopupRef = ref() // 退款进度弹窗
const cancleOrderReasonPopupRef = ref() // 超时取消原因弹窗
const swiperList = ref([])
const orderStatusDisList = ref({
  0: {
    title: '待支付',
    dis: '剩余支付时间',
  },
  1: {
    title: '确认中',
    dis: '订单正在确认中，请稍后查看',
  },
  2: {
    title: '退订中',
    dis: '订单金额正在退款至您的支付账户',
  },
  3: {
    title: '已使用',
    dis: '订单已使用',
  },
  4: {
    title: '预定成功',
    dis: '预定成功',
  },
})

const orderDetail = ref<Partial<ScenicTicketDetailDTO>>({}) // 订单信息
const travelersListNew = computed(() =>
  travelersLists.value.map((travel) => {
    return {
      name: travel.fullName,
      idCard: travel.travelerIdCard,
      phone: travel.phone,
      id: travel.certificateNumber,
      privateFlage: false,
    }
  }),
)

// 查看退款进度
const viewRefundProgress = () => {
  if (!refundStatusTitle[orderDetail.value?.refundStatus]) return
  if (orderDetail.value?.refundStatus === 'UNREFUND' && orderDetail.value?.status === 'CANCEL') {
    cancleOrderReasonPopupRef.value?.showPopup()
  } else if (orderDetail.value?.refundStatus !== 'UNREFUND') {
    refundProgressPopupRef.value?.showPopup()
  }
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

const handleCancelOrder = () => {
  // 取消订单
  showReason.value = true
}

const onFinish = () => {
  getDetail()
}
import dayjs from 'dayjs'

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

  countdown.value = millisecondsDifference > 0 ? millisecondsDifference : 0
}

const handlePay = () => {
  // 立即支付

  ContinuePay({ orderId: query.id }).then((res) => {
    uni.requestPayment({
      ...res.data,
      package: res.data?.dataPackage,
      success: (res) => {
        toast.show({
          msg: '支付成功',
          opened: () => {
            uni.navigateBack()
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

const handleRefund = () => {
  // 申请退款
  navigateTo('/pages/refund-request/index', { id: query.id })
}

const handleRebook = () => {
  GetProductBySkuId({ skuId: orderDetail.value?.skuId }).then((res) => {
    console.log('得到id在带过去详情', res.data?.productInfo?.id)
    navigateTo('/pages-sub/book-tickets/index', {
      categoryCode: orderDetail.value?.orderType,
      id: res.data?.productInfo?.id,
      categoryId: res.data?.productInfo?.categoryId,
      title: orderDetail.value?.name,
    })
  })
}

const handleCancelSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: query.id,
  }).then((res) => {
    if (res.code === 200) {
      toast.show('取消成功')
      getDetail()
      emit('refuseOrder')
    } else {
      toast.show(res.msg)
    }

    showReason.value = false
  })
}

const submitCancelReason = () => {
  reasonRef.value?.handleSubmit()
}
const travelersLists = ref([])

const contactNew = ref<any>([])
const getDetail = () => {
  GetOrderInfo({ orderId: query.id }).then((res) => {
    const { contact, travelersList, orderType, scenicTicketDetail } = res.data
    if (orderType === 'SCENIC_TICKET') {
      orderDetail.value = scenicTicketDetail
      swiperList.value = orderDetail.value.confirmItemList
      travelersLists.value = travelersList
      contactNew.value = contact
      if (orderDetail.value?.status === 'PAYING') {
        countdownFun(orderDetail.value?.createTime)
      }
    }
  })
}
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
}
const onPrev = () => {
  current.value -= 1
  if (current.value < 0) {
    current.value = 0
  }
}
const onNext = () => {
  current.value += 1
  if (current.value > swiperList.value.length - 1) {
    current.value = swiperList.value.length - 1
  }
}
onShow(() => {
  getDetail()
})
</script>

<style lang="scss" scoped>
.head-bg {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: -1;
  background: linear-gradient(180deg, #acf7ff 0%, #f8f8fa 100%);
}
.main-con {
  border: 2rpx solid #ffffff;
  border-radius: 30rpx 30rpx 0rpx 0rpx;
  box-shadow: 0rpx -4rpx 18rpx 0rpx rgba(0, 154, 164, 0.06);
  .scrip-bg {
    background: linear-gradient(
      237deg,
      rgba(130.19999831914902, 255, 21.000000648200512, 1),
      rgba(0, 215.0000023841858, 229.00000154972076, 1)
    );
    .scrip-con {
      background: linear-gradient(180deg, #e7feff 0%, #ffffff 43%);
    }
  }
  .prev-but-grey {
    box-shadow: 0rpx 6rpx 16rpx 0rpx rgba(187, 187, 187, 0.4);
  }
  .prev-but-blue {
    box-shadow: 0rpx 6rpx 16rpx 0rpx rgba(0, 215, 229, 0.4);
  }
}
:deep(.time-count-down) {
  display: inline-block !important;
  margin-left: 2px !important;
  font-size: 24rpx !important;
  color: #ffffff !important;
}
.borderCus {
  border: 2rpx solid #e5e5e5;
}

// :deep(.wd-button) {
//   flex: 1 !important;
// }
.footer-con {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}
</style>
