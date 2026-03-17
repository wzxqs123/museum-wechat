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
  <fly-navbar :immersiveTop="pageScrollTop" :scrollTopHandleNum="10">
    <view
      v-show="isShowTit"
      class="box-border flex justify-between items-center w-full h-full pl-[54px] pr-[110px]"
    >
      <view class="flex-1 w-[0rpx] truncate">{{ pageTitle || '-' }}</view>
      <view v-if="isLogined" class="w-[40rpx] h-[40rpx] ml-[20rpx]">
        <image
          :src="
            isCollect
              ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/addStar.png'
              : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/unStar.png'
          "
          class="w-[40rpx] h-[40rpx]"
          @click="handleCollect"
        />
      </view>
    </view>
  </fly-navbar>
  <view class="relative w-full h-[500rpx]">
    <view
      class="w-[50rpx] h-[50rpx] pos-absolute right-[32rpx] bottom-[114rpx] z-11"
      @click="handleCollect"
      v-if="isLogined"
    >
      <image
        class="w-full h-full"
        :src="
          isCollect
            ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/addStar.png'
            : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/unStar.png'
        "
      />
    </view>
    <image :src="scenicInfoDetail?.picture" class="w-full h-full" mode="aspectFill" />
  </view>

  <view class="relative w-full box-border mt-[-80rpx] z-1 mb-[16rpx]">
    <view class="bg-[#ffffff] flex flex-items-center justify-between p-[30rpx] rounded-t-[30rpx]">
      <view class="flex flex-col w-full">
        <view class="flex justify-between items-center w-full mb-[12rpx]">
          <view class="flex items-center">
            <view class="text-[42rpx] font-bold color-[#2F2F2F] line-height-[54rpx]">
              {{ scenicInfoDetail?.name ?? '-' }}
            </view>
            <view
              v-if="scenicInfoDetail?.star"
              class="h-[38rpx] px-[10rpx] ml-[14rpx] bg-[rgba(25,212,224,0.1)] text-[24rpx] text-[#00CDDB] lh-[38rpx] rounded-[8rpx]"
            >
              {{ scenicInfoDetail?.star }}A
            </view>
          </view>
          <view
            v-if="scenicInfoDetail?.genericGrade"
            class="relative flex items-end text-[#2F2F2F]"
          >
            <view class="relative z-2 font-bold text-[50rpx] lh-[54rpx]">
              {{ scenicInfoDetail?.genericGrade }}
            </view>
            <view class="relative z-2 ml-[6rpx] text-[22rpx] lh-[34rpx]">分</view>
            <view
              class="absolute bottom-[5rpx] right-0 w-[91rpx] h-[28rpx] rounded-[6rpx] score-bg"
            ></view>
          </view>
        </view>
        <!-- <text class="text-[26rpx] color-[#333333] line-height-[32rpx] mb-[12rpx] inline-block">
          {{ scenicInfoDetail?.openTime ?? '-' }}
        </text> -->
        <view class="flex items-center mb-[38rpx]">
          <view
            v-for="(item, index) in scenicInfoDetail?.tags"
            :key="index"
            class="flex items-center mr-[32rpx]"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-spot-tag.png"
              class="w-[28rpx] h-[28rpx]"
              mode="aspectFill"
            />
            <view class="text-[24rpx] text-[#006790] lh-[34rpx]">{{ item }}</view>
          </view>
        </view>
        <view
          class="flex flex-col box-border w-full h-[113rpx] pt-[15rpx] pl-[20rpx] pr-[154rpx] map-bg"
          @tap="openMap"
        >
          <view class="w-full lh-[45rpx] text-[30rpx] font-bold text-[#2F2F2F]">景区地址</view>
          <view class="w-full lh-[36rpx] text-[24rpx] text-[#2F2F2F] truncate">
            {{ scenicInfoDetail?.address ?? '-' }}
          </view>
        </view>
      </view>
    </view>
  </view>

  <view class="wraper">
    <wd-sidebar v-model="active" @change="handleChange">
      <wd-sidebar-item
        v-for="(item, index) in categories"
        :key="index"
        :value="index"
        :label="item.name"
      />
    </wd-sidebar>
    <scroll-view
      class="content"
      scroll-y
      scroll-with-animation
      :scroll-top="scrollTop"
      :throttle="false"
      @scroll="onScroll"
    >
      <view
        v-for="(item, index) in categories"
        :key="index"
        class="category border-b-[16rpx] border-solid border-b-[#F3F4F8] border-t-none border-x-none last:border-none"
      >
        <wd-cell-group use-slot border>
          <template #title>
            <view v-if="item.name != '精选推荐'" class="!font-bold">{{ item.name }}</view>
          </template>

          <wd-cell v-for="(listItem, listIndex) in item.itemList" :key="listIndex">
            <product-details-item
              :item="listItem"
              :scenicId="query.id"
              :picture="scenicInfoDetail?.picture"
              :categoriesItemName="item.name"
            ></product-details-item>
          </wd-cell>
        </wd-cell-group>
      </view>
    </scroll-view>
  </view>
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import { useUserStore, useBookInfo } from '@/store'
import { GetScenicInfo, GetCategoryList, GetScenicCommodityList } from '@/service/details/details'
import { ScenicCollect, GetCollectInfo } from '@/service/collect/collect'
import { ScenicInfo, QueryCategoryDTO } from '@/service/details/details.d'
import { getRect, isArray } from 'wot-design-uni/components/common/util'
import { openLocation } from '@/utils'

