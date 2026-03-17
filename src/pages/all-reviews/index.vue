<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '全部评价',
    backgroundColor: '#f00',
  },
}
</route>

<template>
  <z-paging
    ref="pagingRef"
    v-model="dataList"
    @query="queryList"
    :auto-hide-empty-view-when-loading="false"
  >
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <view class="bg-white p-4 mb-2">
        <view class="flex justify-between">
          <view>
            <view class="h-[50rpx] lh-[50rpx] font-bold">
              {{ `全部用户点评(${countObj.all > 10000 ? '1万+' : countObj.all})` }}
            </view>
            <view class="h-[8rpx] mt-3 bg-[#5BB4E8] rounded-full"></view>
          </view>
          <view class="flex items-center h-[50rpx]">
            <view class="mr-[12rpx] lh-[50rpx] text-[#666] text-[24rpx]">综合评分</view>
            <view
              class="h-[50rpx] px-2 bg-[rgba(255,127,54,0.1)] text-[#FF7F36] text-[24rpx] font-bold lh-[50rpx] rounded-full"
            >
              {{ `${Number(countObj.score) < 4.6 ? '4.6' : countObj.score}分` }}
            </view>
          </view>
        </view>
        <view class="flex flex-wrap mt-4">
          <view
            v-for="navItem in navList"
            :key="navItem.text"
            class="box-border flex h-[50rpx] px-[20rpx] mr-3 lh-[50rpx] text-[#666] text-[24rpx] bg-[rgba(153,153,153,0.14)] rounded-full last:mr-0"
            :class="
              navItem.id === selNavItem
                ? '!bg-[rgba(91,180,232,0.1)] !text-[#5BB4E8] border border-solid border-[#5BB4E8]'
                : ''
            "
            @tap="onNavItemTap(navItem.id)"
          >
            <view>{{ navItem.text }}</view>
            <view v-if="navItem.value">{{ `${navItem.value}` }}</view>
          </view>
        </view>
      </view>
    </template>
    <view v-for="reviewsItem in dataList" :key="reviewsItem.id" class="bg-white p-4 mb-2">
      <view class="flex justify-between items-start mb-[24rpx]">
        <view class="flex items-center">
          <image
            :src="reviewsItem.userPirture"
            mode="scaleToFill"
            class="block w-[64rpx] h-[64rpx] rounded-full"
          />
          <view class="ml-[24rpx]">
            <view class="max-w-[400rpx] mb-1 text-[28rpx] lh-[40rpx] ellipsis">
              {{ reviewsItem.userName }}
            </view>
            <view class="text-[#999] lh-[32rpx] text-[22rpx]">
              {{ `${dayjs(reviewsItem.evaluateDate).format('YYYY年MM月DD日')}发表` }}
            </view>
          </view>
        </view>
        <!-- <view class="flex items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/already-liked.png"
          mode="aspectFit"
          class="block w-[29rpx] h-[30rpx]"
        />
        <view class="ml-[10rpx] text-[26rpx]">0</view>
      </view> -->
      </view>
      <view class="flex items-center mb-[26rpx]">
        <view
          class="h-[38rpx] px-[10rpx] bg-[#FF7F36] lh-[38rpx] text-white font-bold text-[26rpx] rounded-tl-[16rpx] rounded-tr-[16rpx] rounded-br-[2rpx] rounded-bl-[16rpx]"
        >
          {{ reviewsItem.totalScore }}
        </view>
        <view
          v-for="(tagItem, tagIndex) in reviewsItem.evaluateTagList"
          :key="'tag' + tagIndex"
          class="h-[50rpx] px-[12rpx] ml-2 bg-[rgba(91,180,232,0.14)] lh-[50rpx] text-[#5BB4E8] text-[20rpx] rounded-[8rpx]"
        >
          {{ `${tagItem.tagName}:${tagItem.tagScore}` }}
        </view>
      </view>
      <view class="lh-[44rpx]">
        {{ reviewsItem.content }}
      </view>
      <view v-if="reviewsItem.evaluatePhotoList?.length" class="flex flex-wrap mt-[20rpx]">
        <view
          v-for="(photoItem, photoIndex) in reviewsItem.evaluatePhotoList"
          :key="'photo' + photoIndex"
          class="mr-[30rpx] last:mr-0"
          @tap="lookImgList(reviewsItem.evaluatePhotoList, photoIndex)"
        >
          <wd-img width="200rpx" height="200rpx" :src="photoItem" :enable-preview="false" />
        </view>
      </view>
    </view>

    <template #loadingMoreNoMore>
      <view class="flex items-center justify-center pb-[88rpx] mt-[30rpx] w-full">
        <view class="w-[96rpx] h-[2px] rounded-full bg-[#E5E5E5]"></view>
        <view class="text-[24rpx] mx-[32rpx]">没有更多啦</view>
        <view class="w-[96rpx] h-[1px] rounded-full bg-[#E5E5E5]"></view>
      </view>
    </template>
    <template #empty>
      <view class="text-center">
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
import { productEvaluate, evaluateCount } from '@/service/all-reviews/all-reviews'
import { Tag, EvaluateList, EvaluateCount } from '@/service/all-reviews/all-reviews.d'
import dayjs from 'dayjs'

const pagingRef = ref()
const query = defineProps<{ id: string }>()
const navList = ref([
  {
    text: '全部',
    id: 'all',
    value: '',
  },
  {
    text: '最新',
    id: Tag.New,
    value: '',
  },
  {
    text: '有图',
    id: Tag.Pirture,
    value: '',
  },
  {
    text: '高分评价',
    id: Tag.HighScore,
    value: '',
  },
])
const selNavItem = ref('all')
const dataList = ref<EvaluateList[]>([])
const countObj = ref<Partial<EvaluateCount>>({})

// 获取评论统计
const getEvaluateCount = () => {
  evaluateCount({
    id: query.id,
  }).then((res) => {
    countObj.value = res.data
    navList.value.forEach((item) => {
      if (item.id === 'all') {
        item.value = res.data.all > 10000 ? '1万+' : res.data.all.toString()
      } else if (item.id === Tag.New) {
        item.value = res.data.news > 10000 ? '1万+' : res.data.news.toString()
      } else if (item.id === Tag.Pirture) {
        item.value = res.data.pirture > 10000 ? '1万+' : res.data.pirture.toString()
      } else if (item.id === Tag.HighScore) {
        item.value = res.data.highScore > 10000 ? '1万+' : res.data.highScore.toString()
      }
    })
  })
}
const queryList = (pageNo: number, pageSize: number) => {
  const queryParams = {
    id: query.id,
    pageNum: pageNo,
    pageSize,
    tag: selNavItem.value === 'all' ? undefined : selNavItem.value,
  }
  productEvaluate(queryParams)
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      pagingRef.value.complete(res.rows)
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
    })
}
const onNavItemTap = (id: string) => {
  selNavItem.value = id
  pagingRef?.value?.reload()
}
const lookImgList = (imgList: string[], index: number) => {
  uni.previewImage({
    urls: imgList,
    current: index,
  })
}

onShow(() => {
  getEvaluateCount()
})
</script>

<style lang="scss" scoped></style>
