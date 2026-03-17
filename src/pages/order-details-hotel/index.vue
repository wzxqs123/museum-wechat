<!--
 * @Author: Czy
 * @Date: 2024-12-16 09:54:41
 * @FilePath: /museum-wechat/src/pages/order-details-hotel/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#F8F8FA] box-border">
    <fly-navbar
      title="订单详情"
      returnButColorClass="text-[#000]"
      textColor="#000"
      :immersiveTop="scrollTop"
      :scrollTopHandleNum="10"
    />

    <scroll-view
      :scroll-y="true"
      enable-flex
      class="w-full h-[100vh] box-border"
      @scroll="handleScroll"
    >
      <view
        :style="{
          paddingTop: `${safeAreaInsets?.top + 44}px`,
          paddingBottom: `calc(${safeAreaInsets.bottom + 'px'} + 128rpx)`,
        }"
        class="relative z-2 box-border min-h-full"
      >
        <view
          :style="{ paddingTop: safeAreaInsets.top + 'px' }"
          class="box-border h-[356rpx] head-bg"
        ></view>
        <!-- 待支付 -->

        <template v-if="orderDetail?.status == 'PAYING' && countDownTime">
          <view class="flex items-center ml-[50rpx] text-[#2F2F2F] text-[40rpx] font-500">
            请在
            <view class="mx-[22rpx]">
              <wd-count-down :time="countDownTime" @finish="onFinish">
                <template #default="{ current }">
                  <span class="custom-count-down">{{ current.minutes }}</span>
                  <span class="custom-count-down-colon">:</span>
                  <span class="custom-count-down">{{ current.seconds }}</span>
                </template>
              </wd-count-down>
            </view>

            完成支付
          </view>
          <view class="text-[#767675] ml-[50rpx] mb-[37rpx] mt-[18rpx]">
            重新预订可能涨价或者没房哦
          </view>
        </template>
        <template v-else>
          <view @tap="viewRefundProgress">
            <view
              class="flex items-center pb-[10rpx] mx-[50rpx] font-bold line-height-[56rpx] text-[40rpx]"
            >
              <text v-if="orderDetail?.status === Status.Doing">
                {{
                  orderDetail?.taskStatus === TaskStatus.Booking
                    ? OrderStatusName.BOOKING
                    : OrderStatusName.CHECK_IN
                }}
              </text>
              <text>
                {{ EOrderStatus[orderDetail?.status] }}
              </text>
            </view>
            <view
              v-if="
                orderDetail?.refundStatus !== RefundStatus.Unrefund ||
                orderDetail?.status === Status.Cancel
              "
              class="flex items-center justify-end px-[50rpx] mt-[-30rpx] text-[24rpx] text-[#2F2F2F] lh-[34rpx]"
            >
              <view v-if="orderDetail?.refundStatus !== RefundStatus.Unrefund" class="mr-[5rpx]">
                {{ RefundStatusName[orderDetail?.refundStatus] }}
              </view>
              <wd-icon name="arrow-right" size="24rpx" color="#2F2F2F"></wd-icon>
            </view>
            <view class="mb-[40rpx] text-[#767675] mx-[50rpx] line-height-[42rpx] text-[28rpx]">
              {{ resDescText }}
            </view>
          </view>
        </template>

        <view class="p-[30rpx] main-con">
          <view class="w-auto bg-[#fff] rounded-[24rpx]">
            <!-- <view class="bg-[#F3F4F8] flex h-[2rpx] mx-[30rpx] mt-[30rpx]"></view> -->
            <template>
              <view class="flex items-center justify-between p-[30rpx]">
                <view class="font-bold text-[32rpx] flex items-center">
                  在线付
                  <view class="text-[#FF4222] ml-[18rpx]">
                    ￥
                    <text class="font-bold line-height-[40rpx]">
                      {{ orderDetail?.totalPrice || '-' }}
                    </text>
                  </view>
                </view>

                <view class="text-[#006790] text-[24rpx] flex items-center" @click="show = true">
                  明细
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
                    mode="scaleToFill"
                    class="w-[12rpx] h-[18rpx] ml-[10rpx]"
                  />
                </view>
              </view>
            </template>
            <view class="flex justify-between items-center p-[30rpx]">
              <view class="text-[28rpx] flex items-center">
                <text class="mr-1">取消政策</text>
                <wd-tooltip
                  placement="top-start"
                  content="取消时间以当地酒店为主"
                  class="ml-[12rpx]"
                >
                  <wd-icon color="#C7C7C7" name="info-circle" size="28rpx"></wd-icon>
                </wd-tooltip>
              </view>
              <!-- 标记 -->
              <view>{{ cancelText }}</view>
            </view>
          </view>

          <!-- 酒店信息卡片 -->
          <view class="p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
            <view class="flex items-start" @click="goDetail">
              <image
                :src="orderDetail?.hotelImageUrl"
                mode="scaleToFill"
                class="w-[126rpx] h-[126rpx] rounded-[24rpx] shrink-0"
              />
              <view class="ml-[24rpx] flex flex-col flex-1 justify-start items-start">
                <view class="flex items-center box-border w-full justify-between">
                  <view class="text-[30rpx] ellipsis-2 font-bold flex-1 mr-[16rpx] lh-[42rpx]">
                    {{ orderDetail?.hotelName || '-' }}
                  </view>
                  <image
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
                    mode="scaleToFill"
                    class="w-[12rpx] h-[18rpx] shrink-0"
                  />
                </view>
                <view class="mt-[10rpx] text-[#767675] text-[24rpx] lh-[34rpx]">
                  {{ orderDetail?.address || '-' }}
                </view>
              </view>
            </view>
            <view class="flex items-center mt-[30rpx]">
              <view
                class="flex items-center justify-center text-[26rpx] flex-1"
                @click="callPhone(orderDetail?.phone)"
              >
                <image
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-phone.png"
                  mode="scaleToFill"
                  class="w-[25rpx] h-[25rpx] mr-[14rpx]"
                />
                <text>联系酒店</text>
              </view>
              <view class="bg-[#D8D8D8] h-[24rpx] w-[2rpx]"></view>
              <view
                class="flex items-center text-[26rpx] justify-center flex-1"
                @click="openMap(orderDetail?.lng, orderDetail?.lat, orderDetail?.hotelName)"
              >
                <image
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-location.png"
                  mode="scaleToFill"
                  class="w-[25rpx] h-[25rpx] mr-[14rpx]"
                />
                <text>地图导航</text>
              </view>
              <view class="bg-[#D8D8D8] h-[24rpx] w-[2rpx]"></view>
              <view class="flex items-center text-[26rpx] justify-center flex-1" @click="goDetail">
                <image
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-info.png"
                  mode="scaleToFill"
                  class="w-[25rpx] h-[25rpx] mr-[14rpx]"
                />
                <text>酒店详情</text>
              </view>
            </view>
          </view>

          <view class="p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
            <view class="flex flex-1">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-calendar.png"
                mode="scaleToFill"
                class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
              />
              <view class="flex flex-1 items-center justify-between">
                <view class="flex flex-col justify-center items-start font-bold">
                  <view class="text-[24rpx] mb-1">入住</view>
                  <view class="text-[32rpx]">
                    {{ dayjs(orderDetail?.arrivalDate).format('MM月DD日') ?? '-' }}
                  </view>
                </view>
                <view class="flex items-center box-border">
                  <view class="dashed-line"></view>
                  <view class="dashed-box">
                    共{{
                      dayjs(orderDetail?.departureDate).diff(
                        dayjs(orderDetail?.arrivalDate),
                        'day',
                      )
                    }}晚
                  </view>
                  <view class="dashed-line"></view>
                </view>

                <view class="flex flex-col justify-center items-start font-bold">
                  <view class="text-[24rpx] mb-1">离店</view>
                  <view class="text-[32rpx]">
                    {{ dayjs(orderDetail?.departureDate).format('MM月DD日') ?? '-' }}
                  </view>
                </view>
              </view>
            </view>

            <view class="flex flex-1 mt-[70rpx]">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-buliding.png"
                mode="scaleToFill"
                class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
              />
              <view class="flex flex-1 flex-col">
                <text class="font-bold text-[30rpx]">
                  <!--   床型 面积-->
                  {{ orderDetail?.roomName || '-' }} {{ orderDetail?.numberOfRooms || '0' }}间
                </text>
                <view
                  class="bg-[#F8F8FA] rounded-[12rpx] mt-[18rpx] px-[30rpx] py-[20rpx]"
                  v-if="orderDetail?.bedType || orderDetail?.roomArea"
                >
                  {{ orderDetail?.bedType || '' }} {{ orderDetail?.roomArea || '' }}
                </view>
              </view>
            </view>
            <view class="flex flex-1 mt-[70rpx]">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-user.png"
                mode="scaleToFill"
                class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
              />
              <view class="flex flex-1 flex-col">
                <text class="font-bold text-[30rpx]">住宿信息</text>
                <!-- <view class="bg-[#F8F8FA] rounded-[12rpx] mt-[22rpx] px-[30rpx] py-[20rpx]">
                  <view class="flex items-center text-[28rpx]">
                    <text class="text-[#767675] w-[90rpx]">姓名</text>
                    <text class="ml-[20rpx]">{{ contact?.fullName }}</text>
                  </view>

                  <view class="flex items-center text-[28rpx]">
                    <text class="text-[#767675] w-[90rpx]">手机</text>
                    <text class="ml-[20rpx]">{{ contact?.phone }}</text>
                  </view>
                </view> -->

                <view
                  class="bg-[#F8F8FA] rounded-[12rpx] mt-[22rpx] px-[30rpx] py-[20rpx]"
                  v-for="(cohabitant, idx1) in travelersList"
                  :key="idx1"
                >
                  <view class="flex items-center text-[28rpx]">
                    <text class="text-[#767675] w-[90rpx]">姓名</text>
                    <text class="ml-[20rpx]">{{ cohabitant?.fullName }}</text>
                  </view>

                  <view class="flex items-center text-[28rpx] my-1">
                    <text class="text-[#767675] w-[90rpx]">手机号</text>
                    <text class="ml-[20rpx]">
                      {{ cohabitant?.phone }}
                    </text>
                  </view>
                </view>
              </view>
            </view>

            <view class="flex flex-1 mt-[70rpx]">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/reserve-icon.png"
                mode="scaleToFill"
                class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
              />
              <view class="flex flex-1 flex-col">
                <text class="font-bold text-[30rpx]">{{ hasBreakfastCount() }}</text>
                <view class="bg-[#F8F8FA] rounded-[12rpx] px-[30rpx] py-[20rpx]">
                  <view
                    v-for="(breakfast, idx1) in orderDetail?.nightlyRates"
                    :key="idx1"
                    class="flex items-center text-[28rpx] lh-[42rpx]"
                  >
                    <text class="text-[#767675]">
                      {{ dayjs(breakfast?.date).format('MM-DD') }}
                    </text>
                    <text class="ml-[50rpx]">
                      {{
                        breakfast?.breakfastCount ? `${breakfast?.breakfastCount}份早餐` : '无早餐'
                      }}
                    </text>
                  </view>
                </view>
              </view>
            </view>
          </view>

          <view class="p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
            <view class="text-[32rpx] font-bold">订单信息</view>

            <view class="flex items-center justify-between mt-[24rpx]">
              <text class="text-[#767675]">订单编号</text>
              <text class="!font-bold">
                {{ orderDetail?.id }}
                <text class="text-[#00D7E5] ml-2" @click="toCopy(orderDetail?.id)">复制</text>
              </text>
            </view>
            <view class="flex items-center justify-between mt-[24rpx]">
              <text class="text-[#767675]">下单时间</text>

              <text class="!font-bold">{{ orderDetail?.createTime }}</text>
            </view>
            <view class="flex items-center justify-between mt-[24rpx]" v-if="orderDetail?.payTime">
              <text class="text-[#767675]">支付时间</text>

              <text class="!font-bold">{{ orderDetail?.payTime || '-' }}</text>
            </view>
          </view>
        </view>

        <view
          :style="{ paddingBottom: `calc(${safeAreaInsets.bottom + 'px'} + 20rpx)` }"
          class="w-screen bg-white px-[30rpx] pt-[20rpx] box-border flex justify-end items-center pos-fixed bottom-0 left-0 z-[3] gap-x-[30rpx] footer-con"
        >
          <view
            class="!box-border !w-[50%] !h-[88rpx]"
            v-if="
              orderDetail?.status === Status.Paying ||
              ((orderDetail?.status === Status.Confirming || orderDetail?.status == Status.Doing) &&
                orderDetail?.refundStatus === RefundStatus.Unrefund)
            "
          >
            <wd-button
              @click="cancelOrder"
              size="small"
              :hairline="false"
              type="info"
              plain
              block
              custom-class="!h-[88rpx] "
            >
              取消预订
            </wd-button>
          </view>

          <view class="!box-border !w-[50%] !h-[88rpx]" v-if="orderDetail?.status == 'PAYING'">
            <wd-button
              @click="amendOrder"
              size="small"
              :hairline="false"
              type="info"
              plain
              block
              custom-class="!h-[88rpx] "
            >
              修改订单
            </wd-button>
          </view>

          <!-- <view
            class="!box-border !w-[202rpx] !h-[88rpx] mr-[18rpx]"
            v-if="orderDetail?.status == 'FINISHED'"
          >
            <wd-button
              @click="onReim"
              size="small"
              :hairline="false"
              type="info"
              plain
              custom-class="!h-[88rpx] "
            >
              报销凭证
            </wd-button>
          </view> -->

          <view class="!box-border !w-[50%] !h-[88rpx]" v-if="orderDetail?.status !== 'PAYING'">
            <wd-button
              @click="goDetail"
              size="small"
              block
              custom-class="!h-[88rpx] !bg-[#FF5D15] !text-[30rpx] !font-bold"
            >
              再次预订
            </wd-button>
          </view>

          <view class="!box-border !w-[50%] !h-[88rpx]" v-if="orderDetail?.status == 'PAYING'">
            <wd-button
              @click="toPay"
              size="small"
              block
              custom-class="!h-[88rpx] !bg-[#FF5D15] !text-[30rpx] !font-bold"
            >
              去支付
            </wd-button>
          </view>
        </view>
      </view>
    </scroll-view>
    <wd-popup
      position="bottom"
      v-model="show"
      custom-class="custom-popup"
      @close="show = false"
      :safe-area-inset-bottom="true"
      lock-scroll
      closable
    >
      <view class="center text-[30rpx] leading-[30rpx] mb-[20rpx] font-bold">
        {{ orderDetail?.nightlyRates?.length }}晚明细
      </view>
      <view class="p-[30rpx] bg-[#fff] rounded-[24rpx] mb-[40rpx] mx-[30rpx] box-border">
        <view class="flex items-center justify-between mb-[44rpx]">
          <view class="text-[30rpx] leading-[30rpx] font-bold">总计</view>
          <view class="text-[#FF4222]">
            <text class="text-[20rpx] font-bold">￥</text>
            <text class="text-[44rpx] font-bold leading-[44rpx]">
              {{ orderDetail?.totalPrice }}
            </text>
          </view>
        </view>
        <view class="mb-[20rpx] text-[30rpx] font-bold leading-[30rpx]">房费</view>
        <view
          class="flex items-center justify-between text-[#666]"
          v-for="(room, roomIdx) in orderDetail?.nightlyRates"
          :key="roomIdx"
        >
          <view class="text-[22rpx] font-bold leading-[46rpx]">
            {{ room?.date }} {{ room?.breakfastCount ? `${room?.breakfastCount}餐食` : `无餐食` }}
          </view>
          <view class="font-bold text-[28rpx] leading-[46rpx]">
            <text class="text-[24rpx]">{{ `${orderDetail?.numberOfRooms} x ` }}</text>
            <text class="text-[24rpx] font-bold">￥</text>
            <text class="text-[28rpx] font-bold">{{ room?.price ?? '-' }}</text>
          </view>
        </view>
      </view>
    </wd-popup>
  </view>
  <!-- 修改信息 -->
  <amend-check-person-info-popup
    @refuseOrder="refuseOrder"
    ref="amendOrderInfoPopupRef"
    :id="orderDetail.id"
  ></amend-check-person-info-popup>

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
</template>

