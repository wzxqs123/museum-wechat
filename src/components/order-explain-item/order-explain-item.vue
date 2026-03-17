<!-- 我的订单 - 讲解（智能讲解/人工讲解） -->
<template>
  <wd-card type="rectangle">
    <template #title>
      <view class="flex items-center justify-between text-xs">
        <view class="flex items-center">
          <image
            mode="aspectFill"
            class="w-[34rpx] h-[34rpx] rounded-[34rpx] flex-shrink-1"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/ticketsLogo.png"
          />
          <text class="text-[30rpx] font-600 ml-[16rpx]">
            <!-- {{
              props.orderType === 'LECTURER'
                ? '讲师订单'
                : props.orderType === 'SCENIC_TICKET'
                  ? '门票'
                  : '智能讲解'
            }} -->
            景点
          </text>
        </view>
        <view class="flex items-center font-size-[26rpx]">
          <text class="text-[#F05656]" v-if="props.orderItem?.status == 'PAYING'">待付款</text>
          <text
            class="text-[#5BB4E8]"
            v-if="props.orderItem?.status == 'DOING' && props?.orderType === 'BOT'"
          >
            已购买
          </text>
          <text class="text-[#5BB4E8]" v-else-if="props.orderItem?.status == 'DOING'">
            {{ props?.orderType != 'LECTURER' ? `预定成功` : `待出行` }}
          </text>

          <text
            class="text-[#999999]"
            v-if="props.orderItem?.status == 'FINISHED' && props?.orderType === 'BOT'"
          >
            已确认
          </text>
          <text class="text-[#999999]" v-else-if="props.orderItem?.status == 'FINISHED'">
            已完成
          </text>

          <text class="text-[#999999]" v-if="props.orderItem?.status == 'CANCEL'">已取消</text>
        </view>
      </view>
    </template>

    <view style="min-height: 160rpx" class="flex" @click="toDetail(props.orderItem?.id)">
      <view class="w-[172rpx] h-[172rpx] rounded-[20rpx] relative flex-shrink-1">
        <image
          :src="
            props.orderItem?.picture
              ? props.orderItem?.picture
              : ` https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png`
          "
          mode="aspectFill"
          class="w-[172rpx] h-[172rpx] rounded-[20rpx] flex-shrink-1"
        />
      </view>
      <!-- 讲解（智能讲解/人工讲解） -->
      <view
        class="flex flex-col justify-start ml-[24rpx] flex-1"
        v-if="props?.orderType === 'LECTURER' || props?.orderType === 'BOT'"
      >
        <view class="text-[26rpx] font-bold flex justify-between color-[#333]">
          <text class="ellipsis-2">{{ props.orderItem?.name }}</text>
          <text class="text-[36rpx] ellipsis text-right">￥{{ props.orderItem?.totalPrice }}</text>
        </view>

        <view class="mt-[30rpx]">
          <text class="text-[22rpx] color-[#999]">
            <text v-if="props?.orderType == 'BOT'">
              手机讲解
              <text v-if="props.orderItem?.sessionTime">/</text>
            </text>
            {{
              props?.orderType === 'BOT'
                ? props.orderItem?.sessionTime
                  ? `${props.orderItem?.sessionTime}`
                  : ''
                : props.orderItem?.orderInfoValues
            }}
          </text>
        </view>

        <view class="mt-[16rpx]">
          <text class="text-[22rpx] color-[#999]">数量：{{ props.orderItem?.buyQuantity }}</text>
          <text class="text-[22rpx] color-[#999] ml-[30rpx]">
            {{ props.orderItem?.createTime }}
          </text>
        </view>
      </view>

      <!-- 景点门票 -->
      <view
        class="flex flex-col justify-start ml-[24rpx] font-600 flex-1"
        v-if="props.orderType === 'SCENIC_TICKET'"
      >
        <view
          class="text-[26rpx] font-bold flex justify-between color-[#333] h-[52rpx] items-center"
        >
          <text class="ellipsis-2">{{ props.orderItem?.name }}</text>
          <text class="text-[36rpx] ellipsis w-[40%] text-right">
            ￥{{ props.orderItem?.totalPrice }}
          </text>
        </view>

        <view class="mt-[30rpx]">
          <text class="text-[22rpx] color-[#999]">
            {{ `${props.orderItem?.travelDate}（出行）` }}
          </text>
        </view>

        <view class="mt-[16rpx]">
          <text class="text-[22rpx] color-[#999]">数量：{{ props.orderItem?.buyQuantity }}</text>
        </view>
      </view>
    </view>

    <template #footer>
      <view class="">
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

        <wd-button
          size="small"
          @click="refundApply"
          custom-class="!bg-[rgba(91,180,232,0.1)] mx-1  !color-[#5BB4E8]"
          v-else-if="
            props.orderItem?.status == 'DOING' &&
            props.orderItem?.refundStatus == 'UNREFUND' &&
            props?.orderType !== 'BOT'
          "
        >
          申请退款
        </wd-button>
        <template
          v-if="
            props.orderItem?.status == 'DOING' &&
            props.orderItem?.refundStatus == 'UNREFUND' &&
            props?.orderType === 'BOT'
          "
        >
          <wd-button size="small" custom-class="mx-1" @click="onAgain">再次预约</wd-button>
          <wd-button size="small" @click="toExplainPage" custom-class="mx-1">前往讲解</wd-button>
        </template>

        <template v-else-if="props.orderItem?.status == 'PAYING'">
          <wd-button
            size="small"
            @click="cancelOrder"
            custom-class="!bg-[rgba(91,180,232,0.1)] mx-1 !color-[#5BB4E8]"
          >
            取消订单
          </wd-button>

          <wd-button size="small" @click="toPay" custom-class="mx-1">去支付</wd-button>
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
          <wd-button size="small" custom-class="mx-1" @click="onAgain">再次预约</wd-button>
          <wd-button
            size="small"
            @click="toExplainPage"
            custom-class="mx-1"
            v-if="
              (props.orderItem?.status === 'FINISHED' || props.orderItem?.status === 'DOING') &&
              props?.orderType === 'BOT'
            "
          >
            前往讲解
          </wd-button>

          <wd-button
            size="small"
            @click="entryCertificate"
            custom-class="mx-1"
            v-if="props.orderItem?.status === 'FINISHED' && props.orderType === '2'"
          >
            入园凭证
          </wd-button>
        </template>
      </view>
    </template>
  </wd-card>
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
  <wd-toast />
