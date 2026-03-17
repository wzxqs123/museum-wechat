<!-- 门票信息RP -->
<template>
  <view class="box-border w-full mb-[24rpx] bg-[#ffffff] rounded-[24rpx]">
    <view class="p-30rpx">
      <view class="flex justify-between items-start">
        <view class="flex flex-col">
          <view class="flex flex-wrap mb-[10rpx]" @tap="goScenicSpotdetails">
            <view
              class="max-w-[500rpx] text-[#2F2F2F] text-[30rpx] font-bold lh-[42rpx] ellipsis-2"
            >
              {{ props.orderDetail?.name }}
            </view>
            <wd-icon
              custom-class="mt-[11rpx] ml-[10rpx]"
              name="arrow-right"
              size="22rpx"
              color="#2F2F2F"
            ></wd-icon>
          </view>
          <view class="flex items-center">
            <view class="text-[28rpx] text-[#767675] lh-[54rpx]">使用日期</view>
            <view class="ml-[40rpx] text-[28rpx] text-[#FF5D15] lh-[54rpx]">
              {{ `${props.orderDetail?.travelDate} ${weekConvert(props.orderDetail?.travelDate)}` }}
            </view>
          </view>
        </view>

        <view class="flex flex-col justify-end text-right">
          <view class="font-bold text-[#2F2F2F] lh-[42rpx]">
            <text class="text-[24rpx]">￥</text>
            <text class="text-[32rpx]">{{ props.orderDetail?.unitPrice }}</text>
          </view>
          <view class="text-[24rpx] text-[#767675] lh-[42rpx]">
            x{{ props.orderDetail?.buyQuantity }}
          </view>
        </view>
      </view>
    </view>
    <view class="overflow-hidden relative flex justify-center items-center w-full h-[44rpx]">
      <view
        class="absolute left-[-22rpx] top-0 w-[44rpx] h-[44rpx] bg-[#F8F8FA] rounded-full"
      ></view>
      <view
        class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#C7C7C7] w-[600rpx]"
      ></view>
      <view
        class="absolute right-[-22rpx] top-0 w-[44rpx] h-[44rpx] bg-[#F8F8FA] rounded-full"
      ></view>
    </view>
    <view class="p-[30rpx]">
      <view class="mb-[30rpx]">
        <view class="flex items-center justify-between">
          <view class="lh-[45rpx] font-bold text-[32rpx] text-[#2F2F2F]">入园时间</view>
          <!-- <view class="flex items-center">
            <view class="text-[#FF5D15] text-[24rpx] lh-[45rpx]">购买须知</view>
            <wd-icon
              custom-class="ml-[12rpx]"
              name="arrow-right"
              size="22rpx"
              color="#2F2F2F"
            ></wd-icon>
          </view> -->
        </view>
        <view class="text-[28rpx] lh-[54rpx]">
          <text class="text-[#767675]">{{ props.orderDetail?.openInfo }}</text>
          <!-- <text class="text-[#FF5D15]">最晚入园17:30</text> -->
        </view>
      </view>
      <view class="mb-[30rpx]">
        <view class="flex items-center justify-between">
          <view class="lh-[45rpx] font-bold text-[32rpx] text-[#2F2F2F]">入园地址</view>
        </view>
        <view class="text-[28rpx] lh-[54rpx]">
          <text class="text-[#767675]">{{ props.orderDetail?.scenicAddress }}</text>
        </view>
      </view>
      <!-- 是否展开部分的内容 -->
      <!-- <view v-if="isExpand">
        <view class="flex items-center mb-[18rpx]">
          <wd-icon name="error-circle-filled" size="24rpx" color="#FF5D15"></wd-icon>
          <view class="ml-[10rpx] text-[28rpx] font-bold text-[#2F2F2F] lh-[42rpx]">有条件退</view>
        </view>
        <view
          class="overflow-hidden box-border mb-[12rpx] border border-solid border-[#D8D8D8] rounded-[20rpx]"
        >
          <view class="flex lh-[54rpx] text-[24rpx] bg-[#F8F8FA]">
            <view class="box-border w-[420rpx] px-[20rpx] py-[13rpx]">取消时间（当地时间）</view>
            <view
              class="box-border w-[210rpx] px-[20rpx] py-[13rpx] border-l border-solid border-[#D8D8D8] border-r-none border-y-none"
            >
              损失费用
            </view>
          </view>
          <view
            v-for="(ruleItem, ruleIndex) in ruleList"
            :key="'ruleList' + ruleIndex"
            class="flex lh-[54rpx] text-[24rpx] border-t border-solid border-[#D8D8D8] border-b-none border-x-none"
          >
            <view class="box-border w-[420rpx] px-[20rpx] py-[13rpx]">
              {{ ruleItem.cancelTime }}
            </view>
            <view
              class="box-border w-[210rpx] px-[20rpx] py-[13rpx] border-l border-solid border-[#D8D8D8] border-r-none border-y-none"
            >
              {{ ruleItem.lossExpenses }}
            </view>
          </view>
        </view>
        <view class="mb-[30rpx]">
          <view class="text-[#767675] text-[24rpx] lh-[34rpx]">
            1.如使用优惠，则损失费用按照优惠前金额的比例收取，最高不超过实付金额。
          </view>
          <view class="text-[#767675] text-[24rpx] lh-[34rpx]">2.产品不支持部分退</view>
        </view>
        <view
          class="flex py-[30rpx] text-[28rpx] lh-[54rpx] border-t border-solid border-[#D8D8D8] border-x-none border-b-none"
        >
          <view class="text-[#767675]">费用包含</view>
          <view class="flex-1 ml-[40rpx] text-[#2F2F2F]">
            厦门海底世界门票(成人票)1张;参观项目:“淡水鱼馆”、“抹香鲸标本馆”、“海洋馆”、“海底隧道”四大区，海兽表演时间及场次以现场公告为准!
          </view>
        </view>
      </view>
      <view
        class="flex justify-center items-center pt-[30rpx] border-t border-solid border-[#D8D8D8] border-x-none border-b-none"
        @tap="onExpand"
      >
        <view class="text-[#767675] text-[24rpx] lh-[34rpx]">
          {{ isExpand ? `收起` : `查看费用明细、退改规则` }}
        </view>
        <wd-icon
          custom-class="ml-[10rpx]"
          :name="isExpand ? `arrow-up` : `arrow-down`"
          size="22rpx"
          color="#767675"
        ></wd-icon>
      </view> -->
    </view>
  </view>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { ScenicTicketDetailDTO } from '@/service/order/order.d'
import { GetProductBySkuId } from '@/service/order/order'
import { navigateTo } from '@/utils/navigateTo'

const props = defineProps<{
  orderDetail?: ScenicTicketDetailDTO
}>()

const isExpand = ref(false)
const ruleList = ref([
  {
    cancelTime: '使用日期后6天(含)之前',
    lossExpenses: '0',
  },
  {
    cancelTime: '使用日期后6天(含)之前',
    lossExpenses: '100.0%',
  },
])

const weekConvert = (travelDate: string) => {
  const idx = dayjs(travelDate).day()
  const week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return week[idx]
}
const onExpand = () => {
  isExpand.value = !isExpand.value
}
const goScenicSpotdetails = () => {
  GetProductBySkuId({ skuId: props.orderDetail?.skuId }).then((res) => {
    navigateTo('/pages/scenic-spot-details/index', {
      id: res.data?.productInfo?.scenicId,
      categoryId: res.data?.productInfo?.parentCategoryId,
    })
  })
}
</script>

<style lang="scss" scoped></style>