<script lang="ts" setup>
import {
  GetOrderInfo,
  OrderCancel,
  GetProductBySkuId,
  ContinuePay,
  OrderRefund,
} from '@/service/order/order'
import {
  TravelOrderHotelDTO,
  Status,
  RefundStatus,
  TaskStatus,
  OrderStatusName,
  EOrderStatus,
  RefundStatusName,
} from '@/service/order/order.d'
import { useToast } from 'wot-design-uni'
import { navigateTo } from '@/utils/navigateTo'
import Reason from '@/components/reason/index.vue'
import { openLocation } from '@/utils'
import dayjs from 'dayjs'
import RefundProgressPopup from '@/components/refund-progress-popup/refund-progress-popup.vue'
import CancleOrderReasonPopup from '@/components/cancle-order-reason-popup/cancle-order-reason-popup.vue'

const emit = defineEmits(['refuseOrder'])
const show = ref(false)
const amendOrderInfoPopupRef = ref() // 修改信息弹窗
const refundProgressPopupRef = ref() // 退款进度弹窗
const cancleOrderReasonPopupRef = ref() // 超时取消原因弹窗
const query = defineProps<{
  orderId: string
}>()
const scrollTop = ref(0)
const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域
const countDownTime = ref<number>()
const orderDetail = ref<Partial<TravelOrderHotelDTO>>({}) // 订单信息
const resDescText = computed(() => {
  let resText = ''
  if (
    orderDetail.value?.status === Status.Confirming ||
    (orderDetail.value?.status === Status.Doing &&
      orderDetail.value?.taskStatus === TaskStatus.Booking)
  ) {
    // 确认中、待入住
    if (orderDetail.value?.refundStatus === RefundStatus.Unrefund) {
      // 未退款
      resText = '您的订单已提交，正在等待酒店确认'
    } else if (
      orderDetail.value?.refundStatus === RefundStatus.Applying ||
      orderDetail.value?.refundStatus === RefundStatus.Refunding
    ) {
      // 申请中、退款中
      resText = '订单取消中，请耐心等候'
    } else if (
      orderDetail.value?.refundStatus === RefundStatus.APPLY_FAIL ||
      orderDetail.value?.refundStatus === RefundStatus.Refundfailed
    ) {
      // 拒绝退款、退款失败
      resText = '很抱歉，当前订单不符合退款条件。'
    } else if (orderDetail.value?.refundStatus === RefundStatus.Refunded) {
      // 已退款
      resText = '订单金额已退款至您的支付账户'
    }
    return resText
  } else if (
    (orderDetail.value?.status === Status.Doing &&
      orderDetail.value?.taskStatus === TaskStatus.CheckIn) ||
    orderDetail.value?.status === Status.Finished
  ) {
    // 入驻中、已完成
    resText = '期待您下次光临！'
    return resText
  } else if (orderDetail.value?.status === Status.Cancel) {
    // 已取消
    if (orderDetail.value?.refundStatus === RefundStatus.Refunded) {
      resText = orderDetail.value?.refundDesc
    } else {
      resText = orderDetail.value?.cancelDesc ?? '订单已取消'
    }
    return resText
  }
})
// 查看退款进度
const viewRefundProgress = () => {
  if (
    orderDetail.value?.refundStatus !== RefundStatus.Unrefund ||
    orderDetail.value?.status === Status.Cancel
  ) {
    if (
      orderDetail.value?.refundStatus === RefundStatus.Unrefund &&
      orderDetail.value?.status === Status.Cancel
    ) {
      cancleOrderReasonPopupRef.value?.showPopup()
    } else {
      refundProgressPopupRef.value?.showPopup()
    }
  }
}