const isShowTit = ref(false)
const isLogined = computed(() => useUserStore().isLogined ?? false)
const toast = useToast()
const scenicInfoDetail = ref<ScenicInfo>() // 景点信息
const isCollect = ref(false) // 是否收藏
const pageTitle = ref('')
const pageScrollTop = ref(0) // 整个页面滚动条距离顶部的距离
const active = ref<number>(0)
const scrollTop = ref<number>(0)
const itemScrollTop = ref<number[]>([])
const query = defineProps<{
  id: string
  categoryId: string
}>()
const categories = ref<QueryCategoryDTO[]>([])

const handleCollect = () => {
  useUserStore().judgeLogin(() => {
    ScenicCollect({ id: query.id, flag: !isCollect.value }).then((res) => {
      toast.show(isCollect.value ? '取消收藏成功' : '收藏成功')
      getSceniccolleInfo()
    })
  })
}

const handleChange = ({ value }) => {
  active.value = value
  scrollTop.value = itemScrollTop.value[value]
}

const onScroll = (e) => {
  const { scrollTop } = e.detail
  const threshold = 50 // 下一个标题与顶部的距离
  if (scrollTop < threshold) {
    active.value = 0
    return
  }
  const index = itemScrollTop.value.findIndex(
    (top) => top > scrollTop && top - scrollTop <= threshold,
  )
  if (index > -1) {
    active.value = index
  }
}
// 景点详情
const getscenicInfo = () => {
  GetScenicInfo({ id: query.id }).then((res) => {
    const { scenicInfo } = res?.data || {}
    scenicInfoDetail.value = scenicInfo
    if (scenicInfoDetail.value?.name) {
      pageTitle.value = scenicInfoDetail.value?.name
      useBookInfo().scenicName = scenicInfo?.name
    }
  })
}
// 根据id查询是否收藏
const getSceniccolleInfo = () => {
  GetCollectInfo(query.id).then((res) => {
    isCollect.value = res?.data?.isCollect
  })
}

const categoryList = () => {
  GetCategoryList(query.categoryId).then((res) => {
    categories.value = [
      // { code: 'TALK_SERVICE', id: '1836669583122038994', name: '精选推荐', url: null },
      ...res?.rows,
    ]
    scenicCommodityList()
  })
}

const scenicCommodityList = () => {
  categories.value.forEach((item) => {
    GetScenicCommodityList({ id: query.id, categoryId: item?.id }).then((res) => {
      item.itemList = res.rows
      nextTick(() => {
        getRect('.category', true).then((rects) => {
          if (isArray(rects)) {
            const startTop = rects[0].top || 0
            itemScrollTop.value = rects.map((item) => item.top - startTop || 0)
            scrollTop.value = itemScrollTop.value[active.value] || 0
          }
        })
      })
    })
  })
}
const openMap = () => {
  if (scenicInfoDetail.value?.longitude && scenicInfoDetail.value?.latitude) {
    openLocation(
      parseFloat(scenicInfoDetail.value?.longitude),
      parseFloat(scenicInfoDetail.value?.latitude),
      scenicInfoDetail.value?.address,
    )
  }
}
onPageScroll((e) => {
  pageScrollTop.value = e.scrollTop
  if (pageScrollTop.value > 10) {
    isShowTit.value = true
  } else {
    isShowTit.value = false
  }
})
onMounted(() => {
  getscenicInfo()
  categoryList()
  getSceniccolleInfo()
})
</script>

<style lang="scss" scoped>
.wraper {
  display: flex;
  height: calc(100vh - var(--window-top) - 50px);
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom) - 50px);
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom) - 50px);
}

.content {
  flex: 1;
  background: #fff;
}
:deep(.wd-sidebar) {
  width: 150rpx !important;
  --wot-sidebar-active-border-width: 0;
  .wd-sidebar-item {
    padding: 38rpx 0 !important;
    font-size: 28rpx !important;
    line-height: 45rpx !important;
    color: #767675 !important;
  }
  .wd-sidebar-item--active {
    font-size: 28rpx !important;
    font-weight: 700 !important;
    color: #2f2f2f !important;
  }
}
:deep(.wd-cell) {
  padding: 0 !important;
  .wd-cell__wrapper {
    padding: 0;
    .wd-cell__left {
      display: none !important;
      width: 0;
    }
    .wd-cell__right {
      .wd-cell__body {
        .wd-cell__value {
          text-align: left;
        }
      }
    }
  }
}
// .category {
//   &:nth-child(1) {
//     :deep(.wd-cell-group) {
//       .wd-cell-group__title {
//         padding: 0;
//       }
//     }
//   }
// }
.score-bg {
  background: linear-gradient(270deg, #19d4e0 0%, rgba(255, 255, 255, 0) 100%);
}
.map-bg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-spot-bg.png')
    0 0 no-repeat;
  background-size: 100% 100%;
}
</style>
