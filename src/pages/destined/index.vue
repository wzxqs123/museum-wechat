<route lang="json5">
{
  style: {
    navigationBarTitleText: '预定',
  },
}
</route>
<template>
  <scroll-view
    :scroll-y="true"
    enable-flex
    class="bg-[#f7f7f7] h-[100vh] w-full flex flex-col justify-between"
  >
    <view>
      <image class="w-full h-[384rpx]" :src="productDetail?.picture" />
      <view class="p-[32rpx] pb-[24rpx] bg-[#ffffff] mb-[16rpx]">
        <view class="text-base font-bold text-[#333333] mb-[24rpx]">
          {{ productDetail?.name ?? '-' }}
        </view>
        <view
          v-if="productDetail?.tags?.length > 0"
          class="inline-flex items-center justify-between bg-[rgba(91,180,232,0.1)] px-[16rpx] py-[8rpx] text-xs text-[#5BB4E8] rounded-[40rpx] mb-[24rpx]"
        >
          <text
            :class="index !== productDetail?.tags?.length - 1 ? 'show-divider' : ''"
            v-for="(item, index) in productDetail?.tags"
            :key="item"
          >
            {{ item }}
          </text>
        </view>

        <view class="text-[#FF7F36] text-sm" v-if="typeof productDetail?.price === 'number'">
          <text>￥</text>
          <text class="text-xl font-bold pr-[4rpx]">{{ productDetail?.price }}</text>
          <text>起</text>
        </view>
      </view>

      <view class="p-[32rpx] bg-[#ffffff] mb-[16rpx]" v-if="productEvaluateRef?.length > 0">
        <view class="flex items-center justify-between mb-[32rpx]">
          <text class="text-base fw-800 text-[#333333]">
            用户点评({{ comprehensiveScore?.all > 10000 ? '1万+' : comprehensiveScore?.all }})
          </text>
          <view class="inline-flex items-center justify-center" @click="goAllEvaluate">
            <text class="text-sm text-[#666666] pr-[12rpx]">综合评分</text>
            <text class="text-sm text-[#FF7F36] pr-[8rpx] font-bold">
              {{ Number(comprehensiveScore?.score) < 4.6 ? '4.6' : comprehensiveScore?.score }}分
            </text>
            <wd-icon name="arrow-right" size="32rpx" color="#B2B2B2"></wd-icon>
          </view>
        </view>
        <view
          class="flex items-start gap-x-[12rpx]"
          v-for="(item, index) in productEvaluateRef"
          :key="index"
        >
          <image class="shrink-0 w-[54rpx] h-[54rpx] rounded-[50%]" :src="item?.userPirture" />
          <view class="flex flex-col flex-1">
            <view class="flex items-center justify-between mb-[12rpx]">
              <text class="text-sm text-[#666666]">
                {{ item?.userName }}
              </text>
              <text class="text-[22rpx] text-[#999999]">
                {{ item?.evaluateDate ? dayjs(item?.evaluateDate).format('YYYY-MM-DD') : '' }}
              </text>
            </view>
            <view class="text-[#333333] text-sm ellipsis-3">
              {{ item?.content }}
            </view>
          </view>
        </view>
      </view>

      <view class="p-[32rpx] bg-[#ffffff] mb-[16rpx]" v-if="productQaListRef?.length > 0">
        <view class="flex items-center justify-between mb-[32rpx]">
          <text class="text-base fw-800 text-[#333333]">常见问答</text>
          <view class="inline-flex items-center justify-center">
            <text class="text-sm text-[#666666] pr-[8rpx]" @click="goAllQA">查看全部</text>
            <wd-icon name="arrow-right" size="32rpx" color="#B2B2B2"></wd-icon>
          </view>
        </view>
        <view>
          <qa-cell
            v-for="(item, index) in productQaListRef"
            :key="index"
            :showBorderBottom="index !== productQaListRef?.length - 1"
            :problem="item?.question"
            :answer="item?.answer"
          />
        </view>
      </view>

      <view class="p-[32rpx] bg-[#ffffff]">
        <view class="text-[#333333] text-base fw-800 mb-[32rpx]">产品说明</view>
        <view class="mb-[16rpx] text-[#333333] text-sm fw-700">1、游玩须知</view>
        <text class="whitespace-pre-wrap text-[#666666] text-sm">
          (1) 费用说明：价格默认包括所选的讲解服务费，不包括任何门票费用，平台只提供门票代订服务。
          \n (2) 儿童说明：未成年人不得单独参团，18岁及以下未成年人参团至少要有一名监护人陪同参团。
          \n (3) 人数说明：人数上限不包括免费携带的6岁以下的免费儿童数量。 \n(4)
          拼团说明：拼团产品无最低成团人数要求，1人即可成团。 \n(5)
          诚信说明：平台会提前根据订单信息安排讲师，同行若有免费儿童或临时增加游玩人数，请务必如实填写，不诚信的超团人员平台有权利拒绝入团。
          \n(6)
          迟到说明：为减少同团客人等待时间，您需要准时前往集合点集合，若临时耽误可提前与讲解老师沟通。无故迟到>15分钟视为主动放弃当日行程，所有讲解费用无法退还。
        </text>
        <view class="my-[16rpx] text-[#333333] text-sm fw-700">2、退改正常</view>
        <text class="whitespace-pre-wrap text-[#666666] text-sm">
          (1) 待出行状态且讲解日的前一天18:00之前发起退款可全额退款。\n (2)
          待出行状态且讲解日的前一天18:00到讲解日前一天22:00之间发起退款，返回订单金额70%。\n (3)
          待出行状态且讲解日当天超过00:00之后发起退款，返回订单金额为0。\n (4)
          任意状态支付成功十五分钟内均可免费取消。
        </text>
      </view>
    </view>

    <view
      class="px-[32rpx] py-[18rpx] bg-[#ffffff] items-center flex gap-x-[136rpx] pos-sticky bottom-0 left-0 right-0 z-[3]"
      :style="{
        borderTop: '1rpx solid rgba(0,0,0,0.1)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }"
    >
      <view class="inline-flex gap-x-[48rpx] shrink-0">
        <!-- <view
          class="inline-flex items-center justify-center flex-col gap-y-[4rpx]"
          @click="collectProduct"
        >
          <image
            class="w-[40rpx] h-[40rpx]"
            :src="
              productIsCollect
                ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/full-star.svg'
                : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/star.svg'
            "
          />
          <text class="text-[#999999] text-[20rpx]">收藏</text>
        </view> -->
        <customerFab ref="customerFabRef">
          <view
            class="inline-flex items-center justify-center flex-col gap-y-[4rpx]"
            @click="openCustomer"
          >
            <image
              class="w-[40rpx] h-[40rpx]"
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/chat.svg"
            />
            <text class="text-[#999999] text-[20rpx]">咨询</text>
          </view>
        </customerFab>
      </view>
      <wd-button custom-class="!w-full" size="large" @click="handleBook">立即预定</wd-button>
    </view>
  </scroll-view>
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import { currRoute, openCustomerServiceChat } from '@/utils/index'
import { ProductCollect, GetCollectInfo } from '@/service/collect/collect'
import { GetQaList, IQaInfo } from '@/service/order/order'
import { productEvaluate, evaluateCount } from '@/service/all-reviews/all-reviews'
import { GetProductInfo } from '@/service/product/product'
import { ProductInfo } from '@/service/product/product.d'
import { Tag, EvaluateList, EvaluateCount } from '@/service/all-reviews/all-reviews.d'
import customerFab from '@/components/customer-fab/customer-fab.vue'
import { useUserStore, useBookInfo } from '@/store'
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore()?.isLogined ?? false) // 是否登录

