<!--
 * @Author: Czy
 * @Date: 2024-10-16 15:26:16
 * @FilePath: /museum-wechat/src/pages-sub/scenic-activity/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '景点活动',
  },
}
</route>

<template>
  <z-paging ref="paging" v-model="dataList" @query="queryList">
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <view class="custom-top">
        <wd-navbar
          safeAreaInsetTop
          custom-class="custom-navbar"
          custom-style="background-color: transparent !important;"
        >
          <template #title>
            <fly-navbar title="景点活动" textColor="#2F2F2F" returnButColorClass="#2F2F2F" />
          </template>
        </wd-navbar>
        <view class="py-[10rpx] px-[30rpx] box-border">
          <view
            class="rounded-full box-border h-[82rpx] px-[36rpx] bg-[#fff] flex items-center border-[2rpx] border-solid border-[#00D7E5]"
            style="width: calc(100vw - 60rpx)"
          >
            <view
              class="flex items-center text-[30rpx] leading-[54rpx] mr-[26rpx] shrink-0"
              @click="changeDestination"
            >
              <view>
                {{
                  useSearchStore().ticketCityInfo.cityName.length > 4
                    ? useSearchStore().ticketCityInfo.cityName.slice(0, 4) + '...'
                    : useSearchStore().ticketCityInfo.cityName
                }}
              </view>
              <wd-img
                width="14rpx"
                height="10rpx"
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/down-fill.png"
                mode="aspectFill"
                custom-class="shrink-0 ml-[6rpx]"
              />
            </view>
            <view class="h-[50rpx] w-[2rpx] bg-[#F3F4F8]"></view>
            <view
              class="search-box flex-auto flex items-center justify-start ml-[26rpx] self-stretch"
              @click="goToSearch"
            >
              <wd-icon name="search" size="32rpx"></wd-icon>

              <text
                class="text-[28rpx] leading-[40rpx] ml-[10rpx] font-500 flex-auto w-0 overflow-hidden whitespace-nowrap self-stretch flex items-center"
                :style="{
                  color: selectName ? '#2F2F2F' : '#99A89D',
                }"
              >
                {{ selectName || '城市/景点/关键字' }}
              </text>
            </view>
          </view>
        </view>
        <view class="px-[30rpx] pt-[20rpx] flex items-center">
          <view class="flex-auto w-0 flex items-center no-scrollbar overflow-x-auto">
            <view
              class="!text-nowrap text-[#2F2F2F] flex items-center justify-center text-[30rpx] leading-[42rpx] box-border shrink-0 pb-[36rpx] relative"
              style="word-break: break-all"
              v-for="(item, idx) in useSysStore().scenicTypeArr"
              :key="idx"
              @click="changeType(item.id)"
              :class="[
                {
                  active: selectTypeId == item.id,
                },
              ]"
              :style="{
                marginRight: useSysStore().scenicTypeArr.length - 1 === idx ? '0rpx' : '32rpx',
              }"
            >
              <text class="z-10">{{ item.name }}</text>
            </view>
          </view>
          <view class="shrink-0 ml-[20rpx] w-[40rpx]">
            <wd-drop-menu custom-class="custom-drop-menu">
              <wd-drop-menu-item
                :customImgProps="{
                  width: '40rpx',
                  height: '40rpx',
                  src: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/apps-fill.png',
                  mode: 'aspectFill',
                }"
                ref="dropMenu"
              >
                <view class="px-[30rpx] pb-[50rpx] pt-[20rpx]">
                  <view class="pb-[30rpx] text-[28rpx] leading-[36rpx]">景点类型</view>
                  <view class="grid grid-cols-3 gap-x-6 gap-y-4">
                    <view
                      v-for="(item, idx) in useSysStore().scenicTypeArr"
                      :key="idx"
                      class="panItem text-[26rpx] leading-[36rpx] h-[66rpx] flex items-center justify-center box-border rounded-[10rpx] bg-[#F3F4F8]"
                      :class="{ panActive: selectTypeId == item.id }"
                      @click="confirm(item.id)"
                    >
                      {{ item.name }}
                    </view>
                  </view>
                </view>
              </wd-drop-menu-item>
            </wd-drop-menu>
          </view>
        </view>
      </view>
    </template>

    <view class="mx-[30rpx] pb-[10rpx] pt-[30rpx]">
      <view
        class="text-[#767675] leading-[42rpx] mb-[30rpx]"
        v-if="selectName && dataList.length > 0 && showMessage"
      >
        为您找到
        <text class="text-[#2F2F2F] break-all">“{{ selectName }}”</text>
        的相关景点
      </view>
      <view class="mb-[30rpx]" v-if="selectName && dataList.length === 0 && showMessage">
        <view class="text-[#767675] leading-[42rpx] mb-[24rpx]">
          非常抱歉，没有找到
          <text class="text-[#2F2F2F] break-all">“{{ selectName }}”</text>
          的相关景点，可以换个筛选条件试试
        </view>
        <view
          class="bg-[#F3F4F8] h-[70rpx] w-[176rpx] flex items-center justify-center text-[28rpx] leading-[40rpx]"
          @click="reset"
        >
          重置
          <wd-img
            width="24rpx"
            height="24rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/refresh-arrow.png"
            mode="aspectFill"
            custom-class="shrink-0 ml-[8rpx]"
          />
        </view>
      </view>

      <hot-scenic-item
        v-for="(productInfo, index) in dataList"
        :key="index"
        :productInfo="productInfo"
        :custom-style="{
          padding: '0rpx',
        }"
      ></hot-scenic-item>

      <!-- 推荐景点不存在则隐藏 -->
      <template v-if="hotDataList.length > 0 && showMore">
        <view class="mb-[26rpx] pt-[26rpx]">
          <wd-img
            width="273rpx"
            height="59rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/hot-scenic.png"
            mode="aspectFill"
          />
        </view>

        <hot-scenic-item
          v-for="(productInfo, index) in hotDataList"
          :key="index"
          :productInfo="productInfo"
          :custom-style="{
            padding: '0rpx',
          }"
        ></hot-scenic-item>
      </template>
    </view>

    <!-- <template #empty></template> -->
    <template #empty>
      <view class="text-center" v-if="!selectName">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/empty-grey.png"
          mode="scaleToFill"
          class="w-[304rpx] h-[315rpx]"
        />
        <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">暂无数据</view>
      </view>
    </template>
    <template #bottom>
      <wd-gap safe-area-bottom height="0" bgColor="white"></wd-gap>
    </template>
  </z-paging>

  <login-toolbar :isLogined="isLogined" />
