<!-- 报销凭证订单 -->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '全部订单',
  },
}
</route>

<template>
  <z-paging
    ref="pagingRef"
    v-model="dataList"
    @query="queryList"
    :safe-area-inset-bottom="tabType === '2'"
    :data-key="tabType"
  >
    <template #top>
      <view class="flex items-center leading-[42rpx] h-[98rpx] bg-[#fff]">
        <view
          v-for="item in tabList"
          :key="item.type"
          class="flex-1 relative"
          @tap="handleTabClick(item.type)"
          :style="{ color: tabType === item.type ? '#2F2F2F' : '#999A9F' }"
        >
          <view class="text-[30rpx] text-center">{{ item.name }}</view>
          <view
            v-if="tabType === item.type"
            class="bg-[var(--wot-button-primary-bg-color)] w-[36rpx] h-[8rpx] rounded-[4rpx] mx-auto absolute -bottom-[16rpx] left-1/2 -translate-x-1/2"
          ></view>
        </view>
      </view>
    </template>

    <!-- 待申请 -->
    <view class="py-[30rpx] pr-[30rpx]" v-if="tabType === '1'">
      <wd-checkbox-group
        :modelValue="checkboxValue"
        custom-class="!bg-[transparent]"
        @change="onCheckboxChange"
      >
        <wd-checkbox
          v-for="item in dataList"
          :key="item.id"
          :modelValue="item.id"
          custom-class="!flex !items-center custom-Checkbox"
        >
          <view class="pt-[24rpx] px-[30rpx] pb-[30rpx] bg-white rounded-[24rpx]">
            <view class="flex justify-between">
              <view class="self-stretch flex-auto w-0 flex flex-col justify-between">
                <view class="text-[32rpx] leading-[45rpx] text-[#2F2F2F] truncate">
                  厦门华尔道夫酒店厦门华尔道夫酒店厦门华尔道夫酒店
                </view>
                <view class="text-[28rpx] leading-[33rpx] text-[#767675] truncate">尊享大床房</view>
                <view class="text-[#FF4222] font-bold">
                  <text class="text-[28rpx]">￥</text>
                  <text class="text-[40rpx]">2600</text>
                </view>
              </view>
              <wd-img
                width="146rpx"
                height="146rpx"
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/newLogo.png"
                mode="aspectFit"
                custom-class="shrink-0 ml-[8rpx] rounded-[16rpx]"
              />
            </view>
            <view
              class="rounded-[24rpx] mt-[20rpx] py-[20rpx] px-[30rpx] bg-[#F8F8FA] flex items-center justify-between"
            >
              <view class="">
                <view class="text-[30rpx] leading-[45rpx] text-[#2F2F2F]">11月27日</view>
                <view class="text-[24rpx] text-[#999A9F]">入住时间</view>
              </view>
              <view
                class="border-[2rpx] border-[#999A9F] border-t-dotted shrink grow mx-[20rpx]"
              ></view>
              <view class="text-[26rpx] leading-[36rpx] text-[#2F2F2F]">共1晚</view>
              <view
                class="border-[2rpx] border-[#999A9F] border-t-dotted shrink grow mx-[20rpx]"
              ></view>
              <view class="">
                <view class="text-[30rpx] leading-[45rpx] text-[#2F2F2F]">11月28日</view>
                <view class="text-[24rpx] text-[#999A9F]">离店时间</view>
              </view>
            </view>
          </view>
        </wd-checkbox>
      </wd-checkbox-group>
    </view>

    <!-- 已申请 -->
    <view v-else class="pt-[30rpx] px-[30rpx]">
      <view class="bg-white pt-[24rpx] px-[30rpx] pb-[30rpx] mb-[30rpx] rounded-[24rpx]">
        <view class="flex items-center justify-between text-[28rpx]">
          <view class="text-[#767675]">申请时间：2024-05-16</view>
          <view class="flex items-center">
            已发送
            <wd-icon name="arrow-right" size="14px" color="#767675"></wd-icon>
          </view>
        </view>
        <view class="h-[2rpx] my-[24rpx] bg-[#F3F4F8]"></view>
        <view class="text-[30rpx] mb-[16rpx] leading-[39rpx]">
          酒店酒店酒店酒店酒店酒店酒店酒店
        </view>
        <view class="">
          <text class="text-[28rpx] text-[#767675] mr-[10rpx]">票据总额</text>
          <text class="text-[28rpx] text-[#FF5D15] font-bold">￥</text>
          <text class="text-[40rpx] text-[#FF5D15] font-bold">2600</text>
        </view>
      </view>
    </view>

    <template #bottom v-if="tabType === '1'">
      <view class="w-screen bg-white px-[30rpx] py-[20rpx] box-border">
        <view class="flex items-center justify-between">
          <view class="flex items-center">
            <text class="text-[26rpx] leading-[36rpx]">可报销金额：</text>
            <text class="text-[#FF4222] text-[28rpx]">
              ￥
              <text class="text-[50rpx] font-bold">26000</text>
            </text>
          </view>
          <wd-button
            size="large"
            custom-class="!bg-[#FF5D15] !mx-0"
            :disabled="checkboxValue.length === 0"
            @tap="handleClick"
          >
            下一步
          </wd-button>
        </view>
        <wd-gap safe-area-bottom height="0"></wd-gap>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { navigateTo } from '@/utils/navigateTo'

const checkboxValue = ref([])
const pagingRef = ref()
const tabType = ref('1')
const tabList = readonly([
  {
    name: '待申请',
    type: '1',
  },
  {
    name: '已申请',
    type: '2',
  },
])

const dataList = ref([])

const handleTabClick = (type: string) => {
  tabType.value = type
  pagingRef.value.reload()
}

const queryList = (pageNum, pageSize) => {
  console.log(pageNum, pageSize)
  // 这里的pageNo和pageSize会自动计算好，直接传给服务器即可
  // 这里的请求只是演示，请替换成自己的项目的网络请求，并在网络请求回调中通过this.$refs.paging.complete(请求回来的数组)将请求结果传给z-paging
  //   queryList({ pageNum, pageSize })
  //     .then((res) => {
  //       // 请勿在网络请求回调中给dataList赋值！！只需要调用complete就可以了
  //       pagingRef.value.completeByKey(res.rows,tabType.value)
  //     })
  //     .catch((res) => {
  //       // 如果请求失败写this.$refs.paging.complete(false)，会自动展示错误页面
  //       // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
  //       // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
  //       pagingRef.value.complete(false)
  //       uni.$emit('z-paging-error-emit')
  //     })
}

const onCheckboxChange = ({ value }) => {
  const len = value.length
  if (len > 1) {
    checkboxValue.value = [value[len - 1]]
  } else {
    checkboxValue.value = value
  }
}

const handleClick = () => {
  navigateTo('/pages-sub/invoice/invoice')
}
</script>

<style lang="scss" scoped>
:deep(.wd-checkbox__label) {
  flex: 1;
}
:deep(.wd-checkbox__txt) {
  width: 100%;
}
:deep(.custom-Checkbox) {
  padding-left: 26rpx;
  background-color: transparent;
  border-radius: 20rpx;
  .wd-checkbox__shape {
    border: 2rpx solid #999a9f;
  }
  .wd-checkbox__label {
    margin-left: 24rpx;
  }
}
</style>