const showReason = ref(false)
const cancelOrder = () => {
  if (orderDetail.value?.status === Status.Paying) {
    // 取消订单
    showReason.value = true
  } else {
    // 申请退款
    OrderRefund({
      orderId: query.orderId,
      cancelReasonType: '',
      cancelReasonContent: '',
    }).then((res) => {
      if (res.code === 666) {
        return uni.showToast({
          icon: 'none',
          title: '取消失败',
        })
      } else {
        uni.showToast({
          icon: 'none',
          title: '已提交退款申请',
        })
      }
      getDetail()
    })
  }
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

  countDownTime.value = millisecondsDifference > 0 ? millisecondsDifference : 0
}

const travelersList = ref<any>([])
const contact = ref()

const getDetail = () => {
  GetOrderInfo({ orderId: query.orderId }).then((res) => {
    orderDetail.value = res.data.hotelOrderInfoOrderDetail || {}
    // console.log('orderDetail', orderDetail.value)
    travelersList.value = res.data.travelersList
    contact.value = res.data.contact
    if (res.data?.hotelOrderInfoOrderDetail?.status === 'PAYING') {
      countdownFun(res.data?.hotelOrderInfoOrderDetail?.createTime)
      // calcStartTime(obj?.hotelOrderInfoOrderDetail?.createTime)
    }
  })
}
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
}
const cancelText = computed(() => {
  return orderDetail.value?.cancelPolicy?.cancelTag ?? '不可取消'
  // if (cancelObj.value.isCancel === 0) {
  //   return `${cancelObj.value?.cancelTime}前可取消`
  // } else {
  //   return '不可取消'
  // }
})

