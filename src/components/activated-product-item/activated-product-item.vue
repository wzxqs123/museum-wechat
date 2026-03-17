<template>
  <wd-card>
    <template #title>
      <view class="flex items-center justify-between">
        <view class="font-bold color-[#333] text-[28rpx]">
          {{ ProductType[props.orderItem?.type] || '-' }}
        </view>
        <view class="color-[#666] text-[28rpx]" v-if="!isExpired">
          剩余使用时间：{{ props.orderItem?.leftTime }}天
        </view>
        <view class="color-[#666] text-[28rpx]" v-else>已过期</view>
      </view>
    </template>
    <view
      class="flex h-[160rpx] flex-col pt-[20rpx]"
      style="border-top: 2rpx solid rgba(0, 0, 0, 0.1)"
      @click="toDetail(props.orderItem?.orderId)"
    >
      <view class="text-[30rpx] color-[#333]">{{ props.orderItem?.name || '-' }}</view>
      <view class="flex justify-between">
        <view>
          <view class="flex items-center color-[#333] text-[22rpx] mt-1">
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/position.svg"
                class="w-[24rpx] h-[24rpx] mr-1"
              />
              {{ props.orderItem?.subScenicNum || '0' }}个
            </view>
            <view class="w-[2rpx] h-[20rpx] bg-[rgba(0,0,0,0.1)] mx-[12rpx]"></view>
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/time.svg"
                class="w-[24rpx] h-[24rpx] mr-1"
              />
              <!-- {{ props.orderItem?.totalSeconds || '0' }} h -->
              {{ `${(props.orderItem.totalSeconds / 3600).toFixed(1)}h` }}
            </view>
            <view class="w-[2rpx] h-[20rpx] bg-[rgba(0,0,0,0.1)] mx-[12rpx]"></view>
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/headset.svg"
                class="w-[24rpx] h-[24rpx] mr-1"
              />
              {{ props.orderItem?.viewNum || '0' }}
            </view>
          </view>

          <view class="flex items-center mt-[12rpx]">
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-circular.png"
                mode="aspectFit"
                class="w-[36rpx] h-[36rpx] mr-[16rpx]"
              />
              管界行
            </view>
            <text class="ml-[24rpx]">官方讲解</text>
          </view>
          <view class="flex color-[#fff] font-bold text-[20rpx] mt-[16rpx]">
            <view
              class="px-[12rpx] rounded-1 h-[34rpx]"
              v-for="(tag, idx) in props.orderItem?.tag"
              :key="tag"
              :class="`tag-item-${idx + 1}`"
            >
              {{ tag }}
            </view>
            <!-- <view
              class="px-[12rpx] rounded-1 ml-[24rpx] h-[34rpx]"
              style="background: linear-gradient(129deg, #9ae3ec 0%, #77d1d8 100%)"
            >
              提供待定
            </view> -->
          </view>
        </view>
        <view>
          <view class="">
            券后
            <text class="color-[#FF7F36] font-bold">
              ￥
              <text class="text-[44rpx]">{{ props.orderItem?.price || '0' }}</text>
              /次
            </text>
          </view>
          <view style="text-decoration: line-through" class="color-[#666]">
            ￥{{ props.orderItem?.originPrice || '0' }}/次
          </view>
        </view>
      </view>
    </view>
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
import { useToast } from 'wot-design-uni'
import { IOrderList, ContinuePay, OrderCancel } from '@/service/order/order'
import { navigateTo } from '@/utils/navigateTo'
import Reason from '@/components/reason/index.vue'
enum ProductType {
  LECTURER = '讲师',
  TICKET = '门票代订',
  VOICE = '语音景点',
}
const reasonRef = ref()
const toast = useToast()
const showReason = ref(false)
const props = defineProps<{
  orderItem?: IOrderList
  isExpired?: boolean
}>()
const emit = defineEmits(['refuseOrder'])

// 再次预订

const handleSubmit = (value) => {
  console.log(value)
  OrderCancel({
    ...value,
    orderId: props.orderItem?.orderId,
    price: props.orderItem?.orderInfo?.price,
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
  navigateTo('/pages/refund-request/index', { id: props.orderItem?.orderId })
}

// 取消订单
const cancelOrder = () => {
  // reasonRef.value?.handleSubmit()
  showReason.value = true
}

// 去支付
const toPay = () => {
  ContinuePay({ orderId: props.orderItem?.orderId }).then((res) => {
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

// 订单详情
const toDetail = (id: string) => {
  uni.navigateTo({
    url: `/pages/order-details/index?id=${id}`,
  })
}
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
.tag-item-1 {
  display: inline-block;
  padding: 2rpx 12rpx;
  margin-right: 24rpx;
  font-size: 20rpx;
  color: #ffffff;
  background: linear-gradient(131deg, #9be0ff 0%, #65c6ff 100%);
  border-radius: 8rpx;
}
.tag-item-2 {
  display: inline-block;
  padding: 2rpx 12rpx;
  font-size: 20rpx;
  color: #ffffff;
  background: linear-gradient(131deg, #9ae3ec 0%, #77d1d8 100%);
  border-radius: 8rpx;
}
</style>