const toast = useToast() // toast
const customerFabRef = ref()
const productIdRef = ref<string>() // 产品Id
const productDetail = ref<ProductInfo>() // 产品详情
const productEvaluateRef = ref<EvaluateList[]>() // 产品评论
const productEvaluateRefTotal = ref<number>() // 产品评论总条数
const comprehensiveScore = ref<Partial<EvaluateCount>>({}) // 综合评分

const productQaListRef = ref<IQaInfo[]>() // qa list
const productIsCollect = ref(false) // 是否收藏

// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}

// 立即预定
const handleBook = () => {
  if (isLogined.value) {
    navigateTo('/pages/package-select/index', {
      productId: productIdRef.value,
      categoryId: productDetail.value.categoryId,
      categoryCode: categoryCodeNew.value,
      scenicId: productDetail.value.scenicId,
    })
  } else {
    goLoginPage()
  }
}

// 跳转QA
const goAllQA = () => {
  uni.navigateTo({
    url: `/pages-sub/all-qa/index?id=${productIdRef.value}`,
  })
}

// 跳转评论
const goAllEvaluate = () => {
  uni.navigateTo({ url: `/pages/all-reviews/index?id=${productIdRef.value}` })
}

// 收藏按钮操作
const collectProduct = () => {
  if (isLogined.value) {
    ProductCollect({ id: productIdRef.value, flag: !productIsCollect.value }).then(() => {
      toast.show(productIsCollect.value ? '取消收藏成功' : '收藏成功')
      fetchProductCollectInfo()
    })
  } else {
    goLoginPage()
  }
}

// 获取产品详情
const fetchProductInfo = () => {
  GetProductInfo({ id: productIdRef.value }).then((res) => {
    const { productInfo } = res?.data || {}
    productDetail.value = productInfo
    if (productInfo?.name) {
      uni.setNavigationBarTitle({
        title: productInfo?.name,
      })
    }
  })
}

// 收藏
const fetchProductCollectInfo = () => {
  GetCollectInfo(productIdRef.value).then((res) => {
    productIsCollect.value = res?.data?.isCollect ?? false
  })
}

// 获取QA
const fetchQAList = () => {
  GetQaList({ id: productIdRef.value, pageNum: 1, pageSize: 3 }).then((res) => {
    productQaListRef.value = res.rows
  })
}

// 咨询
const openCustomer = (url) => {
  console.log('123123123', url, isLogined.value)

  if (isLogined.value) {
    // openCustomerServiceChat(url)
    customerFabRef.value.openCustomer()
  } else {
    goLoginPage()
  }
}

// 获取评价
const fetchProductEvaluateList = () => {
  productEvaluate({ id: productIdRef.value, pageNum: 1, pageSize: 1, tag: Tag.HighScore }).then(
    (res) => {
      productEvaluateRef.value = res.rows
      productEvaluateRefTotal.value = res.total
    },
  )
  evaluateCount({
    id: productIdRef.value,
  }).then((res) => {
    comprehensiveScore.value = res.data
  })
}
const scenicIdRef = ref('') // 景点id
const categoryCodeNew = ref('') //分类code
onLoad(() => {
  const { query: { productId, categoryCode } = {} } = currRoute()
  productIdRef.value = productId
  // scenicIdRef.value = scenicId
  categoryCodeNew.value = categoryCode
  if (productId) {
    fetchProductInfo()
    fetchQAList()
    fetchProductEvaluateList()
    if (isLogined.value) {
      fetchProductCollectInfo()
    }
  }
})
</script>

<style lang="scss" scoped>
//
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  &::after {
    position: absolute;
    top: 20%;
    right: 0;
    width: 1px;
    height: 60%;
    content: '';
    background: #5bb4e8;
  }
}
</style>
