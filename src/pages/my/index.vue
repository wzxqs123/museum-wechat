<!--
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /museum-wechat/src/pages/my/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '我的',
  },
}
</route>

<template>
  <view :style="{ minHeight: minHeight + 'px' }" class="bg-[#fff]">
    <fly-navbar title="个人中心" textColor="#000" />
    <view class="h-[515rpx] w-full bg-custom-gradient">
      <view class="flex pt-[200rpx] items-center" @tap="goLogin">
        <image
          :src="
            profilePhoto ||
            'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/avatar.png'
          "
          class="w-[120rpx] h-[120rpx] border-rd-[50%] ml-[40rpx] mr-[26rpx]"
        ></image>
        <view class="flex justify-between items-center flex-1 pr-[32rpx]">
          <view>
            <view class="font-size-[40rpx] font-bold color-[#2F2F2F] lh-[56rpx]">
              {{ isLogined ? nickname : '点击登录' }}
            </view>
            <view class="font-size-[22rpx] color-[#666666] mt-[10rpx]" v-if="!isLogined">
              "博古通今，一键预订精彩"
            </view>
          </view>

          <wd-icon name="arrow-right" size="34rpx"></wd-icon>
        </view>
      </view>

      <view class="flex justify-around items-center mt-[60rpx]">
        <view
          class="flex-1 flex flex-col items-center"
          v-for="(item, index) in orderType"
          :key="index"
          @click="viewOrder(item.type)"
        >
          <template v-if="item.type === 2">
            <wd-badge :modelValue="doingOrderTotal" :max="99">
              <image :src="item.icon" class="w-[44rpx] h-[44rpx]"></image>
            </wd-badge>
          </template>
          <template v-else>
            <image :src="item.icon" class="w-[44rpx] h-[44rpx]"></image>
          </template>
          <text class="mt-[16rpx] text-[26rpx] text-[#2F2F2F] lh-[28rpx]">
            {{ item.name }}
          </text>
        </view>
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/all-order-left.png"
          class="w-[12rpx] h-[106rpx]"
        ></image>
        <view class="flex-1 flex flex-col items-center" @click="viewOrder(0)">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-all.png"
            class="w-[44rpx] h-[44rpx]"
          ></image>
          <text class="mt-[16rpx] text-[26rpx] text-[#2F2F2F] lh-[28rpx]">全部订单</text>
        </view>
      </view>
    </view>

    <view class="mx-[30rpx] mb-[30rpx] mt-[46rpx] w-auto" @click="goContact">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/my-guanjia.png"
        mode="scaleToFill"
        class="h-[150rpx] w-[690rpx]"
      />
    </view>

    <view class="flex flex-col px-[30rpx]">
      <view
        class="flex justify-between items-center box-border h-[110rpx] pl-[20rpx] pr-[30rpx] mb-[24rpx]"
        v-for="(item, index) in commonFunction"
        :key="index"
        @click="handleCommon(item.url)"
      >
        <view class="font-bold text-[30rpx] text-[#2F2F2F] lh-[42rpx]">
          {{ item.name }}
        </view>
        <wd-icon name="arrow-right" size="26rpx" color="#999A9F"></wd-icon>
      </view>
    </view>

    <login-toolbar :isLogined="isLogined" />
  </view>
</template>

<script lang="ts" setup>
// 是否登录
import { GetAppUserInfo } from '@/service/user/user'
import { useUserStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import { GetMyOrder } from '@/service/order/order'

const { safeArea } = uni.getWindowInfo()
const minHeight = ref(safeArea.bottom - 50)
const isLogined = computed(() => useUserStore().isLogined ?? false)
const profilePhoto = ref('') // 头像
const nickname = ref('') //  昵称
const orderType = [
  {
    name: '待支付',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-obligation.png',
    type: 1,
  },
  {
    name: '待出行',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-waitToTravel.png',
    type: 2,
  },
  {
    name: '已完成',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-completed.png',
    type: 3,
  },
  {
    name: '已取消',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/order-canceled.png',
    type: 4,
  },
]

const commonFunction = [
  {
    name: '常用信息',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/novice.png',
    url: '/pages/travelers/index',
  },
  {
    name: '我的收藏',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/collect.png',
    url: '/pages-sub/collection/index',
  },
  // {
  //   name: '报销凭证',
  //   icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/novice.png',
  //   url: '/pages-sub/voucher/index',
  // },
  {
    name: '设置',
    url: '/pages/set-up/index',
  },
  // {
  //   name: '联系客服',
  //   icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/service.png',
  //   url: '/pages-sub/contact-us/index',
  // },
]
// 待出行订单总数
const doingOrderTotal = ref(0)

const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    profilePhoto.value = res.data?.profilePhoto || ''
    nickname.value = res.data?.nickname || ''
  })
}

const goLogin = () => {
  if (isLogined.value) return uni.navigateTo({ url: '/pages/edit-my-info/index' })
  useUserStore().judgeLogin()
}
const viewOrder = (type?: number) => {
  useUserStore().judgeLogin(() => {
    uni.navigateTo({ url: `/pages-sub/my-order/index?type=${type}` })
  })
}

const handleCommon = (url: string) => {
  useUserStore().judgeLogin(() => {
    uni.navigateTo({ url })
  })
}
const goContact = () => {
  navigateTo('/pages-sub/contact-us/index')
}
// 获取待出行订单总数
const getDoingOrder = () => {
  GetMyOrder({
    pageNum: 1,
    pageSize: 10,
    status: 'DOING',
  }).then((res) => {
    doingOrderTotal.value = res.total ?? 0
  })
}
onShow(() => {
  if (isLogined.value) {
    getUserInfoData()
    getDoingOrder()
  }
})
</script>

<style lang="scss" scoped>
.bg-custom-gradient {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/my-custom-bg.png')
    0 0 no-repeat;
  background-size: 100%;
}
</style>