</template>

<script lang="ts" setup>
// import { useTaskStore } from '@/store'
import { useToast } from 'wot-design-uni'

import { IOrderList, ContinuePay, GetProductBySkuId, OrderCancel } from '@/service/order/order'
import { navigateTo } from '@/utils/navigateTo'
import Reason from '@/components/reason/index.vue'
import { useUserStore } from '@/store'

const reasonRef = ref()
const toast = useToast()
const showReason = ref(false)
const props = defineProps<{
  orderItem?: IOrderList
  orderType?: string
}>()
const emit = defineEmits(['refuseOrder'])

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

const handleSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: props.orderItem?.id,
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
const submitReason = () => {
  reasonRef.value?.handleSubmit()
}

// 申请退款
const refundApply = () => {
  navigateTo('/pages/refund-request/index', { id: props.orderItem?.id })
}

// 取消订单
const cancelOrder = () => {
  // reasonRef.value?.handleSubmit()
  showReason.value = true
}

// 去支付
const toPay = () => {
  //需要判断是否需要跳转h5

  if (props.orderType === 'BOT') {
    navigateTo('/pages-sub/pay/index', {
      webUrl: `https://drawing-map.hitrips.cn/#/pages/pay/index?token=${useUserStore()?.userInfo?.token}&orderId=${props.orderItem?.id}`,
    })
  } else {
    ContinuePay({ orderId: props.orderItem?.id }).then((res) => {
      uni.requestPayment({
        ...res?.data,
        package: res?.data?.dataPackage,
        success: (res) => {
          // 清除本地出行人和联系人缓存
          uni.removeStorageSync('selectTravelers')
          uni.removeStorageSync('selectContactsInfo')
          toast.show({
            msg: '支付成功',
            opened: () => {
              uni.navigateTo({
                url: `/pages-sub/pay-result/index`,
              })
            },
          })
        },
        fail: () => {
          toast.show('支付失败')
        },
      } as any)
    })
  }
}

// 订单详情
const toDetail = (id: string) => {
  if (props.orderType === 'LECTURER' || props?.orderType === 'BOT') {
    uni.navigateTo({
      url: `/pages/order-details/index?id=${id}`,
    })
  } else {
    uni.navigateTo({
      url: `/pages/order-details-landmark-ticket/index?id=${id}`,
    })
  }
}

// 前往讲解
const toExplainPage = () => {
  const { skuId, totalPrice } = props.orderItem
  // navigateTo('/pages-sub/drawing-map/index', {
  //   webUrl: `https://drawing-map.hitrips.cn/#/?token=${useUserStore()?.userInfo?.token}&skuId=${skuId}&price=${totalPrice}`,
  // })
  navigateTo('/pages-sub/map/index', {
    skuId,
  })
}

// 入园凭证
const entryCertificate = () => {}
</script>

<style lang="scss" scoped>
//
.custom-count-down {
  display: inline-block;
  width: 44rpx;
  font-size: 24rpx;
  color: red;
  text-align: center;
  background-color: #fde7e8;
  border-radius: 2px;
}

.custom-count-down-colon {
  display: inline-block;
  margin: 0 8rpx;
  color: red;
}
:deep(.wd-overlay) {
  width: 100vw !important;
  height: 100vh !important;
  background-color: red !important;
}

:deep(.wd-message-box) {
  width: 100vw !important;
  height: 100vh !important;
  background-color: red !important;
}

// :deep(.wd-overlay){
//   width: 100vw;
//   height: 100vh;
// )
</style>