const amendOrder = () => {
  // 修改订单
  amendOrderInfoPopupRef.value?.showPopup(travelersList.value)
}
const onReim = () => {
  //去报销凭证
  navigateTo('/pages-sub/voucher/index')
}
const cancelObj = computed(() => {
  const rpObj = orderDetail.value?.hotelRatePlanInfo?.ratePlans?.length
    ? orderDetail.value?.hotelRatePlanInfo?.ratePlans[0]
    : { isCancel: 1 }
  return rpObj
})

// 计算倒计时开始时间

const onFinish = () => {
  getDetail()
}
const toCopy = (copyVal: string) => {
  uni.setClipboardData({
    data: copyVal, // 要被复制的内容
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
const showMore = ref(false)

onMounted(() => {
  getDetail()
})

const toast = useToast()

const toPay = () => {
  // 去支付
  ContinuePay({ orderId: query?.orderId }).then((res) => {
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
const reasonRef = ref()

const submitCancelReason = () => {
  reasonRef.value?.handleSubmit()
}
const refuseOrder = () => {
  getDetail()
}

const callPhone = (phone: string) => {
  if (!phone) return
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

const openMap = (longitude: string, latitude: string, address?: string) => {
  if (!longitude || !latitude)
    return uni.showToast({
      // 提示
      title: '暂无经纬度信息，无法定位',
      icon: 'none',
    })
  openLocation(parseFloat(longitude), parseFloat(latitude), address)
}
// import { useHotelDetStore } from '@/store'

// const hotelDetStore = useHotelDetStore()
const goDetail = () => {
  navigateTo('/pages-sub/hotel/hotel-detail/index', {
    hotelId: orderDetail.value?.hotelId,
    review: JSON.stringify(orderDetail.value?.review),
  })
}

const handleCancelSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: query.orderId,
  }).then((res) => {
    if (res.code === 200) {
      toast.show('取消成功')
      // emit('refuseOrder')
      getDetail()
    } else {
      toast.show(res.msg)
    }

    showReason.value = false
  })
}
const hasBreakfastCount = () => {
  let resText = '无早餐'
  orderDetail.value?.nightlyRates?.forEach((item) => {
    if (item.breakfastCount > 0) {
      resText = '有早餐'
    }
  })
  return resText
}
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

.dashed-line {
  width: 60rpx;
  height: 2rpx;
  border-top: 1px dashed #999a9f;
}
.dashed-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96rpx;
  height: 36rpx;
  font-size: 22rpx;
  border: 2rpx solid #2f2f2f;
  border-radius: 167rpx 167rpx 167rpx 167rpx;
}

:deep(.custom-popup) {
  padding-top: 24rpx !important;
  background: #fff !important;
  border-top-left-radius: 24rpx !important;
  border-top-right-radius: 24rpx !important;
}

.custom-count-down {
  align-items: center;
  justify-content: center;

  width: 50rpx;
  height: 50rpx;
  padding: 2rpx 8rpx;
  font-size: 12px;
  color: #ff5d15;
  text-align: center;
  background: rgba(255, 93, 21, 0.1);
  border-radius: 4rpx;
}

.custom-count-down-colon {
  display: inline-block;
  margin: 0 4px;
  color: #ff5d15;
}
</style>