</template>

<script lang="ts" setup>
import { useSearchStore, useSysStore, useUserStore } from '@/store'
import { GetScenicList } from '@/service/home/home'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const paging = ref(null)
const dataList = ref([])
const hotDataList = ref([])
const query = defineProps<{ id: string; name?: string }>()
const dropMenu = ref()
const showMore = ref(false)
const showMessage = ref(false)

const confirm = (id: string) => {
  dropMenu.value.close()
  changeType(id)
}

const getScenicListData = () => {
  GetScenicList({
    pageNum: 1,
    pageSize: 20,
    cityCode: useSearchStore()?.ticketCityInfo?.cityCode ?? null,
  }).then((res) => {
    if (res.rows?.length === 0) {
      GetScenicList({
        pageNum: 1,
        pageSize: 20,
        cityCode: '110100', // 当前城市没有数据，默认查北京的数据
      }).then((res) => {
        hotDataList.value = res.rows || []
      })
    } else {
      hotDataList.value = res.rows || []
    }
  })
}

onMounted(() => {
  selectTypeId.value = query.id || ''
  selectName.value = query.name || ''
  getScenicListData()
})

const reset = () => {
  selectName.value = ''
  paging.value?.reload()
}

watch(
  () => useSearchStore().ticketCityInfo.cityCode,
  () => {
    paging.value?.reload()
    getScenicListData()
  },
)

// 修改目的地
const changeDestination = (e) => {
  e.stopPropagation()
  navigateTo('/pages-sub/location-select/index', { type: 'ticket' })
}

const goToSearch = () => {
  navigateTo(
    '/pages-sub/search-keywords/index',
    {
      type: 'ticket',
      categoryId: selectTypeId.value,
    },
    'redirectTo',
  )
}

onShareAppMessage(() => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '畅行悦旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
// @query所绑定的方法不要自己调用！！需要刷新列表数据时，只需要调用paging.value.reload()即可
const queryList = (pageNum, pageSize) => {
  // 此处请求仅为演示，请替换为自己项目中的请求
  // if (!useUserStore().isLogined) {
  //   paging.value.complete(false)
  //   uni.$emit('z-paging-error-emit')
  //   return
  // }
  if (pageNum === 1) {
    showMessage.value = false
  }
  GetScenicList({
    pageNum,
    pageSize,
    cityCode: useSearchStore()?.ticketCityInfo?.cityCode ?? null,
    categoryId: selectTypeId.value === '99' ? null : selectTypeId.value,
    name: selectName.value,
  })
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      paging.value.complete(res.rows).then(({ noMore }) => {
        showMore.value = noMore
        showMessage.value = true
      })
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      paging.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
}
const selectTypeId = ref('0')
const selectName = ref('')
const changeType = (id: string) => {
  selectTypeId.value = id
  paging.value.reload()
}
</script>

<style lang="scss" scoped>
.main-bg {
  .search-box {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: start;
  }
}
.custom-top {
  background: linear-gradient(153deg, #dbfdff, #f9ffff);
  .active {
    &::after {
      position: absolute;
      right: 0;
      bottom: 34rpx;
      left: 0;
      z-index: 5;
      display: block;
      height: 20rpx;
      content: '';
      background: linear-gradient(90deg, #19d4e0, #fff);
      border-radius: 10rpx;
    }
  }
}
.panItem {
  &.panActive {
    color: #00d7e5;
    background-color: rgba(0, 215, 229, 0.1);
    border: 2rpx solid #00d7e5;
  }
}
:deep(.custom-navbar) {
  &::after {
    background-color: transparent !important;
  }
}
:deep(.custom-drop-menu) {
  --wot-drop-menu-height: 78rpx;
  .wd-drop-menu__list {
    background-color: transparent !important;
    .wd-drop-menu__custom-img {
      align-items: start;
      padding-top: 4rpx;
    }
  }
}
:deep(.zp-paging-container) {
  background-color: #fff;
}
</style>
