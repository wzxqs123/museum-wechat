<!--
 * @Author: Czy
 * @Date: 2024-09-20 15:44:33
 * @FilePath: /museum-wechat/src/pages-sub/my-order/index copy.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '我的订单',
  },
}
</route>

<template>
  <z-paging
    ref="paging"
    v-model="dataList"
    @query="
      (pageNum, pageSize) => {
        queryList(pageNum, pageSize, tabIdx)
      }
    "
    safe-area-inset-bottom
    :data-key="tabIdx"
  >
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <wd-tabs @change="changeTabs" v-model="tabIdx" autoLineWidth ref="tabsRef">
        <block v-for="item in tabArr" :key="item.id">
          <wd-tab :title="item.tit"></wd-tab>
        </block>
      </wd-tabs>
    </template>
    <view class="pt-[24rpx] mx-2">
      <view class="w-[full] pt-[20vh] flex-col flex items-center justify-center" v-if="showLoading">
        <wd-loading color="#00D7E5" />
        <view class="text-center text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view>
      </view>
      <template v-for="(orderItem, index) in dataList" :key="index">
        <!--订单- 智能讲解订单BOT  -->
        <order-explain-item
          v-if="orderItem.orderType === OrderTypeEnum.BOT"
          :orderItem="orderItem.botOrder"
          :orderType="orderItem.orderType"
          @refuseOrder="refuseOrder"
        ></order-explain-item>

        <!--订单- 人工讲解订单LECTURER  -->
        <order-explain-item
          v-if="orderItem.orderType === OrderTypeEnum.LECTURER"
          :orderItem="orderItem.lecturerOrder"
          :orderType="orderItem.orderType"
          @refuseOrder="refuseOrder"
        ></order-explain-item>

        <!--订单- 景点订单 -->
        <order-explain-item
          v-if="orderItem.orderType === OrderTypeEnum.SCENIC_TICKET"
          :orderItem="orderItem.scenicTicketOrder"
          :orderType="orderItem.orderType"
          @refuseOrder="refuseOrder"
        ></order-explain-item>

        <!--订单- 酒店订单 -->
        <order-hotel-item
          v-if="orderItem.orderType === OrderTypeEnum.HOTEL"
          :orderItem="orderItem.hotelOrderInfoOrder"
          @refuseOrder="refuseOrder"
        ></order-hotel-item>
      </template>
    </view>

    <template #empty>
      <view class="mt-[-700rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty.png"
          mode="scaleToFill"
          class="w-[230rpx] h-[190rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">暂无数据</view>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { OrderTypeEnum } from '@/service/order/order.d'
import { GetMyOrder } from '@/service/order/order'
const query = defineProps<{
  type?: number
}>()
const tabIdx = ref<number>(0)
const paging = ref(null)
const dataList = ref([])
const showLoading = ref(false)
const tabArr = ref([
  { id: 0, tit: '全部' },
  { id: 1, tit: '待付款' },
  { id: 2, tit: '待出行' },
  { id: 3, tit: '已完成' },
  { id: 4, tit: '已取消' },
])
const tabsRef = ref()
const changeTabs = (params) => {
  tabIdx.value = params.index
  paging?.value.reload()
}
const refuseOrder = () => {
  paging?.value.refresh()
}

const OrderStatus = () => {
  switch (tabIdx.value) {
    case 1:
      return 'PAYING'
    case 2:
      return 'DOING'
    case 3:
      return 'FINISHED'
    case 4:
      return 'CANCEL'

    default:
      return ''
  }
}

// 分页请求数据
const queryList = (pageNum: number, pageSize: number, fetchTabIdx: number) => {
  showLoading.value = true
  GetMyOrder({
    pageNum,
    pageSize,
    status: OrderStatus(),
  })
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      if (fetchTabIdx === tabIdx.value) {
        paging.value.completeByKey(res.rows, tabIdx.value)
      }
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      paging.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
    .finally(() => {
      showLoading.value = false
    })
}
onShow(() => {
  paging.value?.reload()
})

onLoad(() => {
  tabsRef.value.updateLineStyle({
    'background-color': 'red',
  })
  tabIdx.value = Number(query.type) ?? 0
})
</script>

<style lang="scss" scoped>
:deep(.wd-tabs) {
  .wd-tabs__nav-item {
    font-size: 28rpx !important;
    color: #666666 !important;
  }
  .is-active {
    font-size: 30rpx !important;
    font-weight: bold !important;
    color: #333333 !important;
  }
  --wot-tabs-nav-line-bg-color: linear-gradient(90deg, #00d7e5 0%, rgba(255, 255, 255, 0) 100%);
}
</style>
